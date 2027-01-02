/* مدرسة برو — الحافلات (خطوط · اشتراكات · مشرفين · حضور) */
'use strict';

var BUS = { tab: 'now', routeId: '', date: '', month: '' };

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
  if (role() === 'parent') return renderParentBus();
  var tabs = [
    { id: 'now', name: 'الباص دلوقتي' },
    { id: 'overview', name: 'نظرة عامة' },
    { id: 'att', name: 'الحضور' },
    { id: 'subs', name: 'الاشتراكات' },
    { id: 'routes', name: 'الخطوط' }
  ];
  var h = '<div class="chips wrap2">';
  tabs.forEach(function (t) { h += '<button class="chip' + (BUS.tab === t.id ? ' on' : '') + '" data-btab="' + t.id + '">' + t.name + '</button>'; });
  h += '</div><div id="bus-body"></div>';
  $('#view').innerHTML = h;
  $$('[data-btab]').forEach(function (b) { b.onclick = function () { BUS.tab = b.getAttribute('data-btab'); renderBus(); }; });
  var body = $('#bus-body');
  if (BUS.tab === 'now') body.innerHTML = busNowView();
  else if (BUS.tab === 'overview') body.innerHTML = busOverview();
  else if (BUS.tab === 'att') body.innerHTML = busAttendanceView();
  else if (BUS.tab === 'subs') body.innerHTML = busSubsView();
  else body.innerHTML = busRoutesView();
  bindBus();
}


/* ---------- حالة الباص: وصل ولا لسه ---------- */
var BUS_TRIP_ST = ['لسه', 'اتحرك', 'وصل', 'اتأخر'];
function busTrip(rid, date, dir) {
  return (DB.busTrips || []).filter(function (t) {
    return t.routeId === rid && t.date === date && t.dir === dir;
  })[0] || null;
}
function busTripSet(rid, date, dir, status) {
  DB.busTrips = DB.busTrips || [];
  var t = busTrip(rid, date, dir);
  if (!t) { t = { id: uid('trip'), routeId: rid, date: date, dir: dir, status: status, at: '' }; DB.busTrips.push(t); }
  t.status = status;
  t.at = date + ' ' + new Date().toTimeString().slice(0, 5);
  return t;
}
function busTime(v) {
  var x = String(v || '').slice(11, 16);
  if (!x) return '';
  var p = x.split(':'), hh = Number(p[0]);
  var suf = hh < 12 ? 'ص' : 'م';
  var h12 = hh % 12; if (h12 === 0) h12 = 12;
  return ar(h12 + ':' + p[1]) + ' ' + suf;
}
function busTripLabel(t, r) {
  if (!t) return { txt: 'مفيش تشغيل مسجل', cls: 'mut', time: '' };
  if (t.status === 'وصل') return { txt: 'وصل', cls: 'ok', time: busTime(t.at) };
  if (t.status === 'اتحرك') return { txt: 'في الطريق', cls: 'warn', time: busTime(t.at) };
  if (t.status === 'اتأخر') return { txt: 'اتأخر', cls: 'bad', time: busTime(t.at) };
  return { txt: 'لسه ما اتحركش', cls: 'mut', time: (r && r.time) ? 'ميعاده ' + r.time : '' };
}
function busSubsOf(rid) {
  return (DB.busSubs || []).filter(function (x) { return x.routeId === rid && x.month === busMonth(); });
}
function busBoarded(rid, date) {
  return busSubsOf(rid).filter(function (x) {
    var a = busAtt(rid, x.studentId, date);
    return a && a.status === 'ركب';
  }).length;
}

