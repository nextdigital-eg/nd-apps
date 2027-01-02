/* مدرسة برو — حضور الطلبة اليومي وإشعار أولياء الأمور */
'use strict';

var ATT = { tab: 'today', date: '', classId: '', month: '' };
var ATT_ST = ['حاضر', 'متأخر', 'إذن', 'غايب'];

function attDate() { return ATT.date || todayISO(); }
function attMonth() { return ATT.month || todayISO().slice(0, 7); }

function attRec(sid, date) {
  var list = DB.attStudents || [];
  for (var i = 0; i < list.length; i++) {
    if (list[i].studentId === sid && list[i].date === date) return list[i];
  }
  return null;
}
function attSet(sid, date, status) {
  DB.attStudents = DB.attStudents || [];
  var r = attRec(sid, date);
  if (!r) {
    r = { id: uid('satt'), studentId: sid, date: date, status: status, note: '' };
    DB.attStudents.push(r);
  }
  r.status = status;
  r.at = date + ' ' + new Date().toTimeString().slice(0, 5);
  return r;
}
function attStats(cid, date) {
  var ss = classStudents(cid);
  var c = { 'حاضر': 0, 'متأخر': 0, 'إذن': 0, 'غايب': 0 };
  var marked = 0;
  ss.forEach(function (s) {
    var r = attRec(s.id, date);
    if (r && c[r.status] != null) { c[r.status]++; marked++; }
  });
  var present = c['حاضر'] + c['متأخر'];
  return {
    total: ss.length, marked: marked, unmarked: ss.length - marked,
    present: present, late: c['متأخر'], excused: c['إذن'], absent: c['غايب'],
    ratio: marked ? Math.round(present * 1000 / marked) / 10 : null
  };
}
function attMonthStats(sid, month) {
  var recs = (DB.attStudents || []).filter(function (a) {
    return a.studentId === sid && String(a.date).slice(0, 7) === month;
  });
  var c = { 'حاضر': 0, 'متأخر': 0, 'إذن': 0, 'غايب': 0 };
  recs.forEach(function (r) { if (c[r.status] != null) c[r.status]++; });
  var present = c['حاضر'] + c['متأخر'];
  return {
    days: recs.length, present: present, late: c['متأخر'], excused: c['إذن'], absent: c['غايب'],
    ratio: recs.length ? Math.round(present * 1000 / recs.length) / 10 : null,
    records: recs
  };
}
function attNoticeOf(sid, date) {
  return (DB.attNotices || []).filter(function (n) { return n.studentId === sid && n.date === date; })[0] || null;
}
function attAbsent(date, cid) {
  var ss = cid ? classStudents(cid) : DB.students;
  return ss.filter(function (s) { var r = attRec(s.id, date); return r && r.status === 'غايب'; });
}
function attClasses() {
  var cs = visibleClasses();
  return (cs && cs.length) ? cs : DB.classes;
}
function attCurClass() {
  var cs = attClasses();
  if (ATT.classId && cs.filter(function (c) { return c.id === ATT.classId; }).length) return ATT.classId;
  return cs.length ? cs[0].id : '';
}
function attMsg(s, date) {
  return 'حضرتك، ' + s.name + ' (' + cls(s.classId).name + ') ما حضرش النهاردة ' + dateAr(date)
    + '. لو فيه عذر، ياريت تبعتلنا. — ' + DB.school.name;
}
function attLastDays(sid, n) {
  return (DB.attStudents || []).filter(function (a) { return a.studentId === sid; })
    .sort(function (x, y) { return x.date < y.date ? 1 : -1; }).slice(0, n || 10);
}

