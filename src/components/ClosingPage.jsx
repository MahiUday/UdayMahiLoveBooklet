import Heart from './icons/Heart.jsx'
import { CLOSING } from '../data/letters.js'

export default function ClosingPage() {
  return (
    <div className="page-face closing">
      <div className="closing-content">
        <Heart size={22} className="closing-heart" />
        <div className="closing-script">{CLOSING.script}</div>
        <p className="closing-note">{CLOSING.note}</p>
        <div className="closing-signature">{CLOSING.signature}</div>
      </div>
    </div>
  )
}
