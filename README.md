# NEXIORA website (upgraded)

React + Vite + Tailwind CSS single-page site. All components, pages, data files, images and
routes are unchanged from the original upload.

## Run

Requires Node 20.19+ or 22.12+.

    npm install
    npm run dev       # local dev server
    npm run build     # production build in dist/
    npm run preview   # serve the production build

## Versions

React 19.3, React DOM 19.3, React Router 7.18, Framer Motion 15.0, lucide-react 1.94,
Vite 8.4, @vitejs/plugin-react 6.3, Tailwind CSS 4.3 (via @tailwindcss/vite).

## Files rebuilt (missing from the upload)

package.json, index.html, vite.config.js, and the Tailwind theme, which now lives in the
`@theme` block at the top of src/index.css (the old tailwind.config.js was not in the zip).
The theme values were reconstructed from how the components use them. Colour values taken
from the CSS or SVG code are exact. These are best guesses, so check them against your
original tailwind.config.js:

- midnight-700, skyan-200
- the accent-gradient and rise-gradient backgrounds
- animation timings for marquee (30s), pulse-glow (2s) and orbit (30s)

## Source edits (Tailwind v3 to v4 only)

- bg-gradient-to-r -> bg-linear-to-r (CTA.jsx)
- z-[999] -> z-999 (LoadingScreen.jsx)
- added sm:/lg: leading-* classes (About, CTA, Hero, PageHero) so headings keep the same
  line height, because v4 lets an explicit leading-* override a responsive text-* size
- src/index.css: Tailwind v4 import/theme, base styles moved into @layer base
