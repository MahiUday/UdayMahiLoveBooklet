import { forwardRef, useCallback, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import CoverPage from './CoverPage.jsx'
import LetterPage from './LetterPage.jsx'
import ClosingPage from './ClosingPage.jsx'
import { LETTERS, TOTAL, CLOSING_INDEX } from '../data/letters.js'

/**
 * Renders the single visible "leaf" and performs a two-phase 3D rotateY
 * flip: rotate the current face away, swap its content the instant it's
 * edge-on (and therefore invisible, via backface-visibility: hidden), then
 * rotate the new face in from the opposite side. A `fade` mode is used for
 * drawer jumps so skipping several pages doesn't look like a frantic flurry
 * of flips.
 */
const Book = forwardRef(function Book({ current, onChange, playFlip }, ref) {
  const bookRef = useRef(null)
  const leafRef = useRef(null)
  const animatingRef = useRef(false)
  const pendingRef = useRef(null)
  const openedOnceRef = useRef(false)
  const hintTimerRef = useRef(null)
  const touchStartRef = useRef(null)
  const [hintVisible, setHintVisible] = useState(false)

  const hideHint = useCallback(() => {
    setHintVisible(false)
    clearTimeout(hintTimerRef.current)
  }, [])

  const showHint = useCallback(() => {
    setHintVisible(true)
    clearTimeout(hintTimerRef.current)
    hintTimerRef.current = setTimeout(() => setHintVisible(false), 4500)
  }, [])

  const flipTo = useCallback(
    (target, mode) => {
      if (animatingRef.current || target < 0 || target > TOTAL - 1 || target === current) return
      const el = leafRef.current
      if (!el) return
      animatingRef.current = true
      hideHint()
      const openingFromCover = current === 0 && target === 1

      if (mode === 'fade') {
        el.style.transition = 'opacity .22s ease'
        el.style.opacity = '0'
        setTimeout(() => {
          pendingRef.current = { type: 'fade', openingFromCover }
          onChange(target)
          setTimeout(() => {
            animatingRef.current = false
          }, 280)
        }, 220)
        return
      }

      const direction = mode || (target > current ? 'next' : 'prev')
      const outAngle = direction === 'next' ? -100 : 100

      // The turn from the final letter into the closing dedication page is
      // the emotional peak of the book — give it a slower, gentler arc
      // instead of the brisk flip used between ordinary letter pages.
      const isClimax = direction === 'next' && current === LETTERS.length && target === CLOSING_INDEX
      const outMs = isClimax ? 480 : 300
      const inMs = isClimax ? 560 : 320
      const outEase = isClimax ? 'cubic-bezier(.22,1,.36,1)' : 'cubic-bezier(.4,0,.2,1)'
      const inEase = isClimax ? 'cubic-bezier(.22,1,.36,1)' : 'cubic-bezier(.2,.6,.3,1)'

      playFlip()
      el.classList.add('shading')
      el.style.transition = `transform ${outMs}ms ${outEase}`
      el.style.transform = `rotateY(${outAngle}deg)`

      setTimeout(() => {
        pendingRef.current = { type: 'rotate', outAngle, openingFromCover, inMs, inEase }
        onChange(target)
        setTimeout(() => {
          animatingRef.current = false
          el.classList.remove('shading')
        }, inMs + 40)
      }, outMs)
    },
    [current, onChange, playFlip, hideHint],
  )

  // Runs right after the leaf's content has been swapped to the new page
  // (committed to the DOM), so the "snap to the opposite angle, then
  // animate to 0 / fade in" step is never racing React's render.
  useLayoutEffect(() => {
    const pending = pendingRef.current
    const el = leafRef.current
    if (!pending || !el) return
    pendingRef.current = null

    if (pending.type === 'fade') {
      el.style.transition = 'none'
      el.style.opacity = '0'
      void el.offsetWidth
      el.style.transition = 'opacity .26s ease'
      el.style.opacity = '1'
    } else {
      el.style.transition = 'none'
      el.style.transform = `rotateY(${-pending.outAngle}deg)`
      void el.offsetWidth
      el.style.transition = `transform ${pending.inMs}ms ${pending.inEase}`
      el.style.transform = 'rotateY(0deg)'
    }

    if (pending.openingFromCover && !openedOnceRef.current) {
      openedOnceRef.current = true
      showHint()
    }
  }, [current, showHint])

  useImperativeHandle(
    ref,
    () => ({
      jumpTo: (target) => flipTo(target, 'fade'),
    }),
    [flipTo],
  )

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'ArrowRight') flipTo(current + 1, 'next')
      else if (e.key === 'ArrowLeft') flipTo(current - 1, 'prev')
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [flipTo, current])

  useEffect(() => {
    const el = bookRef.current
    if (!el) return
    function onTouchStart(e) {
      const t = e.changedTouches[0]
      touchStartRef.current = { x: t.clientX, y: t.clientY }
    }
    function onTouchEnd(e) {
      if (!touchStartRef.current) return
      const t = e.changedTouches[0]
      const dx = t.clientX - touchStartRef.current.x
      const dy = t.clientY - touchStartRef.current.y
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0) flipTo(current + 1, 'next')
        else flipTo(current - 1, 'prev')
      }
      touchStartRef.current = null
    }
    el.addEventListener('touchstart', onTouchStart, { passive: true })
    el.addEventListener('touchend', onTouchEnd, { passive: true })
    return () => {
      el.removeEventListener('touchstart', onTouchStart)
      el.removeEventListener('touchend', onTouchEnd)
    }
  }, [flipTo, current])

  let page
  if (current === 0) page = <CoverPage onOpen={() => flipTo(1, 'next')} />
  else if (current === CLOSING_INDEX) page = <ClosingPage />
  else page = <LetterPage entry={LETTERS[current - 1]} index={current - 1} total={LETTERS.length} />

  return (
    <motion.div
      className="book-wrap"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="book" ref={bookRef}>
        <div className="stack-shadow" aria-hidden="true" />
        <div className="leaf-slot">
          <div className="leaf" ref={leafRef}>{page}</div>
        </div>
        <button
          className="edge edge-left"
          aria-label="Previous page"
          disabled={current === 0}
          onClick={() => flipTo(current - 1, 'prev')}
        >
          <span>&#8249;</span>
        </button>
        <button
          className="edge edge-right"
          aria-label="Next page"
          disabled={current === TOTAL - 1}
          onClick={() => flipTo(current + 1, 'next')}
        >
          <span>&#8250;</span>
        </button>
        <div className={`nav-hint${hintVisible ? ' show' : ''}`}>
          swipe or tap the edges to turn the page
        </div>
      </div>
    </motion.div>
  )
})

export default Book
