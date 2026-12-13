// 설치 가능 조건을 채우기 위한 최소 서비스워커 (항상 최신 화면을 보여줘요)
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.mode === "navigate") e.respondWith(fetch(e.request).catch(() => caches.match("./index.html")));
});
