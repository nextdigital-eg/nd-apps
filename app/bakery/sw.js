/* bakery — أوفلاين حقيقي. بيتبني أوتوماتيك مع كل نشر. */
var CACHE = 'bakery-plan1-e1-i1-w1';
var ASSETS = ["./","index.html","style.css?v=ccc928","manifest.webmanifest","domain.js?v=ccc928","core.js?v=c7i1","license.js?v=ccc928","modules.js?v=ccc928","views.js?v=ccc928","risk.js?v=ccc928","campaigns.js?v=ccc928","sheets.js?v=ccc928","ops.js?v=ccc928","export.js?v=ccc928","billing.js?v=ccc928","status.js?v=ccc928","approve.js?v=ccc928","booking.js?v=ccc928","search.js?v=ccc928","reports.js?v=ccc928","users.js?v=ccc928","members.js?v=ccc928","dues.js?v=ccc928","rows.js?v=ccc928","remind.js?v=ccc928","branches.js?v=ccc928","i18n.js?v=c7w1","store.js?v=ccc928","fnb.js?v=ccc928","sx.js?v=ccc928","about.js?v=ccc928","welcome.js?v=7fa8c4","plan.js?v=1","boot.js?v=ccc928","icon.svg","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","store-publish.js?v=2","approve.html","book.html","store.html"];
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
  if (url.pathname.indexOf('/app/bakery/') !== 0) return;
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
