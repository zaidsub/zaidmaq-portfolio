import type { Content } from "../data";

export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(path, { credentials: "same-origin", ...init });
  let body: unknown = null;
  try {
    body = await res.json();
  } catch {
    /* empty body */
  }
  if (!res.ok) {
    const msg = (body as { error?: string } | null)?.error ?? `Request failed (${res.status})`;
    throw new ApiError(msg, res.status);
  }
  return body as T;
}

const jsonInit = (method: string, data: unknown): RequestInit => ({
  method,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(data),
});

export const api = {
  session: () => request<{ ok: true }>("/api/admin/session"),
  login: (password: string) => request<{ ok: true }>("/api/login", jsonInit("POST", { password })),
  logout: () => request<{ ok: true }>("/api/logout", { method: "POST" }),
  getContent: () => request<{ content: Partial<Content> | null }>("/api/admin/content"),
  saveContent: (content: Content) => request<{ ok: true; updatedAt: string }>("/api/admin/content", jsonInit("PUT", content)),
  undo: () => request<{ ok: true; content: Partial<Content> }>("/api/admin/undo", { method: "POST" }),
  upload: (file: File) => {
    const form = new FormData();
    form.append("file", file);
    return request<{ ok: true; url: string }>("/api/admin/upload", { method: "POST", body: form });
  },
  images: () => request<{ images: { url: string; name?: string; size?: number }[] }>("/api/admin/images"),
  deleteImage: (url: string) =>
    request<{ ok: true }>(`/api/admin/images/${url.split("/").pop()}`, { method: "DELETE" }),
};
