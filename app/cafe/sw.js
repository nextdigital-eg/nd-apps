/* cafe — أوفلاين حقيقي. بيتبني أوتوماتيك مع كل نشر. */
var CACHE = 'cafe-bill1-e1-i1-w1';
var ASSETS = ["./","index.html","style.css?v=edda3d","manifest.webmanifest","domain.js?v=edda3d","core.js?v=c7i1","license.js?v=edda3d","modules.js?v=edda3d","views.js?v=edda3d","risk.js?v=edda3d","campaigns.js?v=edda3d","sheets.js?v=edda3d","ops.js?v=edda3d","export.js?v=edda3d","billing.js?v=edda3d","status.js?v=edda3d","approve.js?v=edda3d","booking.js?v=edda3d","search.js?v=edda3d","reports.js?v=edda3d","users.js?v=edda3d","members.js?v=edda3d","dues.js?v=edda3d","rows.js?v=edda3d","remind.js?v=edda3d","branches.js?v=edda3d","i18n.js?v=c7w1","store.js?v=edda3d","sx.js?v=edda3d","fnb.js?v=edda3d","about.js?v=edda3d","welcome.js?v=7fa8c4","bill.js?v=1","boot.js?v=edda3d","icon.svg","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","store-publish.js?v=2","approve.html","book.html","store.html"];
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
  if (url.pathname.indexOf('/app/cafe/') !== 0) return;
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
