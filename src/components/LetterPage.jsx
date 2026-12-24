import { useMemo } from 'react'
import Heart from './icons/Heart.jsx'
import { seededRandom } from '../utils/seededRandom.js'

export default function LetterPage({ entry, index, total }) {
  const style = useMemo(() => {
    const ch = entry.letter.charCodeAt(0)
    const s1x = (18 + seededRandom(ch, 1) * 18).toFixed(1) + '%'
    const s1y = (12 + seededRandom(ch, 2) * 16).toFixed(1) + '%'
    const s2x = (68 + seededRandom(ch, 3) * 18).toFixed(1) + '%'
    const s2y = (70 + seededRandom(ch, 4) * 18).toFixed(1) + '%'
    const s3x = (55 + seededRandom(ch, 5) * 20).toFixed(1) + '%'
    const s3y = (6 + seededRandom(ch, 6) * 10).toFixed(1) + '%'
    const jitter = ((seededRandom(ch, 7) - 0.5) * 1.6).toFixed(2)
    return {
      '--s1x': s1x, '--s1y': s1y,
      '--s2x': s2x, '--s2y': s2y,
      '--s3x': s3x, '--s3y': s3y,
      transform: `rotate(${jitter}deg)`,
    }
  }, [entry.letter])

  return (
    <div className="page-face letter" style={style}>
      <div className="page-edge-shadow" />
      <div className="letter-big">{entry.letter}</div>
      <div className="letter-mid">
        <div className="letter-heading">{entry.heading}</div>
        <p className="letter-message">{entry.message}</p>
      </div>
      <div className="letter-foot">
        <Heart size={14} />
        <div className="page-count">{index + 1} / {total}</div>
      </div>
    </div>
  )
}
