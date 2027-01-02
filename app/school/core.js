/* مدرسة برو — النواة: تخزين، أرقام عربية، أدوار، تنقّل */
'use strict';

var KEY = 'school.pro.v1';
var DB = null;
var SESSION = { role: 'admin', userId: '', teacherId: 't1', studentId: 's1' };

/* ---------- أرقام ---------- */
var ARD = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
function ar(v) {
  /* أرقام الواجهة عربية (قرار Main 2 يناير: العميل مايشوفش لاتيني) */
  return String(v == null ? '' : v).replace(/\d/g, function (d) { return ARD[+d]; });
}
function normDigits(v) {
  return String(v == null ? '' : v)
    .replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 0x0660); })
    .replace(/[\u06F0-\u06F9]/g, function (c) { return String(c.charCodeAt(0) - 0x06F0); });
}
function num(v) { var n = Number(normDigits(v).replace(/[^\d.-]/g, '')); return isFinite(n) ? n : 0; }
function money(v) {
  var n = Math.round(num(v) * 100) / 100;
  if (Math.abs(n - Math.round(n)) < 0.005) n = Math.round(n);
  var s = (Math.abs(n - Math.round(n)) < 0.005 ? String(Math.round(n)) : n.toFixed(2));
  var parts = s.split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '٬');
  return ar(parts.join('٫')) + ' جنيه';
}
function monthArFull(m) {
  var names = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  var p = String(m).split('-');
  return (names[Number(p[1]) - 1] || '') + ' ' + ar(p[0]);
}
function fullDateAr(iso) {
  var names = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  var p = String(iso || '').split('-');
  if (p.length < 3) return '';
  return ar(Number(p[2])) + ' ' + (names[Number(p[1]) - 1] || '') + ' ' + ar(p[0]);
}

/* تاريخ/شهر عربي بدل حقول المتصفح اللاتينية */
function arDateUI(root) {
  root = root || document;
  var els = root.querySelectorAll('input[type=date],input[type=month]');
  Array.prototype.forEach.call(els, function (inp) {
    if (inp.getAttribute('data-ardate')) return;
    inp.setAttribute('data-ardate', '1');
    if (inp.getAttribute('data-arskip')) return;
    var wrap = document.createElement('div');
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'btn block';
    b.style.cssText = 'justify-content:space-between;width:100%';
    var lab = document.createElement('span');
    var ch = document.createElement('span'); ch.style.opacity = '.6'; ch.textContent = 'تغيير';
    function paint() {
      lab.textContent = inp.type === 'month' ? monthArFull(inp.value) : fullDateAr(inp.value);
    }
    paint();
    b.appendChild(lab); b.appendChild(ch);
    inp.style.cssText = 'position:absolute;opacity:0;width:1px;height:1px;pointer-events:none';
    inp.parentNode.insertBefore(wrap, inp);
    wrap.appendChild(b);
    b.onclick = function () {
      try { inp.showPicker(); } catch (e) { inp.style.pointerEvents = 'auto'; inp.focus(); inp.click(); }
    };
    inp.addEventListener('change', paint);
    inp.addEventListener('input', paint);
  });
}


