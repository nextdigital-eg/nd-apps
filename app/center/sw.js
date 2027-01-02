/* center — أوفلاين حقيقي. بيتبني أوتوماتيك مع كل نشر. */
var CACHE = 'center-pro3-e1-i1-w1-w2-w3-w4-w5-w6-h1-h2-h3-dc1-dc2-lic1-sp2-m7-dn1-nm1-nm2-nm3-ph1-fx1-tf1-pk2-bk1-seq1-jb1-hl1-pk3-hl2-chip1-ed1-ed2-ed3-fd1-of1-of2-of3-fl1-sb1-tk-lk6-kf1-kf2-kf3-kf4-kf5-kf6-kf7-rx1-rx2-rx3-rx4-rx5-loy1-loy2-loy3-loy4-loy5-loy6-loy7-sx1-sx3-gym1-av1-br1-tbl1-tbl2-tbl3-vd1-vd2-ctr1-ctr2-ctr3-gp1-gp2-gp3-att2-i1';
var APP_ID = (function () { var p = self.location.pathname.split('/'); p.pop(); return p[p.length - 1] || ''; })();
var ASSETS = ["./","teacher.html","index.html","style.css?v=h6-i1","manifest.webmanifest","domain.js?v=d19-gp2-gp1-ctr1","../../prices.js?v=1","../../engine/core.js?v=e20-att2-gp3-gp1","license.js?v=lic4","../../engine/modules.js?v=maskb-vd2-vd1","views.js?v=v14-gp1-vd1-i1","../../engine/risk.js?v=e1","../../engine/campaigns.js?v=mask3","../../engine/sheets.js?v=e8-ph1","ops.js?v=dc1","../../engine/export.js?v=e11","../../engine/billing.js?v=ea","../../engine/status.js?v=e2","../../engine/approve.js?v=e2","../../engine/booking.js?v=e3","../../engine/search.js?v=e1","../../engine/reports.js?v=e11","../../engine/users.js?v=e3","../../engine/members.js?v=e6","dues.js?v=69c313","../../engine/rows.js?v=e1","../../engine/remind.js?v=e2","../../engine/branches.js?v=e3","i18n.js?v=dc1","../../engine/store.js?v=e7","sx.js?v=pro4-ctr2-ctr1","about.js?v=69c313-ctr3","../../engine/welcome.js?v=e5","boot.js?v=dc6-ctr3","center-app.js?v=69c313","center-ext.js?v=69c313","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","book.html","stmt.html","../../engine/store-publish.js?v=e7","approve.html","book.html","store.html"];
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
  var scopeRoot = new URL('./', self.location).pathname;
  if (url.pathname.indexOf(scopeRoot) !== 0) return;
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
