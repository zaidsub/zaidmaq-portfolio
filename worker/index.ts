/**
 * Cloudflare Worker for zaidmaq.com
 *
 * - Serves the built React site (from ./dist) and injects the saved content
 *   into the page so it shows instantly with no extra request.
 * - Provides a small API for the admin page at /admin:
 *     POST /api/login            password login, sets a signed session cookie
 *     POST /api/logout
 *     GET  /api/admin/session    is the current visitor logged in?
 *     GET  /api/admin/content    current saved content (or null)
 *     PUT  /api/admin/content    save content (goes live immediately)
 *     POST /api/admin/undo       restore the version before the last save
 *     POST /api/admin/upload     upload an image, returns its URL
 *     GET  /api/admin/images     list uploaded images
 *     DELETE /api/admin/images/:id
 *     GET  /img/:id              serve an uploaded image
 *
 * Storage: one KV namespace bound as CONTENT.
 * Secrets: ADMIN_PASSWORD and SESSION_SECRET (set in the Cloudflare dashboard).
 */

// Minimal types for the Cloudflare bindings we use, so no extra packages are needed.
interface KVListResult {
  keys: { name: string; metadata?: unknown }[];
  list_complete: boolean;
  cursor?: string;
}
interface KV {
  get(key: string, type: "json"): Promise<unknown>;
  get(key: string, type?: "text"): Promise<string | null>;
  getWithMetadata<M>(key: string, type: "arrayBuffer"): Promise<{ value: ArrayBuffer | null; metadata: M | null }>;
  put(
    key: string,
    value: string | ArrayBuffer,
    options?: { expirationTtl?: number; metadata?: unknown }
  ): Promise<void>;
  delete(key: string): Promise<void>;
  list(options?: { prefix?: string; cursor?: string }): Promise<KVListResult>;
}
interface Env {
  CONTENT: KV;
  ASSETS: { fetch(request: Request): Promise<Response> };
  ADMIN_PASSWORD?: string;
  SESSION_SECRET?: string;
}

const CONTENT_KEY = "content";
const PREVIOUS_KEY = "content:previous";
const COOKIE = "zaid_admin";
const SESSION_DAYS = 7;
const MAX_CONTENT_BYTES = 1_000_000;
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const LOGIN_LIMIT = 8; // failed attempts per IP per 15 minutes
const IMAGE_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    try {
      return await handle(request, env);
    } catch (err) {
      console.error(err);
      return json({ error: "Something went wrong" }, 500);
    }
  },
};

async function handle(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  const method = request.method;

  if (path.startsWith("/api/")) {
    if (method !== "GET" && method !== "HEAD" && !sameOrigin(request, url)) {
      return json({ error: "Bad origin" }, 403);
    }
    if (!env.ADMIN_PASSWORD || !env.SESSION_SECRET) {
      return json({ error: "Admin is not set up yet: add ADMIN_PASSWORD and SESSION_SECRET secrets." }, 503);
    }

    if (path === "/api/login" && method === "POST") return login(request, env);
    if (path === "/api/logout" && method === "POST") return logout();

    if (path.startsWith("/api/admin/")) {
      if (!(await isLoggedIn(request, env))) return json({ error: "Not logged in" }, 401);

      if (path === "/api/admin/session" && method === "GET") return json({ ok: true });
      if (path === "/api/admin/content" && method === "GET") {
        return json({ content: await env.CONTENT.get(CONTENT_KEY, "json") });
      }
      if (path === "/api/admin/content" && method === "PUT") return saveContent(request, env);
      if (path === "/api/admin/undo" && method === "POST") return undo(env);
      if (path === "/api/admin/upload" && method === "POST") return upload(request, env);
      if (path === "/api/admin/images" && method === "GET") return listImages(env);
      const del = path.match(/^\/api\/admin\/images\/([\w.-]+)$/);
      if (del && method === "DELETE") {
        await env.CONTENT.delete(`img:${del[1]}`);
        return json({ ok: true });
      }
    }
    return json({ error: "Not found" }, 404);
  }

  const img = path.match(/^\/img\/([\w.-]+)$/);
  if (img && (method === "GET" || method === "HEAD")) return serveImage(img[1], env);

  if (path === "/admin") {
    const res = await env.ASSETS.fetch(new Request(new URL("/", url), request));
    const out = new Response(res.body, res);
    out.headers.set("X-Robots-Tag", "noindex, nofollow");
    out.headers.set("X-Frame-Options", "DENY");
    out.headers.set("Cache-Control", "no-store");
    return out;
  }

  if (path === "/" || path === "/index.html") return servePage(request, env);

  return env.ASSETS.fetch(request);
}

// ---------- Public page ----------

async function servePage(request: Request, env: Env): Promise<Response> {
  const res = await env.ASSETS.fetch(request);
  if (!res.ok || !(res.headers.get("content-type") ?? "").includes("text/html")) return res;

  let content: unknown = null;
  try {
    content = await env.CONTENT.get(CONTENT_KEY, "json");
  } catch {
    content = null; // fall back to the defaults built into the site
  }
  const html = await res.text();
  // Escape "<" so content can never close the script tag.
  const script = `<script>window.__CONTENT__=${JSON.stringify(content).replace(/</g, "\\u003c")}</script>`;
  const headers = new Headers(res.headers);
  headers.set("Cache-Control", "no-cache");
  headers.delete("content-length");
  headers.delete("etag");
  return new Response(html.replace("</head>", `${script}</head>`), { status: 200, headers });
}

