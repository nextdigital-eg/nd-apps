/* مدرسة برو — التشغيل والتنقّل */
'use strict';

var IC = {
  home: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/></svg>',
  att: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/><path d="M9 7h6"/></svg>',
  students: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M2.8 20c0-3.4 2.8-5.6 6.2-5.6s6.2 2.2 6.2 5.6"/><path d="M16.5 5.6a3 3 0 0 1 0 5.8"/><path d="M18 14.6c2.2.5 3.7 2.2 3.7 4.6"/></svg>',
  control: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3.5h11l3.5 3.5V21H5z"/><path d="M8.5 9h7M8.5 13h7M8.5 17h4"/></svg>',
  results: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  money: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="19" height="12.5" rx="2.5"/><path d="M2.5 10.5h19"/><path d="M6 15h4"/></svg>',
  academy: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5 12 4l9 5.5-9 5.5z"/><path d="M6.5 12v5.5c0 1.7 2.5 3 5.5 3s5.5-1.3 5.5-3V12"/></svg>',
  videos: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5.5" width="19" height="13" rx="3"/><path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor" stroke="none"/></svg>',
  hr: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.4"/><path d="M4.5 20c0-3.9 3.4-6.4 7.5-6.4s7.5 2.5 7.5 6.4"/></svg>',
  fac: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5h6a2 2 0 0 1 2 2V20a1.6 1.6 0 0 0-1.6-1.6H4z"/><path d="M20 5.5h-6a2 2 0 0 0-2 2V20a1.6 1.6 0 0 1 1.6-1.6H20z"/></svg>',
  bus: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="12" rx="2.5"/><path d="M3 10.5h18"/><circle cx="7" cy="19" r="1.6"/><circle cx="17" cy="19" r="1.6"/></svg>',
  settings: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M4.5 7.2l2 1.2M17.5 15.6l2 1.2M4.5 16.8l2-1.2M17.5 8.4l2-1.2"/></svg>'
};
var TABS = [
  { id: 'home', name: 'الرئيسية' },
  { id: 'students', name: 'الطلبة' },
  { id: 'att', name: 'الحضور' },
  { id: 'control', name: 'الكنترول' },
  { id: 'money', name: 'الحسابات' },
  { id: 'results', name: 'النتيجة' },
  { id: 'academy', name: 'الأكاديمية' },
  { id: 'videos', name: 'الفيديوهات' },
  { id: 'hr', name: 'الموظفين' },
  { id: 'bus', name: 'الحافلات' },
  { id: 'fac', name: 'المكتبة والمخازن' },
  { id: 'settings', name: 'الإعدادات' }
];
var MORE_ICON = '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>';

function tabsFor(r) {
  return TABS.filter(function (t) { return canSee(t.id); });
}

function boot() {
  load();
  window.addEventListener('hashchange', function () { if (!document.body.classList.contains('locked')) render(); });
  if (isDemo()) {
    /* وضع العرض: يدخل مدير تلقائيًا عشان الديمو يشتغل من غير كود */
    var adm = (DB.users || []).filter(function (u) { return u.role === 'admin'; })[0];
    if (!SESSION.userId && adm) loginAs(adm);
    render();
    return;
  }
  var u = currentUser();
  if (!u || u.active === false) { renderLogin(); return; }
  loginAs(u);
  render();
}

function render() {
  var route = currentRoute();
  renderTop(route);
  renderTabs(route);
  if (!canSee(route)) {
    var nm = { students: 'الطلبة والفصول', att: 'حضور الطلبة', control: 'الكنترول والامتحانات', results: 'النتيجة والترتيب', money: 'الحسابات والأقساط', academy: 'أكاديمية المدرس', videos: 'دروس الفيديو', hr: 'الموظفين والحضور', bus: 'الحافلات', fac: 'المكتبة والمخازن', settings: 'الإعدادات' }[route] || '';
    $('#view').innerHTML = noAccess(nm);
    return;
  }
  if (route === 'home') renderHome();
  else if (route === 'students') renderStudents();
  else if (route === 'att') renderAtt();
  else if (route === 'control') renderControl();
  else if (route === 'results') renderResults();
  else if (route === 'money') renderMoney();
  else if (route === 'academy') renderAcademy();
  else if (route === 'videos') renderVideos();
  else if (route === 'hr') renderHR();
  else if (route === 'bus') renderBus();
  else if (route === 'fac') renderFac();
  else if (route === 'settings') renderSettings();
}

