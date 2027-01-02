/* مدرسة برو — المكتبة والمخازن والعيادة */
'use strict';

var FAC = { tab: 'lib' };

function renderFac() {
  var tabs = [
    { id: 'lib', name: 'المكتبة' },
    { id: 'store', name: 'المخازن' },
    { id: 'clinic', name: 'العيادة' }
  ];
  var h = '<div class="chips">';
  tabs.forEach(function (t) { h += '<button class="chip' + (FAC.tab === t.id ? ' on' : '') + '" data-ftab="' + t.id + '">' + t.name + '</button>'; });
  h += '</div><div id="fac-body"></div>';
  $('#view').innerHTML = h;
  $$('[data-ftab]').forEach(function (b) { b.onclick = function () { FAC.tab = b.getAttribute('data-ftab'); renderFac(); }; });
  var body = $('#fac-body');
  if (FAC.tab === 'lib') body.innerHTML = facLibrary();
  else if (FAC.tab === 'store') body.innerHTML = facStore();
  else body.innerHTML = facClinic();
  bindFac();
}

/* ===== المكتبة ===== */
function bookById(id) { return (DB.books || []).filter(function (b) { return b.id === id; })[0] || null; }
function bookOut(id) { return (DB.loans || []).filter(function (l) { return l.bookId === id && !l.returned; }).length; }
function isLate(l) { return !l.returned && String(l.dueDate) < todayISO(); }

function facLibrary() {
  var books = DB.books || [];
  var loans = DB.loans || [];
  var open = loans.filter(function (l) { return !l.returned; });
  var late = open.filter(isLate);
  var h = '<div class="sec"><div class="stat-grid">'
    + stat('عناوين الكتب', ar(books.length))
    + stat('نسخ متاحة', ar(books.reduce(function (a, b) { return a + Math.max(0, num(b.copies) - bookOut(b.id)); }, 0)))
    + stat('مستعار دلوقتي', ar(open.length))
    + stat('متأخر رجوعه', ar(late.length))
    + '</div></div>';

  h += '<div class="sec"><div class="sec-head"><h2>الكتب</h2></div><div class="card tight">';
  books.forEach(function (b) {
    var out = bookOut(b.id);
    var free = Math.max(0, num(b.copies) - out);
    h += '<div class="list-row wrap" style="cursor:default"><span class="av">' + esc(b.title.slice(0, 2)) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(b.title) + '</span>'
      + '<span class="sub">' + esc(b.author) + ' · ' + esc(b.subject) + '</span>'
      + '<span class="sub">متاح ' + ar(free) + ' من ' + ar(b.copies) + (out ? ' · مستعار ' + ar(out) : '') + '</span></span>'
      + (free > 0 ? '<button class="btn sm soft" data-loan="' + b.id + '">استعارة</button>' : '<span class="tag bad">خلص</span>') + '</div>';
  });
  h += '</div></div>';

  h += '<div class="sec"><div class="sec-head"><h2>إعارات مفتوحة</h2><span class="hint">' + ar(open.length) + '</span></div><div class="card tight">';
  if (!open.length) h += '<div class="empty">مفيش إعارات مفتوحة</div>';
  open.forEach(function (l) {
    var b = bookById(l.bookId), s = stu(l.studentId);
    var late = isLate(l);
    h += '<div class="list-row wrap" style="cursor:default"><span class="av">' + esc(initials(s.name)) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(b ? b.title : '—') + '</span>'
      + '<span class="sub">' + esc(s.name) + ' · استلم ' + fullDateAr(l.date) + ' · يرجع ' + fullDateAr(l.dueDate) + '</span></span>'
      + (late ? '<span class="tag bad">متأخر</span>' : '<span class="tag ok">في الميعاد</span>')
      + '<button class="btn sm ok" data-return="' + l.id + '">إرجاع</button></div>';
  });
  h += '</div></div>';
  return h;
}

