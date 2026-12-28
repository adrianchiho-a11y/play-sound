const CACHE_NAME = "sound-play-v6";
const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon.svg",
  "./Aaden.mp3",
  "./And.mp3",
  "./Adrian.mp3",
  "./Almost.mp3",
  "./Come%20down.mp3",
  "./Come%20up.mp3",
  "./Eat%20fruit.mp3",
  "./Eat.mp3",
  "./Faster.mp3",
  "./Felix.mp3",
  "./Gobby.mp3",
  "./Now.mp3",
  "./Off%20device.mp3",
  "./Or.mp3",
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
    )).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);
  const isPageRequest = event.request.mode === "navigate" ||
    url.pathname.endsWith("/index.html") ||
    url.pathname.endsWith("/play-sound/");

  if (isPageRequest) {
    // Always try the live page first so users don't get stuck on stale HTML.
    event.respondWith(
      fetch(event.request, { cache: "no-store" }).then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put("./index.html", copy));
        }
        return response;
      }).catch(() => caches.match("./index.html").then(cached =>
        cached || caches.match("./")
      ))
    );
    return;
  }

  // Keep sound files and app assets available offline.
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