function examWait(n) {
  var v = Math.abs(Math.round(num(n)));
  if (v === 1) return 'امتحان مستني رصد';
  if (v === 2) return 'امتحانين مستنيين رصد';
  if (v >= 3 && v <= 10) return 'امتحانات مستنية رصد';
  return 'امتحان مستني رصد';
}

function renderTop(route) {
  var names = { home: '', students: 'الطلبة والفصول', att: 'حضور الطلبة', control: 'الكنترول والامتحانات', results: 'النتيجة والترتيب', money: 'الحسابات والأقساط', academy: 'أكاديمية المدرس', videos: 'دروس الفيديو', hr: 'الموظفين والحضور', bus: 'الحافلات', fac: 'المكتبة والمخازن', settings: 'الإعدادات' };
  var rn = roleName(role());
  var sub = route === 'home'
    ? ar(DB.school.year) + ' · ' + (DB.school.term === 'term1' ? 'الترم الأول' : 'الترم الثاني') + ' · ' + rn
    : esc(names[route] || '') + ' · ' + rn;
  var h = '<div class="row-between"><div>'
    + '<h1>' + esc(DB.school.name) + '</h1>'
    + '<div class="sub">' + sub + '</div>'
    + '</div>'
    + (isDemo() ? '<button class="pill" id="role-btn">' + rn + ' ▾</button>' : '')
    + '</div>';
  $('#topbar').innerHTML = h;
  if (isDemo() && $('#role-btn')) $('#role-btn').onclick = roleSheet;
}

function renderTabs(route) {
  var all = tabsFor(role());
  var main = all.slice(0, 5);
  var extra = all.slice(5);
  var h = main.map(function (t) {
    return '<button data-tab="' + t.id + '" class="' + (route === t.id ? 'on' : '') + '"><span class="ic">' + IC[t.id] + '</span>' + t.name + '</button>';
  }).join('');
  if (extra.length) {
    var inExtra = extra.some(function (t) { return t.id === route; });
    h += '<button data-more="1" class="' + (inExtra ? 'on' : '') + '"><span class="ic">' + MORE_ICON + '</span>المزيد</button>';
  }
  $('#tabbar').innerHTML = h;
  $$('#tabbar [data-tab]').forEach(function (b) {
    b.onclick = function () { go(b.getAttribute('data-tab')); };
  });
  var mb = $('#tabbar [data-more]');
  if (mb) mb.onclick = function () { moreSheet(extra, route); };
}

function moreSheet(extra, route) {
  var h = '<h3>المزيد</h3>';
  extra.forEach(function (t) {
    h += '<button class="list-row" data-go="' + t.id + '"><span class="av">' + (IC[t.id] || '') + '</span>'
      + '<span class="grow"><span class="nm">' + esc(t.name) + '</span></span>'
      + (route === t.id ? '<span class="tag ok">شغّال</span>' : '') + '</button>';
  });
  sheet(h);
  $$('#sheet [data-go]').forEach(function (b) {
    b.onclick = function () { closeSheet(); go(b.getAttribute('data-go')); };
  });
}

