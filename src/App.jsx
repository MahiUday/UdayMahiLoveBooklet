import { useRef, useState } from 'react'
import Book from './components/Book.jsx'
import Toolbar from './components/Toolbar.jsx'
import IndexDrawer from './components/IndexDrawer.jsx'
import DustMotes from './components/DustMotes.jsx'
import { useFlipSound } from './hooks/useFlipSound.js'
import { useInstallPrompt } from './hooks/useInstallPrompt.js'
import { CLOSING_INDEX } from './data/letters.js'

export default function App() {
  const [current, setCurrent] = useState(0)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const { soundOn, toggle, playFlip } = useFlipSound()
  const { canInstall, isStandalone, promptInstall } = useInstallPrompt()
  const bookRef = useRef(null)

  function jumpTo(target) {
    bookRef.current?.jumpTo(target)
    setDrawerOpen(false)
  }

  return (
    <div className="stage">
      <DustMotes />

      <Book ref={bookRef} current={current} onChange={setCurrent} playFlip={playFlip} />

      <Toolbar
        current={current}
        closingIndex={CLOSING_INDEX}
        soundOn={soundOn}
        onToggleSound={toggle}
        onOpenDrawer={() => setDrawerOpen(true)}
        canInstall={canInstall}
        isStandalone={isStandalone}
        onInstall={promptInstall}
      />

      <IndexDrawer
        open={drawerOpen}
        current={current}
        onClose={() => setDrawerOpen(false)}
        onJump={jumpTo}
      />
    </div>
  )
}
