/* i18n.js — نصوص نسخة المكان (سنتر/حضانة) بالعربي والإنجليزي.
   كل صفحة بتحمّل الملف ده الأول، وبعده store.js وapp.js. */
(function () {
  var AR = {
    home: 'الرئيسية', groups: 'المجموعات', teachers: 'المدرسين', bookings: 'حجوزاتي', more: 'المزيد',
    book: 'احجز', booked: 'محجوز', cancel: 'إلغاء الحجز', confirm: 'تأكيد الحجز', close: 'إغلاق',
    groups_avail: 'المجموعات المتاحة', teachers_team: 'فريق المدرسين', my_bookings: 'حجوزاتي',
    no_bookings: 'لسه مفيش حجوزات — اختار مجموعة واحجز مكانك.',
    name: 'الاسم', phone: 'الموبايل', child: 'اسم الطفل (اختياري)', notes: 'ملاحظات',
    save: 'حفظ', saved: 'اتحفظ', required: 'اكتب الاسم والموبايل',
    whatsapp: 'كلّمنا على واتساب', call: 'اتصل',
    per_month: 'الشهر', duration: 'دقيقة', fee: 'الرسوم',
    teacher: 'المدرس', days: 'الأيام', time: 'الميعاد',
    settings: 'الإعدادات', lang: 'اللغة', data: 'البيانات', reset: 'مسح بيانات التجربة',
    reset_ok: 'اتمسحت — الصفحة هتتحدث', export: 'نزّل نسخة من بياناتي',
    phone_note: 'في نسختك، الرقم ده رقمك انت',
    book_ok: 'الحجز اتسجل', book_dupe: 'انت محجوز في المجموعة دي بالفعل',
    about: 'عن النسخة', about_txt: 'دي نسخة تجريبية من تطبيق المكان — بتشتغل على جهازك من غير حساب، وكل الأسماء والأرقام للعرض.',
    seats: 'متاح', full: 'مكتمل',
    sun: 'الأحد', mon: 'الاتنين', tue: 'التلات', wed: 'الأربع', thu: 'الخميس', fri: 'الجمعة', sat: 'السبت'
  };
  var EN = {
    home: 'Home', groups: 'Groups', teachers: 'Teachers', bookings: 'My bookings', more: 'More',
    book: 'Book', booked: 'Booked', cancel: 'Cancel booking', confirm: 'Confirm booking', close: 'Close',
    groups_avail: 'Available groups', teachers_team: 'Our teachers', my_bookings: 'My bookings',
    no_bookings: 'No bookings yet — pick a group and book your seat.',
    name: 'Name', phone: 'Mobile', child: 'Child name (optional)', notes: 'Notes',
    save: 'Save', saved: 'Saved', required: 'Enter name and mobile',
    whatsapp: 'WhatsApp us', call: 'Call',
    per_month: 'month', duration: 'min', fee: 'Fee',
    teacher: 'Teacher', days: 'Days', time: 'Time',
    settings: 'Settings', lang: 'Language', data: 'Data', reset: 'Clear demo data',
    reset_ok: 'Cleared — reloading', export: 'Download my data',
    phone_note: 'In your copy this number is yours',
    book_ok: 'Booking saved', book_dupe: 'You already booked this group',
    about: 'About', about_txt: 'Demo copy of the place app — runs on your device with no account. All names and numbers are samples.',
    seats: 'seats', full: 'Full',
    sun: 'Sun', mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat'
  };
  window.ND_I18N = { ar: AR, en: EN };
  window.langNow = function () { try { return localStorage.getItem('center.lang') === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; } };
  window.t = function (k, vars) {
    var pack = window.langNow() === 'en' ? EN : AR;
    var s = pack[k] != null ? pack[k] : (AR[k] != null ? AR[k] : k);
    if (vars) Object.keys(vars).forEach(function (v) { s = s.replace('{' + v + '}', vars[v]); });
    return s;
  };
  /* الأرقام عربي في الواجهة العربية */
  window.num = function (n) {
    var s = String(n == null ? '' : n);
    if (window.langNow() === 'en') return s;
    return s.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  };
})();
