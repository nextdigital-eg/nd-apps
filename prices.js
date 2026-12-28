/* مصدر الأسعار الوحيد — السعر بيتغيّر من هنا وبس.
   أي صفحة بتعرض سعر أو بتبعت سعر في رسالة واتساب لازم تقرا من هنا.
   الأسعار المعتمدة (التكليف المؤسسي، 28-12-2026): */
window.ND_PRICES = {"currency": "جنيه", "def": 750, "apps": {
  "nursery": 3500,
  "center": 199,
  "dental": 999,
  "workshop": 1200,
  "harfouta": 2500,
  "experts": 199,
  "cod": 950,
  "wajeb": 79
}};
window.ND_price = function (slug) {
  var p = window.ND_PRICES || {}, k = String(slug || '').trim();
  if (p.apps && Object.prototype.hasOwnProperty.call(p.apps, k)) return p.apps[k];
  return p.def;
};
window.ND_ar = function (n) {
  return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
};
