/* cafe — أوفلاين حقيقي. بيتبني أوتوماتيك مع كل نشر. */
var CACHE = 'cafe-bill1-e1-i1-w1-w2-w3-w4-w5-w6-w7-w8-w6-h1-h2-h3-eng9-sp2-off1-w11-dn1-nm1-nm2-nm3-ph1-tf1-pk2-bk1-seq1-jb1-hl1-pk3-hl2-chip1-ed1-fd1-of1-of2-of3-fl1-sb1-tk-lk6-kf1-kf2-kf3-kf4-kf5-kf6-kf7-rx1-rx2-rx3-rx4-rx5-loy1-loy2-loy3-loy4-loy5-loy6-loy7-sx1-sx3-gym1-av1-br1-tbl1-tbl2-tbl3-vd1-vd2-att2-hero2-img1-img2-img3-i1-img1';
var APP_ID = (function () { var p = self.location.pathname.split('/'); p.pop(); return p[p.length - 1] || ''; })();
var ASSETS = ["./","index.html","img/turkish.webp","img/espresso.webp","img/cappuccino.webp","img/latte.webp","img/minttea.webp","img/mango.webp","img/croissant.webp","img/cheesecake.webp","img/sandwich.webp","img/water.webp","img/choc_cake.webp","style.css?v=h4-img1-hero2-i1","manifest.webmanifest","domain.js?v=d19-img3-img1-hero2-img1","license.js?v=lic4","../../prices.js?v=1","../../engine/modules.js?v=maskb-img2-img1-vd2-vd1","../../engine/core.js?v=e20-hero2-att2-img1","../../engine/risk.js?v=e1","../../engine/billing.js?v=ea","../../engine/store-publish.js?v=e7","../../engine/store.js?v=e7","../../engine/reports.js?v=e11","../../engine/members.js?v=e6","../../engine/export.js?v=e11","../../engine/welcome.js?v=e5","../../engine/campaigns.js?v=mask3","../../engine/sheets.js?v=e8-ph1","../../engine/qrcode.js?v=e4","../../engine/booking.js?v=e3","../../engine/branches.js?v=e3","../../engine/users.js?v=e3","../../engine/status.js?v=e2","../../engine/approve.js?v=e2","../../engine/remind.js?v=e2","../../engine/rows.js?v=e1","../../engine/search.js?v=e1","views.js?v=v14-hero2-vd1-i1","ops.js?v=w6","dues.js?v=edda3d","i18n.js?v=w5","sx.js?v=edda3d","fnb.js?v=w12","about.js?v=edda3d","bill.js?v=1","items.js?v=5","boot.js?v=w7","icon.svg","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","approve.html","book.html","store.html"];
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
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(function (hit) { return hit || fetch(req).then(function (r) { return r; }); }));
    return;
  }
  if (url.pathname.indexOf(_base) !== 0) return;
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

