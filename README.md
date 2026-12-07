# Taha Hesaraki — Personal Portfolio

A Persian-first, bilingual personal portfolio for Taha Hesaraki, published with GitHub Pages.

## Structure

- `index.html` — portfolio content, project links, structured metadata, and Persian/English page structure.
- `assets/css/portfolio.css` — responsive monochrome design system, dark/light themes, menu panel, project cards, and reduced-motion support.
- `assets/js/portfolio.js` — language switching, theme persistence, accessible navigation, scroll progress, and reveal interactions.
- `tools/index.html` — existing local-first workspace application. It remains separate from the portfolio redesign and is served at `/tools/`.
- `assets/css/site.css` and `assets/js/site.js` — previous portfolio assets retained in the repository; the redesigned home page now uses the `portfolio.*` files.
- `assets/js/silver-field.js` — previous optional canvas visual retained but no longer loaded by the home page.
- `sitemap.xml` — public portfolio and workspace URLs.

## Features

- Persian (RTL) is the default language; English (LTR) is available from the header.
- Language and theme selections are saved locally in the browser.
- Both light and dark themes use the same graphite and silver visual identity.
- Navigation supports keyboard dismissal and focus management.
- The page respects `prefers-reduced-motion` and does not require a build step or external runtime dependencies.
- Project links and the existing `/tools/` route are preserved.

## Development

This is a static site. No package installation or build command is required. Serve the repository root with a local HTTP server to test the root-relative asset paths and the `/tools/` route.

## Publishing

GitHub Pages serves the root of the `main` branch. Commits pushed to `main` are published automatically by GitHub Pages.