/* ---------- الشاشة ---------- */
function renderAtt() {
  if (role() === 'parent') return renderParentAtt();
  var tabs = [
    { id: 'today', name: 'حضور النهاردة' },
    { id: 'notify', name: 'إشعارات الغياب' },
    { id: 'report', name: 'تقرير الشهر' }
  ];
  if (!tabs.some(function (t) { return t.id === ATT.tab; })) ATT.tab = 'today';
  var h = '<div class="chips fit">';
  tabs.forEach(function (t) {
    h += '<button class="chip' + (ATT.tab === t.id ? ' on' : '') + '" data-atab="' + t.id + '">' + t.name + '</button>';
  });
  h += '</div><div id="att-body"></div>';
  $('#view').innerHTML = h;
  $$('[data-atab]').forEach(function (b) {
    b.onclick = function () { ATT.tab = b.getAttribute('data-atab'); renderAtt(); };
  });
  var body = $('#att-body');
  if (ATT.tab === 'today') body.innerHTML = attTodayHTML();
  else if (ATT.tab === 'notify') body.innerHTML = attNotifyHTML();
  else body.innerHTML = attReportHTML();
  bindAtt();
}

function attTodayHTML() {
  var date = attDate(), cid = attCurClass(), st = attStats(cid, date);
  var ss = classStudents(cid);
  var h = '<div class="sec"><div class="field"><label>تاريخ اليوم</label>'
    + '<button type="button" class="btn block" id="att-date-btn" style="justify-content:space-between">'
    + '<span>' + fullDateAr(date) + '</span><span style="opacity:.6">تغيير</span></button>'
    + '<input type="date" id="att-date" data-arskip="1" value="' + date + '" style="position:absolute;opacity:0;width:1px;height:1px;pointer-events:none"></div></div>';
  h += '<div class="sec"><div class="stat-grid">'
    + stat('حاضر', ar(st.present))
    + stat('غايب', ar(st.absent))
    + stat('إذن', ar(st.excused))
    + stat('نسبة الحضور', st.ratio == null ? '—' : pct(st.ratio))
    + '</div><div class="hintline">' + esc(cls(cid).name) + ' · اتحضّر ' + ar(st.marked) + ' من ' + ar(st.total)
    + (st.unmarked ? ' · لسه ' + ar(st.unmarked) : '') + ' · متأخر ' + ar(st.late)
    + '<br>النسبة = اللي حضروا ÷ اللي اتحضروا</div></div>';
  h += '<div class="sec"><div class="chips wrap2">';
  attClasses().forEach(function (c) {
    var s2 = attStats(c.id, date);
    h += '<button class="chip' + (c.id === cid ? ' on' : '') + '" data-acls="' + c.id + '">' + esc(c.name)
      + ' <span style="opacity:.75">' + ar(s2.marked) + '/' + ar(s2.total) + '</span></button>';
  });
  h += '</div><div class="card tight">';
  ss.forEach(function (s) {
    var r = attRec(s.id, date);
    var cur = r ? r.status : '';
    h += '<div class="list-row wrap att-row" style="cursor:default"><span class="av">' + esc(initials(s.name)) + '</span>'
      + '<span class="grow"><button class="nm" data-astu="' + s.id + '" style="background:none;border:0;padding:0;font:inherit;color:inherit;text-align:start">' + esc(s.name) + '</button>'
      + '<span class="sub">ولي الأمر: ' + esc(s.guardian) + ' · ' + phone(s.phone) + ' · <span style="color:#64748b">' + (cur || 'لسه') + '</span></span></span>'
      + (can('att.mark')
        ? '<span style="width:100%;display:flex;gap:8px;margin-top:6px">' + ATT_ST.map(function (x) {
            var k = x === 'حاضر' ? ' ok' : x === 'متأخر' ? ' warn' : x === 'إذن' ? ' soft' : ' danger';
            return '<button class="btn sm' + (cur === x ? k : '') + '" style="flex:1;padding:7px 4px;font-size:12px" data-ast="' + s.id + '" data-st="' + x + '">' + x + '</button>';
          }).join('') + '</span>'
        : '<span class="tag mut">' + (cur || 'لسه') + '</span>')
      + '</div>';
  });
  h += '</div></div>';
  var abs = attAbsent(date, cid);
  h += '<div class="btn-row">'
    + (can('att.mark') ? '<button class="btn ok" id="att-all">تحضير الكل حاضر</button>' : '')
    + '<button class="btn soft" id="att-print">طباعة كشف الغياب</button>'
    + (abs.length ? '<button class="btn danger" id="att-gonotify">إشعار أولياء الغياب (' + ar(abs.length) + ')</button>' : '')
    + '</div>';
  return h;
}

