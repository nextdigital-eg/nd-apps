/* ===== إعدادات المراكز (white-label) =====
   كل مركز بيتحدد بـ ?center=slug من غير أي تعديل في الكود.
   المركز الافتراضي: dawlat-altilawa
*/
window.CENTERS = {
  "dawlat-altilawa": {
    slug: "dawlat-altilawa",
    name: "دولة التلاوة",
    short: "دولة التلاوة",
    letter: "د",
    tagline: "تحفيظ القرآن الكريم ومراجعته",
    brand: "#0B6B4F",
    brandDark: "#075239",
    phone: "01064812440",
    whatsapp: "201064812440",
    person: "أستاذة إيمان",
    address: "صلاح الدين، ش زيد بن ثابت متفرع من ش عمار بن ياسر، منزل ١١",
    verifyKey: "dt-2026-dawlat-tilawa",
    package: "الباقة السنوية — نسخة المركز باسمه وشعاره ولينكه"
  },
  "nour-demo": {
    slug: "nour-demo",
    name: "مركز النور",
    short: "مركز النور",
    letter: "ن",
    tagline: "نسخة تجريبية لإثبات الـwhite-label",
    brand: "#1D4E89",
    brandDark: "#123A68",
    phone: "01000000000",
    whatsapp: "201000000000",
    person: "أستاذ محمد",
    address: "سموحة — الإسكندرية",
    verifyKey: "nour-2026-demo",
    package: "الباقة السنوية — نسخة المركز باسمه وشعاره ولينكه"
  }
};
window.centerSlug = function () {
  var q = new URLSearchParams(location.search);
  var s = (q.get("center") || "").trim();
  return window.CENTERS[s] ? s : "dawlat-altilawa";
};
window.CENTER = function () { return window.CENTERS[window.centerSlug()]; };
