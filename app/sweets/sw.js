/* sweets — أوفلاين حقيقي. بيتبني أوتوماتيك مع كل نشر. */
var CACHE = 'sweets-e1acfb';
var ASSETS = ["./","index.html","style.css?v=e1acfb","manifest.webmanifest","domain.js?v=e1acfb","core.js?v=e1acfb","license.js?v=e1acfb","modules.js?v=e1acfb","views.js?v=e1acfb","risk.js?v=e1acfb","campaigns.js?v=e1acfb","sheets.js?v=e1acfb","ops.js?v=e1acfb","export.js?v=e1acfb","billing.js?v=e1acfb","status.js?v=e1acfb","approve.js?v=e1acfb","booking.js?v=e1acfb","search.js?v=e1acfb","reports.js?v=e1acfb","users.js?v=e1acfb","members.js?v=e1acfb","dues.js?v=e1acfb","rows.js?v=e1acfb","remind.js?v=e1acfb","branches.js?v=e1acfb","i18n.js?v=e1acfb","store.js?v=e1acfb","boot.js?v=e1acfb","icon.svg","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","store-publish.js?v=2","approve.html","book.html","store.html"];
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
  if (url.pathname.indexOf('/app/sweets/') !== 0) return;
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