function attNotifyHTML() {
  var date = attDate(), cid = attCurClass();
  var abs = attAbsent(date, cid);
  var sent = abs.filter(function (s) { return attNoticeOf(s.id, date); }).length;
  var h = '<div class="sec"><div class="stat-grid">'
    + stat('غايب النهاردة', ar(abs.length))
    + stat('اتبلّغ وليه', ar(sent))
    + stat('لسه', ar(abs.length - sent))
    + '</div><div class="hintline">' + esc(cls(cid).name) + ' · ' + fullDateAr(date) + '</div></div>';
  h += '<div class="chips wrap2">';
  attClasses().forEach(function (c) {
    h += '<button class="chip' + (c.id === cid ? ' on' : '') + '" data-acls="' + c.id + '">' + esc(c.name) + '</button>';
  });
  h += '</div>';
  if (!abs.length) {
    h += '<div class="card"><div class="sub">مفيش غياب مسجل في ' + esc(cls(cid).name) + ' يوم ' + dateAr(date) + '.</div></div>';
  }
  abs.forEach(function (s) {
    var n = attNoticeOf(s.id, date);
    h += '<div class="sec"><div class="card"><div class="row-between" style="align-items:flex-start">'
      + '<div><div class="nm">' + esc(s.name) + '</div>'
      + '<div class="sub">' + esc(s.guardian) + ' · ' + phone(s.phone) + '</div></div>'
      + (n ? '<span class="tag ok">اتبعت ' + ar(String(n.at).slice(11)) + '</span>' : '<span class="tag warn">لسه</span>')
      + '</div>'
      + '<div class="note" style="margin-top:8px">' + esc(attMsg(s, date)) + '</div>'
      + '<div class="btn-row" style="margin-top:8px">'
      + '<a class="btn ok" data-anotice="' + s.id + '" href="' + waHref(s.phone, attMsg(s, date)) + '" target="_blank" rel="noopener">فتح واتساب</a>'
      + '<a class="btn soft" href="' + phoneHref(s.phone) + '">اتصال</a>'
      + '<button class="btn" data-astu="' + s.id + '">ملف الطالب</button>'
      + '</div></div></div>';
  });
  h += '<div class="note">الإرسال بإيدك: مفيش أي رسالة بتتبعت لوحدها. الزرار بيفتح واتساب برسالة جاهزة، وأول ما تدوس عليه بيتسجل إن ولي الأمر اتبلّغ.</div>';
  return h;
}

