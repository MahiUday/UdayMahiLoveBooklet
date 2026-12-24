# A to Z of Why I Love You (and our little Jo)

A handmade-feeling digital keepsake — a miniature vintage flipbook, one letter of the
alphabet per page, celebrating a marriage and the new chapter that started when our
son Jo (Joshith Reddy) arrived on August 26, 2026.

React + Vite + Framer Motion, deployed to GitHub Pages.

## What this is

A pocket-sized `3:4` booklet that opens like a real one: a kraft-paper cover with a
hand-tooled border and corner flourishes, 26 slightly coffee-stained parchment pages
(one big cursive letter, a short heartfelt line, a tiny heart and a page count on
each), and a closing dedication page after Z. Every visual texture — the paper grain,
the heart icon, the corner filigree — is a real vector asset or component, not a
stock photo or a placeholder.

No photos, no dairy references (by design, for the person it's for) — just words,
paper texture, and a page-turn.

## The experience

- **Cover** — tap "Open Booklet" to begin.
- **26 letter pages** — swipe left/right, tap the faint arrows at the edges of the
  book, use the ← → arrow keys, or jump straight to any letter via the "A–Z" drawer.
- **Closing page** — a short dedication after Z.
- **Page-flip animation** — a real two-phase 3D rotateY flip (not a cross-fade):
  the current page rotates edge-on, swaps its content the instant it's invisible
  (`backface-visibility: hidden`), then rotates the new page in from the opposite
  side. Jumping several letters at once via the drawer uses a quicker cross-fade
  instead, so it doesn't look like a flurry of flips. The one flip from Z into the
  closing page runs slower and gentler than the rest — it's the emotional peak of
  the book, not just another page turn.
- **Sound toggle** — muted by default. When enabled, each flip plays a soft
  "paper whoosh" synthesized live with the Web Audio API — there's no audio file
  to ship, license, or go stale.
- **Ambient dust motes** — a handful of soft floating particles drifting up from
  the desk, purely CSS-driven.
- **First-time hint** — a quiet "swipe or tap the edges to turn the page" tooltip
  appears once, the first time the book is opened, and dismisses itself.
- **Add to Home Screen** — `manifest.webmanifest` plus a generated heart-on-kraft
  icon (`apple-touch-icon` + two manifest sizes) let it be saved to a phone's home
  screen as "A to Z of Love," rather than living only as a link in a chat thread.
- **Link preview** — `og:`/`twitter:` tags, including a generated 1200×630 cover
  image, so sharing the URL shows a proper branded card instead of a bare link.

## Project structure

```text
src/
  App.jsx                 — top-level state: current page, sound, drawer
  main.jsx                — entry point, font imports
  index.css                — all styling (CSS variables, layout, page faces)
  data/
    letters.js                — every page's words live here; edit this file only
                                  to change the content
  hooks/
    useFlipSound.js             — synthesized page-turn sound (Web Audio API)
  utils/
    seededRandom.js               — deterministic per-letter coffee-stain placement
  components/
    Book.jsx                       — the flip animation + keyboard/swipe/click nav
    CoverPage.jsx, LetterPage.jsx,
    ClosingPage.jsx                  — the three kinds of page
    Toolbar.jsx, IndexDrawer.jsx       — A–Z jump drawer, sound toggle, label
    DustMotes.jsx                       — ambient floating particles
    icons/
      Heart.jsx, CornerFlourish.jsx      — reusable inline SVG graphics
  assets/
    textures/grain.svg                     — paper-grain noise texture (real SVG asset)
public/
  favicon.svg                                — the same heart mark, as the tab icon
  og-image.png                                 — the 1200x630 link-preview image
  manifest.webmanifest                          — "add to home screen" config
  icons/                                          — apple-touch-icon + manifest icons
scripts/
  generate-icons.mjs                               — regenerates public/icons/*.png
  generate-og-image.mjs                             — regenerates public/og-image.png
                                                        (both one-off; run with
                                                        `npm install --no-save sharp`
                                                        first, then safe to remove it)
.github/workflows/
  deploy.yml                                          — builds and deploys to GitHub
                                                          Pages on every push to main
```

## Editing the content

Everything that's actually words lives in `src/data/letters.js` — a plain array of
`{ letter, heading, message }`, plus the cover title/subtitle and the closing note.
Change the text there; nothing else needs to change.

## Local development

```bash
npm install
npm run dev       # starts a local dev server
npm run build      # production build, output in dist/
npm run preview     # serve the production build locally
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the app and
publishes `dist/` to GitHub Pages via `actions/deploy-pages`. No secrets or external
accounts are required — GitHub Pages must simply be enabled for this repository
with **Settings → Pages → Source: GitHub Actions** (set once).

## Tech

- [React 19](https://react.dev/) + [Vite](https://vite.dev/) — app shell and build
- [Framer Motion](https://www.framer.com/motion/) — drawer transitions and tactile
  button feedback
- [Fontsource](https://fontsource.org/) — self-hosted Google Fonts
  (Great Vibes, Allura, Playfair Display, Cormorant Garamond, EB Garamond), so the
  page never depends on an external font CDN
- Web Audio API — the synthesized page-flip sound