function busNowView() {
  var date = busDate();
  var routes = DB.busRoutes || [];
  var cnt = { 'وصل': 0, 'اتحرك': 0, 'اتأخر': 0, 'لسه': 0 };
  routes.forEach(function (r) {
    var t = busTrip(r.id, date, 'صباح');
    cnt[t ? t.status : 'لسه'] = (cnt[t ? t.status : 'لسه'] || 0) + 1;
  });
  var h = '<div class="sec"><div class="field"><label>يوم التشغيل</label>'
    + '<button type="button" class="btn block" id="bus-date-btn" style="justify-content:space-between">'
    + '<span>' + fullDateAr(date) + '</span><span style="opacity:.6">تغيير</span></button>'
    + '<input type="date" id="bus-date" data-arskip="1" value="' + date + '" style="position:absolute;opacity:0;width:1px;height:1px;pointer-events:none"></div></div>';
  h += '<div class="sec"><div class="stat-grid">'
    + stat('خطوط', ar(routes.length))
    + stat('وصلوا المدرسة', ar(cnt['وصل']))
    + stat('في الطريق', ar(cnt['اتحرك']))
    + stat('لسه ما اتحركوش', ar(cnt['لسه'] + cnt['اتأخر']))
    + '</div><div class="hintline">وصل ' + ar(cnt['وصل']) + ' + في الطريق ' + ar(cnt['اتحرك']) + ' + لسه/اتأخر ' + ar(cnt['لسه'] + cnt['اتأخر']) + ' = ' + ar(routes.length) + ' خط</div></div>';
  routes.forEach(function (r) {
    var am = busTrip(r.id, date, 'صباح'), pm = busTrip(r.id, date, 'عصر');
    var la = busTripLabel(am, r), lp = busTripLabel(pm, r);
    var subs = busSubsOf(r.id).length, boarded = busBoarded(r.id, date);
    h += '<div class="sec"><div class="card">'
      + '<div class="row-between" style="align-items:flex-start"><div>'
      + '<div class="nm" style="font-size:14px">' + esc(r.name) + '</div>'
      + '<div class="sub">سواق ' + esc(r.driver) + ' · مشرف ' + esc(r.supervisor) + '</div>'
      + '<div class="sub">مشتركين ' + ar(subs) + ' من سعة ' + ar(r.capacity) + ' · ركبوا ' + ar(boarded) + ' · لسه ' + ar(subs - boarded) + '</div>'
      + '</div><span class="tag ' + la.cls + '">' + la.txt + (la.time ? ' ' + ar(la.time) : '') + '</span></div>'
      + '<div class="hintline" style="margin-top:8px">الصباح — دوس على الحالة</div>'
      + '<div style="display:flex;gap:6px;margin-top:4px">' + BUS_TRIP_ST.map(function (x) {
          return '<button class="btn sm' + (am && am.status === x ? (x === 'وصل' ? ' ok' : x === 'اتحرك' ? ' warn' : x === 'اتأخر' ? ' danger' : ' soft') : '') + '" style="flex:1;padding:7px 2px;font-size:11.5px" data-btrip="' + r.id + '" data-dir="صباح" data-st="' + x + '">' + x + '</button>';
        }).join('') + '</div>'
      + '<div class="hintline" style="margin-top:8px">العودة — ' + (pm && pm.status !== 'لسه' ? lp.txt + ' ' + lp.time : 'لسه') + '</div>'
      + '<div style="display:flex;gap:6px;margin-top:4px">' + BUS_TRIP_ST.map(function (x) {
          return '<button class="btn sm' + (pm && pm.status === x ? (x === 'وصل' ? ' ok' : x === 'اتحرك' ? ' warn' : x === 'اتأخر' ? ' danger' : ' soft') : '') + '" style="flex:1;padding:7px 2px;font-size:11.5px" data-btrip="' + r.id + '" data-dir="عصر" data-st="' + x + '">' + x + '</button>';
        }).join('') + '</div>'
      + '</div></div>';
  });
  h += '<div class="note">الحالة اللي بتحددها هنا هي اللي ولي الأمر بيشوفها في تطبيقه في نفس اللحظة — «الباص وصل المدرسة» أو «في الطريق» أو «اتأخر».</div>';
  return h;
}

