// One-off generator for the home-screen icons (apple-touch-icon + PWA
// manifest icons). Not part of the app's runtime dependencies — run with
// `npm install --no-save sharp && node scripts/generate-icons.mjs` if the
// icon ever needs regenerating, then it's safe to remove sharp again.
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'

const KRAFT_1 = '#9c7248'
const KRAFT_2 = '#6e4a2a'
const CREAM = '#f6ead2'

function iconSvg(size) {
  // Heart path is defined in a 32x29 box; center it with generous padding
  // so it reads clearly even at 180px on a phone home screen.
  const heartScale = size / 32 * 0.56
  const heartW = 32 * heartScale
  const heartH = 29 * heartScale
  const hx = (size - heartW) / 2
  const hy = (size - heartH) / 2 + size * 0.015

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${KRAFT_1}"/>
        <stop offset="1" stop-color="${KRAFT_2}"/>
      </linearGradient>
    </defs>
    <rect width="${size}" height="${size}" rx="${size * 0.22}" fill="url(#bg)"/>
    <rect x="${size * 0.065}" y="${size * 0.065}" width="${size * 0.87}" height="${size * 0.87}"
          rx="${size * 0.16}" fill="none" stroke="${CREAM}" stroke-opacity="0.45" stroke-width="${Math.max(1, size * 0.012)}"/>
    <g transform="translate(${hx}, ${hy}) scale(${heartScale})">
      <path fill="${CREAM}" d="M16 28.4C8.6 22.9 1 16.9 1 9.6 1 4.8 4.8 1 9.5 1c2.7 0 5.3 1.3 6.5 3.5C17.2 2.3 19.8 1 22.5 1 27.2 1 31 4.8 31 9.6c0 7.3-7.6 13.3-15 18.8z"/>
    </g>
  </svg>`
}

mkdirSync('public/icons', { recursive: true })

const targets = [
  { size: 180, out: 'public/icons/apple-touch-icon.png' },
  { size: 192, out: 'public/icons/icon-192.png' },
  { size: 512, out: 'public/icons/icon-512.png' },
]

for (const { size, out } of targets) {
  await sharp(Buffer.from(iconSvg(size))).png().toFile(out)
  console.log('wrote', out)
}
