/* مدرسة برو — الحافلات (خطوط · اشتراكات · مشرفين · حضور) */
'use strict';

var BUS = { tab: 'overview', routeId: '', date: '', month: '' };

function busDate() { return BUS.date || todayISO(); }
function busMonth() { return BUS.month || todayISO().slice(0, 7); }
function routeById(id) { return (DB.busRoutes || []).filter(function (r) { return r.id === id; })[0] || null; }
function routeStudents(rid) {
  return (DB.busSubs || []).filter(function (s) { return s.routeId === rid && s.month === busMonth(); })
    .map(function (s) { return stu(s.studentId); });
}
function busAtt(rid, sid, date) {
  return (DB.busAttendance || []).filter(function (a) { return a.routeId === rid && a.studentId === sid && a.date === date; })[0] || null;
}
function routeRevenue(rid) {
  return (DB.busSubs || []).filter(function (s) { return s.routeId === rid && s.month === busMonth(); })
    .reduce(function (a, s) { return a + (s.paid ? num(s.price) : 0); }, 0);
}

function renderBus() {
  var tabs = [
    { id: 'overview', name: 'نظرة عامة' },
    { id: 'att', name: 'الحضور' },
    { id: 'subs', name: 'الاشتراكات' },
    { id: 'routes', name: 'الخطوط' }
  ];
  var h = '<div class="chips fit">';
  tabs.forEach(function (t) { h += '<button class="chip' + (BUS.tab === t.id ? ' on' : '') + '" data-btab="' + t.id + '">' + t.name + '</button>'; });
  h += '</div><div id="bus-body"></div>';
  $('#view').innerHTML = h;
  $$('[data-btab]').forEach(function (b) { b.onclick = function () { BUS.tab = b.getAttribute('data-btab'); renderBus(); }; });
  var body = $('#bus-body');
  if (BUS.tab === 'overview') body.innerHTML = busOverview();
  else if (BUS.tab === 'att') body.innerHTML = busAttendanceView();
  else if (BUS.tab === 'subs') body.innerHTML = busSubsView();
  else body.innerHTML = busRoutesView();
  bindBus();
}

function busOverview() {
  var routes = DB.busRoutes || [];
  var subs = (DB.busSubs || []).filter(function (s) { return s.month === busMonth(); });
  var revenue = subs.reduce(function (a, s) { return a + (s.paid ? num(s.price) : 0); }, 0);
  var due = subs.reduce(function (a, s) { return a + (s.paid ? 0 : num(s.price)); }, 0);
  var h = '<div class="sec"><div class="stat-grid">'
    + stat('خطوط', ar(routes.length))
    + stat('مشتركين الشهر', ar(subs.length))
    + stat('محصل', money(revenue))
    + stat('متأخر', money(due))
    + '</div></div>';
  h += '<div class="sec"><div class="sec-head"><h2>الخطوط</h2><span class="hint">' + monthAr(busMonth()) + '</span></div><div class="card tight">';
  routes.forEach(function (r) {
    var n = routeStudents(r.id).length;
    h += '<button class="list-row" data-broute="' + r.id + '"><span class="av">' + esc(r.name.slice(0, 2)) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(r.name) + '</span>'
      + '<span class="sub">سواق: ' + esc(r.driver) + ' · لوحة ' + esc(r.plate) + '</span>'
      + '<span class="sub">مشرف: ' + esc(r.supervisor) + '</span>'
      + '<span class="sub">' + ar(n) + (n === 1 ? ' مشترك' : ' مشتركين') + ' · ' + money(routeRevenue(r.id)) + '</span></span>'
      + '<span class="end">' + ar(n) + '/' + ar(r.capacity) + '</span></button>';
  });
  h += '</div></div>';
  return h;
}

