# zaidmaq.com: Portfolio

React + TypeScript + Vite, deployed as a Cloudflare Worker from GitHub.

- **Public site:** `src/` (content defaults in `src/data.ts`)
- **Admin page:** `zaidmaq.com/admin` (`src/admin/`) lets you edit all content and upload images. Saves go live instantly, without a redeploy.
- **Worker:** `worker/index.ts` serves the site, injects saved content, and runs the admin API

## One-time setup for the admin page

1. **Create the storage.** In the Cloudflare dashboard, go to **Storage & Databases → Workers KV → Create**, and name it `portfolio-content`. Copy its **ID** and paste it into `wrangler.jsonc` in place of `PASTE_YOUR_KV_NAMESPACE_ID_HERE`.
2. **Add the secrets.** Go to **Workers & Pages → zaidmaq-portfolio → Settings → Variables and Secrets → Add**. Choose type **Secret** for both:
   - `ADMIN_PASSWORD`: the password you'll use to log in (make it long)
   - `SESSION_SECRET`: a random string of 40+ characters (for example from `openssl rand -base64 48`)
3. Commit and push. Once it deploys, open `zaidmaq.com/admin` and log in.

Until you save something in the admin page, the site shows the defaults from `src/data.ts`.

## How it works

- Content is stored as one JSON document in KV. Images are stored in the same KV namespace and served from `/img/...`.
- Login uses a password plus a signed, HttpOnly, SameSite=Strict cookie that lasts 7 days. Failed logins are rate-limited (8 per 15 minutes per IP).
- **Undo last save** restores the version from before your most recent save. **Download backup** saves the current content as JSON.

## Run locally

```bash
npm install
npm run dev            # site only, using the defaults from src/data.ts
npm run dev:worker     # site + admin + API, using a local KV
```

For `dev:worker`, create a `.dev.vars` file (it's git-ignored) containing:
```
ADMIN_PASSWORD=choose-a-local-password
SESSION_SECRET=any-long-random-string
```
