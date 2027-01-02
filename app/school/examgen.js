/* مدرسة برو — الموديول ٩: الامتحان المولّد من بنك الأسئلة */
'use strict';

var GEN = { classId: '', subjectId: '', level: '', mode: 'list', examId: '', withKey: false, studentId: '', answers: {}, result: null, allBank: false, bankOnly: false };

function qLevelName(l) { return ({ easy: 'سهل', medium: 'متوسط', hard: 'صعب' })[l] || l; }
function qTypeName(t) { return ({ mcq: 'اختيار من متعدد', tf: 'صح أو غلط', short: 'إجابة قصيرة' })[t] || t; }
function qLevelMarks(l) { return ({ easy: 1, medium: 2, hard: 3 })[l] || 1; }
function bank(subjectId) { return (DB.qbank || []).filter(function (q) { return !subjectId || q.subject === subjectId; }); }
function bankUnits(subjectId) {
  var out = [];
  bank(subjectId).forEach(function (q) { if (out.indexOf(q.unit) < 0) out.push(q.unit); });
  return out;
}
function bankPool(subjectId, unit) { return bank(subjectId).filter(function (q) { return !unit || q.unit === unit; }); }
function genExams() { return DB.genExams || []; }
function genById(id) { return genExams().filter(function (e) { return e.id === id; })[0] || null; }
function genTotal(ex) { return (ex.questions || []).reduce(function (a, q) { return a + (q.marks || 0); }, 0); }
function genAttemptsOf(examId) { return (DB.genAttempts || []).filter(function (a) { return a.examId === examId; }); }
function qById(id) { return (DB.qbank || []).filter(function (q) { return q.id === id; })[0] || null; }

function normAns(s) {
  return String(s == null ? '' : s)
    .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 0x0660); })
    .replace(/\s+/g, ' ')
    .trim().toLowerCase();
}
function isRight(q, given) {
  if (q.type === 'mcq') return Number(given) === Number(q.answer);
  if (q.type === 'tf') return given === q.answer;
  if (q.type === 'short') return (q.accept || []).some(function (a) { return normAns(a) === normAns(given); });
  return false;
}

