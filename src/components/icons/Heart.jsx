export default function Heart({ size = 14, color = '#a3372f', className = '' }) {
  return (
    <svg
      viewBox="0 0 32 29"
      width={size}
      height={size * (29 / 32)}
      className={className}
      aria-hidden="true"
    >
      <path
        fill={color}
        d="M16 28.4C8.6 22.9 1 16.9 1 9.6 1 4.8 4.8 1 9.5 1c2.7 0 5.3 1.3 6.5 3.5C17.2 2.3 19.8 1 22.5 1 27.2 1 31 4.8 31 9.6c0 7.3-7.6 13.3-15 18.8z"
      />
    </svg>
  )
}
