/* مدرسة برو — الفيديوهات المحمية */
'use strict';

var VID = { teacherId: '' };

function vidTeacherId() {
  if (role() === 'teacher') return myTeacher().id;
  if (!VID.teacherId) VID.teacherId = (DB.teachers[0] || {}).id;
  return VID.teacherId;
}
function vidList(tid) { return (DB.videos || []).filter(function (v) { return v.teacherId === tid; }); }
function vidLinks(vidId) { return (DB.videoLinks || []).filter(function (l) { return l.videoId === vidId; }); }
function durWord(m) { m = num(m); return m ? ar(m) + ' دقيقة' : ''; }

function watchLink(video, student, deviceCode) {
  var payload = {
    v: video.src, t: video.title, c: video.course || '', dur: video.duration || '',
    s: student ? student.name : 'طالب تجريبي',
    ph: student ? phoneIn(student.phone).replace(/\s/g, '').slice(-4) : '',
    dev: deviceCode || ''
  };
  var json = JSON.stringify(payload);
  var bytes = new TextEncoder().encode(json);
  var bin = '';
  for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  var b64 = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  var base = location.href.split('#')[0].replace(/[^/]*$/, '');
  return base + 'watch.html#d=' + b64;
}

function renderVideos() {
  var tid = vidTeacherId();
  var list = vidList(tid);
  var h = '';
  if (role() !== 'teacher') {
    h += '<div class="chips">';
    DB.teachers.forEach(function (t) {
      h += '<button class="chip' + (t.id === tid ? ' on' : '') + '" data-vt="' + t.id + '">' + esc(t.name) + '</button>';
    });
    h += '</div>';
  }

  var totalLinks = 0;
  list.forEach(function (v) { totalLinks += vidLinks(v.id).length; });
  h += '<div class="sec"><div class="stat-grid">'
    + stat('دروس المدرس', ar(list.length))
    + stat('روابط الطلاب', ar(totalLinks))
    + '</div></div>';

  h += '<div class="sec"><div class="sec-head"><h2>دروس الفيديو</h2><span class="hint">محمية باسم الطالب</span></div><div class="card tight">';
  if (!list.length) h += '<div class="empty">مفيش دروس لسه — ضيف أول درس</div>';
  list.forEach(function (v) {
    var n = vidLinks(v.id).length;
    h += '<div class="list-row wrap" style="cursor:default"><span class="av">▶</span>'
      + '<span class="grow"><span class="nm">' + esc(v.title) + '</span>'
      + '<span class="sub">' + esc(v.course || '') + (v.duration ? ' · ' + durWord(v.duration) : '') + '</span>'
      + '<span class="sub">' + (n ? 'اتولد ' + ar(n) + ' رابط' : 'لسه مفيش روابط') + '</span></span>'
      + '<button class="btn sm soft" data-watch="' + v.id + '">شاهد</button>'
      + '<button class="btn sm danger" data-delv="' + v.id + '">حذف</button></div>';
  });
  h += '</div><div class="btn-row" style="margin-top:10px"><button class="btn primary" id="v-add">+ درس جديد</button></div></div>';

  h += '<div class="sec"><div class="card note">'
    + 'كل رابط شايل اسم الطالب ورقمه، والووترمارك بيتحرك على الفيديو كل ٥ ثواني عشان أي تسجيل يبان. التحميل مقفول، والفيديو بيقف لو الطالب خرج من الصفحة. '
    + 'ولو عايز تقفله على جهاز واحد: الطالب يفتح الرابط ويبعتلك كود الجهاز اللي ظاهر تحته، وإنت تحطه في خانة «كود جهاز الطالب» وقت توليد الرابط.'
    + '</div></div>';

  $('#view').innerHTML = h;

  $$('[data-vt]').forEach(function (b) { b.onclick = function () { VID.teacherId = b.getAttribute('data-vt'); renderVideos(); }; });
  $$('[data-watch]').forEach(function (b) { b.onclick = function () { watchSheet(b.getAttribute('data-watch')); }; });
  $$('[data-delv]').forEach(function (b) {
    b.onclick = function () {
      var id = b.getAttribute('data-delv');
      var v = (DB.videos || []).filter(function (x) { return x.id === id; })[0];
      if (!v || !confirm('تحذف درس «' + v.title + '»؟')) return;
      DB.videos = DB.videos.filter(function (x) { return x.id !== id; });
      DB.videoLinks = (DB.videoLinks || []).filter(function (l) { return l.videoId !== id; });
      if (save()) { toast('اتحذف الدرس'); renderVideos(); }
    };
  });
  $('#v-add').onclick = function () { newVideoSheet(tid); };
}