/* ===== الشاشة الرئيسية للمولد ===== */
function renderExamGen() {
  if (GEN.mode === 'paper') return renderGenPaper();
  if (GEN.mode === 'solve') return renderGenSolve();
  if (GEN.mode === 'result') return renderGenResult();
  var v = $('#view');
  var subs = [];
  (DB.qbank || []).forEach(function (q) { if (subs.indexOf(q.subject) < 0) subs.push(q.subject); });
  if (!GEN.subjectId || subs.indexOf(GEN.subjectId) < 0) GEN.subjectId = subs.length ? subs[0] : '';
  var list = bank(GEN.subjectId).filter(function (q) { return !GEN.level || q.level === GEN.level; });
  var exs = genExams().filter(function (e) { return !GEN.subjectId || e.subject === GEN.subjectId; });
  var attempts = (DB.genAttempts || []).length;

  var h = '';
  h += '<div class="sec"><div class="row-between" style="align-items:center"><div>'
    + '<div class="nm" style="font-size:15px">الامتحان المولّد</div>'
    + '<div class="sub">بيتولّد من بنك الأسئلة اللي عندك — مفيش أسئلة من فراغ</div></div>'
    + '<button class="btn sm soft" id="gen-back">← الامتحانات</button></div></div>';

  h += '<div class="sec"><div class="stat-grid">'
    + stat('أسئلة البنك', ar(bank('').length))
    + stat('امتحانات مولّدة', ar(genExams().length))
    + stat('اتحلّت على المنصة', ar(attempts))
    + stat('مستنية تصحيح', ar(0))
    + '</div></div>';

  h += '<div class="sec"><div class="sec-head"><h2>المادة</h2></div><div class="chips wrap2">';
  subs.forEach(function (s) {
    h += '<button class="chip' + (s === GEN.subjectId ? ' on' : '') + '" data-gen-sub="' + s + '">' + esc(subj(s).name) + '</button>';
  });
  h += '</div></div>';

  h += '<div class="sec"><div class="sec-head"><h2>امتحانات مولّدة</h2><span class="hint">' + qtyAr(exs.length, 'امتحان') + '</span></div>';
  if (!exs.length) {
    h += '<div class="card empty">مفيش امتحان مولّد للمادة دي. اضغط «امتحان جديد» وهو يختار من البنك.</div>';
  } else {
    h += '<div class="card tight">';
    exs.slice().reverse().forEach(function (e) {
      var at = genAttemptsOf(e.id).length;
      h += '<button class="list-row" data-gen-open="' + e.id + '">'
        + '<span class="av">' + ar(subj(e.subject).name.slice(0, 2)) + '</span>'
        + '<span class="grow"><span class="nm">' + esc(e.title) + '</span>'
        + '<span class="sub">' + esc(cls(e.classId).name) + (e.unit ? ' · ' + esc(e.unit) : '') + ' · ' + qtyAr((e.questions || []).length, 'سؤال')
        + ' · من ' + ar(genTotal(e)) + ' · ' + ar(e.minutes) + ' دقيقة'
        + (at ? ' · اتحل ' + ar(at) + '/' + ar(classStudents(e.classId).length) : '') + '</span></span>'
        + '<span class="end"><span class="tag mut">ورقة</span></span></button>';
    });
    h += '</div>';
  }
  h += '</div>';

  h += '<div class="sec"><div class="sec-head"><h2>بنك الأسئلة</h2><span class="hint">' + qtyAr(list.length, 'سؤال') + '</span></div><div class="chips">';
  [['', 'الكل'], ['easy', 'سهل'], ['medium', 'متوسط'], ['hard', 'صعب']].forEach(function (x) {
    h += '<button class="chip' + (GEN.level === x[0] ? ' on' : '') + '" data-gen-lvl="' + x[0] + '">' + x[1] + '</button>';
  });
  h += '</div><div class="card tight" style="margin-top:8px">';
  var shown = GEN.allBank ? list : list.slice(0, 6);
  if (!shown.length) h += '<div class="empty" style="padding:16px">مفيش أسئلة بالمستوى ده في المادة دي.</div>';
  shown.forEach(function (q) {
    h += '<div class="list-row wrap" style="cursor:default"><span class="grow"><span class="nm" style="font-size:13px">' + esc(q.text) + '</span>'
      + '<span class="sub">' + esc(q.unit) + ' · ' + qTypeName(q.type) + ' · ' + qLevelName(q.level) + '</span></span>'
      + '<span class="end"><span class="tag ' + (q.level === 'hard' ? 'warn' : 'mut') + '">' + ar(qLevelMarks(q.level)) + ' درجة</span></span></div>';
  });
  h += '</div>';
  if (list.length > 6) {
    h += '<div class="btn-row" style="margin-top:8px"><button class="btn sm soft" id="gen-allbank">' + (GEN.allBank ? 'أقل' : 'عرض كل الأسئلة (' + ar(list.length) + ')') + '</button></div>';
  }
  h += '</div>';

  h += '<div class="sec"><div class="btn-row">'
    + (can('control.marks') || isAdmin() ? '<button class="btn primary" id="gen-new">+ امتحان جديد</button>' : '')
    + (can('control.marks') || isAdmin() ? '<button class="btn soft" id="gen-addq">+ سؤال للبنك</button>' : '')
    + '</div><div class="note">التوليد بيختار من أسئلة البنك حسب المستوى، وبيطلع ورقة قابلة للطباعة + نموذج إجابة. لو الطالب حل على المنصة، التصحيح والدرجة بيتحسبوا لوحدهم ويدخلوا النتيجة.</div></div>';

  v.innerHTML = h;
  $('#gen-back').onclick = function () { CTRL.view = ''; renderControl(); };
  $$('[data-gen-sub]').forEach(function (b) { b.onclick = function () { GEN.subjectId = b.getAttribute('data-gen-sub'); renderExamGen(); }; });
  $$('[data-gen-lvl]').forEach(function (b) { b.onclick = function () { GEN.level = b.getAttribute('data-gen-lvl'); renderExamGen(); }; });
  $$('[data-gen-open]').forEach(function (b) { b.onclick = function () { openGen(b.getAttribute('data-gen-open'), false); }; });
  if ($('#gen-allbank')) $('#gen-allbank').onclick = function () { GEN.allBank = !GEN.allBank; renderExamGen(); };
  if ($('#gen-new')) $('#gen-new').onclick = genNewSheet;
  if ($('#gen-addq')) $('#gen-addq').onclick = addQuestionSheet;
}

