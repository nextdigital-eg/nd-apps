/* مدرسة برو — موديول الكنترول والامتحانات */
'use strict';

var CTRL = { classId: '', subjectId: '', examId: '', term: 'term1', cwSubject: '', view: '' };

function ctrlClasses() { return visibleClasses(); }

/* ===== شاشة الكنترول ===== */
function renderControl() {
  if (CTRL.view === 'gen') { renderExamGen(); return; }
  var v = $('#view');
  var classes = ctrlClasses();
  if (!CTRL.classId || !classes.some(function (c) { return c.id === CTRL.classId; })) {
    CTRL.classId = classes.length ? classes[0].id : '';
  }
  var exams = DB.exams.filter(function (e) {
    return e.classId === CTRL.classId && e.term === CTRL.term && (isAdmin() || canEditMarks(e) || role() === 'parent');
  });
  var rows = exams.map(function (e) {
    var studs = classStudents(e.classId);
    var entered = studs.filter(function (s) {
      var m = markOf(e.id, s.id); return m && (m.absent || m.mark !== '' && m.mark != null);
    }).length;
    return { e: e, entered: entered, total: studs.length };
  });
  var done = rows.filter(function (r) { return r.entered >= r.total; }).length;
  var pending = rows.length - done;
  var avg = classAvg(CTRL.classId, CTRL.term);

  var h = '';
  h += '<div class="sec"><div class="stat-grid">'
    + stat('امتحانات الفصل', ar(rows.length))
    + stat('اترصدت كاملة', ar(done))
    + stat('مستنية رصد', ar(pending))
    + stat('متوسط الفصل', pct(avg))
    + '</div></div>';

  h += '<div class="sec"><div class="sec-head"><h2>الفصل</h2></div><div class="chips">';
  classes.forEach(function (c) {
    h += '<button class="chip' + (c.id === CTRL.classId ? ' on' : '') + '" data-cls="' + c.id + '">' + esc(c.name) + '</button>';
  });
  h += '</div></div>';

  h += '<div class="sec"><div class="sec-head"><h2>امتحانات ' + esc(cls(CTRL.classId).name) + '</h2>'
    + '<span class="hint">' + ar(rows.length) + ' امتحان</span></div>';

  if (!rows.length) {
    h += '<div class="card empty">مفيش امتحانات لهذا الفصل. أضف امتحان من الزرار اللي تحت.</div>';
  } else {
    h += '<div class="card tight">';
    rows.forEach(function (r) {
      var pctDone = r.total ? Math.round((r.entered / r.total) * 100) : 0;
      var tag = r.entered >= r.total ? '<span class="tag ok">مكتمل</span>' : r.entered ? '<span class="tag warn">' + ar(pctDone) + '٪</span>' : '<span class="tag mut">فاضي</span>';
      h += '<button class="list-row" data-exam="' + r.e.id + '">'
        + '<span class="av">' + ar(subj(r.e.subject).name.slice(0, 2)) + '</span>'
        + '<span class="grow"><span class="nm">' + esc(subj(r.e.subject).name) + ' — ' + esc(r.e.title) + '</span>'
        + '<span class="sub">' + esc(r.e.type) + ' · من ' + ar(r.e.max) + ' · ' + ar(r.e.date.split('-').reverse().join('/')) + ' · رصد ' + ar(r.entered) + '/' + ar(r.total) + '</span></span>'
        + '<span class="end">' + tag + '</span></button>';
    });
    h += '</div>';
  }
  h += '</div>';

  h += '<div class="sec"><div class="btn-row">'
    + '<button class="btn primary" id="add-exam">+ امتحان جديد</button>'
    + '<button class="btn soft" id="go-cw">أعمال السنة</button>'
    + '<button class="btn" id="go-results">النتيجة والترتيب</button>'
    + '<button class="btn soft" id="go-gen">الامتحان المولّد</button>'
    + '</div></div>';

  v.innerHTML = h;
  $$('[data-cls]').forEach(function (b) {
    b.onclick = function () { CTRL.classId = b.getAttribute('data-cls'); renderControl(); };
  });
  $$('[data-exam]').forEach(function (b) {
    b.onclick = function () { openExam(b.getAttribute('data-exam')); };
  });
  $('#add-exam').onclick = addExamSheet;
  $('#go-cw').onclick = function () { go('control'); openCoursework(); };
  $('#go-results').onclick = function () { go('results'); };
  $('#go-gen').onclick = function () { CTRL.view = 'gen'; renderExamGen(); };
}