/* ===== الرئيسية ===== */
function renderHome() {
  var v = $('#view');
  var pending = 0, done = 0;
  DB.exams.filter(function (e) { return e.term === DB.school.term; }).forEach(function (e) {
    var studs = classStudents(e.classId);
    var ent = studs.filter(function (s) { var m = markOf(e.id, s.id); return m && (m.absent || (m.mark !== '' && m.mark != null)); }).length;
    if (ent >= studs.length) done++; else pending++;
  });
  var weak = [];
  DB.students.forEach(function (s) {
    var t = studentTotals(s.id, DB.school.term);
    if (!t.pass) weak.push({ s: s, t: t });
  });
  var avgAll = DB.classes.reduce(function (a, c) { return a + classAvg(c.id, DB.school.term); }, 0) / (DB.classes.length || 1);

  var collected = (DB.payments || []).reduce(function (a, p) { return a + num(p.amount); }, 0);
  var outstanding = Math.max(0, (DB.invoices || []).reduce(function (a, i) { return a + num(i.total); }, 0) - collected);
  var h = '<div class="sec"><div class="stat-grid">'
    + stat('الطلبة', ar(DB.students.length))
    + stat('الفصول', ar(DB.classes.length))
    + stat('امتحانات اكتمل رصدها', ar(done), 'من ' + ar(DB.exams.filter(function (e) { return e.term === DB.school.term; }).length))
    + stat('متوسط المدرسة', pct(avgAll))
    + '</div></div>';
  if (role() === 'admin' || role() === 'accountant') {
    h += '<div class="sec"><div class="stat-grid">'
      + stat('اتحصل من المصروفات', money(collected))
      + stat('متأخرات على الأهالي', money(outstanding))
      + '</div></div>';
  }

  if (role() !== 'parent') {
    h += '<div class="sec"><div class="sec-head"><h2>محتاج شغل النهاردة</h2></div>';
    if (pending) {
      h += '<div class="card"><div class="list-row" style="border:0;padding:0;background:none" id="alert-pending">'
        + '<span class="av">!</span><span class="grow"><span class="nm">' + ar(pending) + ' ' + examWait(pending) + '</span>'
        + '<span class="sub">افتح الكنترول ورصد الدرجات</span></span><span class="end">›</span></div></div>';
    }
    if (weak.length) {
      h += '<div class="card"><div class="list-row" style="border:0;padding:0;background:none" id="alert-weak">'
        + '<span class="av">؟</span><span class="grow"><span class="nm">' + ar(weak.length) + ' طالب محتاج متابعة</span>'
        + '<span class="sub">' + esc(weak.slice(0, 3).map(function (w) { return w.s.name.split(' ')[0]; }).join(' · ')) + '</span></span><span class="end">›</span></div></div>';
    }
    if (!pending && !weak.length) h += '<div class="card empty">كل حاجة متظبطة النهاردة 👌</div>';
    h += '</div>';
  }

  h += '<div class="sec"><div class="sec-head"><h2>فصول المدرسة</h2><span class="hint">' + ar(DB.classes.length) + ' فصل</span></div><div class="card tight">';
  visibleClasses().forEach(function (c) {
    var studs = classStudents(c.id);
    h += '<button class="list-row" data-class="' + c.id + '"><span class="av">' + esc((c.name.split('/')[1] || 'ف').trim()) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(c.name) + '</span>'
      + '<span class="sub">' + ar(studs.length) + ' طالب · ' + esc(c.room) + ' · ' + esc(c.teacher) + '</span></span>'
      + '<span class="end">' + pct(classAvg(c.id, DB.school.term)) + '</span></button>';
  });
  h += '</div></div>';

  h += '<div class="sec"><div class="sec-head"><h2>خطة المنصة</h2><span class="hint">٦ موديولات</span></div><div class="card">'
    + roadmapRow('الكنترول والامتحانات', 'شغّال دلوقتي', 'ok')
    + roadmapRow('الطلبة والفصول والحضور', 'شغّال دلوقتي', 'ok')
    + roadmapRow('الحسابات العامة والأقساط', 'شغّال دلوقتي', 'ok')
    + roadmapRow('حضور الطلبة وإشعار أولياء الأمور', 'شغّال دلوقتي', 'ok')
    + roadmapRow('أكاديمية المدرس', 'شغّال دلوقتي', 'ok')
    + roadmapRow('الفيديو المحمي', 'شغّال دلوقتي', 'ok')
    + roadmapRow('الموارد البشرية والحضور', 'شغّال دلوقتي', 'ok')
    + roadmapRow('الحافلات', 'شغّال دلوقتي', 'ok')

    + '</div></div>';

  v.innerHTML = h;
  $$('[data-class]').forEach(function (b) {
    b.onclick = function () { CTRL.classId = b.getAttribute('data-class'); go('control'); };
  });
  if ($('#alert-pending')) $('#alert-pending').onclick = function () { go('control'); };
  if ($('#alert-weak')) $('#alert-weak').onclick = function () { go('results'); };
}

function roadmapRow(name, state, cls) {
  return '<div class="list-row" style="cursor:default"><span class="grow"><span class="nm">' + esc(name) + '</span></span>'
    + '<span class="tag ' + cls + '">' + esc(state) + '</span></div>';
}

