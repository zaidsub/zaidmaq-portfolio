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

## Development workflow

`main` is protected. Every change goes through a branch and a pull request:

1. `git checkout main && git pull`
2. `git checkout -b feat/short-description` (or `fix/...`, `chore/...`)
3. Make the change and commit in small steps.
4. `git push -u origin feat/short-description`, then open a pull request on GitHub.
5. **CI** (GitHub Actions) type-checks the site and Worker, builds the site, and validates the Worker bundle. Cloudflare also builds a preview version of the branch.
6. Merge when CI is green. Merging to `main` deploys to zaidmaq.com.

Content edits (text, projects, images) don't need any of this. Make them in the admin page.

> Preview versions share the same KV storage as production. Don't save in the admin page of a preview build unless you mean to change the live site.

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
