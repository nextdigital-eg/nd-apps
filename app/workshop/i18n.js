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
/* --- قاموس إضافي: واجهة المحرّك المشترك (٢٩ ديسمبر ٢٠٢٦) --- */
var I18N_MORE = {
  'إلغاء': 'Cancel',
  'إغلاق': 'Close',
  'تم': 'Done',
  'حفظ': 'Save',
  'حفظ الإعدادات': 'Save settings',
  'تعديل': 'Edit',
  'تعديل البيانات': 'Edit details',
  'حذف': 'Delete',
  'إضافة': 'Add',
  'جديد': 'New',
  'بحث': 'Search',
  'دوّر': 'Search',
  'تصدير': 'Export',
  'طباعة': 'Print',
  'انسخ': 'Copy',
  'انسخ اللينك': 'Copy link',
  'تفعيل': 'Activate',
  'التفعيل': 'Activation',
  'اعرض الباقي': 'Show more',
  'ابحث': 'Search',
  'تحديث الأرقام': 'Refresh figures',
  'رجوع': 'Back',
  'الكل': 'All',
  '+ جلسة': '+ Session',
  '+ مريض': '+ Patient',
  '+ موعد': '+ Appointment',
  'إضافة فرع': 'Add branch',
  'إضافة مستخدم': 'Add user',
  'اعمل نسخة احتياطية': 'Create backup',
  'تنزيل نسخة احتياطية': 'Download backup',
  'استرجاع نسخة': 'Restore backup',
  'ارفع شعار': 'Upload logo',
  'اطبع الكود': 'Print code',
  'امسح كود العميل': 'Scan customer code',
  'الصق كود حجز': 'Paste booking code',
  'انشر المتجر': 'Publish store',
  'افتح الطابور': 'Open queue',
  'تذكير المستحق': 'Payment reminder',
  'تحديث الأرقام ': 'Refresh figures',
  'ابدأ من الأول (مسح كل البيانات)': 'Start over (erase all data)',
  'غيّر وحدة أي صنف': 'Change item unit',
  'تنظيف جير': 'Clear cache',
  'الرئيسية': 'Home',
  'المزيد': 'More',
  'التقارير': 'Reports',
  'التقارير والتصدير': 'Reports & export',
  'الحملات': 'Campaigns',
  'الحملات والواتساب': 'Campaigns & WhatsApp',
  'البيانات': 'Data',
  'الحماية والنسخ': 'Backup & security',
  'المستخدمين والصلاحيات': 'Users & roles',
  'الفروع': 'Branches',
  'شكل التطبيق': 'Appearance',
  'شكل التطبيق (لون وشعار ووضع ليلي)': 'Appearance (color, logo, dark mode)',
  'إعدادات الفاتورة': 'Invoice settings',
  'إعدادات الفاتورة (ضريبة وخصم وترقيم)': 'Invoice settings (tax, discount, numbering)',
  'عن التطبيق': 'About',
  'التنبيهات': 'Alerts',
  'سجل العمليات': 'Activity log',
  'بحث في كل حاجة': 'Search everything',
  'حجز أونلاين': 'Online booking',
  'حجز أونلاين + كود QR': 'Online booking + QR code',
  'التطبيق ده بيعمل إيه': 'What this app does',
  'الجديد في التحديث': 'What is new',
  'مزايا شغالة على الجهاز': 'Features running on this device',
  'البيانات على جهازك': 'Your data on this device',
  'من نكست ديجيتال': 'By Next Digital',
  'بيانات تجريبية': 'Demo data',
  'ابدأ ببياناتك': 'Start with your data',
  'لمين:': 'For:',
  'أقسام الشغل': 'Work areas',
  'التجربة': 'Trial',
  'تجربة': 'Trial',
  'مجانًا': 'Free',
  'باقي من التجربة': 'Trial remaining',
  'اطلب النسخة الكاملة': 'Get the full version',
  'اطلب كود التفعيل على واتساب': 'Request activation code on WhatsApp',
  'إدخال كود التفعيل': 'Enter activation code',
  'كود التفعيل': 'Activation code',
  'كود جهازك': 'Your device code',
  'مش عندك كود؟ كلّمنا على واتساب': 'No code? Message us on WhatsApp',
  'لو طلبت كود تفعيل، ابعتهوملنا مع كود الجهاز ده.': 'If you requested a code, send it to us with this device code.',
  'اسم الفرع': 'Branch name',
  'اسم المستخدم الجديد': 'New user name',
  'الرقم السري': 'PIN',
  'الدور': 'Role',
  'المالك': 'Owner',
  'بادئة الرقم': 'Number prefix',
  'عدد أرقام الرقم': 'Number length',
  'الرقم الجاي:': 'Next number:',
  'الكود': 'Code',
  'الشعار': 'Logo',
  'اللون والشعار بيظهروا في كل الشاشات وفي الطباعة.': 'Color and logo appear on every screen and in print.',
  'لون المحل': 'Brand color',
  'ليلي': 'Dark',
  'نهاري': 'Light',
  'تشغيل الفروع': 'Enable branches',
  'تشغيل المستخدمين': 'Enable users',
  'تشغيل قفل الشاشة': 'Enable screen lock',
  'قفل الشاشة': 'Screen lock',
  'اختياري: لو عندك أكتر من فرع، كل سجل بياخد فرع، وكل قايمة وتقرير بيتفلتر بالفرع.': 'Optional: with more than one branch, every record takes a branch and every list and report filters by it.',
  'اختياري: لو شغّال، كل واحد بيدخل باسمه ورقمه السري، وكل عملية بتتسجل باسمه.': 'Optional: when on, each user signs in with their name and PIN and every action is logged under their name.',
  'النسخة ملف على جهازك — خزّنها في مكان آمن. مفيش مزامنة بين الأجهزة.': 'The backup is a file on your device — keep it somewhere safe. Devices are not synced.',
  'التطبيق شغال على جهازك من غير إنترنت. بياناتك مش بتطلع لأي سيرفر.': 'The app runs on your device without internet. Your data never leaves it.',
  'ضريبة القيمة المضافة': 'VAT',
  'الخصم': 'Discount',
  'قيمة الخصم': 'Discount value',
  'آخر الحركة': 'Recent activity',
  'آخر حفظ': 'Last saved',
  'آخر نسخة احتياطية': 'Last backup',
  'لسه ماعملتش نسخة': 'No backup yet',
  'إجمالي السجلات': 'Total records',
  'إجمالي القيمة': 'Total value',
  'إجمالي الإيراد': 'Total revenue',
  'مبيعات': 'Sales',
  'عدد البنود': 'Line count',
  'عدد الحالات': 'Cases',
  'أعلى الحالات قيمة': 'Highest-value cases',
  'أعلى بند': 'Top line',
  'أعلى حالة': 'Top case',
  'أعلى سعر': 'Highest price',
  'أقل سعر': 'Lowest price',
  'أعلى البنود صرفًا': 'Most-used items',
  'الحالات وقيمتها': 'Cases and their value',
  'متوسط الحالة': 'Average case value',
  'متوسط السعر': 'Average price',
  'نسبتهم من الإيراد': 'Share of revenue',
  'تركيز الإيراد': 'Revenue concentration',
  'الإيراد مركّز في كام حالة — خد بالك.': 'Revenue is concentrated in few cases — worth a look.',
  'حالات قديمة محتاجة متابعة': 'Old cases to follow up',
  'حالات محتاجة متابعة': 'Cases to follow up',
  'شرائح قيمة الحالة': 'Case value bands',
  'المواعيد: حضور وغياب': 'Appointments: attendance',
  'المواعيد: حضور وغياب ونسبة الغياب': 'Appointments: attendance and no-show rate',
  'نسبة الغياب': 'No-show rate',
  'قيمة المفتوح': 'Open value',
  'من بيانات التطبيق': 'From app data',
  'ملف لكل مريض': 'A file per patient',
  'الأسعار والتغطية': 'Prices and coverage',
  'كل البيانات Excel': 'All data (Excel)',
  'CSV للعملاء': 'Customers (CSV)',
  'تقرير PDF': 'PDF report',
  'الحالة': 'Status',
  'مفتوح': 'Open',
  'مفتوحة': 'Open',
  'محجوز': 'Reserved',
  'مؤكد': 'Confirmed',
  'منتظم': 'Regular',
  'متوقف': 'Stopped',
  'شغال': 'Active',
  'جاهز للاستلام': 'Ready for pickup',
  'حضر / خلص': 'Attended / done',
  'غاب / ملغي': 'No-show / cancelled',
  'مستنيين الدور': 'Waiting',
  'الوضع': 'Mode',
  'الميعاد': 'Time',
  'التاريخ': 'Date',
  'النهاردة': 'Today',
  'الأسبوع': 'Week',
  'الشهر': 'Month',
  'الشهر السابق': 'Previous month',
  'الشهر التالي': 'Next month',
  'الاسم': 'Name',
  'الموبايل': 'Mobile',
  'العنوان': 'Address',
  'السعر': 'Price',
  'الكمية': 'Qty',
  'العربون': 'Deposit',
  'السن': 'Age',
  'الخدمة': 'Service',
  'ملاحظات': 'Notes',
  'القيمة': 'Value',
  'الإجراء': 'Procedure',
  'الإجراءات': 'Procedures',
  'المريض': 'Patient',
  'المرضى': 'Patients',
  'المريض والإجراء': 'Patient and procedure',
  'المواعيد': 'Appointments',
  'الجلسة': 'Session',
  'جلسات العلاج': 'Treatment sessions',
  'دفعات': 'Payments',
  'الفرع': 'Branch',
  'مفيش رقم': 'No number',
  'مالك · بدون رقم': 'Owner · no number',
  'مفيش شعار': 'No logo',
  'مفيش فروع لسه.': 'No branches yet.',
  'الحالات': 'Cases',
  'المستخدمين': 'Users',
  'اسم · موبايل · رقم · خدمة': 'Name · mobile · number · service',
  'اسم الموظف': 'Staff name',
  'فرع سموحة': 'Sohag branch',
  'اكتب حرفين على الأقل.': 'Type at least two letters.',
  'مفيش نتايج': 'No results',
  'قايمة الإجراءات والأسعار': 'Procedures and prices',
  'الإجراءات في المتجر': 'Procedures in the store',
  'المتجر على واتساب': 'Store on WhatsApp',
  'متجر على واتساب': 'Store on WhatsApp',
  'مواعيد النهاردة': 'Today\'s appointments',
  'مواعيد بحالتها': 'Appointments by status',
  'موعد · النهاردة': 'Appointment · today',
  'حساب الكشف والتحصيل': 'Visit and collection totals',
  'طابور العيادة النهاردة': 'Clinic queue today',
  'عدد الحالات وقيمتها ومتوسطها': 'Cases, value and average',
  'مسار الطلبات وقيمة المفتوح': 'Order pipeline and open value',
  'رقم الطلبات': 'Order count',
  'آخر زيارة': 'Last visit',
  'أسعار النهاردة': 'Today\'s prices',
  'من': 'from',
  'في': 'in',
  'سجل': 'record',
  'مطابق': 'matched',
  'إجراء': 'procedure',
  'شهر': 'month',
  'يوم': 'day'
};
for (var _i18k in I18N_MORE) { if (!I18N_EN[_i18k]) I18N_EN[_i18k] = I18N_MORE[_i18k]; }

/* --- اسم ووصف التطبيق بالإنجليزي --- */
var I18N_APP = {
  'ورشة برو': 'Workshop Pro',
  'ورشة برو — أوامر شغل، حساب قطع الغيار والعمالة، لينك حالة للعميل، وإيصال. يشتغل من غير نت.': 'Workshop Pro — Work orders, parts and labour, customer status link and receipts. Works offline.',
  'أوامر شغل، حساب قطع الغيار والعمالة، لينك حالة للعميل، وإيصال. يشتغل من غير نت.': 'Work orders, parts and labour, customer status link and receipts. Works offline.'
};
for (var _i18a in I18N_APP) { I18N_EN[_i18a] = I18N_APP[_i18a]; }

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