/* ===== الطلبة ===== */
var STU = { q: '', classId: '' };
function renderStudents() {
  var v = $('#view');
  var classes = visibleClasses();
  var list = DB.students.filter(function (s) {
    if (STU.classId && s.classId !== STU.classId) return false;
    if (STU.q && s.name.indexOf(STU.q) < 0 && s.code.indexOf(normDigits(STU.q)) < 0) return false;
    return classes.some(function (c) { return c.id === s.classId; });
  });
  var h = '<div class="sec"><input id="stu-q" placeholder="دوّر باسم الطالب أو الكود…" value="' + esc(STU.q) + '"></div>';
  h += '<div class="chips"><button class="chip' + (STU.classId ? '' : ' on') + '" data-scls="">كل الفصول</button>';
  classes.forEach(function (c) {
    h += '<button class="chip' + (STU.classId === c.id ? ' on' : '') + '" data-scls="' + c.id + '">' + esc(c.name) + '</button>';
  });
  h += '</div>';
  h += '<div class="sec"><div class="sec-head"><h2>الطلبة</h2><span class="hint">' + ar(list.length) + ' طالب</span></div><div class="card tight">';
  if (!list.length) h += '<div class="empty">مفيش نتايج للبحث ده</div>';
  list.forEach(function (s) {
    var t = studentTotals(s.id, DB.school.term);
    h += '<button class="list-row" data-stu="' + s.id + '"><span class="av">' + esc(initials(s.name)) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(s.name) + '</span>'
      + '<span class="sub">' + esc(cls(s.classId).name) + ' · ' + ar(s.code) + ' · ولي الأمر: ' + esc(s.guardian) + '</span></span>'
      + '<span class="end">' + (t.pass ? '<span class="tag ok">' + pct(t.pct) + '</span>' : '<span class="tag bad">' + pct(t.pct) + '</span>') + '</span></button>';
  });
  h += '</div></div>';
  v.innerHTML = h;
  $('#stu-q').oninput = function () { STU.q = this.value.trim(); renderStudents(); $('#stu-q').focus(); };
  $$('[data-scls]').forEach(function (b) { b.onclick = function () { STU.classId = b.getAttribute('data-scls'); renderStudents(); }; });
  $$('[data-stu]').forEach(function (b) { b.onclick = function () { studentSheet(b.getAttribute('data-stu')); }; });
}

function studentSheet(id) {
  var s = stu(id);
  var t = studentTotals(id, DB.school.term);
  var rows = classRanking(s.classId, DB.school.term);
  var r = rows.filter(function (x) { return x.student.id === id; })[0];
  var h = '<h3>' + esc(s.name) + '</h3>'
    + '<div class="note">' + esc(cls(s.classId).name) + ' · كود ' + ar(s.code) + ' · ولي الأمر: ' + esc(s.guardian)
    + ' · <a href="' + phoneHref(s.phone) + '">' + phone(s.phone) + '</a></div>'
    + '<div class="stat-grid" style="margin:12px 0">'
    + stat('المجموع', ar(t.total) + ' من ' + ar(t.max))
    + stat('النسبة', pct(t.pct))
    + stat('التقدير', esc(t.grade))
    + stat('الترتيب', ar(r ? r.rank : 0) + ' من ' + ar(rows.length))
    + '</div>'
    + '<div class="card tight" style="margin-bottom:12px"><table class="tbl"><thead><tr><th>المادة</th><th>أعمال السنة</th><th>الامتحان</th><th>المجموع</th><th>التقدير</th></tr></thead><tbody>';
  DB.subjects.forEach(function (sub) {
    var x = subjectResult(id, sub.id, DB.school.term);
    h += '<tr><td>' + esc(sub.name) + '</td><td class="num">' + ar(x.cwScore) + '</td><td class="num">' + (x.absent ? 'غائب' : ar(x.examScore)) + '</td><td class="num">' + ar(x.total) + '</td><td>' + gradeTag(x.grade) + '</td></tr>';
  });
  h += '</tbody></table></div>'
    + '<div class="btn-row"><button class="btn primary" id="cert-btn">طباعة الشهادة</button>'
    + '<a class="btn ok" href="' + waHref(s.phone, 'ولي أمر ' + s.name + '، نتيجة ' + DB.school.term + ': ' + t.total + ' من ' + t.max + ' — ' + t.grade) + '" target="_blank" rel="noopener">واتساب لولي الأمر</a></div>';
  sheet(h);
  $('#cert-btn').onclick = function () { closeSheet(); openCert(id); };
}

