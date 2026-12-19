// ホーム画面に追加できる条件を満たすための最小のService Worker(キャッシュはしません)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
