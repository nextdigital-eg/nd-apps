/* ===== تصاميم شهادات المراحل — مكان واحد للتبديل =====
   التصميم بيتغيّر من هنا فقط (أو من ?design=dN في اللينك).
   التصاميم النهائية (١٠) عند وكيل التصميم: بتتحط هنا كـ css + خلفية،
   والتصميم الافتراضي "pending" محايد ومكتوب عليه إن التصميم لسه بيتحدد.
*/
window.CERT_DEFAULT = "pending";
window.CERT_DESIGNS = {
  pending: {
    name: "تصميم مؤقت (لسه بيتحدد)",
    note: "التصميم النهائي بيتحدد من إعدادات المركز — دي نسخة محايدة للمراجعة بس.",
    css: "border:2px dashed #c9d3db;background:#fff",
    gold: "#0B6B4F"
  },
  d1: { name: "تصميم ١ — كلاسيك أخضر", css: "border:10px solid #0B6B4F;background:#fff", gold: "#0B6B4F", slot: true },
  d2: { name: "تصميم ٢ — إطار ذهبي", css: "border:10px solid #C8A24A;background:#fffdf6", gold: "#A67C1A", slot: true },
  d3: { name: "تصميم ٣ — أزرق ملكي", css: "border:10px solid #1D4E89;background:#fff", gold: "#1D4E89", slot: true },
  d4: { name: "تصميم ٤ — زخرفة إسلامية", css: "border:10px double #0B6B4F;background:#fbfdfc", gold: "#0B6B4F", slot: true },
  d5: { name: "تصميم ٥ — بسيط حديث", css: "border:2px solid #0f172a;background:#fff", gold: "#0f172a", slot: true },
  d6: { name: "تصميم ٦ — أخضر فاتح", css: "border:10px solid #2E9E7B;background:#f6fdfa", gold: "#1d7a5e", slot: true },
  d7: { name: "تصميم ٧ — عنابي", css: "border:10px solid #7B2D3B;background:#fffafa", gold: "#7B2D3B", slot: true },
  d8: { name: "تصميم ٨ — إطار مزدوج ذهبي", css: "border:8px double #C8A24A;background:#fffdf7", gold: "#A67C1A", slot: true },
  d9: { name: "تصميم ٩ — بنفسجي هادئ", css: "border:10px solid #4B3F8F;background:#fbfaff", gold: "#4B3F8F", slot: true },
  d10: { name: "تصميم ١٠ — أسود وأبيض", css: "border:10px solid #111;background:#fff", gold: "#111", slot: true }
};
window.certDesign = function () {
  var q = new URLSearchParams(location.search);
  var d = (q.get("design") || window.CERT_DEFAULT).trim();
  return window.CERT_DESIGNS[d] ? d : window.CERT_DEFAULT;
};
