/* center — أوفلاين حقيقي. بيتبني أوتوماتيك مع كل نشر. */
var CACHE = 'center-ee9a34';
var ASSETS = ["./","index.html","style.css?v=ee9a34","manifest.webmanifest","domain.js?v=ee9a34","core.js?v=ee9a34","license.js?v=ee9a34","modules.js?v=ee9a34","views.js?v=ee9a34","risk.js?v=ee9a34","campaigns.js?v=ee9a34","sheets.js?v=ee9a34","ops.js?v=ee9a34","export.js?v=ee9a34","billing.js?v=ee9a34","status.js?v=ee9a34","approve.js?v=ee9a34","booking.js?v=ee9a34","search.js?v=ee9a34","reports.js?v=ee9a34","users.js?v=ee9a34","members.js?v=ee9a34","dues.js?v=ee9a34","rows.js?v=ee9a34","remind.js?v=ee9a34","branches.js?v=ee9a34","i18n.js?v=ee9a34","store.js?v=ee9a34","boot.js?v=ee9a34","center-app.js?v=ee9a34","center-ext.js?v=ee9a34","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","book.html","stmt.html","store-publish.js?v=2","approve.html","book.html","store.html"];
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
  if (url.pathname.indexOf('/app/center/') !== 0) return;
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
