// SABILI - lets the installed app open without a connection.
// The network always comes first, so an update is never held back; the saved copy is used only when the network fails.
// Only the site's own files are handled: Firebase, QuranEnc.com and HadeethEnc.com are left alone.
const CACHE = "sabili-files";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (e) => {
  const { request } = e;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  e.respondWith((async () => {
    try {
      const answer = await fetch(request);
      if (answer.ok) { const copy = answer.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(request, copy)).catch(() => {})); }
      return answer;
    } catch (error) {
      const saved = await caches.match(request, { ignoreSearch: request.mode === "navigate" });
      if (saved) return saved;
      throw error;
    }
  })());
});
