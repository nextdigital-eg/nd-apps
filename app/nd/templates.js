/* ===== قوالب المجال =====
   نفس النظام، وكل نشاط بيفتحه باسمه ومصطلحاته. القالب بيتغيّر من ?tpl=<key>
   أو من زرار «قالب المجال» في شاشة المزيد. */
(function () {
  var T = {
    cafe: {
      name: 'كافيه برو', sub: 'أوردرات وطاولات ومخزون وشحن وتحصيل',
      brand: '#7c2d12', brandDark: '#5c2109', brandSoft: '#ffedd5',
      items: ['الأصناف', 'صنف'], orders: 'الأوردرات', shipments: 'الشحن والتحصيل',
      returns: 'المرتجعات', kds: 'شاشة البار'
    },
    pharmacy: {
      name: 'صيدلية برو', sub: 'أوردرات ووصفات ومخزون وشحن وتحصيل',
      brand: '#0f766e', brandDark: '#0b5a54', brandSoft: '#ccfbf1',
      items: ['الأدوية والأصناف', 'صنف'], orders: 'أوردرات العملاء', shipments: 'الشحن والتحصيل',
      returns: 'المرتجعات', kds: 'شاشة الصرف'
    },
    workshop: {
      name: 'ورشة برو', sub: 'أوردرات تصنيع وقطع ومخزون وشحن وتحصيل',
      brand: '#1d4ed8', brandDark: '#1e3a8a', brandSoft: '#dbeafe',
      items: ['القطع والأصناف', 'قطعة'], orders: 'أوردرات الورشة', shipments: 'الشحن والتحصيل',
      returns: 'المرتجعات', kds: 'شاشة التنفيذ'
    },
    shop: {
      name: 'متجر برو', sub: 'أوردرات ومخزون وشحن وتحصيل ومرتجعات',
      brand: '#7c3aed', brandDark: '#5b21b6', brandSoft: '#ede9fe',
      items: ['المنتجات', 'منتج'], orders: 'الأوردرات', shipments: 'الشحن والتحصيل',
      returns: 'المرتجعات', kds: 'شاشة التجهيز'
    }
  };
  var q = new URLSearchParams(location.search);
  var key = String(q.get('tpl') || '').toLowerCase();
  var t = T[key];
  var D = window.DOMAIN;
  if (t) {
    D.name = t.name;
    D.sub = t.sub;
    D.brand = t.brand; D.brandDark = t.brandDark; D.brandSoft = t.brandSoft;
    D.record = D.record || {};
    D.record.label = t.items[0];
    D.record.one = t.items[1];
    (D.mods || []).forEach(function (m) {
      if (m.k === 'orders') m.label = t.orders;
      if (m.k === 'shipments') m.label = t.shipments;
      if (m.k === 'returns') m.label = t.returns;
    });
    if (D.fnb) { D.fnb.kdsLabel = t.kds; D.fnb.short = t.orders; D.fnb.label = t.orders; }
  }
  window.TPL_KEY = t ? key : '';
  window.appMoreButtons = function () {
    var base = location.pathname;
    var demo = /demo=1/.test(location.search) ? '&demo=1' : '';
    var out = '<div class="btn-row mt8" style="flex-wrap:wrap">';
    Object.keys(T).forEach(function (k) {
      out += '<a class="btn sm' + (k === window.TPL_KEY ? ' primary' : '') + '" href="' + base + '?tpl=' + k + demo + '">' + T[k].name + '</a>';
    });
    out += '</div><div class="hintline mt8">قالب المجال: نفس النظام، وبس الاسم والمصطلحات بتتغير.</div>';
    return out;
  };
})();
