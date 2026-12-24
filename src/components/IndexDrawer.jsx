import { AnimatePresence, motion } from 'framer-motion'
import { LETTERS } from '../data/letters.js'

export default function IndexDrawer({ open, current, onClose, onJump }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="index-scrim"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          />
          <motion.div
            className="index-drawer"
            role="dialog"
            aria-label="Jump to a letter"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          >
            <h3>Jump to a letter</h3>
            <div className="index-grid">
              {LETTERS.map((entry, i) => (
                <motion.button
                  key={entry.letter}
                  type="button"
                  className={current === i + 1 ? 'active' : ''}
                  whileTap={{ scale: 0.88 }}
                  onClick={() => onJump(i + 1)}
                >
                  {entry.letter}
                </motion.button>
              ))}
            </div>
            <button className="drawer-close" type="button" style={{ marginTop: 12 }} onClick={() => onJump(0)}>
              &#8617; Back to cover
            </button>
            <button className="drawer-close" type="button" onClick={onClose}>Close</button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
