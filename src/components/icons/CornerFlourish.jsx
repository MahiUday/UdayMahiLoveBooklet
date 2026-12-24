/**
 * A single quarter-corner filigree swirl. Compose four of these (rotated/
 * mirrored via the `flip` prop) to frame the cover like a hand-tooled
 * kraft-paper booklet.
 */
export default function CornerFlourish({ color = '#f6ead2', flip = '', className = '' }) {
  const transform =
    flip === 'x' ? 'scale(-1,1)' : flip === 'y' ? 'scale(1,-1)' : flip === 'xy' ? 'scale(-1,-1)' : undefined

  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
      <g transform={transform} style={{ transformOrigin: '30px 30px' }}>
        <path d="M3,45 C3,18 18,3 45,3" fill="none" stroke={color} strokeWidth="1.4" opacity="0.6" />
        <path d="M11,38 C11,22 22,11 38,11" fill="none" stroke={color} strokeWidth="1" opacity="0.4" />
        <circle cx="5" cy="47" r="1.6" fill={color} opacity="0.6" />
      </g>
    </svg>
  )
}
