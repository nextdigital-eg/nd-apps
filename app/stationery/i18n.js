/* ============================================================
   i18n.js — عربي/إنجليزي بجدول ترجمة واحد
   ------------------------------------------------------------
   أي نص مالوش ترجمة بيفضل عربي (أحسن من نص ناقص أو مربعات).
   الاتجاه بيتحول LTR في الإنجليزي، والمستندات المطبوعة تفضل بأرقام لاتينية.
   ============================================================ */
/* الزرار مايتعرضش غير لما الشاشة تبقى إنجليزي بالكامل — شاشة مخلوطة أسوأ من مفيش إنجليزي */
var I18N_READY = false;

var I18N_EN = {
  /* التابات والعناوين */
  'الرئيسية': 'Home', 'المزيد': 'More', 'التقارير': 'Reports', 'بيع': 'Sell', 'الحملات': 'Campaigns',
  'التقارير والتصدير': 'Reports & export', 'الحملات والواتساب': 'Campaigns & WhatsApp',
  /* أزرار عامة */
  'حفظ': 'Save', 'إلغاء': 'Cancel', 'إغلاق': 'Close', 'تم': 'Done', 'رجوع': 'Back', 'حذف': 'Delete',
  'تعديل': 'Edit', 'إضافة': 'Add', 'بحث': 'Search', 'طباعة': 'Print', 'تصدير': 'Export',
  'طباعة A4': 'Print A4', 'الكل': 'All', 'اعرض الباقي': 'Show more', 'جديد': 'New',
  /* الرئيسية */
  'مواعيد النهاردة': "Today's appointments", 'مفتوح': 'Open', 'آخر الحركة': 'Recent activity',
  'صيانة مستحقة': 'Maintenance due', 'تنبيهات': 'Alerts', 'إيراد': 'Revenue', 'مصروف': 'Expenses',
  'صافي': 'Net', 'عدد العمليات': 'Transactions', 'أعلى 5 عملاء': 'Top 5 customers',
  'أعلى 5 خدمات': 'Top 5 services', 'حركة الشهر': 'This month', 'حركة الأسبوع': 'This week',
  'مصروفات الفترة': 'Expenses', 'ملخص الشهر A4': 'Monthly summary (A4)',
  'ملخص الأسبوع A4': 'Weekly summary (A4)', 'ملخص اليوم A4': 'Daily summary (A4)',
  'النهاردة': 'Today', 'الأسبوع': 'Week', 'الشهر': 'Month',
  'الشهر السابق': 'Previous month', 'الشهر التالي': 'Next month',
  /* السجلات */
  'الحالة': 'Status', 'العميل': 'Customer', 'الموبايل': 'Phone', 'العنوان': 'Address',
  'الاسم': 'Name', 'التاريخ': 'Date', 'الميعاد': 'Time', 'الخدمة': 'Service', 'السعر': 'Price',
  'الإجمالي': 'Total', 'المدفوع': 'Paid', 'ملاحظات': 'Notes', 'الفرع': 'Branch',
  'مفيش نتايج': 'No results', 'دوّر': 'Search', 'الفرع:': 'Branch:',
  /* المزيد */
  'بيانات': 'Shop info', 'الحماية والنسخ': 'Backup & security', 'آخر حفظ': 'Last saved',
  'آخر نسخة احتياطية': 'Last backup', 'عن التطبيق': 'About', 'المستخدمين والصلاحيات': 'Users & roles',
  'الفروع': 'Branches', 'شكل التطبيق (لون وشعار ووضع ليلي)': 'Appearance (color, logo, dark mode)',
  'إعدادات الفاتورة (ضريبة وخصم وترقيم)': 'Invoice settings (tax, discount, numbering)',
  'نزّل نسخة': 'Download backup', 'استرجع نسخة': 'Restore backup', 'اللغة': 'Language',
  /* الحجز */
  'حجز أونلاين + كود QR': 'Online booking + QR', 'امسح كود العميل': 'Scan customer code',
  'الصق كود حجز': 'Paste booking code', 'اطبع الكود': 'Print code', 'انسخ اللينك': 'Copy link',
  /* شيتات */
  'تعديل': 'Edit', 'سجّل مصروف': 'Add expense', 'البيان': 'Description', 'المبلغ': 'Amount',
  'رسالة واتساب': 'WhatsApp message', 'كود حجز': 'Booking code', 'التنبيهات': 'Alerts',
  'حجز أونلاين': 'Online booking', 'شكل التطبيق': 'Appearance', 'بحث في كل حاجة': 'Search everything',
  'مين اللي بيفتح؟': 'Who is opening?', 'المستخدمين': 'Users', 'سجل العمليات': 'Activity log'
};
function langNow() { return ((DB.settings || {}).lang === 'en') ? 'en' : 'ar'; }
function t(ar) {
  if (langNow() !== 'en') return ar;
  return I18N_EN[ar] || ar;   /* أي نص مش مترجم يفضل عربي */
}
function tr(ar) { return t(ar); }
function applyLang() {
  if (typeof document === 'undefined') return;
  var en = langNow() === 'en';
  document.documentElement.setAttribute('lang', en ? 'en' : 'ar');
  document.documentElement.setAttribute('dir', en ? 'ltr' : 'rtl');
  document.body.classList.toggle('en', en);
}
function langSet(l) {
  DB.settings = DB.settings || {};
  DB.settings.lang = l === 'en' ? 'en' : 'ar';
  save({ quiet: true });
  applyLang();
  render();
}

/* ترجمة نصوص الواجهة بعد الرسم */
function translateDOM(root) {
  if (langNow() !== 'en' || typeof document === 'undefined') return;
  var el = root || document.body;
  if (!el) return;
  var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
  var nodes = [], n;
  while ((n = walker.nextNode())) nodes.push(n);
  nodes.forEach(function (node) {
    var raw = node.nodeValue;
    if (!raw) return;
    var key = raw.trim();
    if (!key || !I18N_EN[key]) return;
    var parent = node.parentElement;
    if (parent && (parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE' || parent.hasAttribute('data-no-tr'))) return;
    node.nodeValue = raw.replace(key, I18N_EN[key]);
  });
  var inputs = el.querySelectorAll('input[placeholder],textarea[placeholder]');
  for (var i = 0; i < inputs.length; i++) {
    var p2 = inputs[i].getAttribute('placeholder');
    if (p2 && I18N_EN[p2.trim()]) inputs[i].setAttribute('placeholder', I18N_EN[p2.trim()]);
  }
}
