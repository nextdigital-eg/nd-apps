/* مدرسة برو — كارت الشهر ومقارنة الشهور */
'use strict';

var RPT = { tab: 'rank', month: '', classId: '' };

function rptMonthList() {
  var m = {};
  (DB.exams || []).forEach(function (e) { var k = String(e.date).slice(0, 7); if (k) m[k] = 1; });
  return Object.keys(m).sort().reverse();
}
function rptMonth() {
  var cid = rptCurClass();
  var m = {};
  (DB.exams || []).forEach(function (e) {
    if (e.classId !== cid) return;
    var k = String(e.date).slice(0, 7);
    if (!k) return;
    var has = (DB.marks || []).some(function (x) {
      return x.examId === e.id && (x.absent || (x.mark !== '' && x.mark != null));
    });
    if (has) m[k] = 1;
  });
  var l = Object.keys(m).sort().reverse();
  if (RPT.month && l.indexOf(RPT.month) >= 0) return RPT.month;
  return l[0] || todayISO().slice(0, 7);
}
function rptPrev(m) {
  var p = String(m).split('-'), y = Number(p[0]), mm = Number(p[1]) - 1;
  if (mm === 0) { mm = 12; y--; }
  return y + '-' + String(mm).padStart(2, '0');
}
function monthExams(cid, month) {
  return (DB.exams || []).filter(function (e) {
    return e.classId === cid && String(e.date).slice(0, 7) === month;
  });
}
function studentMonth(sid, month) {
  var s = stu(sid), ex = monthExams(s.classId, month);
  var subs = {}, total = 0, max = 0, absentExams = 0, rows = [];
  ex.forEach(function (e) {
    var mk = markOf(e.id, sid) || {};
    var has = mk.absent || (mk.mark !== '' && mk.mark != null);
    if (!has) return;
    var k = e.subject;
    if (!subs[k]) subs[k] = { subject: k, name: subj(k).name, mark: 0, max: 0, absent: false, absentCount: 0, counted: 0 };
    if (mk.absent) {
      /* الغياب مش صفر: بيتشال من حساب النسبة والترتيب */
      absentExams++;
      subs[k].absent = true;
      subs[k].absentCount++;
      rows.push({ exam: e, mark: null, max: num(e.max), absent: true, counted: false });
      return;
    }
    var val = num(mk.mark);
    total += val; max += num(e.max);
    subs[k].mark += val; subs[k].max += num(e.max);
    subs[k].counted++;
    rows.push({ exam: e, mark: val, max: num(e.max), absent: false, counted: true });
  });
  var p = max ? Math.round(total * 1000 / max) / 10 : null;
  var subjectRows = Object.keys(subs).map(function (k) { return subs[k]; });
  var countedSubs = subjectRows.filter(function (x) { return x.max > 0; }).length;
  var absentSubs = subjectRows.filter(function (x) { return x.absent; }).map(function (x) { return x.name; });
  return {
    student: s, rows: rows, total: total, max: max, pct: p, absentExams: absentExams, exams: ex.length,
    subjects: subjectRows, countedSubs: countedSubs, absentSubs: absentSubs,
    grade: p == null ? '—' : gradeOf(p)
  };
}
function classMonth(cid, month) {
  var ss = classStudents(cid);
  var all = ss.map(function (s) { return studentMonth(s.id, month); });
  var marked = all.filter(function (r) { return r.pct != null; });
  marked.sort(function (a, b) { return b.pct - a.pct; });
  var rank = 0, prev = null, seen = 0;
  marked.forEach(function (r) {
    seen++;
    if (prev === null || r.pct !== prev) { rank = seen; prev = r.pct; }
    r.rank = rank;
  });
  var avg = marked.length ? Math.round(marked.reduce(function (a, r) { return a + r.pct; }, 0) / marked.length * 10) / 10 : null;
  return { rows: marked, all: all, avg: avg, count: ss.length, markedCount: marked.length, month: month };
}
function monthAttendance(sid, month, m) {
  var att = attMonthStats(sid, month);
  var ex = m || studentMonth(sid, month);
  var examTotal = ex.rows.length;
  var examAttended = ex.rows.filter(function (r) { return !r.absent; }).length;
  var days = att.days, present = att.present;
  var total = days + examTotal, ok = present + examAttended;
  return {
    days: days, present: present, examTotal: examTotal, examAttended: examAttended,
    absentSubs: ex.absentSubs, total: total, ok: ok,
    ratio: total ? Math.round(ok * 1000 / total) / 10 : null
  };
}
function attLine(a) {
  return 'حصص: ' + ar(a.present) + ' من ' + ar(a.days) + ' · امتحانات: ' + ar(a.examAttended) + ' من ' + ar(a.examTotal)
    + (a.absentSubs.length ? ' (غايب: ' + a.absentSubs.join(' · ') + ')' : '');
}
function rptDelta(sid, month) {
  var cur = studentMonth(sid, month), pv = studentMonth(sid, rptPrev(month));
  if (cur.pct == null || pv.pct == null) return null;
  return Math.round((cur.pct - pv.pct) * 10) / 10;
}
function deltaTag(d) {
  if (d == null) return '<span class="tag mut">أول شهر</span>';
  if (d > 0) return '<span class="tag ok">+' + pct(d) + '</span>';
  if (d < 0) return '<span class="tag bad">−' + pct(Math.abs(d)) + '</span>';
  return '<span class="tag mut">زي الشهر اللي فات</span>';
}
function rptClasses() {
  var cs = visibleClasses();
  return (cs && cs.length) ? cs : DB.classes;
}
function rptCurClass() {
  var cs = rptClasses();
  if (RPT.classId && cs.filter(function (c) { return c.id === RPT.classId; }).length) return RPT.classId;
  return cs.length ? cs[0].id : '';
}

