/* مصدر الأسعار الوحيد — السعر بيتغيّر من هنا وبس.
   أي صفحة بتعرض سعر أو بتبعت سعر في رسالة واتساب لازم تقرا من هنا.
   القرار النهائي (٢ يناير ٢٠٢٧): ٣٥٠ جنيه لكل تطبيق، مرة واحدة، مفيش اشتراك شهري.
   (السعر القديم اتشال — ٣٥٠ هو السعر المعتمد.)
   لو احتاجنا سعر مختلف لتطبيق معيّن، بيتكتب هنا وبس — مش في صفحة. */
window.ND_PRICES = {"currency": "جنيه", "def": 350, "apps": {"zozo-kitchen": 1500}};
window.ND_price = function (slug) {
  var p = window.ND_PRICES || {}, k = String(slug || '').trim();
  if (p.apps && Object.prototype.hasOwnProperty.call(p.apps, k)) return p.apps[k];
  return p.def;
};
/* منتج منيو المطاعم (زوزو كيتشن) — السعر المعتمد ٢ يناير ٢٠٢٧:
   ١٥٠٠ مرة واحدة + ٥٠٠ تجديد سنوي، أو ١٩٩ شهري بدون تأسيس. السعر القديم اتشال خلاص. */
window.ND_MENU = { once: 1500, year: 500, month: 199 };
window.ND_ar = function (n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

/* باقات المتاجر — القرار النهائي (٢ يناير ٢٠٢٧). رقم واحد هنا وبس. */
window.ND_STORES = [
  {
    k: 'products',
    name: 'متجر المستحضرات',
    one: 'مرة واحدة',
    total: 599,
    lines: ['كتالوج منتجات بصور وأسعار', 'سلة وطلب على واتساب المحل', 'شغال على الموبايل', 'بدون أدوية وبدون روشتات'],
    note: 'دفعة واحدة — مفيش اشتراك.'
  },
  {
    k: 'pharmacy',
    name: 'متجر الصيدلية',
    one: 'في السنة',
    total: 1800,
    alt: { setup: 350, month: 149 },
    lines: ['كتالوج أدوية بدون روشتة من قايمة هيئة الدواء', 'رفع الروشتة للصيدلي', 'تحديث الأسعار والتوافر', 'تنويه واضح: الصرف من صيدلية مرخصة'],
    note: 'الكتالوج بيتحدّث معاك طول السنة — الأسعار والتوافر.'
  },
  {
    k: 'full',
    name: 'المحل الكامل',
    one: 'في السنة',
    total: 4900,
    lines: ['كاشير ومخزون وتقارير', 'متجر أونلاين على نفس البيانات', 'مستخدمين وصلاحيات', 'متابعة وتحديث'],
    note: 'المحل كله في نظام واحد — مش كاشير لوحده.'
  }
];
window.ND_store = function (k) {
  var a = window.ND_STORES || [];
  for (var i = 0; i < a.length; i++) if (a[i].k === k) return a[i];
  return null;
};


/* ===== التطبيق على الصفحة: رقم واحد في الملف ده وبس =====
   أي صفحة فيها data-nd-price بتاخد السعر من هنا، وأي رابط واتساب
   فيه سعر محفور بيتصلح من هنا كمان — مش من الصفحة. */
window.ND_WA_NUMBER = '201041665487';
window.ND_apply = function (root) {
  root = root || document;
  var i, els = root.querySelectorAll('[data-nd-price]');
  for (i = 0; i < els.length; i++) {
    var el = els[i];
    el.textContent = ND_ar(ND_price(el.getAttribute('data-nd-price') || ''));
  }
  var menus = root.querySelectorAll('[data-nd-menu]');
  for (i = 0; i < menus.length; i++) {
    var mk = menus[i].getAttribute('data-nd-menu') || '';
    if (window.ND_MENU && ND_MENU[mk] != null) menus[i].textContent = ND_ar(ND_MENU[mk]);
  }
  var links = root.querySelectorAll('a[href*="wa.me/' + ND_WA_NUMBER + '"]');
  for (i = 0; i < links.length; i++) {
    var a = links[i], href = a.getAttribute('href') || '';
    var slug = a.getAttribute('data-nd-wa-slug') || a.getAttribute('data-nd-price') || '';
    var clean = a.getAttribute('data-nd-wa-msg');
    if (clean == null) {
      var qi = href.indexOf('text=');
      if (qi < 0) continue;
      var raw = href.slice(qi + 5).replace(/%%/g, '%'), txt = raw;
      try { txt = decodeURIComponent(raw); } catch (e) { }
      clean = txt.replace(/\s*[\u2014\u2013-]?\s*[\d\u0660-\u0669]+\s*\u062c\u0646\u064a\u0647\s*$/, '').replace(/\s+$/, '');
      if (clean === txt) continue;
    }
    a.setAttribute('href', 'https://wa.me/' + ND_WA_NUMBER + '?text=' +
      encodeURIComponent(clean + ' \u2014 ' + ND_ar(ND_price(slug)) + ' \u062c\u0646\u064a\u0647'));
  }
};
try {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { try { ND_apply(); } catch (e) { } });
  else ND_apply();
} catch (e) { }