function attReportHTML() {
  var month = attMonth();
  var rows = DB.classes.map(function (c) {
    var ss = classStudents(c.id);
    var ids = ss.map(function (s) { return s.id; });
    var recs = (DB.attStudents || []).filter(function (a) {
      return String(a.date).slice(0, 7) === month && ids.indexOf(a.studentId) >= 0;
    });
    var cnt = { 'حاضر': 0, 'متأخر': 0, 'إذن': 0, 'غايب': 0 };
    recs.forEach(function (r) { if (cnt[r.status] != null) cnt[r.status]++; });
    var present = cnt['حاضر'] + cnt['متأخر'];
    return {
      c: c, students: ss.length, days: recs.length, present: present,
      late: cnt['متأخر'], excused: cnt['إذن'], absent: cnt['غايب'],
      ratio: recs.length ? Math.round(present * 1000 / recs.length) / 10 : null
    };
  });
  var tot = rows.reduce(function (a, r) {
    a.students += r.students; a.days += r.days; a.present += r.present;
    a.late += r.late; a.excused += r.excused; a.absent += r.absent; return a;
  }, { students: 0, days: 0, present: 0, late: 0, excused: 0, absent: 0 });
  tot.ratio = tot.days ? Math.round(tot.present * 1000 / tot.days) / 10 : null;
  var per = {};
  (DB.attStudents || []).filter(function (a) {
    return String(a.date).slice(0, 7) === month && a.status === 'غايب';
  }).forEach(function (a) { per[a.studentId] = (per[a.studentId] || 0) + 1; });
  var top = Object.keys(per).map(function (id) { return { s: stu(id), n: per[id] }; })
    .sort(function (a, b) { return b.n - a.n; }).slice(0, 5);
  var daysMap = {};
  (DB.attStudents || []).filter(function (a) {
    return String(a.date).slice(0, 7) === month && a.status === 'غايب';
  }).forEach(function (a) { daysMap[a.date] = (daysMap[a.date] || 0) + 1; });
  var worst = Object.keys(daysMap).sort(function (a, b) { return daysMap[b] - daysMap[a]; }).slice(0, 3);
  var daySet = {};
  (DB.attStudents || []).forEach(function (a) { if (String(a.date).slice(0, 7) === month) daySet[a.date] = 1; });
  var dayCount = Object.keys(daySet).length;
  var h = '<div class="sec"><div class="field"><label>الشهر</label><input type="month" id="att-month" value="' + month + '"></div></div>';
  h += '<div class="sec"><div class="stat-grid">'
    + stat('نسبة حضور المدرسة', tot.ratio == null ? '—' : pct(tot.ratio))
    + stat('أيام الدراسة المسجلة', ar(dayCount))
    + stat('غياب الشهر', ar(tot.absent))
    + stat('إذن', ar(tot.excused))
    + '</div><div class="hintline">«اتحضروا» = عدد الطلبة اللي اتسجل حضورهم في الشهر · النسبة = (حاضر + متأخر) ÷ اتحضروا · الشهر ' + monthArFull(month) + '</div></div>';
  h += '<div class="sec"><div class="sec-head"><h2>كل صف لوحده</h2><span class="hint">' + ar(rows.length) + ' صف</span></div>'
    + '<div class="card tight"><div class="grid-scroll"><table class="tbl"><thead><tr>'
    + '<th>الصف</th><th>طلبة</th><th>اتحضروا</th><th>حاضر</th><th>غايب</th><th>إذن</th><th>النسبة</th></tr></thead><tbody>';
  rows.forEach(function (r) {
    h += '<tr><td>' + esc(r.c.name) + '</td><td>' + ar(r.students) + '</td><td>' + ar(r.days) + '</td><td>' + ar(r.present) + '</td>'
      + '<td>' + ar(r.absent) + '</td><td>' + ar(r.excused) + '</td><td>' + (r.ratio == null ? '—' : pct(r.ratio)) + '</td></tr>';
  });
  h += '<tr><td><b>المجموع</b></td><td><b>' + ar(tot.students) + '</b></td><td><b>' + ar(tot.days) + '</b></td><td><b>' + ar(tot.present) + '</b></td>'
    + '<td><b>' + ar(tot.absent) + '</b></td><td><b>' + ar(tot.excused) + '</b></td><td><b>' + (tot.ratio == null ? '—' : pct(tot.ratio)) + '</b></td></tr>';
  h += '</tbody></table></div></div></div>';
  if (top.length) {
    h += '<div class="sec"><div class="sec-head"><h2>أكتر غياب</h2><span class="hint">أعلى ٥</span></div><div class="card tight">';
    top.forEach(function (t) {
      h += '<button class="list-row" data-astu="' + t.s.id + '"><span class="av">' + esc(initials(t.s.name)) + '</span>'
        + '<span class="grow"><span class="nm">' + esc(t.s.name) + '</span>'
        + '<span class="sub">' + esc(cls(t.s.classId).name) + ' · ولي الأمر: ' + esc(t.s.guardian) + '</span></span>'
        + '<span class="end"><span class="tag bad">' + qtyAr(t.n, 'يوم') + '</span></span></button>';
    });
    h += '</div></div>';
  }
  if (worst.length) {
    h += '<div class="sec"><div class="sec-head"><h2>أيام الغياب الأعلى</h2></div><div class="card tight">';
    worst.forEach(function (d) {
      h += '<div class="list-row" style="cursor:default"><span class="grow"><span class="nm">' + fullDateAr(d) + '</span>'
        + '<span class="sub">' + qtyAr(daysMap[d], 'طالب') + ' غايب</span></span></div>';
    });
    h += '</div></div>';
  }
  h += '<div class="btn-row"><button class="btn soft" id="att-print-month">طباعة تقرير الشهر</button></div>';
  return h;
}

