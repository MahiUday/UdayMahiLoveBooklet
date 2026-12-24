import { motion } from 'framer-motion'
import Heart from './icons/Heart.jsx'
import CornerFlourish from './icons/CornerFlourish.jsx'
import { COVER } from '../data/letters.js'

export default function CoverPage({ onOpen }) {
  return (
    <div className="page-face cover">
      <div className="cover-border" />
      <div className="corner tl"><CornerFlourish /></div>
      <div className="corner tr"><CornerFlourish flip="x" /></div>
      <div className="corner bl"><CornerFlourish flip="y" /></div>
      <div className="corner br"><CornerFlourish flip="xy" /></div>

      <div className="cover-content">
        <Heart size={20} color="#f6ead2" className="cover-heart" />
        <div className="cover-title">
          {COVER.title.map((line, i) => (
            <span key={i}>
              {line}
              {i < COVER.title.length - 1 && <br />}
            </span>
          ))}
        </div>
        <div className="cover-sub">{COVER.subtitle}</div>
        <motion.button
          className="open-btn"
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={onOpen}
        >
          {COVER.openLabel}
        </motion.button>
      </div>

      <div className="cover-foot">
        {COVER.footer.map((line, i) => (
          <span key={i}>
            {line}
            {i < COVER.footer.length - 1 && <br />}
          </span>
        ))}
      </div>
    </div>
  )
}
