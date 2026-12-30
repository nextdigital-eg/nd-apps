/* restaurant — أوفلاين حقيقي. بيتبني أوتوماتيك مع كل نشر. */
var CACHE = 'restaurant-kitchen1-e1-i1-w1';
var ASSETS = ["./","index.html","style.css?v=438a1e","manifest.webmanifest","domain.js?v=438a1e","core.js?v=c7i1","license.js?v=438a1e","modules.js?v=438a1e","views.js?v=438a1e","risk.js?v=438a1e","campaigns.js?v=438a1e","sheets.js?v=438a1e","ops.js?v=438a1e","export.js?v=438a1e","billing.js?v=438a1e","status.js?v=438a1e","approve.js?v=438a1e","booking.js?v=438a1e","search.js?v=438a1e","reports.js?v=438a1e","users.js?v=438a1e","members.js?v=438a1e","dues.js?v=438a1e","rows.js?v=438a1e","remind.js?v=438a1e","branches.js?v=438a1e","i18n.js?v=c7w1","store.js?v=438a1e","fnb.js?v=438a1e","sx.js?v=438a1e","about.js?v=438a1e","welcome.js?v=7fa8c4","kitchen.js?v=1","boot.js?v=438a1e","icon.svg","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","store-publish.js?v=2","approve.html","book.html","store.html"];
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
  if (url.pathname.indexOf('/app/restaurant/') !== 0) return;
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
