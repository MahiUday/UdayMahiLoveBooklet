export default function HomeAdd({ size = 15, color = 'currentColor', className = '' }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
      <path
        d="M6 10 12 4l6 6M6 10v10h4v-5h4v5h4V10"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M20.5 4.2v3.6M18.7 6h3.6" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}