/* ---------- الشاشات ---------- */
var _rankResults = renderResults;
renderResults = function () {
  if (role() === 'parent') return renderParentReport();
  var tabs = [
    { id: 'rank', name: 'الترتيب' },
    { id: 'card', name: 'كارت الشهر' },
    { id: 'cmp', name: 'مقارنة الشهور' }
  ];
  if (!tabs.some(function (t) { return t.id === RPT.tab; })) RPT.tab = 'rank';
  if (RPT.tab === 'rank') {
    _rankResults();
    var chips = '<div class="sec"><div class="chips fit">';
    tabs.forEach(function (t) {
      chips += '<button class="chip' + (RPT.tab === t.id ? ' on' : '') + '" data-rtab="' + t.id + '">' + t.name + '</button>';
    });
    chips += '</div></div>';
    $('#view').insertAdjacentHTML('afterbegin', chips);
  } else {
    var h = '<div class="sec"><div class="chips fit">';
    tabs.forEach(function (t) {
      h += '<button class="chip' + (RPT.tab === t.id ? ' on' : '') + '" data-rtab="' + t.id + '">' + t.name + '</button>';
    });
    h += '</div></div><div id="rpt-body"></div>';
    $('#view').innerHTML = h;
    $('#rpt-body').innerHTML = RPT.tab === 'card' ? rptCardHTML() : rptCmpHTML();
    if (RPT.tab === 'card') bindRptCard();
    else bindRptCmp();
  }
  $$('[data-rtab]').forEach(function (b) {
    b.onclick = function () { RPT.tab = b.getAttribute('data-rtab'); renderResults(); };
  });
};

