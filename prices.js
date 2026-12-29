/* مصدر الأسعار الوحيد — السعر بيتغيّر من هنا وبس.
   أي صفحة بتعرض سعر أو بتبعت سعر في رسالة واتساب لازم تقرا من هنا.
   القرار النهائي (30-12-2026): ٧٥٠ جنيه لكل تطبيق، مفيش اشتراك شهري.
   لو احتاجنا سعر مختلف لتطبيق معيّن، بيتكتب هنا وبس — مش في صفحة. */
window.ND_PRICES = {"currency": "جنيه", "def": 750, "apps": {}};
window.ND_price = function (slug) {
  var p = window.ND_PRICES || {}, k = String(slug || '').trim();
  if (p.apps && Object.prototype.hasOwnProperty.call(p.apps, k)) return p.apps[k];
  return p.def;
};
window.ND_ar = function (n) {
  return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
};