function stat(k, v, unit) {
  return '<div class="stat"><div class="k">' + esc(k) + '</div><div class="v">' + v + (unit ? '<small>' + esc(unit) + '</small>' : '') + '</div></div>';
}

/* ===== إضافة امتحان ===== */
function addExamSheet() {
  var subs = DB.subjects;
  var h = '<h3>امتحان جديد</h3>'
    + '<div class="field"><label>المادة</label><select id="f-sub">'
    + subs.map(function (s) { return '<option value="' + s.id + '">' + esc(s.name) + '</option>'; }).join('')
    + '</select></div>'
    + '<div class="two"><div class="field"><label>النوع</label><select id="f-type"><option>تحريري</option><option>شفوي</option><option>عملي</option></select></div>'
    + '<div class="field"><label>الدرجة من</label><input id="f-max" inputmode="numeric" value="80"></div></div>'
    + '<div class="two"><div class="field"><label>العنوان</label><input id="f-title" value="امتحان آخر الترم"></div>'
    + '<div class="field"><label>التاريخ</label><input id="f-date" type="date" value="2027-01-14"></div></div>'
    + '<div class="btn-row"><button class="btn primary block" id="f-save">حفظ الامتحان</button></div>';
  sheet(h);
  $('#f-save').onclick = function () {
    var e = {
      id: uid('e'), classId: CTRL.classId, subject: $('#f-sub').value, term: CTRL.term,
      title: $('#f-title').value.trim() || 'امتحان', type: $('#f-type').value,
      date: $('#f-date').value, max: num($('#f-max').value) || 80
    };
    DB.exams.push(e);
    save(); closeSheet(); toast('اتضاف الامتحان');
    openExam(e.id);
  };
}

