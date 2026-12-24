// One-off generator for the Open Graph / Twitter card preview image.
// Deliberately contains no title/description text — platforms render
// og:title and og:description as their own text next to this image, so
// baking text into the bitmap would either duplicate it or (since the
// cursive cover font isn't embedded here) look inconsistent. This is just
// the cover's visual identity: kraft gradient, double border, corner
// flourishes, cream heart.
//
// Not part of the app's runtime dependencies — run with
// `npm install --no-save sharp && node scripts/generate-og-image.mjs`
// if it ever needs regenerating.
import sharp from 'sharp'

const W = 1200
const H = 630
const KRAFT_1 = '#9c7248'
const KRAFT_2 = '#6e4a2a'
const CREAM = '#f6ead2'

function corner(x, y, scaleX, scaleY) {
  // Same two-stroke swirl + dot used as CornerFlourish.jsx, just inlined
  // as static paths at a given corner, mirrored via scaleX/scaleY.
  return `
    <g transform="translate(${x}, ${y}) scale(${scaleX}, ${scaleY})">
      <path d="M3,45 C3,18 18,3 45,3" fill="none" stroke="${CREAM}" stroke-width="1.6" opacity="0.55"/>
      <path d="M11,38 C11,22 22,11 38,11" fill="none" stroke="${CREAM}" stroke-width="1.1" opacity="0.38"/>
      <circle cx="5" cy="47" r="2" fill="${CREAM}" opacity="0.55"/>
    </g>`
}

const flourishScale = 2.6
const margin = 46

const heartScale = 6.6
const heartW = 32 * heartScale
const heartH = 29 * heartScale
const hx = (W - heartW) / 2
const hy = (H - heartH) / 2 - 10

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${KRAFT_1}"/>
      <stop offset="0.75" stop-color="${KRAFT_2}"/>
    </linearGradient>
    <radialGradient id="glow" cx="32%" cy="22%" r="65%">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.10"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="heartGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="${CREAM}" stop-opacity="0.35"/>
      <stop offset="1" stop-color="${CREAM}" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>

  <rect x="${margin}" y="${margin}" width="${W - margin * 2}" height="${H - margin * 2}"
        rx="10" fill="none" stroke="${CREAM}" stroke-opacity="0.55" stroke-width="2"/>
  <rect x="${margin + 10}" y="${margin + 10}" width="${W - (margin + 10) * 2}" height="${H - (margin + 10) * 2}"
        rx="6" fill="none" stroke="${CREAM}" stroke-opacity="0.3" stroke-width="1.2"/>

  ${corner(margin + 18, margin + 18, flourishScale, flourishScale)}
  ${corner(W - margin - 18, margin + 18, -flourishScale, flourishScale)}
  ${corner(margin + 18, H - margin - 18, flourishScale, -flourishScale)}
  ${corner(W - margin - 18, H - margin - 18, -flourishScale, -flourishScale)}

  <circle cx="${W / 2}" cy="${H / 2 - 10}" r="${heartH * 0.72}" fill="url(#heartGlow)"/>
  <g transform="translate(${hx}, ${hy}) scale(${heartScale})">
    <path fill="${CREAM}" d="M16 28.4C8.6 22.9 1 16.9 1 9.6 1 4.8 4.8 1 9.5 1c2.7 0 5.3 1.3 6.5 3.5C17.2 2.3 19.8 1 22.5 1 27.2 1 31 4.8 31 9.6c0 7.3-7.6 13.3-15 18.8z"/>
  </g>
</svg>`

await sharp(Buffer.from(svg)).png().toFile('public/og-image.png')
console.log('wrote public/og-image.png')