function rptCardHTML() {
  var month = rptMonth(), cid = rptCurClass();
  var cm = classMonth(cid, month);
  var prevAvg = classMonth(cid, rptPrev(month)).avg;
  var dAvg = (cm.avg != null && prevAvg != null) ? Math.round((cm.avg - prevAvg) * 10) / 10 : null;
  var h = '<div class="sec"><div class="field"><label>الشهر</label><input type="month" id="rpt-month" value="' + month + '"></div></div>';
  h += '<div class="sec"><div class="stat-grid">'
    + stat('طلبة الفصل', ar(cm.count))
    + stat('اتصحح لهم', ar(cm.markedCount))
    + stat('متوسط الفصل', cm.avg == null ? '—' : pct(cm.avg))
    + stat('عن ' + monthArFull(rptPrev(month)).split(' ')[0], dAvg == null ? '—' : (dAvg >= 0 ? '+' : '−') + pct(Math.abs(dAvg)))
    + '</div><div class="hintline">«اتصحح لهم» = الطلبة اللي ليهم درجة في الشهر ده · المتوسط = مجموع نسب الطلبة ÷ عددهم · «عن الشهر اللي فات» = متوسط الشهر − متوسط اللي قبله</div></div>';
  h += '<div class="sec"><div class="chips wrap2">';
  rptClasses().forEach(function (c) {
    var x = classMonth(c.id, month);
    h += '<button class="chip' + (c.id === cid ? ' on' : '') + '" data-rcls2="' + c.id + '">' + esc(c.name)
      + ' <span style="opacity:.75">' + (x.avg == null ? '—' : pct(x.avg)) + '</span></button>';
  });
  h += '</div>';
  if (!cm.rows.length) {
    h += '<div class="card"><div class="sub">مفيش درجات مسجلة في ' + monthArFull(month) + ' للصف ده.</div></div>';
  } else {
    h += '<div class="card tight"><div class="tbl-wrap"><table class="tbl"><thead><tr>'
      + '<th>#</th><th>الطالب</th><th>المجموع</th><th>النسبة</th><th>عن الشهر اللي فات</th><th></th></tr></thead><tbody>';
    cm.rows.forEach(function (r) {
      h += '<tr><td class="num">' + ar(r.rank) + '</td><td>' + esc(r.student.name) + '</td>'
        + '<td class="num">' + ar(r.total) + ' من ' + ar(r.max) + '</td>'
        + '<td class="num">' + pct(r.pct) + '</td>'
        + '<td>' + deltaTag(rptDelta(r.student.id, month)) + '</td>'
        + '<td><button class="btn sm soft" data-rcard="' + r.student.id + '">الكارت</button></td></tr>';
    });
    h += '</tbody></table></div></div>';
  }
  h += '</div>';
  return h;
}

function rptCardSheet(sid, month) {
  var m = studentMonth(sid, month);
  var cm = classMonth(m.student.classId, month);
  var me = cm.rows.filter(function (r) { return r.student.id === sid; })[0];
  var d = rptDelta(sid, month);
  var at = monthAttendance(sid, month, m);
  var h = '<h3>' + esc(m.student.name) + '</h3>'
    + '<div class="note">' + esc(cls(m.student.classId).name) + ' · ' + monthArFull(month) + ' · ولي الأمر: ' + esc(m.student.guardian)
    + '<br>الفترة: امتحانات ' + monthArFull(month) + ' بس — مش الشهادة السنوية</div>'
    + '<div class="stat-grid" style="margin:12px 0">'
    + stat('النسبة', m.pct == null ? '—' : pct(m.pct))
    + stat('الترتيب في امتحانات ' + monthArFull(month).split(' ')[0], me ? ar(me.rank) + ' من ' + ar(cm.markedCount) : '—')
    + stat('عن الشهر اللي فات', d == null ? '—' : (d >= 0 ? '+' : '−') + pct(Math.abs(d)))
    + stat('حضور الشهر', at.ratio == null ? '—' : pct(at.ratio))
    + '</div>';
  h += '<div class="card tight" style="margin-bottom:12px"><table class="tbl"><thead><tr>'
    + '<th>المادة</th><th>الدرجة</th><th>من</th><th>النسبة</th></tr></thead><tbody>';
  m.subjects.forEach(function (x) {
    if (x.max === 0) {
      h += '<tr><td>' + esc(x.name) + '</td><td colspan="3"><span class="tag mut">غائب — مش محسوبة</span></td></tr>';
      return;
    }
    h += '<tr><td>' + esc(x.name) + (x.absent ? ' <span class="tag mut">غائب في امتحان</span>' : '') + '</td>'
      + '<td class="num">' + ar(x.mark) + '</td><td class="num">' + ar(x.max) + '</td>'
      + '<td class="num">' + pct(Math.round(x.mark * 1000 / x.max) / 10) + '</td></tr>';
  });
  if (!m.subjects.length) h += '<tr><td colspan="4">مفيش درجات الشهر ده</td></tr>';
  h += '</tbody></table></div>';
  h += '<div class="hintline" style="margin-bottom:8px">' + attLine(at) + ' · النسبة دي على الحصص والامتحانات مع بعض</div>';
  h += '<div class="note" style="margin-bottom:10px">محسوبة على ' + qtyAr(m.countedSubs, 'مادة')
    + (m.absentSubs.length ? ' — ' + m.absentSubs.join(' · ') + ' غياب' : '') + ' · الغياب مش صفر ومش بيتحسب في النسبة ولا في الترتيب.</div>';
  h += '<div class="btn-row">'
    + '<a class="btn ok" href="' + waHref(m.student.phone, rptMsg(m, month, me, d)) + '" target="_blank" rel="noopener">واتساب لولي الأمر</a>'
    + '<a class="btn soft" href="' + phoneHref(m.student.phone) + '">اتصال</a>'
    + '<button class="btn" id="rpt-close">إغلاق</button></div>';
  sheet(h);
  if ($('#rpt-close')) $('#rpt-close').onclick = closeSheet;
}

