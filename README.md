# Fọlábòmí — portfolio site

React (Vite + React Router) implementation of **Website · Direction D (Name Tag Collage)** from the design canvas.

## Run locally

```bash
npm install
npm run dev
```

`npm run build` outputs a static site to `dist/`.

## Structure

| Route | Page component |
|---|---|
| `/` | `src/pages/Home.jsx` |
| `/about` | `src/pages/About.jsx` |
| `/work/medicare` | `src/pages/MedicareCaseStudy.jsx` |
| `/work/vascan`, `/work/halvest`, `/work/a-blank-canvas`, `/work/pramie-pub` | `src/pages/CaseStudy.jsx` (content in `src/data/caseStudies.js`) |
| `/corner` | `src/pages/Corner.jsx` |

Shared pieces live in `src/components/` (`SiteHeader`, `Ghost`, `Marker`, `Tag`/`TagList`, `WorkCard`, `NumberedCards`, `FooterLine`).
Styles and design tokens are in `src/styles.css`. Change `--accent` in `:root` to re-colour the site (design options: `#C8322B`, `#1D4535`, `#1E2F4D`, `#111111`).
Photos are in `public/img/`.

## Deploying

Any static host works. `vercel.json` (Vercel) and `public/_redirects` (Netlify) send every route to `index.html` so deep links like `/about` load.

## Placeholders still to fill
- About timeline: `[YEARS]` for each role (`TIMELINE` in `About.jsx`)
- Corner shelf: 7 of 14 titles confirmed (`BOOKS` in `Corner.jsx`); the other 7 sit behind a "7 more" tile linking to the Buy Me a Coffee shop. Add their titles, years and links, and swap the stand-in covers for real artwork
- LinkedIn and CV links (currently `#contact` on Home and About)
- A Blank Canvas and The Pramie Pub have no public link yet (add `links` in `caseStudies.js`)
- Project screenshots for Vascan, Halvest, A Blank Canvas and The Pramie Pub
