/* مدرسة برو — الأكاديمية باسم المدرس */
'use strict';

var ACAD = { teacherId: '' };
var ACAD_COLORS = [
  { c: '#1e3a8a', cd: '#172554', cs: '#dbeafe', name: 'كحلي' },
  { c: '#0f766e', cd: '#0b5a54', cs: '#ccfbf1', name: 'تركواز' },
  { c: '#7c3aed', cd: '#5b21b6', cs: '#ede9fe', name: 'بنفسجي' },
  { c: '#b91c1c', cd: '#7f1d1d', cs: '#fee2e2', name: 'أحمر' },
  { c: '#b45309', cd: '#78350f', cs: '#fef3c7', name: 'عسلي' },
  { c: '#0e7490', cd: '#155e75', cs: '#cffafe', name: 'أزرق' }
];

function studentsWord(n) {
  n = num(n);
  if (n === 1) return 'طالب واحد';
  if (n === 2) return 'طالبان';
  if (n >= 3 && n <= 10) return 'طلاب';
  return 'طالب';
}
function acadTeacherId() {
  if (role() === 'teacher') return myTeacher().id;
  if (!ACAD.teacherId) ACAD.teacherId = (DB.teachers[0] || {}).id;
  return ACAD.teacherId;
}
function acadOf(tid) {
  if (!DB.academy) DB.academy = {};
  if (!DB.academy[tid]) {
    var t = teacher(tid) || { name: 'مدرس', subject: 'ar' };
    DB.academy[tid] = {
      name: t.name, line: subj(t.subject).name, badge: '', bio: '',
      color: '#1e3a8a', colorDark: '#172554', colorSoft: '#dbeafe',
      letter: (t.name || '؟').replace('أ. ', '').trim().charAt(0),
      wa: t.phone || DB.school.phone, tel: t.phone || DB.school.phone,
      courses: []
    };
  }
  return DB.academy[tid];
}
function acadLink(tid) {
  var a = acadOf(tid);
  var payload = {
    n: a.name, s: a.line, g: a.badge, b: a.bio, l: a.letter,
    c: a.color, cd: a.colorDark, cs: a.colorSoft,
    p: normDigits(a.wa).replace(/\D/g, ''), tel: normDigits(a.tel).replace(/\D/g, ''),
    sch2: DB.school.name,
    k: (a.courses || []).map(function (x) { return { t: x.title, s: x.schedule, n: x.seats, p: x.price }; })
  };
  var json = JSON.stringify(payload);
  var bytes = new TextEncoder().encode(json);
  var bin = '';
  for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  var b64 = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  var base = location.href.split('#')[0].replace(/[^/]*$/, '');
  return base + 'academy.html#d=' + b64;
}