function rptMsg(m, month, me, d) {
  var lines = [];
  lines.push('تقرير ' + m.student.name + ' — ' + monthArFull(month));
  lines.push('النسبة ' + (m.pct == null ? '—' : pct(m.pct)) + (me ? ' · الترتيب ' + ar(me.rank) + ' من ' + ar(classMonth(m.student.classId, month).markedCount) : ''));
  if (d != null) lines.push(d >= 0 ? 'أحسن من الشهر اللي فات بـ ' + pct(Math.abs(d)) : 'أقل من الشهر اللي فات بـ ' + pct(Math.abs(d)));
  m.subjects.forEach(function (x) {
    lines.push(x.name + ': ' + (x.max === 0 ? 'غائب (مش محسوبة)' : ar(x.mark) + ' من ' + ar(x.max)));
  });
  if (m.absentSubs.length) lines.push('محسوبة على ' + m.countedSubs + ' مواد');
  lines.push('— ' + DB.school.name);
  return lines.join('\n');
}

function rptCmpHTML() {
  var month = rptMonth();
  var prev = rptPrev(month);
  var h = '<div class="sec"><div class="field"><label>الشهر</label><input type="month" id="rpt-month2" value="' + month + '"></div></div>';
  h += '<div class="sec"><div class="sec-head"><h2>' + monthArFull(month) + ' مقابل ' + monthArFull(prev) + '</h2></div>'
    + '<div class="card tight"><div class="tbl-wrap"><table class="tbl"><thead><tr>'
    + '<th>الصف</th><th>' + monthArFull(month).split(' ')[0] + '</th><th>' + monthArFull(prev).split(' ')[0] + '</th><th>الفرق</th></tr></thead><tbody>';
  var tot = 0, totPrev = 0, n = 0;
  DB.classes.forEach(function (c) {
    var a = classMonth(c.id, month).avg, b = classMonth(c.id, prev).avg;
    if (a != null) { tot += a; n++; }
    if (b != null) totPrev += b;
    var d = (a != null && b != null) ? Math.round((a - b) * 10) / 10 : null;
    h += '<tr><td>' + esc(c.name) + '</td><td class="num">' + (a == null ? '—' : pct(a)) + '</td>'
      + '<td class="num">' + (b == null ? '—' : pct(b)) + '</td><td>' + deltaTag(d) + '</td></tr>';
  });
  var tA = n ? Math.round(tot / n * 10) / 10 : null, tB = n ? Math.round(totPrev / n * 10) / 10 : null;
  h += '<tr><td><b>متوسط المدرسة</b></td><td class="num"><b>' + (tA == null ? '—' : pct(tA)) + '</b></td>'
    + '<td class="num"><b>' + (tB == null ? '—' : pct(tB)) + '</b></td><td>'
    + deltaTag((tA != null && tB != null) ? Math.round((tA - tB) * 10) / 10 : null) + '</td></tr>';
  h += '</tbody></table></div></div></div>';
  var imp = [];
  DB.students.forEach(function (s) {
    var d = rptDelta(s.id, month);
    if (d != null) imp.push({ s: s, d: d });
  });
  imp.sort(function (a, b) { return b.d - a.d; });
  h += '<div class="sec"><div class="sec-head"><h2>أكتر تحسن</h2><span class="hint">أعلى ٥</span></div><div class="card tight">';
  imp.slice(0, 5).forEach(function (x) {
    h += '<button class="list-row" data-rcard2="' + x.s.id + '"><span class="av">' + esc(initials(x.s.name)) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(x.s.name) + '</span>'
      + '<span class="sub">' + esc(cls(x.s.classId).name) + ' · ' + (x.d >= 0 ? '+' : '−') + pct(Math.abs(x.d)) + ' عن ' + monthArFull(prev).split(' ')[0] + '</span></span>'
      + '<span class="end">' + deltaTag(x.d) + '</span></button>';
  });
  if (!imp.length) h += '<div class="list-row" style="cursor:default"><span class="grow"><span class="sub">مفيش شهرين للمقارنة لسه</span></span></div>';
  h += '</div></div>';
  h += '<div class="note">الفرق = نسبة الشهر − نسبة الشهر اللي فات، لنفس الطالب.</div>';
  return h;
}