/* ===== المخازن ===== */
function facStore() {
  var items = DB.stockItems || [];
  var low = items.filter(function (i) { return num(i.qty) <= num(i.minQty); });
  var value = items.reduce(function (a, i) { return a + num(i.qty) * num(i.price); }, 0);
  var h = '<div class="sec"><div class="stat-grid">'
    + stat('أصناف', ar(items.length))
    + stat('نواقص', ar(low.length))
    + stat('قيمة المخزن', money(value))
    + '</div></div>';

  if (low.length) {
    h += '<div class="sec"><div class="sec-head"><h2>نواقص محتاجة طلب</h2></div><div class="card tight">';
    low.forEach(function (i) {
      h += '<div class="list-row" style="cursor:default"><span class="av">!</span>'
        + '<span class="grow"><span class="nm">' + esc(i.name) + '</span>'
        + '<span class="sub">باقي ' + qtyAr(i.qty, i.unit) + ' · الحد ' + qtyAr(i.minQty, i.unit) + '</span></span>'
        + (can('fac.issue') ? '<button class="btn sm soft" data-add-stock="' + i.id + '">إضافة</button>' : '') + '</div>';
    });
    h += '</div></div>';
  }

  h += '<div class="sec"><div class="sec-head"><h2>أصناف المخزن</h2></div><div class="card tight">';
  items.forEach(function (i) {
    var lowI = num(i.qty) <= num(i.minQty);
    h += '<div class="list-row wrap" style="cursor:default"><span class="av">' + esc(i.name.slice(0, 2)) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(i.name) + '</span>'
      + '<span class="sub">' + esc(i.category) + ' · سعر ' + unitDef(i.unit) + ' ' + money(i.price) + '</span>'
      + '<span class="sub">' + (lowI ? '<b style="color:#b91c1c">باقي ' + qtyAr(i.qty, i.unit) + '</b>' : 'باقي ' + qtyAr(i.qty, i.unit)) + '</span></span>'
      + (can('fac.issue')
        ? '<span class="acts" style="width:100%;display:flex;gap:8px;margin-top:6px">'
          + '<button class="btn sm" style="flex:1" data-out-stock="' + i.id + '">صرف</button>'
          + '<button class="btn sm soft" style="flex:1" data-add-stock="' + i.id + '">إضافة</button>'
          + '</span>'
        : '')
      + '</div>';
  });
  h += '</div></div>';
  return h;
}

/* ===== العيادة ===== */
function facClinic() {
  var visits = (DB.clinicVisits || []).slice().sort(function (a, b) { return String(b.date) < String(a.date) ? -1 : 1; });
  var today = visits.filter(function (v) { return v.date === todayISO(); });
  var h = '<div class="sec"><div class="stat-grid">'
    + stat('زيارات النهاردة', ar(today.length))
    + stat('إجمالي الزيارات', ar(visits.length))
    + stat('حالات متابعة', ar(visits.filter(function (v) { return v.follow; }).length))
    + '</div></div>';
  h += '<div class="sec"><div class="btn-row"><button class="btn primary" id="visit-add">+ زيارة جديدة</button></div></div>';
  h += '<div class="sec"><div class="sec-head"><h2>سجل الزيارات</h2></div><div class="card tight">';
  visits.slice(0, 30).forEach(function (v) {
    var s = stu(v.studentId);
    h += '<div class="list-row cl-row" style="cursor:default"><span class="av">' + esc(initials(s.name)) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(s.name) + ' — ' + esc(v.complaint) + '</span>'
      + '<span class="sub">' + esc(cls(s.classId).name) + ' · ' + fullDateAr(v.date) + '</span>'
      + '<span class="sub">' + esc(v.action) + (v.temp ? ' · حرارة ' + ar(String(v.temp).replace('.', '٫')) : '') + '</span></span>'
      + (v.follow ? '<span class="tag warn">متابعة</span>' : '<span class="tag ok">خرج</span>') + '</div>';
  });
  h += '</div></div>';
  return h;
}

function bindFac() {
  $$('[data-loan]').forEach(function (b) {
    b.onclick = function () { loanSheet(b.getAttribute('data-loan')); };
  });
  $$('[data-return]').forEach(function (b) {
    b.onclick = function () {
      var l = (DB.loans || []).filter(function (x) { return x.id === b.getAttribute('data-return'); })[0];
      if (!l) return;
      l.returned = true; l.returnedAt = todayISO();
      if (save()) { toast('اتسجل الإرجاع'); renderFac(); }
    };
  });
  $$('[data-out-stock]').forEach(function (b) { b.onclick = function () { stockSheet(b.getAttribute('data-out-stock'), 'صرف'); }; });
  $$('[data-add-stock]').forEach(function (b) { b.onclick = function () { stockSheet(b.getAttribute('data-add-stock'), 'إضافة'); }; });
  if ($('#visit-add')) $('#visit-add').onclick = visitSheet;
}