/* ---------- ولي الأمر ---------- */
function renderParentAtt() {
  var sid = SESSION.studentId || '';
  var s = stu(sid);
  var m = attMonthStats(sid, attMonth());
  var h = '<div class="sec"><div class="sec-head"><h2>' + esc(s.name) + '</h2><span class="hint">' + monthArFull(attMonth()) + '</span></div>'
    + '<div class="card" style="margin-bottom:10px"><div class="nm" style="font-size:14px">حضور هذا الشهر — ' + monthArFull(attMonth()) + '</div>'
    + '<div class="sub">الأرقام دي على الشهر بس، مش كل السنة</div></div>'
    + '<div class="stat-grid">'
    + stat('أيام الشهر المسجلة', ar(m.days))
    + stat('حضر', ar(m.present))
    + stat('غاب', ar(m.absent))
    + stat('نسبة الحضور', m.ratio == null ? '—' : pct(m.ratio))
    + '</div><div class="hintline">إذن بعذر ' + ar(m.excused) + ' · متأخر ' + ar(m.late) + ' · النسبة = اللي حضر ÷ أيام الشهر المسجلة</div></div>';
  var last = attLastDays(sid, 10);
  h += '<div class="sec"><div class="sec-head"><h2>آخر ١٠ أيام مسجلة</h2><span class="hint">كل الشهور</span></div><div class="card tight">';
  if (!last.length) h += '<div class="list-row" style="cursor:default"><span class="grow"><span class="sub">مفيش تسجيل لسه</span></span></div>';
  last.forEach(function (r) {
    var t = r.status === 'غايب' ? 'bad' : r.status === 'إذن' ? 'mut' : r.status === 'متأخر' ? 'warn' : 'ok';
    h += '<div class="list-row" style="cursor:default"><span class="grow"><span class="nm">' + fullDateAr(r.date) + '</span>'
      + '<span class="sub">' + (r.in ? 'وصل ' + ar(r.in) : 'يوم دراسي') + '</span></span>'
      + '<span class="end"><span class="tag ' + t + '">' + esc(r.status) + '</span></span></div>';
  });
  h += '</div></div>';
  h += '<div class="note">لو ابنك غاب، المدرسة بتبعتلك إشعار على واتساب في نفس اليوم. الأرقام دي من تحضير الفصل نفسه.</div>';
  $('#view').innerHTML = h;
}

