/* fish — أوفلاين حقيقي. بيتبني أوتوماتيك مع كل نشر. */
var CACHE = 'fish-0a2fc9';
var ASSETS = ["./","index.html","style.css?v=0a2fc9","manifest.webmanifest","domain.js?v=0a2fc9","core.js?v=0a2fc9","license.js?v=0a2fc9","modules.js?v=0a2fc9","views.js?v=0a2fc9","risk.js?v=0a2fc9","campaigns.js?v=0a2fc9","sheets.js?v=0a2fc9","ops.js?v=0a2fc9","export.js?v=0a2fc9","billing.js?v=0a2fc9","status.js?v=0a2fc9","approve.js?v=0a2fc9","booking.js?v=0a2fc9","search.js?v=0a2fc9","reports.js?v=0a2fc9","users.js?v=0a2fc9","members.js?v=0a2fc9","dues.js?v=0a2fc9","rows.js?v=0a2fc9","remind.js?v=0a2fc9","branches.js?v=0a2fc9","i18n.js?v=0a2fc9","store.js?v=0a2fc9","about.js?v=0a2fc9","boot.js?v=0a2fc9","icon.svg","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","store-publish.js?v=2","approve.html","book.html","store.html"];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(ASSETS.map(function (u) {
      return fetch(u, { cache: 'reload' }).then(function (r) {
        if (r && r.ok) return c.put(u, r);
      }).catch(function () { });
    }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('message', function (e) { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (url.pathname.indexOf('/app/fish/') !== 0) return;
  if (req.mode === 'navigate') {
    /* الصفحة الرئيسية بس هي اللي بترجع الـapp shell — أي صفحة تانية (زي status.html)
       لازم تروح لملفها، وإلا كل اللينكات بتفتح التطبيق. */
    var root = new URL('./', self.location).pathname;
    var isApp = (url.pathname === root || url.pathname === root + 'index.html');
    if (isApp) {
      e.respondWith(
        caches.match('./index.html', { ignoreSearch: true }).then(function (hit) {
          return hit || fetch(req).then(function (r) { return r; }).catch(function () { return caches.match('./index.html', { ignoreSearch: true }); });
        })
      );
    } else {
      e.respondWith(
        caches.match(req, { ignoreSearch: true }).then(function (hit) {
          return hit || fetch(req).then(function (r) { return r; }).catch(function () { return caches.match('./index.html', { ignoreSearch: true }); });
        })
      );
    }
    return;
  }
  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) {
        fetch(req).then(function (r) { if (r && r.ok) caches.open(CACHE).then(function (c) { c.put(req, r.clone()); }); }).catch(function () { });
        return hit;
      }
      return fetch(req).then(function (r) {
        if (r && r.ok) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(req, cp); }); }
        return r;
      }).catch(function () {
        return caches.match('./index.html', { ignoreSearch: true });
      });
    })
  );
});
