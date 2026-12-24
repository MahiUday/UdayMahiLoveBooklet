// Deterministic pseudo-random in [0,1), seeded by a number and a "salt".
// Used to give each page a stable-but-varied coffee-stain placement and
// paper jitter, without storing a huge table of hand-picked values.
export function seededRandom(seed, salt) {
  const x = Math.sin(seed * 999 + salt * 37.7) * 10000
  return x - Math.floor(x)
}
