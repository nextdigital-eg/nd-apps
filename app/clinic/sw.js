/* clinic — أوفلاين حقيقي. بيتبني أوتوماتيك مع كل نشر. */
var CACHE = 'clinic-ca9dd0';
var ASSETS = ["./","index.html","style.css?v=ca9dd0","manifest.webmanifest","domain.js?v=ca9dd0","core.js?v=ca9dd0","license.js?v=ca9dd0","modules.js?v=ca9dd0","views.js?v=ca9dd0","risk.js?v=ca9dd0","campaigns.js?v=ca9dd0","sheets.js?v=ca9dd0","ops.js?v=ca9dd0","export.js?v=ca9dd0","billing.js?v=ca9dd0","status.js?v=ca9dd0","approve.js?v=ca9dd0","booking.js?v=ca9dd0","search.js?v=ca9dd0","reports.js?v=ca9dd0","users.js?v=ca9dd0","members.js?v=ca9dd0","dues.js?v=ca9dd0","rows.js?v=ca9dd0","remind.js?v=ca9dd0","branches.js?v=ca9dd0","i18n.js?v=ca9dd0","store.js?v=ca9dd0","boot.js?v=ca9dd0","icon.svg","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","book.html","store-publish.js?v=2","approve.html","book.html","store.html","qrcode.js?v=1"];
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