/* ---------- ولي الأمر ---------- */
function renderParentReport() {
  var sid = SESSION.studentId || '';
  var s = stu(sid);
  var month = rptMonth();
  var m = studentMonth(sid, month);
  var cm = classMonth(s.classId, month);
  var me = cm.rows.filter(function (r) { return r.student.id === sid; })[0];
  var d = rptDelta(sid, month);
  var at = monthAttendance(sid, month, m);
  var h = '<div class="sec"><div class="sec-head"><h2>' + esc(s.name) + '</h2><span class="hint">' + monthArFull(month) + '</span></div>'
    + '<div class="stat-grid">'
    + stat('نسبة الشهر', m.pct == null ? '—' : pct(m.pct))
    + stat('الترتيب في امتحانات ' + monthArFull(month).split(' ')[0], me ? ar(me.rank) + ' من ' + ar(cm.markedCount) : '—')
    + stat('عن الشهر اللي فات', d == null ? '—' : (d >= 0 ? '+' : '−') + pct(Math.abs(d)))
    + stat('التقدير', m.pct == null ? '—' : m.grade)
    + '</div><div class="hintline">«نسبة الشهر» = مجموع الدرجات ÷ الدرجات الكاملة للمواد اللي اترصدت · المواد اللي فيها غياب مش داخلة في الحساب · الترتيب هنا على امتحانات الشهر ده بس (مش المجموع الكلي) — ترتيب المجموع الكلي في الشهادة</div>'
    + '<div class="hintline">حضور الشهر ' + (at.ratio == null ? '—' : pct(at.ratio)) + ' — ' + attLine(at) + '</div></div>';
  h += '<div class="sec"><div class="sec-head"><h2>درجات ' + monthArFull(month) + '</h2></div>'
    + '<div class="card tight"><table class="tbl"><thead><tr><th>المادة</th><th>الدرجة</th><th>من</th><th>النسبة</th></tr></thead><tbody>';
  m.subjects.forEach(function (x) {
    if (x.max === 0) {
      h += '<tr><td>' + esc(x.name) + '</td><td colspan="3"><span class="tag mut">غائب — مش محسوبة</span></td></tr>';
      return;
    }
    h += '<tr><td>' + esc(x.name) + (x.absent ? ' <span class="tag mut">غائب في امتحان</span>' : '') + '</td>'
      + '<td class="num">' + ar(x.mark) + '</td><td class="num">' + ar(x.max) + '</td>'
      + '<td class="num">' + pct(Math.round(x.mark * 1000 / x.max) / 10) + '</td></tr>';
  });
  if (!m.subjects.length) h += '<tr><td colspan="4">مفيش درجات الشهر ده</td></tr>';
  h += '</tbody></table></div>'
    + '<div class="note">محسوبة على ' + qtyAr(m.countedSubs, 'مادة')
    + (m.absentSubs.length ? ' — ' + m.absentSubs.join(' · ') + ' غياب' : '')
    + ' · الغياب مش صفر: بيتشال من النسبة والترتيب، وبيتعرض «غائب» بدل ما يتحسب صفر.</div></div>';
  h += '<div class="sec"><div class="btn-row"><button class="btn primary" id="p-cert">شهادة الترم</button>'
    + '<button class="btn" id="p-cmp">مقارنة بالشهر اللي فات</button></div></div>';
  $('#view').innerHTML = h;
  if ($('#p-cert')) $('#p-cert').onclick = function () { certPreview(sid); };
  if ($('#p-cmp')) $('#p-cmp').onclick = function () { RPT.tab = 'cmp'; renderParentCompare(sid); };
}