/* ===== رصد درجات امتحان ===== */
function openExam(examId) {
  var e = exam(examId);
  if (!e) return;
  CTRL.examId = examId;
  var studs = classStudents(e.classId);
  var editable = canEditMarks(e);
  var entered = 0;

  var h = '<div class="sec-head"><h2>' + esc(subj(e.subject).name) + ' — ' + esc(e.title) + '</h2>'
    + '<span class="hint">' + esc(cls(e.classId).name) + '</span></div>'
    + '<div class="note" style="margin-bottom:10px">من ' + ar(e.max) + ' · ' + esc(e.type) + ' · ' + ar(e.date.split('-').reverse().join('/'))
    + (editable ? '' : ' · <b>عرض فقط (مش من صلاحياتك)</b>') + '</div>'
    + '<div class="card tight"><div class="grid-scroll"><table class="marks-tbl"><thead><tr>'
    + '<th class="nm-col">الطالب</th><th>الدرجة</th><th>الحالة</th></tr></thead><tbody>';

  studs.forEach(function (s) {
    var m = markOf(e.id, s.id) || {};
    if (m.absent || (m.mark !== '' && m.mark != null)) entered++;
    h += '<tr><td class="nm-col">' + esc(s.name) + '</td>'
      + '<td><input class="mk' + (m.absent ? ' abs' : '') + '" data-stu="' + s.id + '" inputmode="numeric" '
      + 'value="' + (m.absent ? '' : ar(m.mark == null ? '' : m.mark)) + '" ' + (editable ? '' : 'disabled') + ' placeholder="—"></td>'
      + '<td>' + (m.absent ? '<span class="tag bad">غائب</span>' : (m.mark != null && m.mark !== '' ? '<span class="tag ok">مرصود</span>' : '<span class="tag mut">—</span>')) + '</td></tr>';
  });
  h += '</tbody></table></div></div>';
  h += '<div class="btn-row" style="margin-top:12px">';
  if (editable) {
    h += '<button class="btn ok" id="mark-absent">تحديد غياب للمحدد</button>'
      + '<button class="btn primary" id="save-marks">حفظ الدرجات</button>';
  }
  h += '<button class="btn" id="exam-pdf">طباعة كشف الرصد</button>'
    + '<button class="btn" id="back-ctrl">رجوع</button></div>';
  h += '<div class="hintline" id="mk-count">اترصد ' + ar(entered) + ' من ' + ar(studs.length) + '</div>';

  $('#view').innerHTML = h;

  var lastMk = null;
  function mkCount() {
    var n = 0;
    $$('#view input.mk').forEach(function (x) {
      if (x.classList.contains('abs') || String(x.value).trim() !== '') n++;
    });
    var el = $('#mk-count');
    if (el) el.innerHTML = 'اترصد ' + ar(n) + ' من ' + ar(studs.length) + (n === studs.length ? ' — كله اترصد' : '');
  }
  $$('#view input.mk').forEach(function (inp) {
    inp.addEventListener('focus', function () { lastMk = inp; });
    inp.addEventListener('input', function () {
      var raw = normDigits(inp.value).replace(/[^\d.]/g, '');
      if (num(raw) > num(e.max)) raw = String(e.max);
      inp.value = raw ? ar(raw) : '';
      mkCount();
    });
  });
  mkCount();
  var saveBtn = $('#save-marks');
  if (saveBtn) saveBtn.onclick = function () { saveMarks(e); };
  var absBtn = $('#mark-absent');
  if (absBtn) absBtn.onclick = function () {
    if (lastMk) {
      lastMk.classList.toggle('abs');
      if (lastMk.classList.contains('abs')) lastMk.value = '';
      toast(lastMk.classList.contains('abs') ? 'اتحدد غياب — اضغط حفظ' : 'اتشال الغياب');
      lastMk.focus();
    } else { toast('دوس على خانة الطالب الأول', true); }
  };
  $('#exam-pdf').onclick = function () { printMarksSheet(e); };
  $('#back-ctrl').onclick = function () { renderControl(); };
}

function saveMarks(e) {
  var n = 0;
  $$('#view input.mk').forEach(function (inp) {
    var sid = inp.getAttribute('data-stu');
    var isAbs = inp.classList.contains('abs');
    var val = normDigits(inp.value).replace(/[^\d.]/g, '');
    var m = markOf(e.id, sid);
    if (!m) {
      m = { id: uid('m'), examId: e.id, studentId: sid, mark: '', absent: false };
      DB.marks.push(m);
    }
    if (isAbs) { m.absent = true; m.mark = ''; }
    else if (val === '') { m.absent = false; m.mark = ''; }
    else { m.absent = false; m.mark = num(val); }
    n++;
  });
  if (save()) {
    var t = new Date().toTimeString().slice(0, 5);
    var el = $('#mk-count');
    if (el) {
      var saved = ' · اتحفظ ' + ar(t);
      el.innerHTML = el.innerHTML.split(' · اتحفظ')[0] + saved;
    }
    toast('اتحفظت درجات ' + ar(n) + ' طالب');
  }
}

