/* clinic — أوفلاين حقيقي. بيتبني أوتوماتيك مع كل نشر. */
var CACHE = 'clinic-bac37c';
var ASSETS = ["./","index.html","style.css?v=bac37c","manifest.webmanifest","domain.js?v=bac37c","core.js?v=bac37c","license.js?v=bac37c","modules.js?v=bac37c","views.js?v=bac37c","risk.js?v=bac37c","campaigns.js?v=bac37c","sheets.js?v=bac37c","ops.js?v=bac37c","export.js?v=bac37c","billing.js?v=bac37c","status.js?v=bac37c","approve.js?v=bac37c","booking.js?v=bac37c","search.js?v=bac37c","reports.js?v=bac37c","users.js?v=bac37c","members.js?v=bac37c","dues.js?v=bac37c","rows.js?v=bac37c","remind.js?v=bac37c","branches.js?v=bac37c","i18n.js?v=bac37c","store.js?v=bac37c","boot.js?v=bac37c","icon.svg","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","book.html","store-publish.js?v=2","approve.html","book.html","store.html","qrcode.js?v=1"];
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
  if (url.pathname.indexOf('/app/clinic/') !== 0) return;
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
