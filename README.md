# Agile Brazil site (frontend)

This repository contains a small Angular frontend scaffolded into the `frontend` folder. The production build is configured to output directly into the repository `_site` directory so the static site is ready to serve.

Quick commands:

- Install and build (from repo root):

```bash
nvm use 24
cd frontend
npm install --force
npm run build --configuration=production
```

The production build will emit static files into `../_site` as configured in `frontend/angular.json`.

Development server:

```bash
nvm use 24
cd frontend
npm install --force
npm start
```

Notes:
- The app is a minimal landing page styled to resemble the Agile Brazil site. Adjust `frontend/src/styles.css` and `frontend/src/app/app.component.html` to change content and layout.
- `frontend/angular.json` has `outputPath` set to `../_site` so builds go into the repo `_site` folder.

Serving the built site:

```bash
## from repo root
npx serve _site
```

This will serve the generated static files on a local port (install `serve` globally if you prefer).

## Deploy

### GitHub Pages (branch `main`)

Every push to `main` (or a manual run via *Actions → Deploy on GitHub Pages → Run workflow*) builds the site and publishes it to:

https://agile-alliance-brazil.github.io/agilebrazil-site-2026/

The workflow lives in `.github/workflows/pages.yml`. It builds with `--base-href /agilebrazil-site-2026/`, copies `index.html` to `404.html` (so refreshing a deep link such as `/faq` still loads the Angular app) and adds an empty `.nojekyll`.

One-time setup: in the repository go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.

To reproduce the Pages build locally:

```bash
cd frontend
npx ng build --configuration production --base-href /agilebrazil-site-2026/
```

### Production (branch `production`)

Pushes to `production` run `.github/workflows/production.yml`, which rsyncs the committed `_site/` to `agilebrazil.com/2026`. The default build (`npx ng build --configuration production`, no `--base-href`) keeps `<base href="/2026/">`.

### Paths in the code

Do not hard-code `/2026/` in templates, styles or TypeScript. Use relative asset paths (`assets/images/...`; in `src/styles.css` use `url(./assets/...)`) and `routerLink` for internal navigation, so the site works under any base href.