function renderParentCompare(sid) {
  var month = rptMonth(), prev = rptPrev(month);
  var a = studentMonth(sid, month), b = studentMonth(sid, prev);
  var d = rptDelta(sid, month);
  var h = '<div class="sec"><div class="sec-head"><h2>' + monthArFull(month) + ' مقابل ' + monthArFull(prev) + '</h2></div>'
    + '<div class="card tight"><table class="tbl"><thead><tr><th>المادة</th><th>' + monthArFull(month).split(' ')[0]
    + '</th><th>' + monthArFull(prev).split(' ')[0] + '</th></tr></thead><tbody>';
  a.subjects.forEach(function (x) {
    var y = b.subjects.filter(function (z) { return z.subject === x.subject; })[0];
    h += '<tr><td>' + esc(x.name) + '</td><td class="num">' + ar(x.mark) + ' من ' + ar(x.max) + '</td>'
      + '<td class="num">' + (y ? ar(y.mark) + ' من ' + ar(y.max) : '—') + '</td></tr>';
  });
  h += '</tbody></table></div></div>';
  h += '<div class="sec"><div class="stat-grid">'
    + stat('نسبة ' + monthArFull(month).split(' ')[0], a.pct == null ? '—' : pct(a.pct))
    + stat('نسبة ' + monthArFull(prev).split(' ')[0], b.pct == null ? '—' : pct(b.pct))
    + stat('الفرق', d == null ? '—' : (d >= 0 ? '+' : '−') + pct(Math.abs(d)))
    + '</div></div>';
  h += '<div class="sec"><div class="btn-row"><button class="btn" id="p-back">رجوع</button></div></div>';
  $('#view').innerHTML = h;
  $('#p-back').onclick = renderParentReport;
}

/* ---------- ربط ---------- */
function bindRptCard() {
  var m = $('#rpt-month');
  if (m) m.onchange = function () { RPT.month = this.value; renderResults(); };
  $$('[data-rcls2]').forEach(function (b) {
    b.onclick = function () { RPT.classId = b.getAttribute('data-rcls2'); renderResults(); };
  });
  $$('[data-rcard]').forEach(function (b) {
    b.onclick = function () { rptCardSheet(b.getAttribute('data-rcard'), rptMonth()); };
  });
}
function bindRptCmp() {
  var m = $('#rpt-month2');
  if (m) m.onchange = function () { RPT.month = this.value; renderResults(); };
  $$('[data-rcard2]').forEach(function (b) {
    b.onclick = function () { rptCardSheet(b.getAttribute('data-rcard2'), rptMonth()); };
  });
}

