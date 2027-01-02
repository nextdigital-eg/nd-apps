/* zozo-kitchen — أوفلاين حقيقي. بيتبني أوتوماتيك مع كل نشر. */
var CACHE = 'zozo-kitchen-v8';
var APP_ID = (function () { var p = self.location.pathname.split('/'); p.pop(); return p[p.length - 1] || ''; })();
var ASSETS = ["./","index.html","order.html","style.css?v=h4","manifest.webmanifest","domain.js?v=z1","license.js?v=lic4","../../prices.js?v=1","../../engine/modules.js?v=maskb","../../engine/core.js?v=e20","../../engine/billing.js?v=ea","../../engine/reports.js?v=e11","../../engine/members.js?v=e6","../../engine/export.js?v=e11","../../engine/welcome.js?v=e5","../../engine/campaigns.js?v=mask3","../../engine/sheets.js?v=e8","../../engine/qrcode.js?v=e4","../../engine/booking.js?v=e3","../../engine/branches.js?v=e3","../../engine/users.js?v=e3","../../engine/status.js?v=e2","../../engine/approve.js?v=e2","../../engine/remind.js?v=e2","../../engine/rows.js?v=e1","../../engine/search.js?v=e1","../../engine/pack-food.js?v=fd1","views.js?v=z1","ops.js?v=w6","dues.js?v=edda3d","i18n.js?v=w5","about.js?v=edda3d","zozo.js?v=z2","boot.js?v=w5","icon.svg","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png"];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(ASSETS.map(function (u) {
      return fetch(u, { cache: 'reload' }).then(function (r) { if (r && r.ok) return c.put(u, r); }).catch(function () { });
    }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    /* كل تطبيق بيمسح كاشه هو بس — كاش تطبيق تاني على نفس الأوريجين مش بتاعه */
    return Promise.all(ks.filter(function (k) { return k !== CACHE && k.indexOf(APP_ID + '-') === 0; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('message', function (e) { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;
  var _base = new URL('./', self.location).pathname;
  var _eng = new URL('../../engine/', self.location).pathname;
  if (url.pathname.indexOf(_eng) === 0) {
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(function (hit) { return hit || fetch(req); }));
    return;
  }
  if (url.pathname.indexOf(_base) !== 0) return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(function (hit) {
    return hit || fetch(req).then(function (r) {
      try { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(req, cp); }); } catch (e2) { }
      return r;
    }).catch(function () { return caches.match('./index.html'); });
  }));
});
