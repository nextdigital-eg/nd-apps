/* accountant — أوفلاين حقيقي. بيتبني أوتوماتيك مع كل نشر. */
var CACHE = 'accountant-d3d9b5';
var ASSETS = ["./","index.html","style.css?v=d3d9b5","manifest.webmanifest","domain.js?v=d3d9b5","core.js?v=d3d9b5","license.js?v=d3d9b5","modules.js?v=d3d9b5","views.js?v=d3d9b5","risk.js?v=d3d9b5","campaigns.js?v=d3d9b5","sheets.js?v=d3d9b5","ops.js?v=d3d9b5","export.js?v=d3d9b5","billing.js?v=d3d9b5","status.js?v=d3d9b5","approve.js?v=d3d9b5","booking.js?v=d3d9b5","search.js?v=d3d9b5","reports.js?v=d3d9b5","users.js?v=d3d9b5","branches.js?v=d3d9b5","i18n.js?v=d3d9b5","boot.js?v=d3d9b5","icon.svg","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","store-publish.js?v=2","approve.html","book.html"];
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
  if (url.pathname.indexOf('/app/accountant/') !== 0) return;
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