/* عدّ عربي للوحدات: ١ مفرد · ٢ مثنى · ٣–١٠ جمع · ١١+ مفرد */
var UNIT_FORMS = {
  'حساب': ['حساب', 'حسابين', 'حسابات'],
  'سؤال': ['سؤال', 'سؤالين', 'أسئلة'],
  'دفعة': ['دفعة', 'دفعتين', 'دفعات'],
  'يوم': ['يوم', 'يومين', 'أيام'],
  'قسط': ['قسط', 'قسطين', 'أقساط'],
  'فاتورة': ['فاتورة', 'فاتورتين', 'فواتير'],
  'امتحان': ['امتحان', 'امتحانين', 'امتحانات'],
  'درجة': ['درجة', 'درجتين', 'درجات'],
  'رزمة': ['رزمة', 'رزمتين', 'رزم'],
  'خرطوشة': ['خرطوشة', 'خرطوشتين', 'خراطيش'],
  'علبة': ['علبة', 'علبتين', 'علب'],
  'كرتونة': ['كرتونة', 'كرتونتين', 'كراتين'],
  'جالون': ['جالون', 'جالونين', 'جالونات'],
  'لمبة': ['لمبة', 'لمبتين', 'لمبات'],
  'قطعة': ['قطعة', 'قطعتين', 'قطع'],
  'كرسي': ['كرسي', 'كرسيين', 'كراسي'],
  'كتاب': ['كتاب', 'كتابين', 'كتب'],
  'طالب': ['طالب', 'طالبين', 'طلبة'],
  'مادة': ['مادة', 'مادتين', 'مواد']
};
function unitForms(u) {
  var k = String(u || '').trim();
  if (UNIT_FORMS[k]) return UNIT_FORMS[k];
  return [k, k + 'ين', k + 'ات'];
}
function qtyWord(n, unit) {
  var f = unitForms(unit), v = Math.abs(Math.round(num(n)));
  if (v === 1) return f[0];
  if (v === 2) return f[1];
  if (v >= 3 && v <= 10) return f[2];
  return f[0];
}
function qtyAr(n, unit) { return ar(n) + ' ' + qtyWord(n, unit); }
function unitDef(unit) { return 'ال' + unitForms(unit)[0]; }

function numAr(v) {
  var n = Math.round(num(v));
  return ar(String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '٬'));
}
function pct(v) { return ar((Math.round(num(v) * 10) / 10).toString()) + '٪'; }
/* التليفون لاتيني دايمًا (قاعدة هيام) */
function phone(v) {
  var s = normDigits(v).replace(/\D/g, '');
  var out = s;
  if (s.length === 11) out = s.slice(0, 4) + ' ' + s.slice(4, 7) + ' ' + s.slice(7);
  else if (s.length === 10) out = s.slice(0, 2) + ' ' + s.slice(2, 6) + ' ' + s.slice(6);
  /* عزل LTR عشان الرقم مايتقلبش في نص عربي */
  return '\u2066' + out + '\u2069';
}
function phoneIn(v) { return phone(v).replace(/[\u2066\u2069]/g, ''); }
function phoneHref(v) { return 'tel:+2' + normDigits(v).replace(/\D/g, ''); }
function waHref(v, txt) {
  var p = normDigits(v).replace(/\D/g, '');
  if (p.indexOf('0') === 0) p = '2' + p;
  return 'https://wa.me/' + p + (txt ? '?text=' + encodeURIComponent(txt) : '');
}

/* ---------- أدوات ---------- */
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function uid(p) { return p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }
function initials(n) {
  return String(n || '').trim().split(/\s+/).slice(0, 2).map(function (w) { return w[0] || ''; }).join('');
}
function toast(msg, bad) {
  var t = $('#toast');
  t.textContent = msg;
  t.className = 'toastbar' + (bad ? ' bad' : '');
  t.hidden = false;
  try {
    var r = t.getBoundingClientRect();
    if (r.top < 0 || r.bottom > (window.innerHeight || 0)) t.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  } catch (e) { }
  clearTimeout(toast._t);
  toast._t = setTimeout(function () { t.hidden = true; }, 3200);
}

