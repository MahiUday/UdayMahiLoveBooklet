// Minimal service worker. Its only job is to satisfy Chrome/Android's
// installability criteria so `beforeinstallprompt` actually fires — without
// a registered service worker with a fetch handler, Chrome never offers the
// install prompt the "Add to home screen" toolbar button relies on. It does
// no caching or offline support; every request just passes through to the
// network untouched.
self.addEventListener('fetch', () => {});
