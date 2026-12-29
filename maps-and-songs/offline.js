// The app used to live at this address and left a helper here for opening without a signal.
// This replaces it with one that removes itself. The app has its own at /maps-and-songs/app/.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', () => self.registration.unregister())
