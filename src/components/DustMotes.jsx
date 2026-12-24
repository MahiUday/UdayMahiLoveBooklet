import { useMemo } from 'react'

export default function DustMotes({ count = 14 }) {
  const motes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        size: 2 + Math.random() * 3.5,
        left: Math.random() * 100,
        drift: Math.random() * 40 - 20,
        duration: 14 + Math.random() * 12,
        delay: Math.random() * 16,
      })),
    [count],
  )

  return (
    <div className="motes" aria-hidden="true">
      {motes.map((m) => (
        <div
          key={m.id}
          className="mote"
          style={{
            width: m.size,
            height: m.size,
            left: `${m.left}%`,
            '--drift': `${m.drift}px`,
            animationDuration: `${m.duration}s`,
            animationDelay: `${m.delay}s`,
          }}
        />
      ))}
    </div>
  )
}
