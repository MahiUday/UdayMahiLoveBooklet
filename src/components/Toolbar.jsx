import { motion } from 'framer-motion'
import { LETTERS } from '../data/letters.js'

export default function Toolbar({ current, closingIndex, soundOn, onToggleSound, onOpenDrawer }) {
  let label = 'Cover'
  if (current === closingIndex) label = 'With Love'
  else if (current > 0) label = `${LETTERS[current - 1].letter} · ${current}/${LETTERS.length}`

  return (
    <div className="toolbar">
      <motion.button className="pill" type="button" whileTap={{ scale: 0.93 }} onClick={onOpenDrawer}>
        A&ndash;Z
      </motion.button>
      <span className="label-current">{label}</span>
      <motion.button
        className="pill icon-btn"
        type="button"
        aria-label="Toggle sound"
        whileTap={{ scale: 0.88 }}
        onClick={onToggleSound}
      >
        {soundOn ? '\u{1F50A}' : '\u{1F507}'}
      </motion.button>
    </div>
  )
}
