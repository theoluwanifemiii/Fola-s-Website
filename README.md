# Fọlábòmí — portfolio site

React (Vite + React Router) implementation of **Website · Direction D (Name Tag Collage)** from the design canvas.

## Run locally

```bash
npm install
npm run dev
```

`npm run build` outputs a static site to `dist/`. It runs three steps: the client build, an SSR build of `src/entry-server.jsx` into `.ssr/`, and `scripts/prerender.js`. The prerender step writes one HTML file per route (`index.html`, `about.html`, `work/medicare.html` and so on) with that page's markup and head tags, and it writes `sitemap.xml`. Crawlers, link previews and visitors without JavaScript get the full page. The browser then hydrates it.

## Metadata and social previews

`src/data/seo.js` is the single source for every route's title, description, canonical URL and preview image. The prerender step writes these tags into each page, and `src/components/RouteMeta.jsx` updates the same tags in place during client-side navigation. To add a page, add its route to `App.jsx` and an entry to `PAGES` in `seo.js`. The sitemap then includes it.

The preview images (1200×630) are in `public/og/`. To regenerate one, run `npm run dev`, open `/scripts/og.html?id=<id>` at a 1200×630 viewport and take a screenshot. The ids are the keys of `CARDS` in that file.

## Structure

| Route | Page component |
|---|---|
| `/` | `src/pages/Home.jsx` |
| `/about` | `src/pages/About.jsx` |
| `/work/medicare` | `src/pages/MedicareCaseStudy.jsx` |
| `/work/vascan`, `/work/halvest`, `/work/a-blank-canvas`, `/work/pramie-pub` | `src/pages/CaseStudy.jsx` (content in `src/data/caseStudies.js`) |
| `/writing` (Copywriting) | `src/pages/Writing.jsx` (content in `src/data/writing.js`) |
| `/corner` | `src/pages/Corner.jsx` |

Shared pieces live in `src/components/` (`SiteHeader`, `Ghost`, `Marker`, `Tag`/`TagList`, `WorkCard`, `NumberedCards`, `FooterLine`, `ContactDetails`).
Contact details and social links (email, phone, LinkedIn, X, Instagram, Medium, Buy Me a Coffee) are constants in `src/components/FooterLine.jsx`.
Styles and design tokens are in `src/styles.css`. Change `--accent` in `:root` to re-colour the site (design options: `#C8322B`, `#1D4535`, `#1E2F4D`, `#111111`).
Photos are in `public/img/`. Book covers are in `public/img/books/`.

## Deploying

Production is on Vercel at https://www.folabomiamoo.xyz. `vercel.json` sets `cleanUrls`, so `/about` is served from `about.html`. Its rewrite sends any other path to `index.html`. Vercel serves real files first, so `sitemap.xml` and the prerendered pages are never rewritten. `public/_redirects` does the same on Netlify.

## Placeholders still to fill
- Corner shelf: 7 of 14 titles confirmed (`BOOKS` in `Corner.jsx`); the other 7 sit behind a "7 more" tile linking to the Buy Me a Coffee shop. Add their titles, years, links and covers
- A Blank Canvas and The Pramie Pub have no public link yet (add `links` in `caseStudies.js`)
- Project screenshots for A Blank Canvas and The Pramie Pub