/* ---------- ولي الأمر: الباص وصل ولا لسه ---------- */
function renderParentBus() {
  var sid = SESSION.studentId || '';
  var s = stu(sid);
  var date = todayISO();
  var sub = (DB.busSubs || []).filter(function (x) { return x.studentId === sid && x.month === date.slice(0, 7); })[0];
  if (!sub) {
    $('#view').innerHTML = '<div class="sec"><div class="card"><div class="nm">' + esc(s.name) + '</div>'
      + '<div class="sub">مفيش اشتراك باص الشهر ده</div></div></div>'
      + '<div class="note">لو عايز تشترك، كلم إدارة المدرسة على ' + phone(DB.school.phone) + '.</div>';
    return;
  }
  var r = routeById(sub.routeId) || { name: '—', stops: [] };
  var am = busTrip(r.id, date, 'صباح'), pm = busTrip(r.id, date, 'عصر');
  var la = busTripLabel(am, r), lp = busTripLabel(pm, r);
  var a = busAtt(r.id, sid, date);
  var ride = !a ? 'لسه ما ركبش' : a.status;
  var rideTag = ride === 'ركب' ? 'ok' : ride === 'غايب' ? 'bad' : ride === 'نزل' ? 'warn' : 'mut';
  var h = '<div class="sec"><div class="sec-head"><h2>' + esc(s.name) + '</h2><span class="hint">' + fullDateAr(date) + '</span></div>'
    + '<div class="card"><div class="row-between" style="align-items:flex-start"><div>'
    + '<div class="sub">خط الباص</div><div class="nm" style="font-size:15px">' + esc(r.name) + '</div>'
    + '<div class="sub">' + esc((r.stops || []).join(' ← ')) + '</div></div>'
    + '<span class="tag ' + la.cls + '">' + la.txt + (la.time ? ' ' + la.time : '') + '</span></div>'
    + '<div class="hintline" style="margin-top:10px">الصباح: ' + (am ? (am.status === 'لسه' ? 'الباص لسه ما اتحركش — ميعاده ' + (r.time || '') : la.txt + ' ' + la.time) : 'مفيش تشغيل مسجل') + '</div>'
    + '<div class="hintline">العودة: ' + (pm && pm.status !== 'لسه' ? lp.txt + ' ' + lp.time : 'لسه ما اتحركتش') + '</div>'
    + '<div class="hintline">ابنك النهاردة: <b>' + ride + '</b></div>'
    + '</div></div>';
  h += '<div class="sec"><div class="stat-grid">'
    + stat('ابنك النهاردة', ride)
    + stat('الباص الصبح', la.txt)
    + stat('الباص العودة', lp.txt)
    + stat('قيمة الاشتراك', money(sub.price))
    + '</div><div class="hintline">حالة الاشتراك: ' + (sub.paid ? 'مدفوع' : 'متأخر') + ' · الحالة دي بيتحدّثها المشرف من شاشة المدرسة</div></div>';
  h += '<div class="sec"><div class="card"><div class="nm" style="font-size:14px">السواق والمشرف</div>'
    + '<div class="sub">سواق: ' + esc(r.driver) + '</div>'
    + '<div class="btn-row" style="margin:8px 0 12px"><a class="btn soft" href="' + phoneHref(r.driverPhone) + '">اتصل بالسواق</a>'
    + '<a class="btn ok" href="' + waHref(r.driverPhone, 'حضرتك، بخصوص باص ' + s.name + ' النهاردة') + '" target="_blank" rel="noopener">واتساب للسواق</a></div>'
    + '<div class="sub">مشرف: ' + esc(r.supervisor) + '</div>'
    + '<div class="btn-row" style="margin-top:8px"><a class="btn soft" href="' + phoneHref(r.supervisorPhone) + '">اتصل بالمشرف</a>'
    + '<a class="btn ok" href="' + waHref(r.supervisorPhone, 'حضرتك، بخصوص باص ' + s.name + ' النهاردة') + '" target="_blank" rel="noopener">واتساب للمشرف</a></div>'
    + '</div></div>';
  $('#view').innerHTML = h;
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
  h += '<div class="sec"><div class="stat-grid">'
    + stat('ركبوا النهاردة', ar((DB.busRoutes || []).reduce(function (a, r) { return a + busBoarded(r.id, busDate()); }, 0)))
    + stat('خطوط وصلت', ar((DB.busRoutes || []).filter(function (r) { var t = busTrip(r.id, busDate(), 'صباح'); return t && t.status === 'وصل'; }).length) + ' من ' + ar((DB.busRoutes || []).length))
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
  var db = $('#bus-date-btn');
  if (db && d) db.onclick = function () {
    try { d.showPicker(); } catch (e) { d.style.pointerEvents = 'auto'; d.focus(); d.click(); }
  };
  $$('[data-btrip]').forEach(function (b) {
    b.onclick = function () {
      busTripSet(b.getAttribute('data-btrip'), busDate(), b.getAttribute('data-dir'), b.getAttribute('data-st'));
      if (save()) { toast('اتسجل: ' + b.getAttribute('data-st')); renderBus(); }
    };
  });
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
