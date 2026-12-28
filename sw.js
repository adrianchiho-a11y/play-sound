const CACHE_NAME = "sound-play-v3";
const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon.svg",
  "./Aaden.mp3",
  "./Adrian.mp3",
  "./Almost.mp3",
  "./Come%20down.mp3",
  "./Come%20up.mp3",
  "./Eat%20fruit.mp3",
  "./Eat.mp3",
  "./Faster.mp3",
  "./Felix.mp3",
  "./Mom.mp3",
  "./Now.mp3",
  "./Off%20device.mp3",
  "./Shower.mp3",
  "./Soon.mp3",
  "./Unknown.mp3",
  "./Water.mp3"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
    ))
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
