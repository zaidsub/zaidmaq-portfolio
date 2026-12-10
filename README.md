# zaidmaq.com — Portfolio

React + TypeScript + Vite. All content lives in `src/data.ts`.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
```

## Deploy to Cloudflare Pages (zaidmaq.com)
1. Push this folder to a new GitHub repo (e.g. `zaidsub/portfolio`).
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git** → pick the repo.
3. Build settings:
   - Framework preset: **Vite** (or React (Vite))
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Delete any old DNS records for `@` / `www` that pointed at AWS (DNS tab of zaidmaq.com).
5. In the Pages project → **Custom domains** → add `zaidmaq.com` and `www.zaidmaq.com`.

Every `git push` redeploys the site automatically.