/* ---------- الشهادة: معاينة + PDF + واتساب ---------- */
function certPreview(sid) {
  var s = stu(sid);
  var rows = classRanking(s.classId, DB.school.term);
  var r = rows.filter(function (x) { return x.student.id === sid; })[0];
  var h = '<h3>شهادة ' + esc(s.name) + '</h3>'
    + '<div class="note" style="margin-bottom:8px">الفترة: أعمال السنة + امتحان آخر الترم — دي غير كارت الشهر (اللي بيحسب امتحانات شهر واحد).</div>'
    + '<div id="cert-prev">' + certHTML(sid, r ? r.rank : 0) + '</div>'
    + '<div class="btn-row" style="margin-top:10px">'
    + '<button class="btn primary" id="cert-pdf">تحميل PDF</button>'
    + '<button class="btn ok" id="cert-wa">إرسال واتساب</button>'
    + '<button class="btn" id="cert-print">طباعة</button>'
    + '<button class="btn" id="cert-x">إغلاق</button></div>'
    + '<div class="hintline" id="cert-state"></div>';
  sheet(h);
  if ($('#cert-x')) $('#cert-x').onclick = closeSheet;
  if ($('#cert-print')) $('#cert-print').onclick = function () {
    $('#printArea').innerHTML = $('#cert-prev').innerHTML;
    $('#printArea').hidden = false;
    window.print();
    setTimeout(function () { $('#printArea').hidden = true; }, 400);
  };
  if ($('#cert-pdf')) $('#cert-pdf').onclick = function () { certPDF(sid, false); };
  if ($('#cert-wa')) $('#cert-wa').onclick = function () { certPDF(sid, true); };
}

function certState(txt) { var el = $('#cert-state'); if (el) el.innerHTML = txt; }

function certPDF(sid, share) {
  var s = stu(sid);
  var node = $('#cert-prev');
  if (!node) return;
  certState('بنجهّز الشهادة…');
  var go = function () {
    var wrap = document.createElement('div');
    wrap.style.cssText = 'position:fixed;top:0;left:-10000px;width:760px;background:#fff;padding:12px;z-index:-1';
    wrap.innerHTML = node.innerHTML;
    document.body.appendChild(wrap);
    html2canvas(wrap, { scale: 2, backgroundColor: '#ffffff', logging: false, width: 760 }).then(function (canvas) {
      var img = canvas.toDataURL('image/jpeg', 0.92);
      var jsPDF = (window.jspdf && window.jspdf.jsPDF) || window.jsPDF;
      var pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
      var w = 210, hgt = canvas.height * w / canvas.width;
      pdf.addImage(img, 'JPEG', 0, 0, w, Math.min(hgt, 297));
      var fname = 'شهادة-' + s.name + '.pdf';
      if (share) {
        var blob = pdf.output('blob');
        var file = null;
        try { file = new File([blob], fname, { type: 'application/pdf' }); } catch (e) { file = null; }
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: fname, text: 'شهادة ' + s.name + ' — ' + DB.school.name })
            .then(function () { certState('اتبعتت من قايمة المشاركة.'); })
            .catch(function () { certState('اتلغت المشاركة.'); });
          return;
        }
        pdf.save(fname);
        certState('اتحمّلت الشهادة — افتح واتساب وارفق الملف من التنزيلات.');
        window.open(waHref(s.phone, 'شهادة ' + s.name + ' — ' + DB.school.name), '_blank');
        return;
      }
      pdf.save(fname);
      certState('اتحمّلت: ' + fname);
      wrap.parentNode && wrap.parentNode.removeChild(wrap);
    }).catch(function (e) {
      wrap.parentNode && wrap.parentNode.removeChild(wrap);
      certState('تعذر تجهيز الشهادة: ' + esc(e.message || e));
    });
  };
  if (typeof html2canvas === 'undefined' || !(window.jspdf || window.jsPDF)) {
    certState('مكتبة الـPDF مش محمّلة — استخدم «طباعة» و«حفظ كـ PDF».');
    return;
  }
  go();
}
