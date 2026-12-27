/* Giữ app trong máy để mở được khi không có mạng. Có mạng thì lấy bản mới nhất. */
const C = 'qnote-261227135700', FILES = ['./', 'index.html', 'ban.js', 'phien_ban.js', 'thu_vien.js', 'icon.png', 'icon-180.png', 'icon-512.png', 'manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('qnote-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const kho = () => caches.match(e.request, { ignoreSearch: true });
  if (u.search) return e.respondWith(fetch(e.request, { cache: 'no-store' }).catch(kho));      // app đang hỏi bản mới
  e.respondWith(kho().then(r => r || fetch(e.request)));
});
