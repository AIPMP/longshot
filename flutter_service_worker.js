// v1(Flutter) 서비스 워커 정리용: 예전 판을 설치한 브라우저가 이 파일을 다시 받으면 스스로 지우고 새로 고친다
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
  })());
});