function busAttendanceView() {
  var routes = DB.busRoutes || [];
  var rid = BUS.routeId || (routes[0] || {}).id;
  BUS.routeId = rid;
  var date = busDate();
  var students = routeStudents(rid);
  var boarded = 0;
  students.forEach(function (s) { var a = busAtt(rid, s.id, date); if (a && a.status === 'ركب') boarded++; });
  var h = '<div class="chips fit">';
  routes.forEach(function (r) { h += '<button class="chip' + (r.id === rid ? ' on' : '') + '" data-br="' + r.id + '">' + esc(r.name) + '</button>'; });
  h += '</div>';
  h += '<div class="two"><div class="field"><label>التاريخ</label><input type="date" id="bus-date" value="' + date + '"></div>'
    + '<div class="field"><label>المشرف</label><input value="' + esc((routeById(rid) || {}).supervisor || '') + '" disabled></div></div>';
  h += '<div class="sec"><div class="stat-grid">'
    + stat('مشتركين الخط', ar(students.length))
    + stat('ركبوا النهاردة', ar(boarded))
    + stat('لسه', ar(students.length - boarded))
    + '</div></div>';
  h += '<div class="sec"><div class="card tight">';
  if (!students.length) h += '<div class="empty">مفيش مشتركين على الخط ده الشهر ده</div>';
  students.forEach(function (s) {
    var a = busAtt(rid, s.id, date);
    var st = a ? a.status : 'لسه';
    var tagCls = st === 'ركب' ? 'ok' : st === 'نزل' ? 'warn' : st === 'غايب' ? 'bad' : 'mut';
    h += '<div class="list-row wrap" style="cursor:default"><span class="av">' + esc(initials(s.name)) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(s.name) + '</span>'
      + '<span class="sub">' + esc(cls(s.classId).name) + ' · ولي الأمر ' + esc(s.guardian) + '</span></span>'
      + '<span class="tag ' + tagCls + '">' + st + '</span>'
      + '<button class="btn sm ok" data-batt="' + s.id + '" data-st="ركب">ركب</button>'
      + '<button class="btn sm danger" data-batt="' + s.id + '" data-st="غايب">غايب</button></div>';
  });
  h += '</div></div>';
  return h;
}

function busSubsView() {
  var subs = (DB.busSubs || []).filter(function (s) { return s.month === busMonth(); });
  var h = '<div class="sec"><div class="field"><label>الشهر</label>'
    + '<button type="button" class="btn block" id="bus-month-btn" style="justify-content:space-between"><span>' + monthArFull(busMonth()) + '</span><span style="opacity:.6">تغيير</span></button>'
    + '<input type="month" id="bus-month" data-arskip="1" value="' + busMonth() + '" style="position:absolute;opacity:0;width:1px;height:1px;pointer-events:none"></div></div>';
  h += '<div class="sec"><div class="sec-head"><h2>اشتراكات ' + monthAr(busMonth()) + '</h2><span class="hint">' + ar(subs.length) + '</span></div><div class="card tight">';
  if (!subs.length) h += '<div class="empty">مفيش اشتراكات الشهر ده</div>';
  subs.forEach(function (s) {
    var st = stu(s.studentId);
    var r = routeById(s.routeId) || { name: '—' };
    h += '<div class="list-row wrap" style="cursor:default"><span class="av">' + esc(initials(st.name)) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(st.name) + '</span>'
      + '<span class="sub">' + esc(r.name) + ' · ' + money(s.price) + '</span></span>'
      + '<span class="tag ' + (s.paid ? 'ok' : 'bad') + '">' + (s.paid ? 'مدفوع' : 'متأخر') + '</span>'
      + (s.paid ? '' : '<button class="btn sm soft" data-bpay="' + s.id + '">تحصيل</button>') + '</div>';
  });
  h += '</div></div>';
  return h;
}

