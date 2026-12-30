/* cafe — أوفلاين حقيقي. بيتبني أوتوماتيك مع كل نشر. */
var CACHE = 'nd-nd0009-e1-i1-w1';
var ASSETS = ["./","index.html","style.css?v=nd0009","manifest.webmanifest","templates.js?v=nd0009","domain.js?v=nd0009","core.js?v=c7i1","license.js?v=nd0009","modules.js?v=nd0009","views.js?v=nd0009","risk.js?v=nd0009","campaigns.js?v=nd0009","sheets.js?v=nd0009","ops.js?v=nd0009","export.js?v=nd0009","billing.js?v=nd0009","status.js?v=nd0009","approve.js?v=nd0009","booking.js?v=nd0009","search.js?v=nd0009","reports.js?v=nd0009","users.js?v=nd0009","members.js?v=nd0009","dues.js?v=nd0009","rows.js?v=nd0009","remind.js?v=nd0009","branches.js?v=nd0009","i18n.js?v=c7w1","store.js?v=nd0009","sx.js?v=faa099","fnb.js?v=nd0009","collect.js?v=nd0009","welcome.js?v=7fa8c4","boot.js?v=nd0009","icon.svg","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","store-publish.js?v=2","approve.html","book.html","store.html"];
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
  if (url.pathname.indexOf('/app/nd/') !== 0) return;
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