/* ===== الإعدادات ===== */
function renderSettings() {
  var v = $('#view');
  var h = '<div class="sec"><div class="row-between" style="align-items:center"><div><div class="nm">' + esc((currentUser() || {}).name || '') + '</div><div class="sub">' + esc(roleName(role())) + '</div></div>'
    + (isDemo() ? '<span class="tag warn">وضع العرض</span>' : '<button class="btn sm soft" id="do-logout">خروج</button>') + '</div></div>';
  h += isAdmin() ? permsSection() : myPermsSection();
  if (isAdmin()) h += usersSection();
  if (isDemo()) h += '<div class="sec"><div class="sec-head"><h2>تبديل الدور (وضع العرض)</h2><span class="tag warn">ديمو</span></div><div class="card">'
    + DB.roles.map(function (r) {
      return '<div class="list-row" style="cursor:default"><span class="grow"><span class="nm">' + esc(r.name) + '</span><span class="sub">' + esc(r.desc) + '</span></span>'
        + (SESSION.role === r.id ? '<span class="tag ok">شغّال</span>' : '<button class="btn sm" data-role="' + r.id + '">تحويل</button>') + '</div>';
    }).join('')
    + '</div><div class="hintline">كل دور بيشوف اللي يخصه بس — المدرس يشوف فصوله ومادته، وولي الأمر يشوف نتيجة ابنه لوحده. المبدّل ده بيظهر في وضع العرض بس (`?demo=1`)، وفي النسخة الحقيقية الدور بييجي من حساب المستخدم.</div></div>';

  var canEdit = can('settings.edit');
  h += '<div class="sec"><div class="sec-head"><h2>بيانات المدرسة</h2>' + (canEdit ? '' : '<span class="tag mut">قراءة فقط</span>') + '</div><div class="card">'
    + '<div class="field"><label>اسم المدرسة</label><input id="sc-name" value="' + esc(DB.school.name) + '"' + (canEdit ? '' : ' disabled') + '></div>'
    + '<div class="field"><label>المدير</label><input id="sc-pr" value="' + esc(DB.school.principal) + '"' + (canEdit ? '' : ' disabled') + '></div>'
    + '<div class="field"><label>تليفون المدرسة (لاتيني)</label><input id="sc-ph" inputmode="tel" value="' + phoneIn(DB.school.phone) + '"' + (canEdit ? '' : ' disabled') + '></div>'
    + (canEdit ? '<button class="btn primary" id="sc-save">حفظ البيانات</button>' : '') + '</div></div>';

  h += '<div class="sec"><div class="sec-head"><h2>النسخ والاسترجاع</h2></div><div class="card">'
    + '<div class="hintline" style="margin-bottom:10px">البيانات محفوظة على الجهاز ده. خد نسخة احتياطية قبل أي تحديث، وارجعها على أي جهاز تاني.</div>'
    + '<div class="btn-row"><button class="btn" id="exp">تنزيل نسخة احتياطية</button>'
    + (can('settings.edit') ? '<button class="btn" id="imp">استرجاع من نسخة</button>'
      + '<button class="btn danger" id="rst">إرجاع بيانات الديمو</button>' : '') + '</div>'
    + '<input type="file" id="imp-file" accept="application/json,.json" hidden></div></div>';

  h += '<div class="sec"><div class="sec-head"><h2>عن المنصة</h2></div><div class="card note">'
    + 'مدرسة برو — منصة إدارة مدرسة تعمل أوفلاين على المتصفح، البيانات على جهازك. الموديول الأول: الكنترول والامتحانات والنتائج والشهادات.'
    + '</div></div>';
  v.innerHTML = h;

  if (isAdmin()) { bindPerms(); bindUsers(); }
  if ($('#do-logout')) $('#do-logout').onclick = function () { logout(); };
  $$('[data-role]').forEach(function (b) {
    b.onclick = function () { setRole(b.getAttribute('data-role')); toast('اتحوّلت لـ' + b.textContent); render(); };
  });
  if ($('#sc-save')) $('#sc-save').onclick = function () {
    DB.school.name = $('#sc-name').value.trim() || DB.school.name;
    DB.school.principal = $('#sc-pr').value.trim();
    DB.school.phone = normDigits($('#sc-ph').value).replace(/\D/g, '');
    if (save()) { toast('اتحفظت بيانات المدرسة'); render(); }
  };
  $('#exp').onclick = function () {
    var blob = new Blob([JSON.stringify(DB, null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'madrasa-pro-' + new Date().toISOString().slice(0, 10) + '.json';
    a.click();
  };
  if ($('#imp')) $('#imp').onclick = function () { $('#imp-file').click(); };
  $('#imp-file').onchange = function (ev) {
    var f = ev.target.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      try {
        var d = JSON.parse(rd.result);
        if (!d.school || !d.students) throw new Error('bad');
        DB = d; save(); toast('اترجعت النسخة'); render();
      } catch (e) { toast('الملف مش نسخة صالحة', true); }
    };
    rd.readAsText(f);
  };
  if ($('#rst')) $('#rst').onclick = function () {
    if (!confirm('هيتم إرجاع بيانات الديمو ومسح أي تعديلات. متأكد؟')) return;
    resetDemo(); toast('رجعت بيانات الديمو'); render();
  };
}

/* ===== تبديل الدور ===== */
function roleSheet() {
  if (!isDemo()) return;
  var h = '<h3>الدور اللي بستخدم بيه (وضع العرض)</h3>';
  h += DB.roles.map(function (r) {
    return '<button class="list-row" data-r="' + r.id + '"><span class="grow"><span class="nm">' + esc(r.name) + '</span>'
      + '<span class="sub">' + esc(r.desc) + '</span></span>' + (SESSION.role === r.id ? '<span class="tag ok">شغّال</span>' : '') + '</button>';
  }).join('');
  if (SESSION.role === 'teacher') {
    h += '<div class="field" style="margin-top:12px"><label>المدرس</label><select id="sel-teacher">'
      + DB.teachers.map(function (t) { return '<option value="' + t.id + '"' + (t.id === SESSION.teacherId ? ' selected' : '') + '>' + esc(t.name) + ' — ' + esc(subj(t.subject).name) + '</option>'; }).join('')
      + '</select></div>';
  }
  if (SESSION.role === 'parent') {
    h += '<div class="field" style="margin-top:12px"><label>الطالب (ابنك)</label><select id="sel-student">'
      + DB.students.slice(0, 12).map(function (s) { return '<option value="' + s.id + '"' + (s.id === SESSION.studentId ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join('')
      + '</select></div>';
  }
  sheet(h);
  $$('#sheet [data-r]').forEach(function (b) {
    b.onclick = function () {
      setRole(b.getAttribute('data-r'));
      closeSheet(); render();
      toast('بقيت ' + ({ admin: 'مدير', teacher: 'مدرس', accountant: 'محاسب', parent: 'ولي أمر' }[SESSION.role]));
    };
  });
  if ($('#sel-teacher')) $('#sel-teacher').onchange = function () { SESSION.teacherId = this.value; closeSheet(); render(); };
  if ($('#sel-student')) $('#sel-student').onchange = function () { SESSION.studentId = this.value; closeSheet(); render(); };
}

/* نتائج ولي الأمر: شهادة ابنه بس */
var _origResults = renderResults;
renderResults = function () {
  if (role() !== 'parent') return _origResults();
  var s = stu(SESSION.studentId);
  var t = studentTotals(s.id, DB.school.term);
  var rows = classRanking(s.classId, DB.school.term);
  var r = rows.filter(function (x) { return x.student.id === s.id; })[0];
  var h = '<div class="sec"><div class="stat-grid">'
    + stat('المجموع', ar(t.total) + ' من ' + ar(t.max))
    + stat('النسبة', pct(t.pct))
    + stat('التقدير', esc(t.grade))
    + stat('الترتيب', ar(r ? r.rank : 0) + ' من ' + ar(rows.length))
    + '</div></div>';
  h += '<div class="sec"><div class="sec-head"><h2>' + esc(s.name) + '</h2><span class="hint">' + esc(cls(s.classId).name) + '</span></div>'
    + '<div class="card tight"><table class="tbl"><thead><tr><th>المادة</th><th>أعمال السنة</th><th>الامتحان</th><th>المجموع</th><th>التقدير</th></tr></thead><tbody>';
  DB.subjects.forEach(function (sub) {
    var x = subjectResult(s.id, sub.id, DB.school.term);
    h += '<tr><td>' + esc(sub.name) + '</td><td class="num">' + ar(x.cwScore) + '</td><td class="num">' + (x.absent ? 'غائب' : ar(x.examScore)) + '</td><td class="num">' + ar(x.total) + '</td><td>' + gradeTag(x.grade) + '</td></tr>';
  });
  h += '</tbody></table></div></div>';
  h += '<div class="sec"><div class="btn-row"><button class="btn primary" id="p-cert">طباعة الشهادة</button></div></div>';
  $('#view').innerHTML = h;
  $('#p-cert').onclick = function () { openCert(s.id); };
};

boot();


/* يخلي كل حقول التاريخ عربية تلقائيًا بعد أي رسم */
(function () {
  function boot() {
    arDateUI(document);
    new MutationObserver(function () { arDateUI(document); })
      .observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