/* ---------- ربط الأحداث ---------- */
function bindAtt() {
  var d = $('#att-date');
  if (d) d.onchange = function () { ATT.date = this.value; renderAtt(); };
  var db = $('#att-date-btn');
  if (db && d) db.onclick = function () {
    try { d.showPicker(); } catch (e) { d.style.pointerEvents = 'auto'; d.focus(); d.click(); }
  };
  var m = $('#att-month');
  if (m) m.onchange = function () { ATT.month = this.value; renderAtt(); };
  $$('[data-atab]').forEach(function (b) {
    b.onclick = function () { ATT.tab = b.getAttribute('data-atab'); renderAtt(); };
  });
  $$('[data-acls]').forEach(function (b) {
    b.onclick = function () { ATT.classId = b.getAttribute('data-acls'); renderAtt(); };
  });
  $$('[data-ast]').forEach(function (b) {
    b.onclick = function () {
      var sid = b.getAttribute('data-ast'), st = b.getAttribute('data-st');
      attSet(sid, attDate(), st);
      if (save()) {
        var cur = attRec(sid, attDate());
        toast(esc(stu(sid).name) + ' — ' + (cur ? cur.status : ''));
        renderAtt();
      }
    };
  });
  $$('[data-astu]').forEach(function (b) {
    b.onclick = function () { attStudentSheet(b.getAttribute('data-astu')); };
  });
  $$('[data-anotice]').forEach(function (a) {
    a.onclick = function () { attLogNotice(a.getAttribute('data-anotice')); };
  });
  if ($('#att-all')) $('#att-all').onclick = function () {
    var date = attDate(), cid = attCurClass();
    classStudents(cid).forEach(function (s) { if (!attRec(s.id, date)) attSet(s.id, date, 'حاضر'); });
    if (save()) { toast('اتحضروا كلهم حاضر — عدّل اللي غايب'); renderAtt(); }
  };
  if ($('#att-print')) $('#att-print').onclick = printDayAbsence;
  if ($('#att-print-month')) $('#att-print-month').onclick = printMonthReport;
  if ($('#att-gonotify')) $('#att-gonotify').onclick = function () { ATT.tab = 'notify'; renderAtt(); };
}

function attLogNotice(sid) {
  var date = attDate();
  DB.attNotices = DB.attNotices || [];
  if (!attNoticeOf(sid, date)) {
    DB.attNotices.push({
      id: uid('snt'), studentId: sid, date: date,
      at: date + ' ' + new Date().toTimeString().slice(0, 5),
      channel: 'واتساب', by: (currentUser() || {}).name || ''
    });
    save();
    toast('اتسجل إشعار لولي أمر ' + stu(sid).name);
    setTimeout(function () { renderAtt(); }, 900);
  }
}

/* ---------- ملف الطالب ---------- */
function attStudentSheet(sid) {
  var s = stu(sid);
  var m = attMonthStats(sid, attMonth());
  var last = attLastDays(sid, 10);
  var h = '<h3>' + esc(s.name) + '</h3>'
    + '<div class="note">' + esc(cls(s.classId).name) + ' · كود ' + ar(s.code) + ' · ولي الأمر: ' + esc(s.guardian) + ' · ' + phone(s.phone) + '</div>'
    + '<div class="card" style="margin:10px 0"><div class="nm" style="font-size:14px">حضور هذا الشهر — ' + monthArFull(attMonth()) + '</div></div>'
    + '<div class="stat-grid" style="margin:12px 0">'
    + stat('حضور', ar(m.present)) + stat('غياب', ar(m.absent))
    + stat('إذن', ar(m.excused)) + stat('نسبة الحضور', m.ratio == null ? '—' : pct(m.ratio))
    + '</div>'
    + '<div class="card tight" style="margin-bottom:12px">';
  last.forEach(function (r) {
    var t = r.status === 'غايب' ? 'bad' : r.status === 'إذن' ? 'mut' : r.status === 'متأخر' ? 'warn' : 'ok';
    h += '<div class="list-row" style="cursor:default;padding-inline:0"><span class="grow"><span class="nm">' + fullDateAr(r.date) + '</span></span>'
      + '<span class="end"><span class="tag ' + t + '">' + esc(r.status) + '</span></span></div>';
  });
  h += '</div><div class="btn-row">'
    + '<a class="btn ok" href="' + waHref(s.phone, attMsg(s, attDate())) + '" target="_blank" rel="noopener">واتساب لولي الأمر</a>'
    + '<a class="btn soft" href="' + phoneHref(s.phone) + '">اتصال</a>'
    + '<button class="btn" id="att-sheet-close">إغلاق</button></div>';
  sheet(h);
  if ($('#att-sheet-close')) $('#att-sheet-close').onclick = closeSheet;
}

