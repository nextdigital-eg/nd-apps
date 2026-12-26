/* center — أوفلاين حقيقي. بيتبني أوتوماتيك مع كل نشر. */
var CACHE = 'center-a465b4';
var ASSETS = ["./","index.html","style.css?v=a465b4","manifest.webmanifest","domain.js?v=a465b4","core.js?v=a465b4","license.js?v=a465b4","modules.js?v=a465b4","views.js?v=a465b4","risk.js?v=a465b4","campaigns.js?v=a465b4","sheets.js?v=a465b4","ops.js?v=a465b4","export.js?v=a465b4","billing.js?v=a465b4","status.js?v=a465b4","approve.js?v=a465b4","booking.js?v=a465b4","search.js?v=a465b4","reports.js?v=a465b4","users.js?v=a465b4","members.js?v=a465b4","dues.js?v=a465b4","rows.js?v=a465b4","remind.js?v=a465b4","branches.js?v=a465b4","i18n.js?v=a465b4","boot.js?v=a465b4","center-app.js?v=a465b4","center-ext.js?v=a465b4","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","book.html","stmt.html","store-publish.js?v=2","approve.html","book.html"];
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
