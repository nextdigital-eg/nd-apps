/* workshop — أوفلاين حقيقي. بيتبني أوتوماتيك مع كل نشر. */
var CACHE = 'workshop-6ded9c';
var ASSETS = ["./","index.html","style.css?v=6ded9c","manifest.webmanifest","domain.js?v=6ded9c","core.js?v=6ded9c","license.js?v=6ded9c","modules.js?v=6ded9c","views.js?v=6ded9c","risk.js?v=6ded9c","campaigns.js?v=6ded9c","sheets.js?v=6ded9c","ops.js?v=6ded9c","export.js?v=6ded9c","billing.js?v=6ded9c","status.js?v=6ded9c","approve.js?v=6ded9c","booking.js?v=6ded9c","search.js?v=6ded9c","reports.js?v=6ded9c","users.js?v=6ded9c","members.js?v=6ded9c","dues.js?v=6ded9c","rows.js?v=6ded9c","remind.js?v=6ded9c","branches.js?v=6ded9c","i18n.js?v=6ded9c","store.js?v=6ded9c","about.js?v=6ded9c","boot.js?v=6ded9c","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","status.html","store-publish.js?v=2","status.html","approve.html","book.html","store.html","qrcode.js?v=1"];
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
  if (url.pathname.indexOf('/app/workshop/') !== 0) return;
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
