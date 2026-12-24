import { useCallback, useRef, useState } from 'react'

/**
 * A tiny, dependency-free "page turn" whoosh, synthesized on the fly with
 * the Web Audio API — no audio file to ship or license. Muted by default;
 * call toggle() from a UI control to enable it.
 */
export function useFlipSound() {
  const [soundOn, setSoundOn] = useState(false)
  const ctxRef = useRef(null)

  const ensureCtx = useCallback(() => {
    if (!ctxRef.current) {
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext
        ctxRef.current = new Ctx()
      } catch {
        ctxRef.current = null
      }
    }
    return ctxRef.current
  }, [])

  const toggle = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev
      if (next) {
        const ctx = ensureCtx()
        if (ctx && ctx.state === 'suspended') ctx.resume()
      }
      return next
    })
  }, [ensureCtx])

  const playFlip = useCallback(() => {
    if (!soundOn) return
    const ctx = ensureCtx()
    if (!ctx) return

    const dur = 0.26
    const bufferSize = Math.floor(ctx.sampleRate * dur)
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize)
    }

    const src = ctx.createBufferSource()
    src.buffer = buffer

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(2200, ctx.currentTime)
    filter.frequency.linearRampToValueAtTime(500, ctx.currentTime + dur)
    filter.Q.value = 0.8

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.0001, ctx.currentTime)
    gain.gain.linearRampToValueAtTime(0.22, ctx.currentTime + 0.02)
    gain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + dur)

    src.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)
    src.start()
    src.stop(ctx.currentTime + dur + 0.02)
  }, [soundOn, ensureCtx])

  return { soundOn, toggle, playFlip }
}
