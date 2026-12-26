/* workshop — أوفلاين حقيقي. بيتبني أوتوماتيك مع كل نشر. */
var CACHE = 'workshop-da71b1';
var ASSETS = ["./","index.html","style.css?v=da71b1","manifest.webmanifest","domain.js?v=da71b1","core.js?v=da71b1","license.js?v=da71b1","modules.js?v=da71b1","views.js?v=da71b1","risk.js?v=da71b1","campaigns.js?v=da71b1","sheets.js?v=da71b1","ops.js?v=da71b1","export.js?v=da71b1","billing.js?v=da71b1","status.js?v=da71b1","approve.js?v=da71b1","booking.js?v=da71b1","search.js?v=da71b1","reports.js?v=da71b1","users.js?v=da71b1","members.js?v=da71b1","dues.js?v=da71b1","rows.js?v=da71b1","remind.js?v=da71b1","branches.js?v=da71b1","i18n.js?v=da71b1","store.js?v=da71b1","boot.js?v=da71b1","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","status.html","store-publish.js?v=2","status.html","approve.html","book.html","store.html","qrcode.js?v=1"];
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
