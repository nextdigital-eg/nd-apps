/* medical — أوفلاين حقيقي. بيتبني أوتوماتيك مع كل نشر. */
var CACHE = 'medical-b33053';
var ASSETS = ["./","index.html","style.css?v=a68c2b","manifest.webmanifest","domain.js?v=a68c2b","core.js?v=a68c2b","license.js?v=a68c2b","modules.js?v=a68c2b","views.js?v=a68c2b","risk.js?v=a68c2b","campaigns.js?v=a68c2b","sheets.js?v=a68c2b","ops.js?v=a68c2b","export.js?v=a68c2b","billing.js?v=a68c2b","status.js?v=a68c2b","approve.js?v=a68c2b","booking.js?v=a68c2b","search.js?v=a68c2b","reports.js?v=a68c2b","users.js?v=a68c2b","members.js?v=a68c2b","dues.js?v=a68c2b","rows.js?v=a68c2b","remind.js?v=a68c2b","branches.js?v=a68c2b","i18n.js?v=a68c2b","store.js?v=a68c2b","about.js?v=a68c2b","boot.js?v=a68c2b","icon.svg","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","store-publish.js?v=2","approve.html","book.html","store.html"];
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
  if (url.pathname.indexOf('/app/medical/') !== 0) return;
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
