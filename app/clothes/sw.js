/* clothes — أوفلاين حقيقي. بيتبني أوتوماتيك مع كل نشر. */
var CACHE = 'clothes-stocktake2-e1-i1-w1';
var ASSETS = ["./","index.html","style.css?v=b07a6b","manifest.webmanifest","domain.js?v=b07a6b","core.js?v=c7i1","license.js?v=b07a6b","modules.js?v=b07a6b","views.js?v=b07a6b","risk.js?v=b07a6b","campaigns.js?v=b07a6b","sheets.js?v=b07a6b","ops.js?v=b07a6b","export.js?v=b07a6b","billing.js?v=b07a6b","status.js?v=b07a6b","approve.js?v=b07a6b","booking.js?v=b07a6b","search.js?v=b07a6b","reports.js?v=b07a6b","users.js?v=b07a6b","members.js?v=b07a6b","dues.js?v=b07a6b","rows.js?v=b07a6b","remind.js?v=b07a6b","branches.js?v=b07a6b","i18n.js?v=c7w1","store.js?v=b07a6b","sx.js?v=b07a6b","about.js?v=b07a6b","welcome.js?v=b07a6b","stocktake.js?v=1","boot.js?v=b07a6b","icon.svg","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","store-publish.js?v=2","approve.html","book.html","store.html"];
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
  if (url.pathname.indexOf('/app/clothes/') !== 0) return;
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
