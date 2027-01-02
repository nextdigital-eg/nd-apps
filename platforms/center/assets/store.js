/* store.js — بيانات نسخة المكان على الجهاز: إعدادات + حجوزات.
   مفيش سيرفر ومفيش حساب — كل حاجة في localStorage تحت مفتاح المكان. */
(function () {
  var C = window.CENTER || {};
  var KEY = 'center.' + (C.slug || 'demo') + '.v1';

  function blank() {
    return {
      v: 1,
      settings: { name: '', tag: '', phone: '' },
      bookings: []
    };
  }
  function load() {
    var d = null;
    try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { d = null; }
    if (!d || typeof d !== 'object') d = blank();
    d.settings = d.settings || {};
    d.bookings = Array.isArray(d.bookings) ? d.bookings : [];
    return d;
  }
  var S = { key: KEY, data: load() };
  S.save = function () {
    try { localStorage.setItem(KEY, JSON.stringify(S.data)); return true; }
    catch (e) { return false; }
  };
  S.reset = function () { try { localStorage.removeItem(KEY); } catch (e) { } S.data = blank(); };
  S.name = function () { return S.data.settings.name || (window.langNow() === 'en' ? (C.nameEn || C.nameAr) : C.nameAr) || ''; };
  S.tag = function () { return S.data.settings.tag || (window.langNow() === 'en' ? (C.tagEn || C.tagAr) : C.tagAr) || ''; };
  S.phone = function () { return S.data.settings.phone || C.phone || ''; };
  S.teachers = function () { return Array.isArray(C.teachers) ? C.teachers : []; };
  S.groups = function () { return Array.isArray(C.groups) ? C.groups : []; };
  S.teacher = function (id) {
    var list = S.teachers().filter(function (x) { return x.id === id; });
    return list[0] || null;
  };
  S.tname = function (id) {
    var t = S.teacher(id);
    if (!t) return '';
    return window.langNow() === 'en' ? (t.nameEn || t.nameAr) : (t.nameAr || t.nameEn);
  };
  S.gname = function (g) {
    if (!g) return '';
    return window.langNow() === 'en' ? (g.nameEn || g.nameAr) : (g.nameAr || g.nameEn);
  };
  S.tsubject = function (t) {
    if (!t) return '';
    return window.langNow() === 'en' ? (t.subjectEn || t.subjectAr) : (t.subjectAr || t.subjectEn);
  };
  S.bookingsOf = function (gid) {
    return S.data.bookings.filter(function (b) { return !gid || b.groupId === gid; });
  };
  S.addBooking = function (b) {
    var dupe = S.data.bookings.filter(function (x) { return x.groupId === b.groupId && x.phone === b.phone; });
    if (dupe.length) return { ok: false, dupe: true };
    b.phone = S.phoneLatin(b.phone);
    b.id = 'b' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    b.at = new Date().toISOString();
    S.data.bookings.push(b);
    S.save();
    return { ok: true, booking: b };
  };
  S.delBooking = function (id) {
    S.data.bookings = S.data.bookings.filter(function (x) { return x.id !== id; });
    S.save();
  };
  S.waLink = function (text) {
    var p = String(S.phone() || '').replace(/\D/g, '');
    if (p.indexOf('0') === 0) p = '20' + p.slice(1);
    return 'https://wa.me/' + p + '?text=' + encodeURIComponent(text || '');
  };
  S.daysText = function (arr) {
    var names = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    return (Array.isArray(arr) ? arr : []).map(function (d) { return window.t(names[d] || 'sun'); }).join(' · ');
  };
  /* أرقام التليفون لاتيني دايمًا: بتتنقر وبتتنسخ وبتتطلب.
     لو المستخدم كتب أرقام عربية بتتحول للاتيني، والتنسيق واحد في كل مكان. */
  S.phoneLatin = function (v) {
    var s = String(v == null ? '' : v).replace(/[٠-٩]/g, function (d) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); });
    return s.replace(/[^\d+]/g, '');
  };
  S.phoneFmt = function (v) {
    var d = S.phoneLatin(v);
    if (d.length === 11 && d.charAt(0) === '0') return d.slice(0, 4) + ' ' + d.slice(4, 7) + ' ' + d.slice(7);
    return d;
  };
  window.S = S;
})();