function renderAcademy() {
  var tid = acadTeacherId();
  var a = acadOf(tid);
  var link = acadLink(tid);
  var isTeacherRole = role() === 'teacher';

  var h = '';
  if (!isTeacherRole) {
    h += '<div class="chips">';
    DB.teachers.forEach(function (t) {
      h += '<button class="chip' + (t.id === tid ? ' on' : '') + '" data-at="' + t.id + '">' + esc(t.name) + '</button>';
    });
    h += '</div>';
  }

  h += '<div class="sec"><div class="sec-head"><h2>معاينة الأكاديمية</h2><span class="hint">زي ما الطالب هيشوفها</span></div>'
    + '<div class="card" style="padding:0;overflow:hidden"><iframe id="acad-frame" title="معاينة" style="width:100%;height:520px;border:0;background:#fff" src="' + esc(link) + '"></iframe></div>'
    + '<div class="btn-row" style="margin-top:10px">'
    + '<button class="btn primary" id="acad-copy">انسخ رابط الأكاديمية</button>'
    + '<a class="btn" id="acad-open" href="' + esc(link) + '" target="_blank" rel="noopener">افتح الصفحة</a>'
    + '</div>'
    + '<div class="hintline">الرابط شايل بيانات المدرس جواه — بيفتح لأي حد من غير حساب ومن غير بيانات المدرسة.</div></div>';

  h += '<div class="sec"><div class="sec-head"><h2>بيانات المدرس</h2></div><div class="card">'
    + '<div class="field"><label>الاسم الظاهر على الصفحة</label><input id="a-name" value="' + esc(a.name) + '"></div>'
    + '<div class="two"><div class="field"><label>السطر التاني</label><input id="a-line" value="' + esc(a.line) + '"></div>'
    + '<div class="field"><label>شارة (اختياري)</label><input id="a-badge" value="' + esc(a.badge) + '" placeholder="مثال: خبرة ١٢ سنة"></div></div>'
    + '<div class="field"><label>نبذة</label><textarea id="a-bio" rows="3" placeholder="اكتب سطرين عن أسلوب الشرح والمواعيد">' + esc(a.bio) + '</textarea></div>'
    + '<div class="two"><div class="field"><label>واتساب الحجز (لاتيني)</label><input id="a-wa" inputmode="tel" value="' + esc(phoneIn(a.wa)) + '"></div>'
    + '<div class="field"><label>تليفون (لاتيني)</label><input id="a-tel" inputmode="tel" value="' + esc(phoneIn(a.tel)) + '"></div></div>'
    + '<div class="field"><label>حرف اللوجو</label><input id="a-letter" maxlength="2" value="' + esc(a.letter) + '" style="width:90px"></div>'
    + '<div class="field"><label>لون الأكاديمية</label><div class="swatches">';
  ACAD_COLORS.forEach(function (c) {
    var on = c.c === a.color ? ' on' : '';
    h += '<button class="swatch' + on + '" data-color="' + c.c + '" data-cd="' + c.cd + '" data-cs="' + c.cs + '" title="' + c.name + '" style="background:' + c.c + '"></button>';
  });
  h += '</div></div>'
    + '<button class="btn primary block" id="a-save">حفظ البيانات</button></div></div>';

  h += '<div class="sec"><div class="sec-head"><h2>الكورسات والمجموعات</h2><span class="hint">' + ar((a.courses || []).length) + '</span></div><div class="card tight">';
  if (!(a.courses || []).length) h += '<div class="empty">لسه مفيش كورسات — ضيف أول واحد</div>';
  (a.courses || []).forEach(function (c, i) {
    h += '<div class="list-row wrap" style="cursor:default"><span class="av">' + ar(i + 1) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(c.title) + '</span>'
      + '<span class="sub">' + esc(c.schedule || '') + (c.seats ? ' · ' + ar(c.seats) + ' ' + studentsWord(c.seats) : '') + (c.price ? ' · ' + money(c.price) : '') + '</span></span>'
      + '<button class="btn sm" data-edit-c="' + i + '">تعديل</button>'
      + '<button class="btn sm danger" data-del-c="' + i + '">حذف</button></div>';
  });
  h += '</div><div class="btn-row" style="margin-top:10px"><button class="btn soft" id="a-add-course">+ كورس أو مجموعة</button></div></div>';

  $('#view').innerHTML = h;

  $$('[data-at]').forEach(function (b) {
    b.onclick = function () { ACAD.teacherId = b.getAttribute('data-at'); renderAcademy(); };
  });
  $$('[data-color]').forEach(function (b) {
    b.onclick = function () {
      var a2 = acadOf(tid);
      a2.color = b.getAttribute('data-color');
      a2.colorDark = b.getAttribute('data-cd');
      a2.colorSoft = b.getAttribute('data-cs');
      save(); renderAcademy();
    };
  });
  $('#a-save').onclick = function () {
    var a2 = acadOf(tid);
    a2.name = $('#a-name').value.trim() || a2.name;
    a2.line = $('#a-line').value.trim();
    a2.badge = $('#a-badge').value.trim();
    a2.bio = $('#a-bio').value.trim();
    a2.wa = normDigits($('#a-wa').value).replace(/\D/g, '');
    a2.tel = normDigits($('#a-tel').value).replace(/\D/g, '');
    a2.letter = $('#a-letter').value.trim().slice(0, 2) || a2.letter;
    if (save()) { toast('اتحفظت بيانات الأكاديمية'); renderAcademy(); }
  };
  $('#acad-copy').onclick = function () { copyText(acadLink(tid), 'اتنسخ رابط الأكاديمية'); };
  $('#a-add-course').onclick = function () { courseSheet(tid, -1); };
  $$('[data-edit-c]').forEach(function (b) { b.onclick = function () { courseSheet(tid, Number(b.getAttribute('data-edit-c'))); }; });
  $$('[data-del-c]').forEach(function (b) {
    b.onclick = function () {
      var i = Number(b.getAttribute('data-del-c'));
      var a2 = acadOf(tid);
      if (!confirm('تحذف «' + a2.courses[i].title + '»؟')) return;
      a2.courses.splice(i, 1);
      if (save()) { toast('اتحذف الكورس'); renderAcademy(); }
    };
  });
}

function courseSheet(tid, idx) {
  var a = acadOf(tid);
  var c = idx >= 0 ? a.courses[idx] : { title: '', schedule: '', seats: '', price: '' };
  var h = '<h3>' + (idx >= 0 ? 'تعديل كورس' : 'كورس جديد') + '</h3>'
    + '<div class="field"><label>اسم الكورس أو المجموعة</label><input id="k-title" value="' + esc(c.title) + '" placeholder="مثال: مجموعة الرياضيات — الصف الرابع"></div>'
    + '<div class="field"><label>المواعيد</label><input id="k-sch" value="' + esc(c.schedule) + '" placeholder="الأحد والثلاثاء ٤–٦ م"></div>'
    + '<div class="two"><div class="field"><label>عدد الطلاب</label><input id="k-seats" inputmode="numeric" value="' + esc(c.seats) + '"></div>'
    + '<div class="field"><label>السعر (جنيه)</label><input id="k-price" inputmode="decimal" value="' + esc(c.price) + '"></div></div>'
    + '<div class="btn-row"><button class="btn primary block" id="k-save">حفظ</button></div>';
  sheet(h);
  $('#k-save').onclick = function () {
    var title = $('#k-title').value.trim();
    if (!title) { toast('اكتب اسم الكورس', true); return; }
    var obj = {
      title: title,
      schedule: $('#k-sch').value.trim(),
      seats: normDigits($('#k-seats').value).replace(/\D/g, ''),
      price: num($('#k-price').value) || ''
    };
    if (idx >= 0) a.courses[idx] = obj; else a.courses.push(obj);
    if (save()) { closeSheet(); toast('اتحفظ الكورس'); renderAcademy(); }
  };
}

function copyText(txt, msg) {
  function done() { toast(msg || 'اتنسخ'); }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(done).catch(function () { fallback(); });
  } else fallback();
  function fallback() {
    var ta = document.createElement('textarea');
    ta.value = txt;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { toast('انسخ الرابط من هنا: ' + txt, true); }
    document.body.removeChild(ta);
  }
}