/* ---------- الطباعة ---------- */
function printDayAbsence() {
  var date = attDate(), cid = attCurClass();
  var abs = attAbsent(date, cid);
  var ss = classStudents(cid);
  $('#printArea').innerHTML = '<div class="cert"><div class="head"><div class="t"><h1>' + esc(DB.school.name) + '</h1>'
    + '<div class="s">كشف غياب — ' + fullDateAr(date) + '</div></div></div>'
    + '<div class="who">' + esc(cls(cid).name) + ' · عدد الطلبة ' + ar(ss.length) + ' · غايب ' + ar(abs.length) + '</div>'
    + '<table><tbody><tr><td><b>الطالب</b></td><td><b>ولي الأمر</b></td><td><b>التليفون</b></td></tr>'
    + (abs.length ? abs.map(function (s) {
      return '<tr><td>' + esc(s.name) + '</td><td>' + esc(s.guardian) + '</td><td>' + phoneIn(s.phone) + '</td></tr>';
    }).join('') : '<tr><td colspan="3">مفيش غياب</td></tr>')
    + '</tbody></table>'
    + '<div class="sign"><div><div class="ln">المشرف</div></div><div><div class="ln">مدير المدرسة</div></div></div></div>';
  $('#printArea').hidden = false;
  window.print();
  setTimeout(function () { $('#printArea').hidden = true; }, 400);
}

function printMonthReport() {
  var month = attMonth();
  var rows = DB.classes.map(function (c) {
    var ids = classStudents(c.id).map(function (s) { return s.id; });
    var recs = (DB.attStudents || []).filter(function (a) {
      return String(a.date).slice(0, 7) === month && ids.indexOf(a.studentId) >= 0;
    });
    var cnt = { 'حاضر': 0, 'متأخر': 0, 'إذن': 0, 'غايب': 0 };
    recs.forEach(function (r) { if (cnt[r.status] != null) cnt[r.status]++; });
    var present = cnt['حاضر'] + cnt['متأخر'];
    return { c: c, n: ids.length, days: recs.length, present: present, absent: cnt['غايب'], excused: cnt['إذن'], ratio: recs.length ? Math.round(present * 1000 / recs.length) / 10 : null };
  });
  $('#printArea').innerHTML = '<div class="cert"><div class="head"><div class="t"><h1>' + esc(DB.school.name) + '</h1>'
    + '<div class="s">تقرير حضور — ' + monthArFull(month) + '</div></div></div>'
    + '<table><tbody><tr><td><b>الصف</b></td><td><b>طلبة</b></td><td><b>اتحضروا</b></td><td><b>حاضر</b></td><td><b>غايب</b></td><td><b>إذن</b></td><td><b>النسبة</b></td></tr>'
    + rows.map(function (r) {
      return '<tr><td>' + esc(r.c.name) + '</td><td>' + ar(r.n) + '</td><td>' + ar(r.days) + '</td><td>' + ar(r.present) + '</td><td>'
        + ar(r.absent) + '</td><td>' + ar(r.excused) + '</td><td>' + (r.ratio == null ? '—' : pct(r.ratio)) + '</td></tr>';
    }).join('')
    + '</tbody></table>'
    + '<div class="sign"><div><div class="ln">شؤون الطلبة</div></div><div><div class="ln">مدير المدرسة</div></div></div></div>';
  $('#printArea').hidden = false;
  window.print();
  setTimeout(function () { $('#printArea').hidden = true; }, 400);
}