function busRoutesView() {
  var routes = DB.busRoutes || [];
  var h = '<div class="sec"><div class="sec-head"><h2>خطوط الحافلات</h2><span class="hint">' + ar(routes.length) + '</span></div><div class="card tight">';
  routes.forEach(function (r) {
    h += '<div class="list-row wrap" style="cursor:default"><span class="av">' + esc(r.name.slice(0, 2)) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(r.name) + '</span>'
      + '<span class="sub">سائق: ' + esc(r.driver) + ' · مشرف: ' + esc(r.supervisor) + ' · لوحة ' + esc(r.plate) + '</span>'
      + '<span class="sub">' + esc((r.stops || []).join(' ← ')) + '</span>'
      + '<span class="sub">سعة ' + ar(r.capacity) + ' · اشتراك ' + money(r.price) + '</span></span></div>';
  });
  h += '</div></div><div class="btn-row"><button class="btn primary" id="bus-add">+ خط جديد</button></div>';
  return h;
}

function bindBus() {
  $$('[data-broute]').forEach(function (b) { b.onclick = function () { BUS.routeId = b.getAttribute('data-broute'); BUS.tab = 'att'; renderBus(); }; });
  $$('[data-br]').forEach(function (b) { b.onclick = function () { BUS.routeId = b.getAttribute('data-br'); renderBus(); }; });
  var d = $('#bus-date'); if (d) d.onchange = function () { BUS.date = this.value; renderBus(); };
  var m = $('#bus-month'); if (m) m.onchange = function () { BUS.month = this.value; renderBus(); };
  $$('[data-batt]').forEach(function (b) {
    b.onclick = function () {
      var sid = b.getAttribute('data-batt'), st = b.getAttribute('data-st');
      var rid = BUS.routeId, date = busDate();
      var a = busAtt(rid, sid, date);
      if (!a) { a = { id: uid('batt'), routeId: rid, studentId: sid, date: date, status: st }; DB.busAttendance.push(a); }
      else a.status = st;
      if (save()) { toast('اتسجل: ' + st); renderBus(); }
    };
  });
  $$('[data-bpay]').forEach(function (b) {
    b.onclick = function () {
      var id = b.getAttribute('data-bpay');
      var s = (DB.busSubs || []).filter(function (x) { return x.id === id; })[0];
      if (!s) return;
      s.paid = true;
      if (save()) { toast('اتحصل اشتراك ' + stu(s.studentId).name); renderBus(); }
    };
  });
  if ($('#bus-add')) $('#bus-add').onclick = addRouteSheet;
}

function addRouteSheet() {
  var h = '<h3>خط جديد</h3>'
    + '<div class="field"><label>اسم الخط</label><input id="r-name" placeholder="مثال: العجمي — البيطاش"></div>'
    + '<div class="two"><div class="field"><label>السائق</label><input id="r-driver"></div>'
    + '<div class="field"><label>المشرف</label><input id="r-sup"></div></div>'
    + '<div class="two"><div class="field"><label>اللوحة</label><input id="r-plate" placeholder="أ ب ج ١٢٣٤"></div>'
    + '<div class="field"><label>السعة</label><input id="r-cap" inputmode="numeric" value="24"></div></div>'
    + '<div class="two"><div class="field"><label>سعر الاشتراك</label><input id="r-price" inputmode="decimal" value="600"></div>'
    + '<div class="field"><label>الوقت</label><input id="r-time" value="٦:٣٠ ص"></div></div>'
    + '<div class="btn-row"><button class="btn primary block" id="r-save">حفظ الخط</button></div>';
  sheet(h);
  $('#r-save').onclick = function () {
    var name = $('#r-name').value.trim();
    if (!name) { toast('اكتب اسم الخط', true); return; }
    DB.busRoutes.push({
      id: uid('route'), name: name, driver: $('#r-driver').value.trim() || '—',
      supervisor: $('#r-sup').value.trim() || '—', plate: $('#r-plate').value.trim() || '—',
      capacity: normDigits($('#r-cap').value).replace(/\D/g, '') || '24',
      price: num($('#r-price').value) || 0, time: $('#r-time').value.trim(), stops: []
    });
    if (save()) { closeSheet(); toast('اتضاف الخط'); renderBus(); }
  };
}