/* ---------- تخزين ---------- */
function load() {
  try {
    var raw = localStorage.getItem(KEY);
    if (raw) { DB = JSON.parse(raw); }
    var rr = localStorage.getItem('school.role');
    if (rr) SESSION.role = rr;
    var uid = localStorage.getItem('school.user');
    if (uid) SESSION.userId = uid;
  } catch (e) { DB = null; }
  if (DB && DB.school && typeof SEED_V !== 'undefined' && DB.v !== SEED_V) {
    /* داتا ديمو قديمة على الجهاز — نعيد بناءها عشان الأرقام تبقى مطابقة للكود */
    DB = seedData(); save();
  }
  if (!DB || !DB.school) { DB = seedData(); save(); }
  if (!DB.roles) DB.roles = seedData().roles;
  if (!DB.academy) { DB.academy = seedAcademy(DB.teachers).academy; save(); }
  if (!DB.perms) { DB.perms = defaultPerms(); save(); }
  if (!DB.users) { DB.users = seedUsers(DB.teachers, DB.students); save(); }
  if (!DB.books) { var fc = seedFacilities(DB.students); DB.books = fc.books; DB.loans = fc.loans; DB.stockItems = fc.stockItems; DB.stockMoves = fc.stockMoves; DB.clinicVisits = fc.clinicVisits; save(); }
  if (!DB.busRoutes) { var bs = seedBus(DB.students); DB.busRoutes = bs.busRoutes; DB.busSubs = bs.busSubs; DB.busAttendance = bs.busAttendance; DB.busTrips = bs.busTrips; save(); }
  if (!DB.busTrips) { var btr = seedBus(DB.students); DB.busTrips = btr.busTrips; save(); }
  if (!DB.employees) { var hr = seedHR(DB.teachers); DB.employees = hr.employees; DB.attendance = hr.attendance; DB.deductions = hr.deductions; save(); }
  if (!DB.videos) { DB.videos = seedVideos(DB.teachers, DB.academy || {}).videos; DB.videoLinks = DB.videoLinks || []; save(); }
  if (!DB.invoices || !DB.accounts) {
    var m = seedMoney(DB.students, DB.classes);
    for (var k in m) DB[k] = m[k];
    save();
  }
  if (!DB.attStudents) { var sa = seedStudentAtt(DB.students, DB.classes); DB.attStudents = sa.attStudents; DB.attNotices = sa.attNotices; save(); }
  if (!DB.weights) DB.weights = { coursework: 20, exam: 80 };
}
function save(opts) {
  /* بوابة الترخيص: بعد انتهاء التجربة مفيش حفظ جديد. القراءة والطباعة والتصدير شغالين. */
  if (typeof licCanWrite === 'function' && !licCanWrite()) {
    if (!(opts && opts.quiet) && typeof toast === 'function') toast(typeof licBlockedMsg === 'function' ? licBlockedMsg() : 'الحفظ مقفول بعد التجربة', true);
    return false;
  }
  try { localStorage.setItem(KEY, JSON.stringify(DB)); return true; }
  catch (e) { toast('الحفظ فشل: مساحة المتصفح مليانة', true); return false; }
}
function resetDemo() {
  DB = seedData();
  save();
}

/* ---------- استعلامات ---------- */
function cls(id) { return DB.classes.filter(function (c) { return c.id === id; })[0] || { name: '—' }; }
function subj(id) { return DB.subjects.filter(function (s) { return s.id === id; })[0] || { name: '—', max: 80 }; }
function stu(id) { return DB.students.filter(function (s) { return s.id === id; })[0] || { name: '—' }; }
function teacher(id) { return DB.teachers.filter(function (t) { return t.id === id; })[0] || null; }
function classStudents(cid) { return DB.students.filter(function (s) { return s.classId === cid; }); }
function exam(id) { return DB.exams.filter(function (e) { return e.id === id; })[0] || null; }
function markOf(examId, studentId) {
  return DB.marks.filter(function (m) { return m.examId === examId && m.studentId === studentId; })[0] || null;
}
function cwOf(studentId, subjectId, term) {
  return DB.coursework.filter(function (c) {
    return c.studentId === studentId && c.subject === subjectId && c.term === (term || DB.school.term);
  })[0] || null;
}

/* ---------- الصلاحيات ---------- */
function role() { return SESSION.role; }
function setRole(r) { SESSION.role = r; try { localStorage.setItem('school.role', r); } catch (e) {} }
function isAdmin() { return role() === 'admin'; }
function myTeacher() { return teacher(SESSION.teacherId) || DB.teachers[0]; }
function visibleClasses() {
  if (isAdmin()) return DB.classes;
  if (role() === 'teacher') {
    var t = myTeacher();
    return DB.classes.filter(function (c) { return (t.classes || []).indexOf(c.id) >= 0; });
  }
  if (role() === 'parent') {
    var s = stu(SESSION.studentId);
    return DB.classes.filter(function (c) { return c.id === s.classId; });
  }
  return DB.classes;
}
function canEditMarks(e) {
  if (isAdmin()) return true;
  if (role() !== 'teacher') return false;
  var t = myTeacher();
  return t.subject === e.subject && (t.classes || []).indexOf(e.classId) >= 0;
}

