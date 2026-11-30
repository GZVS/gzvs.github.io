# GZVS — Georgios Zacharidis

Portfolio for Georgios Zacharidis, Senior Solutions Engineer.

[View the portfolio](https://gzvs.github.io/)

The homepage includes the interactive portrait, filterable projects and technology stack, studies, interests, and a pixel business card maker. The GitHub activity view uses public API data and has a retry state for rate limits. The card and motion preferences are stored locally in the visitor's browser.

## Build and preview

Run these commands from the repository root with Node.js 22.12 or later and npm installed.

```sh
npm ci --prefix portfolio
npm --prefix portfolio run check
npm --prefix portfolio run build
python3 -m http.server 8080
```

Open <http://localhost:8080/>. The TypeScript, CSS, and HTML sources live in `portfolio/`. The build writes the published homepage to `index.html` and places versioned JavaScript, CSS, and fonts in `assets/portfolio/`.

GitHub Pages serves the root of `main`. Commit the source and build output together. The standalone app support and privacy pages are served directly from their existing folders, independently of the portfolio build.