async function serveImage(id: string, env: Env): Promise<Response> {
  const { value, metadata } = await env.CONTENT.getWithMetadata<{ type?: string }>(`img:${id}`, "arrayBuffer");
  if (!value) return new Response("Not found", { status: 404 });
  return new Response(value, {
    headers: {
      "Content-Type": metadata?.type ?? "application/octet-stream",
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

// ---------- Auth ----------

async function login(request: Request, env: Env): Promise<Response> {
  const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
  const rlKey = `rl:${ip}`;
  const attempts = Number((await env.CONTENT.get(rlKey)) ?? 0);
  if (attempts >= LOGIN_LIMIT) {
    return json({ error: "Too many attempts. Try again in 15 minutes." }, 429);
  }

  let password = "";
  try {
    const body = (await request.json()) as { password?: unknown };
    password = typeof body.password === "string" ? body.password : "";
  } catch {
    return json({ error: "Bad request" }, 400);
  }

  if (!(await safeEqual(password, env.ADMIN_PASSWORD!))) {
    await env.CONTENT.put(rlKey, String(attempts + 1), { expirationTtl: 900 });
    return json({ error: "Wrong password" }, 401);
  }

  await env.CONTENT.delete(rlKey);
  const expires = Date.now() + SESSION_DAYS * 86_400_000;
  const token = `${expires}.${await sign(String(expires), env.SESSION_SECRET!)}`;
  return json({ ok: true }, 200, {
    "Set-Cookie": `${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_DAYS * 86_400}`,
  });
}

function logout(): Response {
  return json({ ok: true }, 200, {
    "Set-Cookie": `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`,
  });
}

async function isLoggedIn(request: Request, env: Env): Promise<boolean> {
  const cookie = request.headers.get("Cookie") ?? "";
  const match = cookie.match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`));
  if (!match) return false;
  const [expires, sig] = match[1].split(".");
  if (!expires || !sig || Number(expires) < Date.now()) return false;
  return safeEqual(sig, await sign(expires, env.SESSION_SECRET!));
}

async function sign(value: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`admin.${value}`));
  return base64url(new Uint8Array(mac));
}

/** Constant-time comparison (hash both sides so lengths match). */
async function safeEqual(a: string, b: string): Promise<boolean> {
  const enc = new TextEncoder();
  const [ha, hb] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(a)),
    crypto.subtle.digest("SHA-256", enc.encode(b)),
  ]);
  const x = new Uint8Array(ha);
  const y = new Uint8Array(hb);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

function sameOrigin(request: Request, url: URL): boolean {
  const origin = request.headers.get("Origin");
  return origin === url.origin;
}

// ---------- Content ----------

const REQUIRED_ARRAYS = ["glance", "skills", "experience", "projects", "ventures", "education", "certifications"];

async function saveContent(request: Request, env: Env): Promise<Response> {
  const text = await request.text();
  if (text.length > MAX_CONTENT_BYTES) return json({ error: "Content is too large" }, 413);

  let data: Record<string, unknown>;
  try {
    data = JSON.parse(text);
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) return json({ error: "Invalid content" }, 400);
  for (const key of ["profile", "hero", "about"]) {
    if (!data[key] || typeof data[key] !== "object") return json({ error: `Missing section: ${key}` }, 400);
  }
  for (const key of REQUIRED_ARRAYS) {
    if (!Array.isArray(data[key])) return json({ error: `Section must be a list: ${key}` }, 400);
  }

  const current = await env.CONTENT.get(CONTENT_KEY);
  if (current) await env.CONTENT.put(PREVIOUS_KEY, current);
  const saved = { ...data, updatedAt: new Date().toISOString() };
  await env.CONTENT.put(CONTENT_KEY, JSON.stringify(saved));
  return json({ ok: true, updatedAt: saved.updatedAt });
}

async function undo(env: Env): Promise<Response> {
  const previous = await env.CONTENT.get(PREVIOUS_KEY);
  if (!previous) return json({ error: "Nothing to undo" }, 404);
  const current = await env.CONTENT.get(CONTENT_KEY);
  await env.CONTENT.put(CONTENT_KEY, previous);
  if (current) await env.CONTENT.put(PREVIOUS_KEY, current);
  return json({ ok: true, content: JSON.parse(previous) });
}

// ---------- Images ----------

async function upload(request: Request, env: Env): Promise<Response> {
  let file: unknown;
  try {
    file = (await request.formData()).get("file");
  } catch {
    return json({ error: "Expected a file upload" }, 400);
  }
  if (!file || typeof file === "string") return json({ error: "No file" }, 400);
  const blob = file as File;
  const ext = IMAGE_TYPES[blob.type];
  if (!ext) return json({ error: "Use a PNG, JPG, WebP, GIF or AVIF image" }, 415);
  if (blob.size > MAX_IMAGE_BYTES) return json({ error: "Image must be under 5 MB" }, 413);

  const id = `${crypto.randomUUID()}.${ext}`;
  await env.CONTENT.put(`img:${id}`, await blob.arrayBuffer(), {
    metadata: { type: blob.type, name: (blob.name || "").slice(0, 120), size: blob.size },
  });
  return json({ ok: true, url: `/img/${id}` });
}

async function listImages(env: Env): Promise<Response> {
  const images: { url: string; name?: string; size?: number }[] = [];
  let cursor: string | undefined;
  do {
    const page = await env.CONTENT.list({ prefix: "img:", cursor });
    for (const k of page.keys) {
      const meta = (k.metadata ?? {}) as { name?: string; size?: number };
      images.push({ url: `/img/${k.name.slice(4)}`, name: meta.name, size: meta.size });
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  return json({ images });
}

// ---------- Helpers ----------

function json(data: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...headers },
  });
}

function base64url(bytes: Uint8Array): string {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