function newVideoSheet(tid) {
  var acad = acadOf(tid);
  var courses = (acad.courses || []).map(function (c) { return c.title; });
  var h = '<h3>درس جديد</h3>'
    + '<div class="field"><label>عنوان الدرس</label><input id="v-title" placeholder="مثال: الدرس الثالث — جمع الكسور"></div>'
    + '<div class="field"><label>الكورس</label><select id="v-course">'
    + (courses.length ? courses.map(function (c) { return '<option>' + esc(c) + '</option>'; }).join('') : '<option>عام</option>')
    + '</select></div>'
    + '<div class="two"><div class="field"><label>المدة (دقيقة)</label><input id="v-dur" inputmode="numeric" value="12"></div>'
    + '<div class="field"><label>الملف</label><select id="v-src"><option value="media/demo.mp4">فيديو الديمو</option></select></div></div>'
    + '<div class="btn-row"><button class="btn primary block" id="v-save">حفظ الدرس</button></div>';
  sheet(h);
  $('#v-save').onclick = function () {
    var title = $('#v-title').value.trim();
    if (!title) { toast('اكتب عنوان الدرس', true); return; }
    if (!DB.videos) DB.videos = [];
    DB.videos.push({
      id: uid('vid'), teacherId: tid, title: title, course: $('#v-course').value,
      duration: normDigits($('#v-dur').value).replace(/\D/g, '') || '', src: $('#v-save') ? 'media/demo.mp4' : 'media/demo.mp4',
      created: todayISO()
    });
    if (save()) { closeSheet(); toast('اتضاف الدرس'); renderVideos(); }
  };
}

function watchSheet(vidId) {
  var v = (DB.videos || []).filter(function (x) { return x.id === vidId; })[0];
  if (!v) return;
  var students = classStudents(CTRL.classId).length ? classStudents(CTRL.classId) : DB.students.slice(0, 12);
  var h = '<h3>' + esc(v.title) + '</h3>'
    + '<div class="note">' + esc(v.course || '') + (v.duration ? ' · ' + durWord(v.duration) : '') + '</div>'
    + '<div class="field"><label>الطالب</label><select id="w-stu">'
    + DB.students.map(function (s) { return '<option value="' + s.id + '">' + esc(s.name) + ' — ' + esc(cls(s.classId).name) + '</option>'; }).join('')
    + '</select></div>'
    + '<div class="field"><label>كود جهاز الطالب (اختياري)</label><input id="w-dev" placeholder="dev-…" inputmode="latin"></div>'
    + '<div class="btn-row"><button class="btn primary block" id="w-gen">ولّد الرابط</button></div>'
    + '<div id="w-out" style="margin-top:10px"></div>';
  sheet(h);
  $('#w-gen').onclick = function () {
    var s = stu($('#w-stu').value);
    var link = watchLink(v, s, $('#w-dev').value.trim());
    if (!DB.videoLinks) DB.videoLinks = [];
    DB.videoLinks.push({ id: uid('vl'), videoId: v.id, studentId: s.id, at: todayISO(), dev: $('#w-dev').value.trim() });
    save();
    $('#w-out').innerHTML = '<div class="note" style="word-break:break-all;direction:ltr;text-align:left">' + esc(link) + '</div>'
      + '<div class="btn-row" style="margin-top:8px">'
      + '<button class="btn ok" id="w-copy">انسخ الرابط</button>'
      + '<a class="btn" href="' + esc(link) + '" target="_blank" rel="noopener">افتح</a></div>';
    $('#w-copy').onclick = function () { copyText(link, 'اتنسخ رابط الدرس'); };
    toast('اتولد رابط لـ' + s.name);
  };
}
