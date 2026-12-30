/* مصدر الأسعار الوحيد — السعر بيتغيّر من هنا وبس.
   أي صفحة بتعرض سعر أو بتبعت سعر في رسالة واتساب لازم تقرا من هنا.
   مجموعتين منفصلتين (قرار 30-12-2026):
     apps      = الـ٦٧ تطبيق العام — كلهم 750 جنيه، مرة واحدة.
     platforms = المنصات المتخصصة — أسعارها المعتمدة، ودي منتجات تانية مش تطبيق عام. */
window.ND_PRICES = {
  "currency": "جنيه",
  "def": 750,
  "apps": {},
  "platforms": {
    "nursery": 3500,
    "dental": 999,
    "workshop": 1200,
    "center": 199,
    "harfouta": 2500,
    "experts": 199,
    "cod": 950,
    "wajeb": 79
  }
};
window.ND_price = function (slug) {
  var p = window.ND_PRICES || {}, k = String(slug || '').trim();
  if (p.apps && Object.prototype.hasOwnProperty.call(p.apps, k)) return p.apps[k];
  if (p.platforms && Object.prototype.hasOwnProperty.call(p.platforms, k)) return p.platforms[k];
  return p.def;
};
window.ND_plat = function (slug) {
  var p = window.ND_PRICES || {}, k = String(slug || '').trim();
  if (p.platforms && Object.prototype.hasOwnProperty.call(p.platforms, k)) return p.platforms[k];
  return null;
};
window.ND_ar = function (n) {
  return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
};