/* ===== أعمال السنة ===== */
function openCoursework() {
  var classes = ctrlClasses();
  var cid = CTRL.classId || (classes[0] && classes[0].id);
  if (!CTRL.cwSubject) CTRL.cwSubject = isAdmin() ? DB.subjects[0].id : myTeacher().subject;
  var studs = classStudents(cid);
  var subId = CTRL.cwSubject;

  var h = '<div class="sec-head"><h2>أعمال السنة</h2><span class="hint">من ٢٠ لكل مادة</span></div>'
    + '<div class="chips">';
  DB.subjects.forEach(function (s) {
    h += '<button class="chip' + (s.id === subId ? ' on' : '') + '" data-cws="' + s.id + '">' + esc(s.name) + '</button>';
  });
  h += '</div>'
    + '<div class="card tight"><div class="grid-scroll"><table class="marks-tbl"><thead><tr>'
    + '<th class="nm-col">الطالب</th><th>مشاركة<br><small>/٥</small></th><th>واجبات<br><small>/٥</small></th><th>سلوك<br><small>/٥</small></th><th>اختبارات<br><small>/٥</small></th><th>الإجمالي</th></tr></thead><tbody>';
  studs.forEach(function (s) {
    var cw = cwOf(s.id, subId, CTRL.term) || { participation: '', homework: '', behavior: '', quizzes: '' };
    var tot = cwTotal(cwOf(s.id, subId, CTRL.term));
    h += '<tr><td class="nm-col">' + esc(s.name) + '</td>'
      + cwCell(s.id, 'participation', cw.participation) + cwCell(s.id, 'homework', cw.homework)
      + cwCell(s.id, 'behavior', cw.behavior) + cwCell(s.id, 'quizzes', cw.quizzes)
      + '<td class="num" data-tot="' + s.id + '">' + ar(tot) + '</td></tr>';
  });
  h += '</tbody></table></div></div>'
    + '<div class="btn-row" style="margin-top:12px"><button class="btn primary" id="cw-save">حفظ أعمال السنة</button>'
    + '<button class="btn" id="cw-back">رجوع للكنترول</button></div>'
    + '<div class="hintline">أعمال السنة بتتحسب مع امتحان آخر الترم: ' + ar(DB.weights.coursework) + ' + ' + ar(DB.weights.exam) + ' = ١٠٠</div>';
  $('#view').innerHTML = h;

  $$('[data-cws]').forEach(function (b) {
    b.onclick = function () { CTRL.cwSubject = b.getAttribute('data-cws'); openCoursework(); };
  });
  $$('#view input.cwc').forEach(function (inp) {
    inp.addEventListener('input', function () {
      var raw = normDigits(inp.value).replace(/[^\d.]/g, '');
      if (num(raw) > 5) raw = '5';
      inp.value = raw ? ar(raw) : '';
    });
  });
  $('#cw-save').onclick = function () {
    $$('#view input.cwc').forEach(function (inp) {
      var sid = inp.getAttribute('data-stu'), key = inp.getAttribute('data-c');
      var cw = cwOf(sid, subId, CTRL.term);
      if (!cw) {
        cw = { id: 'cw-' + sid + '-' + subId, studentId: sid, subject: subId, term: CTRL.term, participation: 0, homework: 0, behavior: 0, quizzes: 0 };
        DB.coursework.push(cw);
      }
      cw[key] = normDigits(inp.value) === '' ? 0 : num(inp.value);
    });
    if (save()) { toast('اتحفظت أعمال السنة'); openCoursework(); }
  };
  $('#cw-back').onclick = function () { renderControl(); };
}
function cwCell(sid, key, val) {
  return '<td><input class="cwc" data-stu="' + sid + '" data-c="' + key + '" inputmode="numeric" value="' + (val === '' || val == null ? '' : ar(val)) + '" placeholder="—"></td>';
}