/* ===== توليد امتحان ===== */
function shuffle(a) {
  a = a.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
function genMix(n) {
  var easy = Math.max(1, Math.round(n * 0.4));
  var hard = Math.max(1, Math.round(n * 0.2));
  var med = Math.max(0, n - easy - hard);
  return { easy: easy, medium: med, hard: hard };
}
function genNewSheet() {
  var classes = visibleClasses();
  if (!classes.length) { toast('مفيش فصول متاحة'); return; }
  var cid = GEN.classId && classes.some(function (c) { return c.id === GEN.classId; }) ? GEN.classId : classes[0].id;
  var h = '<h3>امتحان جديد من البنك</h3>'
    + '<div class="field"><label>الفصل</label><select id="g-cls">'
    + classes.map(function (c) { return '<option value="' + c.id + '"' + (c.id === cid ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('')
    + '</select></div>'
    + '<div class="field"><label>المادة</label><select id="g-sub">'
    + DB.subjects.map(function (s) { return '<option value="' + s.id + '"' + (s.id === GEN.subjectId ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join('')
    + '</select></div>'
    + '<div class="field"><label>الوحدة</label><select id="g-unit"></select></div>'
    + '<div class="field"><label>عنوان الورقة</label><input id="g-title" value="امتحان مولّد"></div>'
    + '<div class="field"><label>عدد الأسئلة</label><input id="g-n" inputmode="numeric" value="10"></div>'
    + '<div class="field"><label>المدة (دقيقة)</label><input id="g-min" inputmode="numeric" value="45"></div>'
    + '<div class="field"><label>التاريخ</label><input id="g-date" type="date" value="' + new Date().toISOString().slice(0, 10) + '"></div>'
    + '<div id="g-preview" class="note"></div>'
    + '<button class="btn primary block" id="g-go" style="margin-top:10px">ولّد الورقة</button>';
  sheet(h);
  arDateUI($('#sheet'));
  function fillUnits() {
    var sel = $('#g-unit'), sub = $('#g-sub').value;
    sel.innerHTML = '<option value="">كل الوحدات</option>' + bankUnits(sub).map(function (u) {
      return '<option value="' + esc(u) + '">' + esc(u) + ' (' + ar(bankPool(sub, u).length) + ')</option>';
    }).join('');
  }
  fillUnits();
  function preview() {
    var n = Math.max(3, Math.min(30, num($('#g-n').value) || 10));
    var mix = genMix(n);
    var pool = bankPool($('#g-sub').value, $('#g-unit').value);
    var marks = mix.easy * 1 + mix.medium * 2 + mix.hard * 3;
    $('#g-preview').innerHTML = 'التوزيع: ' + ar(mix.easy) + ' سهل · ' + ar(mix.medium) + ' متوسط · ' + ar(mix.hard) + ' صعب'
      + ' — الدرجة الكلية ' + ar(marks) + ' — ' + ($('#g-unit').value ? 'الوحدة دي فيها ' : 'البنك فيه ') + qtyAr(pool.length, 'سؤال') + '.';
  }
  ['#g-n', '#g-unit'].forEach(function (s) { $(s).oninput = preview; $(s).onchange = preview; });
  $('#g-sub').onchange = function () { fillUnits(); preview(); };
  preview();
  $('#g-go').onclick = function () {
    var sub = $('#g-sub').value, n = Math.max(3, Math.min(30, num($('#g-n').value) || 10));
    var ex = generateExam({
      classId: $('#g-cls').value, subject: sub, title: ($('#g-title').value.trim() && $('#g-title').value.trim() !== 'امتحان مولّد') ? $('#g-title').value.trim() : ('امتحان مولّد — ' + subj(sub).name),
      n: n, unit: $('#g-unit').value, minutes: Math.max(10, num($('#g-min').value) || 45), date: $('#g-date').value || new Date().toISOString().slice(0, 10)
    });
    if (!ex) return;
    closeSheet();
    openGen(ex.id, false);
    toast('اتولّدت الورقة — ' + ar(ex.questions.length) + ' سؤال من ' + ar(genTotal(ex)) + ' درجة');
  };
}
function generateExam(o) {
  var mix = genMix(o.n);
  var pool = bankPool(o.subject, o.unit);
  var picked = [];
  ['easy', 'medium', 'hard'].forEach(function (lv) {
    var want = mix[lv];
    var avail = shuffle(pool.filter(function (q) { return q.level === lv && picked.indexOf(q) < 0; }));
    avail.slice(0, want).forEach(function (q) { picked.push(q); });
  });
  /* لو مستوى ناقص، نكمّل من الباقي عشان العدد مايقلش */
  if (picked.length < o.n) {
    shuffle(pool.filter(function (q) { return picked.indexOf(q) < 0; })).slice(0, o.n - picked.length).forEach(function (q) { picked.push(q); });
  }
  if (!picked.length) { toast(o.unit ? 'الوحدة دي مفيهاش أسئلة في البنك' : 'البنك مفيهوش أسئلة للمادة دي'); return null; }
  picked = shuffle(picked).slice(0, o.n);
  var id = 'gx-' + Date.now().toString(36);
  var examRowId = 'e-' + Date.now().toString(36);
  var ex = {
    id: id, examRowId: examRowId, classId: o.classId, subject: o.subject, term: DB.school.term,
    title: o.title, unit: o.unit || '', date: o.date, minutes: o.minutes, createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    createdBy: (currentUser() || {}).name || '',
    questions: picked.map(function (q) { return { qid: q.id, marks: qLevelMarks(q.level), level: q.level, type: q.type }; })
  };
  DB.genExams = DB.genExams || [];
  DB.genExams.push(ex);
  /* صف في الكنترول عشان الدرجات تدخل النتيجة زي أي امتحان */
  DB.exams.push({ id: examRowId, classId: o.classId, subject: o.subject, term: DB.school.term, title: o.title, type: 'مولّد', date: o.date, max: genTotal(ex), genExamId: id });
  save();
  return ex;
}

/* ===== الورقة ونموذج الإجابة ===== */
function openGen(id, withKey) {
  GEN.examId = id; GEN.withKey = !!withKey; GEN.mode = 'paper';
  renderExamGen();
}
function paperBody(ex, withKey) {
  var subs = subj(ex.subject).name;
  var head = '<div class="head"><div class="t"><h1>' + esc(DB.school.name) + '</h1>'
    + '<div class="s">امتحان ' + esc(subs) + (ex.unit ? ' (' + esc(ex.unit) + ')' : '') + ' — ' + esc(cls(ex.classId).name) + ' — ' + (DB.school.term === 'term1' ? 'الترم الأول' : 'الترم الثاني')
    + ' — ' + fullDateAr(ex.date) + '</div>'
    + '<div class="s">الزمن: ' + ar(ex.minutes) + ' دقيقة · الدرجة الكلية: ' + ar(genTotal(ex)) + '</div></div></div>';
  var st = '<div class="paper-id">الاسم: ................................................ &nbsp; الصف: ' + esc(cls(ex.classId).name.replace(/^الصف\s+/, '')) + ' &nbsp; التاريخ: ' + fullDateAr(ex.date) + '</div>';
  var body = (ex.questions || []).map(function (it, i) {
    var q = qById(it.qid);
    if (!q) return '';
    var h = '<div class="q"><div class="q-top"><span class="q-no">' + ar(i + 1) + '</span>'
      + '<span class="q-text">' + esc(q.text) + '</span>'
      + '<span class="q-marks">(' + ar(it.marks) + ')</span></div>';
    if (q.type === 'mcq') {
      h += '<div class="q-ch">' + (q.choices || []).map(function (c, ci) {
        var letter = ['أ', 'ب', 'ج', 'د'][ci];
        return '<span class="q-c' + (withKey && ci === q.answer ? ' right' : '') + '"><b>' + letter + '</b>) ' + esc(c) + '</span>';
      }).join('') + '</div>';
    } else if (q.type === 'tf') {
      h += '<div class="q-ch"><span class="q-c' + (withKey && q.answer === true ? ' right' : '') + '">( ) صح</span><span class="q-c' + (withKey && q.answer === false ? ' right' : '') + '">( ) غلط</span></div>';
    } else {
      h += '<div class="q-line"></div>';
    }
    if (withKey) h += '<div class="q-key">الإجابة: ' + esc(keyText(q)) + '</div>';
    return h + '</div>';
  }).join('');
  var foot = '<div class="foot">' + esc(DB.school.name) + ' — ' + esc(DB.school.admin) + ' — ' + phone(DB.school.phone) + ' — انتهت الأسئلة</div>';
  return head + st + body + foot;
}
function keyText(q) {
  if (q.type === 'mcq') return ['أ', 'ب', 'ج', 'د'][q.answer] + ') ' + (q.choices || [])[q.answer];
  if (q.type === 'tf') return q.answer ? 'صح' : 'غلط';
  return (q.accept || []).join(' / ');
}
function renderGenPaper() {
  var ex = genById(GEN.examId);
  if (!ex) { GEN.mode = 'list'; return renderExamGen();
  }
  var v = $('#view');
  var h = '<div class="sec"><div class="row-between" style="align-items:center"><div>'
    + '<div class="nm" style="font-size:15px">' + esc(ex.title) + '</div>'
    + '<div class="sub">' + esc(subj(ex.subject).name) + ' · ' + esc(cls(ex.classId).name) + ' · ' + qtyAr(ex.questions.length, 'سؤال') + ' · من ' + ar(genTotal(ex)) + '</div></div>'
    + '<button class="btn sm soft" id="p-back">← رجوع</button></div></div>';
  h += '<div class="sec"><div class="btn-row">'
    + '<button class="btn primary" id="p-print">طباعة الورقة</button>'
    + '<button class="btn soft" id="p-key">' + (GEN.withKey ? 'إخفاء نموذج الإجابة' : 'نموذج الإجابة') + '</button>'
    + '<button class="btn" id="p-solve">حل على المنصة</button>'
    + '</div></div>';
  h += '<div class="sec"><div class="card"><div class="gen-paper">' + paperBody(ex, GEN.withKey) + '</div></div></div>';
  v.innerHTML = h;
  $('#p-back').onclick = function () { GEN.mode = 'list'; renderExamGen(); };
  $('#p-key').onclick = function () { GEN.withKey = !GEN.withKey; renderGenPaper(); };
  $('#p-solve').onclick = function () { GEN.mode = 'solve'; GEN.answers = {}; GEN.studentId = ''; renderGenSolve(); };
  $('#p-print').onclick = function () {
    $('#printArea').innerHTML = '<div class="cert">' + paperBody(ex, false) + '</div>';
    $('#printArea').hidden = false; window.print();
    setTimeout(function () { $('#printArea').hidden = true; }, 400);
  };
}

/* ===== الحل على المنصة والتصحيح التلقائي ===== */
function renderGenSolve() {
  var ex = genById(GEN.examId);
  if (!ex) { GEN.mode = 'list'; return renderExamGen(); }
  var studs = classStudents(ex.classId);
  var v = $('#view');
  var h = '<div class="sec"><div class="row-between" style="align-items:center"><div>'
    + '<div class="nm" style="font-size:15px">' + esc(ex.title) + ' — حل على المنصة</div>'
    + '<div class="sub">نفس الورقة المطبوعة — ' + qtyAr((ex.questions || []).length, 'سؤال') + ' · من ' + ar(genTotal(ex)) + ' · الدرجة بتتحسب لوحدها من نموذج الإجابة</div></div>'
    + '<button class="btn sm soft" id="s-back">← رجوع</button></div></div>';
  h += '<div class="sec"><div class="field"><label>الطالب</label><select id="s-stud">'
    + '<option value="">اختار الطالب</option>'
    + studs.map(function (s) { return '<option value="' + s.id + '"' + (GEN.studentId === s.id ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join('')
    + '</select></div></div>';
  h += '<div class="sec">';
  (ex.questions || []).forEach(function (it, i) {
    var q = qById(it.qid);
    if (!q) return;
    var a = GEN.answers[q.id];
    h += '<div class="card q-solve"><div class="q-top"><span class="q-no">' + ar(i + 1) + '</span>'
      + '<span class="q-text">' + esc(q.text) + '</span><span class="q-marks">(' + ar(it.marks) + ')</span></div>';
    if (q.type === 'mcq') {
      h += '<div class="chips wrap2" style="margin-top:6px">' + (q.choices || []).map(function (c, ci) {
        return '<button class="chip' + (Number(a) === ci ? ' on' : '') + '" data-ans="' + q.id + '" data-val="' + ci + '">' + ['أ', 'ب', 'ج', 'د'][ci] + ') ' + esc(c) + '</button>';
      }).join('') + '</div>';
    } else if (q.type === 'tf') {
      h += '<div class="chips" style="margin-top:6px">'
        + '<button class="chip' + (a === true ? ' on' : '') + '" data-ans="' + q.id + '" data-val="true">صح</button>'
        + '<button class="chip' + (a === false ? ' on' : '') + '" data-ans="' + q.id + '" data-val="false">غلط</button></div>';
    } else {
      h += '<input class="q-in" data-ans-txt="' + q.id + '" value="' + esc(a == null ? '' : a) + '" placeholder="اكتب الإجابة">';
    }
    h += '</div>';
  });
  h += '</div>';
  h += '<div class="sec"><button class="btn primary block" id="s-go">صحّح وسجّل الدرجة</button>'
    + '<div class="note">الأسئلة القصيرة بتتصحح لو الإجابة مطابقة لنموذج الإجابة (بعد تجاهل التشكيل والهمزات).</div></div>';
  v.innerHTML = h;
  $('#s-back').onclick = function () { GEN.mode = 'paper'; renderGenPaper(); };
  $('#s-stud').onchange = function () { GEN.studentId = this.value; };
  $$('[data-ans]').forEach(function (b) {
    b.onclick = function () {
      var qid = b.getAttribute('data-ans'), val = b.getAttribute('data-val');
      GEN.answers[qid] = val === 'true' ? true : val === 'false' ? false : Number(val);
      renderGenSolve();
    };
  });
  $$('[data-ans-txt]').forEach(function (inp) {
    inp.oninput = function () { GEN.answers[inp.getAttribute('data-ans-txt')] = inp.value; };
  });
  $('#s-go').onclick = function () {
    if (!GEN.studentId) { toast('اختار الطالب الأول'); return; }
    var score = 0, total = genTotal(ex), rows = [];
    (ex.questions || []).forEach(function (it, i) {
      var q = qById(it.qid); if (!q) return;
      var given = GEN.answers[q.id];
      var ok = isRight(q, given);
      if (ok) score += it.marks;
      rows.push({ i: i + 1, q: q, marks: it.marks, given: given, ok: ok });
    });
    var att = {
      id: 'ga-' + Date.now().toString(36), examId: ex.id, examRowId: ex.examRowId, studentId: GEN.studentId,
      at: new Date().toISOString().slice(0, 16).replace('T', ' '), score: score, total: total, rows: rows.map(function (r) { return { qid: r.q.id, ok: r.ok }; })
    };
    DB.genAttempts = DB.genAttempts || [];
    DB.genAttempts.push(att);
    /* الدرجة تدخل الكنترول والنتيجة */
    var m = markOf(ex.examRowId, GEN.studentId);
    if (m) { m.mark = score; m.absent = false; }
    else DB.marks.push({ id: 'm-' + Date.now().toString(36), examId: ex.examRowId, studentId: GEN.studentId, mark: score, absent: false });
    save();
    GEN.result = { att: att, rows: rows };
    GEN.mode = 'result';
    renderGenResult();
    toast('الدرجة ' + ar(score) + ' من ' + ar(total));
  };
}
function renderGenResult() {
  var r = GEN.result;
  var ex = genById(GEN.examId) || {};
  if (!r) { GEN.mode = 'list'; return renderExamGen(); }
  var v = $('#view');
  var st = stu(r.att.studentId);
  var pctv = r.att.total ? Math.round((r.att.score / r.att.total) * 100) : 0;
  var h = '<div class="sec"><div class="row-between" style="align-items:center"><div>'
    + '<div class="nm" style="font-size:15px">نتيجة ' + esc(st ? st.name : '') + '</div>'
    + '<div class="sub">' + esc(ex.title) + ' · اتصححت لوحدها واتسجلت في الكنترول</div></div>'
    + '<button class="btn sm soft" id="r-back">← رجوع</button></div></div>';
  h += '<div class="sec"><div class="stat-grid">'
    + stat('الدرجة', ar(r.att.score) + ' من ' + ar(r.att.total))
    + stat('النسبة', pct(pctv))
    + stat('صح', ar(r.rows.filter(function (x) { return x.ok; }).length))
    + stat('غلط', ar(r.rows.filter(function (x) { return !x.ok; }).length))
    + '</div></div>';
  h += '<div class="sec"><div class="card">';
  r.rows.forEach(function (x) {
    h += '<div class="res-row"><div class="res-q">' + ar(x.i) + '. ' + esc(x.q.text) + '</div>'
      + '<div class="res-meta"><span class="tag ' + (x.ok ? 'ok' : 'warn') + '">' + (x.ok ? 'صح +' + ar(x.marks) : 'غلط') + '</span>'
      + '<span>إجابتك: ' + esc(givenText(x)) + '</span></div>'
      + '<div class="res-k">الصح: ' + esc(keyText(x.q)) + '</div></div>';
  });
  h += '</div></div>';
  v.innerHTML = h;
  $('#r-back').onclick = function () { GEN.mode = 'list'; renderExamGen(); };
}
function givenText(x) {
  var g = x.given, q = x.q;
  if (g == null || g === '') return '—';
  if (q.type === 'mcq') return ['أ', 'ب', 'ج', 'د'][g] + ') ' + (q.choices || [])[g];
  if (q.type === 'tf') return g ? 'صح' : 'غلط';
  return String(g);
}

/* ===== إضافة سؤال للبنك ===== */
function addQuestionSheet() {
  var h = '<h3>سؤال جديد للبنك</h3>'
    + '<div class="field"><label>المادة</label><select id="q-sub">'
    + DB.subjects.map(function (s) { return '<option value="' + s.id + '"' + (s.id === GEN.subjectId ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join('')
    + '</select></div>'
    + '<div class="field"><label>المستوى</label><select id="q-lvl"><option value="easy">سهل</option><option value="medium">متوسط</option><option value="hard">صعب</option></select></div>'
    + '<div class="field"><label>الوحدة</label><input id="q-unit" placeholder="مثال: النحو"></div>'
    + '<div class="field"><label>نص السؤال</label><input id="q-txt"></div>'
    + '<div class="field"><label>نوع السؤال</label><select id="q-type"><option value="mcq">اختيار من متعدد</option><option value="tf">صح أو غلط</option><option value="short">إجابة قصيرة</option></select></div>'
    + '<div id="q-extra"></div>'
    + '<button class="btn primary block" id="q-save" style="margin-top:10px">حفظ السؤال</button>';
  sheet(h);
  function extra() {
    var t = $('#q-type').value;
    var box = $('#q-extra');
    if (t === 'mcq') {
      box.innerHTML = '<div class="field"><label>الاختيارات (الصح في الأول)</label>'
        + '<input id="q-c1" placeholder="الاختيار الصح"><input id="q-c2" placeholder="اختيار" style="margin-top:6px">'
        + '<input id="q-c3" placeholder="اختيار" style="margin-top:6px"><input id="q-c4" placeholder="اختيار" style="margin-top:6px"></div>';
    } else if (t === 'short') {
      box.innerHTML = '<div class="field"><label>الإجابة الصح (أو أكثر، بينهم فاصلة)</label><input id="q-acc" placeholder="مثال: صغير، ضئيل"></div>';
    } else {
      box.innerHTML = '<div class="field"><label>الإجابة الصح</label><select id="q-tf"><option value="true">صح</option><option value="false">غلط</option></select></div>';
    }
  }
  $('#q-type').onchange = extra; extra();
  $('#q-save').onclick = function () {
    var t = $('#q-type').value, text = $('#q-txt').value.trim();
    if (!text) { toast('اكتب نص السؤال'); return; }
    var q = {
      id: 'q-' + Date.now().toString(36), subject: $('#q-sub').value, level: $('#q-lvl').value,
      type: t, unit: $('#q-unit').value.trim() || 'عام', text: text, marks: qLevelMarks($('#q-lvl').value)
    };
    if (t === 'mcq') {
      var ch = [$('#q-c1').value.trim(), $('#q-c2').value.trim(), $('#q-c3').value.trim(), $('#q-c4').value.trim()].filter(function (x) { return x; });
      if (ch.length < 2) { toast('محتاج اختيارين على الأقل'); return; }
      q.choices = ch; q.answer = 0;
    } else if (t === 'tf') {
      q.answer = $('#q-tf').value === 'true';
    } else {
      var acc = $('#q-acc').value.split(/[,،]/).map(function (x) { return x.trim(); }).filter(function (x) { return x; });
      if (!acc.length) { toast('اكتب الإجابة الصح'); return; }
      q.accept = acc;
    }
    DB.qbank = DB.qbank || [];
    DB.qbank.push(q);
    save(); closeSheet(); toast('اتضاف للبنك'); renderExamGen();
  };
}
