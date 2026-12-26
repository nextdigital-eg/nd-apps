/* ===== قوالب المجال =====
   نفس النظام، وكل نشاط بيفتحه باسمه ومصطلحاته. القالب بيتغيّر من ?tpl=<key>
   أو من زرار «قالب المجال» في شاشة المزيد. */
(function () {
  var T = {
    cafe: {
      name: 'كافيه برو', sub: 'أوردرات · مخزون · شحن وتحصيل · مرتجعات',
      brand: '#7c2d12', brandDark: '#5c2109', brandSoft: '#ffedd5',
      items: ['الأصناف', 'صنف'], ordersTab: 'الأوردرات',
      terms: {
        newOrder: 'طلب تيك أواي', waste: 'سجّل هالك', wasteTitle: 'سجّل هالك',
        kdsBtn: 'شاشة البار', recipesBtn: 'وصفات الأصناف وتكلفتها',
        bill: 'فاتورة', openBills: 'طلبات مفتوحة', send: 'ابعت للبار'
      }
    },
    pharmacy: {
      name: 'صيدلية برو', sub: 'أوردرات · روشتات · مخزون · شحن وتحصيل',
      brand: '#0f766e', brandDark: '#0b5a54', brandSoft: '#ccfbf1',
      items: ['الأدوية والأصناف', 'صنف'], ordersTab: 'أوردرات',
      terms: {
        newOrder: 'أوردر عميل', waste: 'تالف ومنتهي الصلاحية', wasteTitle: 'تالف أو منتهي',
        kdsBtn: 'شاشة الصرف', recipesBtn: 'تكلفة الأصناف',
        bill: 'أوردر', openBills: 'أوردرات مفتوحة', send: 'ابعت للصرف'
      }
    },
    workshop: {
      name: 'ورشة برو', sub: 'أوامر شغل · قطع غيار · مخزون · شحن وتحصيل',
      brand: '#1d4ed8', brandDark: '#1e3a8a', brandSoft: '#dbeafe',
      items: ['قطع الغيار والأصناف', 'قطعة'], ordersTab: 'أوامر الشغل',
      terms: {
        newOrder: 'أمر شغل جديد', waste: 'سجّل تالف', wasteTitle: 'تالف',
        kdsBtn: 'شاشة التنفيذ', recipesBtn: 'تكلفة أمر الشغل',
        bill: 'أمر شغل', openBills: 'أوامر شغل مفتوحة', send: 'ابعت للتنفيذ'
      }
    },
    shop: {
      name: 'متجر برو', sub: 'أوردرات · منتجات · شحن وتحصيل · مرتجعات',
      brand: '#7c3aed', brandDark: '#5b21b6', brandSoft: '#ede9fe',
      items: ['المنتجات', 'منتج'], ordersTab: 'الأوردرات',
      terms: {
        newOrder: 'أوردر جديد', waste: 'سجّل تالف', wasteTitle: 'تالف',
        kdsBtn: 'شاشة التجهيز', recipesBtn: 'تكلفة المنتجات',
        bill: 'أوردر', openBills: 'أوردرات مفتوحة', send: 'ابعت للتجهيز'
      }
    }
  };
  var q = new URLSearchParams(location.search);
  var key = String(q.get('tpl') || '').toLowerCase();
  var t = T[key];
  var D = window.DOMAIN;
  if (t) {
    D.name = t.name; D.sub = t.sub;
    D.brand = t.brand; D.brandDark = t.brandDark; D.brandSoft = t.brandSoft;
    D.record = D.record || {};
    D.record.label = t.items[0];
    D.record.one = t.items[1];
    (D.mods || []).forEach(function (m) {
      if (m.k === 'raw') m.label = (key === 'pharmacy' ? 'مخزون الرفوف' : key === 'workshop' ? 'قطع الغيار' : 'الخامات');
    });
    if (D.fnb) {
      D.fnb.short = t.ordersTab;
      D.fnb.label = t.ordersTab;
      D.fnb.kdsLabel = t.terms.kdsBtn;
      var tm = t.terms;
      tm.takeaway = tm.takeaway || (key === 'pharmacy' ? 'أوردر' : key === 'workshop' ? 'أمر شغل' : 'أوردر');
      tm.openStat = tm.openBills;
      tm.openTotal = 'إجمالي المفتوح';
      tm.inPrep = (key === 'pharmacy' ? 'في الصرف' : key === 'workshop' ? 'في التنفيذ' : 'في التحضير');
      tm.items = t.items[0];
      D.fnb.terms = tm;
      D.fnb.features = [
        t.terms.newOrder + ' يتفتح، يتزود على مراحل، ويتقفل بيع',
        t.terms.kdsBtn + ': تذكرة لكل طلب — جديد ← بيتحضر ← جاهز',
        'الشحن والتحصيل: شركة الشحن والمطلوب تحصيله وحالته',
        'المرتجعات بسبب وحالة، وترجع للمخزون',
        'مخزون وخامات بتتخصم مع كل بيع + ' + t.terms.waste,
        'عملاء وحملات وتقارير من نفس البيانات'
      ];
    }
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