/* ===== النتيجة والترتيب ===== */
function renderResults() {
  var classes = ctrlClasses();
  var cid = CTRL.classId || (classes[0] && classes[0].id);
  CTRL.classId = cid;
  var rows = classRanking(cid, CTRL.term);
  var top = rows[0];
  var passCount = rows.filter(function (r) { return r.pass; }).length;
  var h = '<div class="sec"><div class="stat-grid">'
    + stat('طلبة الفصل', ar(rows.length))
    + stat('ناجحين', ar(passCount))
    + stat('متوسط الفصل', pct(classAvg(cid, CTRL.term)))
    + stat('الأول', top ? esc(top.student.name.split(' ')[0] + ' ' + top.student.name.split(' ')[1]) : '—')
    + '</div></div>';
  h += '<div class="sec"><div class="chips">';
  classes.forEach(function (c) {
    h += '<button class="chip' + (c.id === cid ? ' on' : '') + '" data-rcls="' + c.id + '">' + esc(c.name) + '</button>';
  });
  h += '</div></div>';
  h += '<div class="sec"><div class="sec-head"><h2>ترتيب الفصل — ' + esc(cls(cid).name) + '</h2>'
    + '<span class="hint">' + esc(DB.school.term === 'term1' ? 'الترم الأول' : 'الترم الثاني') + '</span></div>'
    + '<div class="card tight"><div class="tbl-wrap"><table class="tbl"><thead><tr>'
    + '<th>#</th><th>الطالب</th><th>المجموع</th><th>النسبة</th><th>التقدير</th><th>الحالة</th><th></th></tr></thead><tbody>';
  rows.forEach(function (r) {
    h += '<tr class="' + (r.rank <= 3 ? 'top' : '') + '"><td class="num">' + ar(r.rank) + '</td>'
      + '<td>' + esc(r.student.name) + '</td>'
      + '<td class="num">' + ar(r.total) + ' من ' + ar(r.max) + '</td>'
      + '<td class="num">' + pct(r.pct) + '</td>'
      + '<td>' + gradeTag(r.grade) + '</td>'
      + '<td>' + (r.pass ? '<span class="tag ok">ناجح</span>' : '<span class="tag bad">راسب</span>') + '</td>'
      + '<td><button class="btn sm soft" data-cert="' + r.student.id + '">شهادة</button></td></tr>';
  });
  h += '</tbody></table></div></div></div>';
  h += '<div class="sec"><div class="btn-row"><button class="btn primary" id="print-all">طباعة شهادات الفصل كلها</button>'
    + '<button class="btn" id="res-back">رجوع للكنترول</button></div></div>';
  $('#view').innerHTML = h;
  $$('[data-rcls]').forEach(function (b) { b.onclick = function () { CTRL.classId = b.getAttribute('data-rcls'); renderResults(); }; });
  $$('[data-cert]').forEach(function (b) { b.onclick = function () { certPreview(b.getAttribute('data-cert')); }; });
  $('#print-all').onclick = function () { printCerts(cid); };
  $('#res-back').onclick = function () { go('control'); };
}

/* ===== الشهادة ===== */
function certHTML(studentId, rank, total) {
  var s = stu(studentId);
  var rows = '';
  DB.subjects.forEach(function (sub) {
    var r = subjectResult(studentId, sub.id, DB.school.term);
    rows += r.absent
      ? '<tr style="color:#94a3b8"><td>' + esc(sub.name) + '</td><td><span style="text-decoration:line-through">' + ar(r.cwScore) + '</span></td><td>غائب</td><td><b>—</b></td><td><span style="font-size:10px">مش محسوبة</span></td></tr>'
      : '<tr><td>' + esc(sub.name) + '</td><td>' + ar(r.cwScore) + '</td><td>' + ar(r.examScore) + '</td><td><b>' + ar(r.total) + '</b></td><td>' + esc(r.grade) + '</td></tr>';
  });
  var lastEx = DB.exams.filter(function (e) { return e.classId === s.classId && e.term === DB.school.term && e.title.indexOf('آخر') >= 0; })[0];
  var lastExamDate = lastEx ? String(lastEx.date).slice(0, 7) : '';
  var t = total || studentTotals(studentId, DB.school.term);
  var rankTxt = rank ? 'الترتيب في المجموع الكلي: ' + ar(rank) + ' من ' + ar(classStudents(s.classId).length) : '';
  return '<div class="cert">'
    + '<div class="head"><div style="font-size:11px;text-align:center;width:70px">وزارة التربية والتعليم<br>' + esc(DB.school.admin) + '</div>'
    + '<div class="t"><h1>' + esc(DB.school.name) + '</h1><div class="s">العام الدراسي ' + ar(DB.school.year) + ' — ' + (DB.school.term === 'term1' ? 'الفصل الدراسي الأول' : 'الفصل الدراسي الثاني') + '</div></div>'
    + '<div style="font-size:11px;text-align:center;width:70px">شهادة<br>نتيجة</div></div>'
    + '<h2>شهادة نتيجة الطالب</h2>'
    + '<div style="font-size:11px;text-align:center;margin:-4px 0 8px">الفترة: أعمال السنة + امتحان آخر الترم' + (lastExamDate ? ' (' + monthArFull(lastExamDate) + ')' : '') + ' — مش امتحانات شهر</div>'
    + '<div class="who">الاسم: <b>' + esc(s.name) + '</b> · كود الطالب: ' + ar(s.code) + ' · ' + esc(cls(s.classId).name) + '</div>'
    + '<table><thead><tr><th>المادة</th><th>أعمال السنة (٢٠)</th><th>الامتحان (٨٠)</th><th>المجموع</th><th>التقدير</th></tr></thead><tbody>'
    + rows + '</tbody></table>'
    + '<div class="tot">المجموع الكلي: ' + ar(t.total) + ' من ' + ar(t.max) + ' · النسبة ' + pct(t.pct) + ' · التقدير ' + esc(t.grade) + (t.pass ? ' · <span style="color:#15803d">ناجح</span>' : ' · <span style="color:#b91c1c">له دور ثاني</span>') + (rankTxt ? ' · ' + rankTxt : '') + (t.absent && t.absent.length ? ' · <span style="font-size:11px">مش محسوب: ' + esc(t.absent.join(' · ')) + ' (غياب)</span>' : '') + '</div>'
    + '<div class="sign"><div><div class="ln">رائد الفصل</div></div><div><div class="ln">شؤون الطلبة</div></div><div><div class="ln">مدير المدرسة<br>' + esc(DB.school.principal) + '</div></div></div>'
    + '<div class="foot">شهادة صادرة من منصة مدرسة برو — ' + ar(new Date().toLocaleDateString('en-GB').split('/').reverse().join('/')) + '</div>'
    + '</div>';
}