function loanSheet(bookId) {
  var b = bookById(bookId);
  var h = '<h3>استعارة: ' + esc(b.title) + '</h3>'
    + '<div class="field"><label>الطالب</label><select id="l-stu">'
    + DB.students.map(function (s) { return '<option value="' + s.id + '">' + esc(s.name) + ' — ' + esc(cls(s.classId).name) + '</option>'; }).join('')
    + '</select></div>'
    + '<div class="two"><div class="field"><label>تاريخ الاستلام</label><input id="l-date" type="date" value="' + todayISO() + '"></div>'
    + '<div class="field"><label>الرجوع</label><input id="l-due" type="date" value="' + shiftDays(todayISO(), 14) + '"></div></div>'
    + '<div class="btn-row"><button class="btn primary block" id="l-save">تسجيل الاستعارة</button></div>';
  sheet(h);
  $('#l-save').onclick = function () {
    DB.loans.push({ id: uid('loan'), bookId: bookId, studentId: $('#l-stu').value, date: $('#l-date').value, dueDate: $('#l-due').value, returned: false });
    if (save()) { closeSheet(); toast('اتسجلت الاستعارة'); renderFac(); }
  };
}

function stockSheet(itemId, kind) {
  var it = (DB.stockItems || []).filter(function (x) { return x.id === itemId; })[0];
  if (!it) return;
  var h = '<h3>' + kind + ': ' + esc(it.name) + '</h3>'
    + '<div class="note">الباقي دلوقتي ' + qtyAr(it.qty, it.unit) + '</div>'
    + '<div class="two"><div class="field"><label>الكمية</label><input id="s-qty" inputmode="numeric" value="1"></div>'
    + '<div class="field"><label>التاريخ</label><input id="s-date" type="date" value="' + todayISO() + '"></div></div>'
    + '<div class="field"><label>ملاحظة</label><input id="s-note" placeholder="مثال: صرف لفصل رابع/أ"></div>'
    + '<div class="btn-row"><button class="btn primary block" id="s-save">حفظ</button></div>';
  sheet(h);
  $('#s-save').onclick = function () {
    var q = num($('#s-qty').value);
    if (!q) { toast('اكتب كمية', true); return; }
    if (kind === 'صرف' && q > num(it.qty)) { toast('الكمية أكبر من الباقي', true); return; }
    it.qty = kind === 'صرف' ? num(it.qty) - q : num(it.qty) + q;
    DB.stockMoves.push({ id: uid('mv'), itemId: itemId, type: kind, qty: q, date: $('#s-date').value, note: $('#s-note').value.trim() });
    if (save()) { closeSheet(); toast('اتحفظ: ' + kind + ' ' + ar(q)); renderFac(); }
  };
}

function visitSheet() {
  var h = '<h3>زيارة عيادة جديدة</h3>'
    + '<div class="field"><label>الطالب</label><select id="v-stu">'
    + DB.students.map(function (s) { return '<option value="' + s.id + '">' + esc(s.name) + ' — ' + esc(cls(s.classId).name) + '</option>'; }).join('')
    + '</select></div>'
    + '<div class="two"><div class="field"><label>الشكوى</label><input id="v-comp" placeholder="صداع / مغص / جرح"></div>'
    + '<div class="field"><label>الحرارة</label><input id="v-temp" inputmode="decimal" placeholder="٣٧٫٢"></div></div>'
    + '<div class="field"><label>الإجراء</label><input id="v-act" placeholder="كمادات · مسكن · اتصال بولي الأمر"></div>'
    + '<div class="two"><div class="field"><label>التاريخ</label><input id="v-date" type="date" value="' + todayISO() + '"></div>'
    + '<div class="field"><label>متابعة؟</label><select id="v-follow"><option value="">خرج</option><option value="1">يحتاج متابعة</option></select></div></div>'
    + '<div class="btn-row"><button class="btn primary block" id="v-save">حفظ الزيارة</button></div>';
  sheet(h);
  $('#v-save').onclick = function () {
    var comp = $('#v-comp').value.trim();
    if (!comp) { toast('اكتب الشكوى', true); return; }
    DB.clinicVisits.push({
      id: uid('visit'), studentId: $('#v-stu').value, date: $('#v-date').value,
      complaint: comp, temp: normDigits($('#v-temp').value).replace('٫', '.'), action: $('#v-act').value.trim() || 'إسعافات أولية',
      nurse: 'د. شيماء عبد اللطيف', follow: !!$('#v-follow').value
    });
    if (save()) { closeSheet(); toast('اتسجلت الزيارة'); renderFac(); }
  };
}

function shiftDays(iso, n) {
  var p = String(iso).split('-').map(Number);
  var d = new Date(p[0], p[1] - 1, p[2] + n);
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