/* ---------- حساب النتيجة ---------- */
function cwTotal(cw) {
  if (!cw) return 0;
  return num(cw.participation) + num(cw.homework) + num(cw.behavior) + num(cw.quizzes);
}
/* درجة المادة = أعمال سنة (من ٢٠) + امتحان آخر الفصل (من ٨٠) */
function subjectResult(studentId, subjectId, term) {
  var s = stu(studentId);
  var exams = DB.exams.filter(function (e) {
    return e.subject === subjectId && e.classId === s.classId && e.term === (term || DB.school.term) && e.title.indexOf('آخر') >= 0;
  });
  var e = exams[0] || null;
  var m = e ? markOf(e.id, studentId) : null;
  var cw = cwOf(studentId, subjectId, term);
  var cwScore = cwTotal(cw);
  var absent = !!(m && m.absent);
  var examScore = m && !absent ? num(m.mark) : 0;
  /* الغياب مش صفر: المادة بتتشال من المجموع والنسبة والترتيب بدل ما تتحسب صفر */
  if (absent) {
    return { examId: e ? e.id : '', examScore: 0, absent: true, cwScore: cwScore, total: 0, max: 0, grade: 'غائب', pass: true, counted: false };
  }
  var total = cwScore + examScore;
  return {
    examId: e ? e.id : '',
    examScore: examScore,
    absent: false,
    cwScore: cwScore,
    total: total,
    max: 100,
    grade: gradeOf(total),
    pass: total >= 50,
    counted: true
  };
}
function gradeOf(t) {
  if (t >= 85) return 'ممتاز';
  if (t >= 75) return 'جيد جدًا';
  if (t >= 65) return 'جيد';
  if (t >= 50) return 'مقبول';
  return 'ضعيف';
}
function gradeTag(g) {
  var c = g === 'غائب' || g === '—' ? 'mut' : g === 'ممتاز' || g === 'جيد جدًا' ? 'ok' : g === 'جيد' || g === 'مقبول' ? 'warn' : 'bad';
  return '<span class="tag ' + c + '">' + esc(g) + '</span>';
}
function studentTotals(studentId, term) {
  var total = 0, max = 0, failed = [], absent = [];
  DB.subjects.forEach(function (sub) {
    var r = subjectResult(studentId, sub.id, term);
    if (r.counted === false) { absent.push(sub.name); return; }
    total += r.total; max += r.max;
    if (!r.pass) failed.push(sub.name);
  });
  var p = max ? (total / max) * 100 : 0;
  return { total: total, max: max, pct: p, failed: failed, absent: absent, grade: max ? gradeOf(p) : '—', pass: max > 0 && p >= 50 && failed.length === 0 };
}
function classRanking(cid, term) {
  var rows = classStudents(cid).map(function (s) {
    var t = studentTotals(s.id, term);
    return { student: s, total: t.total, max: t.max, pct: t.pct, grade: t.grade, pass: t.pass, failed: t.failed };
  });
  rows.sort(function (a, b) { return b.total - a.total; });
  var rank = 0, prev = null, seen = 0;
  rows.forEach(function (r) {
    seen++;
    if (prev === null || r.total !== prev) { rank = seen; prev = r.total; }
    r.rank = rank;
  });
  return rows;
}
function classAvg(cid, term) {
  var rows = classRanking(cid, term);
  if (!rows.length) return 0;
  return rows.reduce(function (a, r) { return a + r.pct; }, 0) / rows.length;
}

/* ---------- تنقّل ---------- */
var ROUTES = ['home', 'students', 'att', 'control', 'results', 'money', 'academy', 'videos', 'hr', 'bus', 'fac', 'settings'];
function go(route) {
  if (ROUTES.indexOf(route) < 0) route = 'home';
  location.hash = '#/' + route;
}
function currentRoute() {
  var h = (location.hash || '').replace(/^#\/?/, '');
  return ROUTES.indexOf(h) >= 0 ? h : 'home';
}