function openCert(studentId) {
  var rows = classRanking(stu(studentId).classId, DB.school.term);
  var r = rows.filter(function (x) { return x.student.id === studentId; })[0];
  $('#printArea').innerHTML = certHTML(studentId, r ? r.rank : 0);
  $('#printArea').hidden = false;
  window.print();
  setTimeout(function () { $('#printArea').hidden = true; }, 400);
}
function printCerts(cid) {
  var rows = classRanking(cid, DB.school.term);
  $('#printArea').innerHTML = rows.map(function (r) { return certHTML(r.student.id, r.rank); }).join('');
  $('#printArea').hidden = false;
  window.print();
  setTimeout(function () { $('#printArea').hidden = true; }, 400);
}
function printMarksSheet(e) {
  var studs = classStudents(e.classId);
  var body = studs.map(function (s, i) {
    var m = markOf(e.id, s.id);
    return '<tr><td>' + ar(i + 1) + '</td><td>' + esc(s.name) + '</td><td>' + ar(s.code) + '</td><td>'
      + (m && m.absent ? 'غائب' : ar(m && m.mark != null ? m.mark : '')) + '</td><td></td></tr>';
  }).join('');
  $('#printArea').innerHTML = '<div class="cert"><div class="head"><div class="t"><h1>' + esc(DB.school.name) + '</h1>'
    + '<div class="s">كشف رصد درجات — ' + esc(subj(e.subject).name) + ' — ' + esc(e.title) + ' — ' + esc(cls(e.classId).name) + '</div></div></div>'
    + '<table style="margin-top:14px"><thead><tr><th>م</th><th>اسم الطالب</th><th>الكود</th><th>الدرجة من ' + ar(e.max) + '</th><th>ملاحظات</th></tr></thead><tbody>' + body + '</tbody></table>'
    + '<div class="sign"><div><div class="ln">مدرس المادة</div></div><div><div class="ln">الكنترول</div></div><div><div class="ln">مدير المدرسة</div></div></div></div>';
  $('#printArea').hidden = false;
  window.print();
  setTimeout(function () { $('#printArea').hidden = true; }, 400);
}

/* ===== sheet ===== */
function sheet(html) {
  var w = $('#sheet');
  w.innerHTML = '<div class="sheet"><button class="btn sm x" id="sheet-x">إغلاق</button>' + html + '</div>';
  w.hidden = false;
  $('#sheet-x').onclick = closeSheet;
  w.onclick = function (ev) { if (ev.target === w) closeSheet(); };
}
function closeSheet() { $('#sheet').hidden = true; $('#sheet').innerHTML = ''; }
