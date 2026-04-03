# Gunaseelan S — Portfolio (Angular + Node)

Single-page portfolio with responsive layout, CSS animations, and your resume PDF (`public/resume/guna_s.pdf`).

## 1. Run locally (development)

1. Install dependencies (once): `npm install`
2. Start the Angular dev server: `npm start` (same as `ng serve`)
3. Open [http://localhost:4200](http://localhost:4200)

Edits under `src/` hot-reload automatically.

## 2. Production build + Node server

1. Build optimized files: `npm run build`
2. Serve the `dist` folder with Express: `npm run serve:prod`
3. Open [http://localhost:4000](http://localhost:4000) (or set `PORT`)

The Node script is `server.js`: it serves static files from `dist/portfolio-app/browser` and falls back to `index.html` for deep links (SPA).

## 3. Host online and share a link

You do **not** have to use Node in production unless you want to. Any static host can serve the contents of `dist/portfolio-app/browser` after `npm run build`.

| Option | What you do | Resulting link |
|--------|-------------|----------------|
| **Netlify** | Drag-drop the `browser` folder in the Netlify UI, or connect Git | `https://yoursite.netlify.app` |
| **Vercel** | Import repo; set output to `dist/portfolio-app/browser`, build `npm run build` | `https://yoursite.vercel.app` |
| **GitHub Pages** | Use `angular-cli-ghpages` or Actions to deploy `browser` | `https://username.github.io/repo-name` |
| **Cloud VM / VPS** | Copy `browser` + run `server.js` (or nginx serving that folder) | `http://your-server-ip:4000` or your domain |

**Sharing:** After deploy, copy the HTTPS URL from the host’s dashboard and send it—anyone can open it in a browser.

**SPA note:** The host must serve `index.html` for unknown paths (Netlify/Vercel do this with a redirect rule). The included `server.js` already does that for Node.

## Resume file

Replace `public/resume/guna_s.pdf` with an updated PDF; rebuild so it appears under `/resume/guna_s.pdf`.

## Stack

- Angular 19 (standalone components, SCSS)
- Express 4 (optional local/production static server)
