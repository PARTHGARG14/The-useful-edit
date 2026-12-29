# The Useful Edit — Pure HTML, CSS & JavaScript

Zero Node.js. Zero npm. Zero React/Vite. Zero build step!

## How to Run Locally (Easiest Way)
1. Double-click **`index.html`** — the entire website opens right away in your browser!
2. Or open this folder in **VS Code** and edit any file (if you have the Live Server extension, right-click `index.html` → **Open with Live Server**).

## How to Run on GitHub Pages
1. Open your **the-useful-edit** repository on GitHub.com.
2. Click **Add file → Upload files**.
3. Drag and drop **all files & folders** inside this folder (`index.html`, `tools.html`, `discover.html`, `guides.html`, `editorial.html`, `article.html`, `search.html`, `about.html`, `404.html`, `favicon.svg`, `robots.txt`, `sitemap.xml`, `css/`, `js/`).
   - IMPORTANT: Upload the **contents** directly so `index.html` sits in the root of your repository (not inside a subfolder).
4. Click **Commit changes**.
5. Go to **Settings → Pages → Build and deployment → Branch: `main` / `/ (root)` → Save**.
6. Wait ~30 seconds — your website will be live on `https://<your-username>.github.io/<repo-name>/`!

## How to Add New Tools or Articles
Open **`js/data.js`** in VS Code:
- To add a tool: add a new object inside `tools: [ ... ]`.
- To add a guide, discovery, or editorial article: add a new object inside `articles: [ ... ]` with `type: 'guide'`, `'discovery'`, or `'editorial'`.
- To update your Instagram / YouTube links: edit `site.socials` at the top of `js/data.js`.

## Files Included
- `index.html` — Homepage (hero, Watch modal, bento grid with 6-tool pyramid & Guides card, 6 categories, `resources` banner + newsletter, role switcher + accordions, tilted 5-card carousel, `Get started` orbital nodes)
- `tools.html` — Tools & Resources directory with search, 7 category filters, and pricing filter
- `discover.html` — Discoveries hub
- `guides.html` — Guides hub
- `editorial.html` — Editorial magazine hub with right sidebar
- `article.html` — Shared Article / Guide / Discovery reader (`article.html?slug=...`)
- `search.html` — Global search across everything
- `about.html` — About page
- `404.html` — Clean not-found page
- `css/style.css` — Full design system & animations
- `js/icons.js` — Crisp inline SVG icons (works offline!)
- `js/data.js` — All website content in one easy-to-edit file
- `js/app.js` — Interactive navigation, filters, search, modal, carousel, and scroll reveals
