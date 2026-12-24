import { useEffect, useRef, useState } from 'react'

/**
 * Wraps Chrome/Edge/Android's `beforeinstallprompt` event so a page button
 * can trigger the real "Install app" / "Add to Home Screen" dialog on
 * demand, instead of relying on her finding the browser's own menu for it.
 */
export function useInstallPrompt() {
  const deferredRef = useRef(null)
  const [canInstall, setCanInstall] = useState(false)
  const [isStandalone, setIsStandalone] = useState(false)

  useEffect(() => {
    setIsStandalone(
      window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true,
    )

    function onBeforeInstallPrompt(e) {
      e.preventDefault()
      deferredRef.current = e
      setCanInstall(true)
    }
    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt)
    return () => window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt)
  }, [])

  async function promptInstall() {
    const event = deferredRef.current
    if (!event) return
    event.prompt()
    await event.userChoice
    deferredRef.current = null
    setCanInstall(false)
  }

  return { canInstall, isStandalone, promptInstall }
}
