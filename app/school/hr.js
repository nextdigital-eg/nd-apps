/* مدرسة برو — الموارد البشرية والحضور */
'use strict';

var HR = { tab: 'today', date: '', month: '', empId: '' };

function hrDate() { return HR.date || todayISO(); }
function hrMonth() { return HR.month || todayISO().slice(0, 7); }
function empById(id) { return (DB.employees || []).filter(function (e) { return e.id === id; })[0] || null; }
function attOf(empId, date) { return (DB.attendance || []).filter(function (a) { return a.empId === empId && a.date === date; })[0] || null; }
function attToday() { return (DB.attendance || []).filter(function (a) { return a.date === hrDate(); }); }
function deductionsOf(empId, month) {
  return (DB.deductions || []).filter(function (d) { return d.empId === empId && d.month === month; });
}
function absencesOf(empId, month) {
  return (DB.attendance || []).filter(function (a) { return a.empId === empId && String(a.date).slice(0, 7) === month && a.status === 'غايب'; }).length;
}
function excusedOf(empId, month) {
  return (DB.attendance || []).filter(function (a) { return a.empId === empId && String(a.date).slice(0, 7) === month && a.status === 'إذن'; }).length;
}
function lateOf(empId, month) {
  return (DB.attendance || []).filter(function (a) { return a.empId === empId && String(a.date).slice(0, 7) === month && a.status === 'متأخر'; }).length;
}
function payrollRow(e, month) {
  var base = num(e.salary);
  var allow = num(e.allowance);
  var daily = base / 30;
  var abs = absencesOf(e.id, month);
  var late = lateOf(e.id, month);
  var excused = excusedOf(e.id, month);
  var autoAbs = Math.round(daily * abs);
  var autoLate = Math.round(daily * 0.25 * late);
  var manual = deductionsOf(e.id, month).reduce(function (a, d) { return a + num(d.amount); }, 0);
  var ded = autoAbs + autoLate + manual;
  return { emp: e, base: base, allow: allow, abs: abs, late: late, excused: excused, autoAbs: autoAbs, autoLate: autoLate, manual: manual, ded: ded, net: Math.max(0, base + allow - ded) };
}

function renderHR() {
  if (role() === 'teacher' && !isAdmin()) return renderMyHR();
  var tabs = [
    { id: 'today', name: 'حضور النهاردة' },
    { id: 'payroll', name: 'المرتبات' },
    { id: 'staff', name: 'الموظفين' }
  ].filter(function (t) { return t.id !== 'payroll' || can('hr.payroll'); });
  if (tabs.map(function (t) { return t.id; }).indexOf(HR.tab) < 0) HR.tab = tabs[0].id;
  var h = '<div class="chips">';
  tabs.forEach(function (t) { h += '<button class="chip' + (HR.tab === t.id ? ' on' : '') + '" data-htab="' + t.id + '">' + t.name + '</button>'; });
  h += '</div><div id="hr-body"></div>';
  $('#view').innerHTML = h;
  $$('[data-htab]').forEach(function (b) { b.onclick = function () { HR.tab = b.getAttribute('data-htab'); renderHR(); }; });
  var body = $('#hr-body');
  if (HR.tab === 'today') body.innerHTML = hrToday();
  else if (HR.tab === 'payroll') body.innerHTML = hrPayroll();
  else body.innerHTML = hrStaff();
  bindHR();
}

function hrToday() {
  var date = hrDate();
  var list = DB.employees || [];
  var present = 0, absent = 0, late = 0, excused = 0;
  list.forEach(function (e) {
    var a = attOf(e.id, date);
    if (a && a.status === 'حاضر') present++;
    else if (a && a.status === 'غايب') absent++;
    else if (a && a.status === 'متأخر') late++;
    else if (a && a.status === 'إذن') excused++;
  });
  var h = '<div class="sec"><div class="stat-grid">'
    + stat('الموظفين', ar(list.length))
    + stat('حاضر النهاردة', ar(present))
    + stat('غايب', ar(absent))
    + stat('متأخر', ar(late))
    + stat('إذن', ar(excused))
    + '</div></div>';
  h += '<div class="sec"><div class="field"><label>تاريخ اليوم</label>'
    + '<button type="button" class="btn block" id="hr-date-btn" style="justify-content:space-between">'
    + '<span>' + fullDateAr(date) + '</span><span style="opacity:.6">تغيير</span></button>'
    + '<input type="date" id="hr-date" data-arskip="1" value="' + date + '" style="position:absolute;opacity:0;width:1px;height:1px;pointer-events:none"></div></div>';
  h += '<div class="sec"><div class="sec-head"><h2>حضور ' + fullDateAr(date) + '</h2><span class="hint">' + ar(present) + ' حاضر · ' + ar(absent) + ' غايب · ' + ar(late) + ' متأخر</span></div><div class="card tight">';
  list.forEach(function (e) {
    var a = attOf(e.id, date);
    var st = a ? a.status : 'لسه';
    h += '<div class="list-row wrap att-row" style="cursor:default"><span class="av">' + esc(initials(e.name)) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(e.name) + '</span>'
      + '<span class="sub">' + esc(e.job) + ' · ' + esc(e.dept) + (a && a.in ? ' · ' + ar(a.in) + '–' + ar(a.out || '—') : '') + ' · <span style="color:#64748b">' + st + '</span></span></span>'
      + (can('hr.attend')
        ? '<span class="acts" style="width:100%;display:flex;gap:8px;margin-top:6px">'
          + '<button class="btn sm' + (st === 'حاضر' ? ' ok' : '') + '" style="flex:1;padding:7px 4px;font-size:12px" data-att="' + e.id + '" data-st="حاضر">حاضر</button>'
          + '<button class="btn sm' + (st === 'متأخر' ? ' warn' : '') + '" style="flex:1;padding:7px 4px;font-size:12px" data-att="' + e.id + '" data-st="متأخر">متأخر</button>'
          + '<button class="btn sm' + (st === 'إذن' ? ' soft' : '') + '" style="flex:1;padding:7px 4px;font-size:12px" data-att="' + e.id + '" data-st="إذن">إذن</button>'
          + '<button class="btn sm' + (st === 'غايب' ? ' danger' : '') + '" style="flex:1;padding:7px 4px;font-size:12px" data-att="' + e.id + '" data-st="غايب">غايب</button>'
          + '</span>'
        : '<span class="tag mut">' + st + '</span>')
      + '</div>';
  });
  h += '</div></div>';
  h += '<div class="btn-row"><button class="btn ok" id="hr-all">تحضير الكل النهاردة</button></div>';
  return h;
}

function hrPayroll() {
  var month = hrMonth();
  var rows = (DB.employees || []).map(function (e) { return payrollRow(e, month); });
  var totalNet = rows.reduce(function (a, r) { return a + r.net; }, 0);
  var totalDed = rows.reduce(function (a, r) { return a + r.ded; }, 0);
  var p = month.split('-');
  var years = [String(Number(p[0]) - 1), String(Number(p[0])), String(Number(p[0]) + 1)];
  var h = '<div class="sec"><div class="two"><div class="field"><label>الشهر</label><select id="hr-month">'
    + ['01','02','03','04','05','06','07','08','09','10','11','12'].map(function (mm) {
      return '<option value="' + mm + '"' + (mm === p[1] ? ' selected' : '') + '>' + monthArFull(p[0] + '-' + mm).split(' ')[0] + '</option>';
    }).join('') + '</select></div>'
    + '<div class="field"><label>السنة</label><select id="hr-year">'
    + years.map(function (y) { return '<option value="' + y + '"' + (y === p[0] ? ' selected' : '') + '>' + ar(y) + '</option>'; }).join('')
    + '</select></div></div></div>';
  h += '<div class="sec"><div class="stat-grid">'
    + stat('إجمالي الصافي', money(totalNet))
    + stat('إجمالي الخصومات', money(totalDed))
    + '</div></div>';
  var posted = (DB.payrollPosted || {})[month];
  h += '<div class="sec"><div class="card"><div class="row-between" style="align-items:center"><div>'
    + '<div class="nm" style="font-size:14px">اعتماد مرتب ' + monthArFull(month) + '</div>'
    + '<div class="sub">' + (posted ? 'اتعمد ونزل الخزينة بمبلغ ' + money(posted.amount) : 'لسه ما نزلش الخزينة') + '</div></div>'
    + (posted ? '<span class="tag ok">معتمد</span>' : (can('money.expense') || isAdmin() ? '<button class="btn sm primary" id="hr-post">اعتماد ونزول الخزينة</button>' : '<span class="tag mut">مستني اعتماد</span>'))
    + '</div></div></div>';
  h += '<div class="sec"><div class="sec-head"><h2>مرتبات ' + monthArFull(month) + '</h2><span class="hint">' + ar(rows.length) + ' موظف</span></div>'
    + '<div class="card tight">';
  rows.forEach(function (r) {
    h += '<div class="list-row wrap" style="cursor:default"><span class="av">' + esc(initials(r.emp.name)) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(r.emp.name) + '</span>'
      + '<span class="sub">' + esc(r.emp.job) + ' · أساسي ' + money(r.base) + ' · بدل ' + money(r.allow) + '</span>'
      + '<span class="sub">غياب ' + ar(r.abs) + ' يوم · خصم ' + money(r.ded) + '</span>'
      + '<span class="sub" style="color:#0f172a;font-weight:800">الصافي: <span style="white-space:nowrap">' + money(r.net) + '</span></span></span>'
      + '<span class="end" style="display:flex;gap:6px"><button class="btn sm soft" data-pay="' + r.emp.id + '">تفاصيل</button></span></div>';
  });
  h += '</div></div>';
  return h;
}

function hrStaff() {
  var list = DB.employees || [];
  var h = '<div class="sec"><div class="sec-head"><h2>الموظفين</h2><span class="hint">' + ar(list.length) + '</span></div><div class="card tight">';
  list.forEach(function (e) {
    h += '<button class="list-row wrap" data-emp="' + e.id + '"><span class="av">' + esc(initials(e.name)) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(e.name) + '</span>'
      + '<span class="sub">' + esc(e.job) + ' · ' + esc(e.dept) + ' · ' + phone(e.phone) + '</span>'
      + '<span class="sub">أساسي ' + money(e.salary) + ' · بدل ' + money(e.allowance) + '</span></span>'
      + '<span class="tag ' + (e.status === 'شغال' ? 'ok' : 'mut') + '">' + esc(e.status) + '</span></button>';
  });
  h += '</div></div><div class="btn-row"><button class="btn primary" id="hr-add">+ موظف جديد</button></div>';
  return h;
}

function bindHR() {
  var d = $('#hr-date');
  if (d) d.onchange = function () { HR.date = this.value; renderHR(); };
  var db = $('#hr-date-btn');
  if (db && d) db.onclick = function () {
    try { d.showPicker(); } catch (e) { d.style.pointerEvents = 'auto'; d.focus(); d.click(); }
  };
  var mSel = $('#hr-month'), ySel = $('#hr-year');
  if (mSel) mSel.onchange = function () { HR.month = ($('#hr-year') ? $('#hr-year').value : hrMonth().split('-')[0]) + '-' + this.value; renderHR(); };
  if (ySel) ySel.onchange = function () { HR.month = this.value + '-' + ($('#hr-month') ? $('#hr-month').value : hrMonth().split('-')[1]); renderHR(); };
  $$('[data-att]').forEach(function (b) {
    b.onclick = function () { markAtt(b.getAttribute('data-att'), b.getAttribute('data-st')); };
  });
  if ($('#hr-all')) $('#hr-all').onclick = function () {
    var date = hrDate();
    (DB.employees || []).forEach(function (e) {
      if (!attOf(e.id, date)) markAtt(e.id, 'حاضر', true);
    });
    if (save()) { toast('اتحضر الكل'); renderHR(); }
  };
  $$('[data-pay]').forEach(function (b) { b.onclick = function () { payrollSheet(b.getAttribute('data-pay')); }; });
  if ($('#hr-add')) $('#hr-add').onclick = addEmpSheet;
  $$('[data-emp]').forEach(function (b) { b.onclick = function () { employeeSheet(b.getAttribute('data-emp')); }; });
  if ($('#hr-post')) $('#hr-post').onclick = postPayroll;
}

function markAtt(empId, status, silent) {
  var date = hrDate();
  var a = attOf(empId, date);
  if (!a) {
    a = { id: uid('att'), empId: empId, date: date, status: status, in: status === 'غايب' ? '' : '08:00', out: status === 'غايب' ? '' : '14:00' };
    DB.attendance.push(a);
  } else {
    a.status = status;
    if (status === 'غايب') { a.in = ''; a.out = ''; }
    else if (!a.in) { a.in = status === 'متأخر' ? '08:45' : '08:00'; a.out = '14:00'; }
  }
  if (silent) return;
  if (save()) { toast('اتسجل: ' + status); renderHR(); }
}

function payrollSheet(empId) {
  var e = empById(empId); if (!e) return;
  var month = hrMonth();
  var r = payrollRow(e, month);
  var manual = deductionsOf(empId, month);
  var h = '<h3>مرتب ' + esc(e.name) + ' — ' + monthArFull(month) + '</h3>'
    + '<div class="stat-grid" style="margin-bottom:12px">'
    + stat('الأساسي', money(r.base)) + stat('بدلات', money(r.allow))
    + stat('خصومات', money(r.ded)) + stat('الصافي', money(r.net))
    + '</div>'
    + '<div class="note">غياب ' + ar(r.abs) + ' يوم = ' + money(r.autoAbs) + ' · تأخير ' + ar(r.late) + ' مرة = ' + money(r.autoLate) + ' · خصومات يدوية ' + money(r.manual) + '</div>';
  if (manual.length) {
    h += '<div class="card tight" style="margin:10px 0">';
    manual.forEach(function (d) {
      h += '<div class="list-row" style="cursor:default"><span class="grow"><span class="nm">' + esc(d.type) + '</span><span class="sub">' + esc(d.note || '') + '</span></span>'
        + '<span class="end" style="color:#b91c1c">−' + money(d.amount) + '</span></div>';
    });
    h += '</div>';
  }
  h += '<div class="two"><div class="field"><label>نوع الخصم</label><select id="d-type"><option>سلفة</option><option>جزاء</option><option>تأمينات</option><option>أخرى</option></select></div>'
    + '<div class="field"><label>المبلغ</label><input id="d-amt" inputmode="decimal"></div></div>'
    + '<div class="field"><label>ملاحظة</label><input id="d-note" placeholder="مثال: سلفة نصف الشهر"></div>'
    + '<div class="btn-row"><button class="btn primary block" id="d-save">ضيف خصم</button></div>';
  sheet(h);
  $('#d-save').onclick = function () {
    var amt = num($('#d-amt').value);
    if (!amt) { toast('اكتب مبلغ الخصم', true); return; }
    DB.deductions.push({ id: uid('ded'), empId: empId, month: month, type: $('#d-type').value, amount: amt, note: $('#d-note').value.trim() });
    if (save()) { closeSheet(); toast('اتضاف الخصم'); payrollSheet(empId); }
  };
}

function addEmpSheet() {
  var h = '<h3>موظف جديد</h3>'
    + '<div class="field"><label>الاسم</label><input id="e-name"></div>'
    + '<div class="two"><div class="field"><label>الوظيفة</label><input id="e-job" placeholder="مدرس / إداري / عامل"></div>'
    + '<div class="field"><label>القسم</label><select id="e-dept"><option>تعليمي</option><option>إداري</option><option>خدمات</option></select></div></div>'
    + '<div class="two"><div class="field"><label>الأساسي</label><input id="e-sal" inputmode="decimal" value="6000"></div>'
    + '<div class="field"><label>بدلات</label><input id="e-allow" inputmode="decimal" value="500"></div></div>'
    + '<div class="field"><label>تليفون (لاتيني)</label><input id="e-phone" inputmode="tel" value="010"></div>'
    + '<div class="btn-row"><button class="btn primary block" id="e-save">حفظ الموظف</button></div>';
  sheet(h);
  $('#e-save').onclick = function () {
    var name = $('#e-name').value.trim();
    if (!name) { toast('اكتب اسم الموظف', true); return; }
    DB.employees.push({
      id: uid('emp'), name: name, job: $('#e-job').value.trim() || 'إداري', dept: $('#e-dept').value,
      salary: num($('#e-sal').value) || 0, allowance: num($('#e-allow').value) || 0,
      phone: normDigits($('#e-phone').value).replace(/\D/g, ''), status: 'شغال', hire: todayISO()
    });
    if (save()) { closeSheet(); toast('اتضاف الموظف'); renderHR(); }
  };
}

/* ---------- ملف الموظف ---------- */
function attCounts(empId, month) {
  var c = { حاضر: 0, غايب: 0, متأخر: 0, إذن: 0 };
  (DB.attendance || []).forEach(function (a) {
    if (a.empId === empId && String(a.date).slice(0, 7) === month) c[a.status] = (c[a.status] || 0) + 1;
  });
  return c;
}
function employeeSheet(empId) {
  var e = empById(empId); if (!e) return;
  var month = hrMonth();
  var c = attCounts(empId, month);
  var r = payrollRow(e, month);
  var h = '<h3>' + esc(e.name) + '</h3>'
    + '<div class="note">' + esc(e.job) + ' · ' + esc(e.dept) + ' · ' + phone(e.phone) + '</div>'
    + '<div class="note">تعيين ' + fullDateAr(e.hire) + ' · الحالة: ' + esc(e.status) + ' · أساسي ' + money(e.salary) + ' · بدل ' + money(e.allowance) + '</div>';
  h += '<div class="stat-grid" style="margin:12px 0">'
    + stat('حضور', ar(c['حاضر'] || 0)) + stat('غياب', ar(c['غايب'] || 0))
    + stat('تأخير', ar(c['متأخر'] || 0)) + stat('إذن', ar(c['إذن'] || 0))
    + '</div>';
  h += '<div class="card" style="margin-bottom:12px"><div class="nm" style="font-size:14px">مرتب ' + monthArFull(month) + '</div>'
    + '<div class="sub">أساسي ' + money(r.base) + ' + بدل ' + money(r.allow) + ' − خصم ' + money(r.ded) + ' = <b style="color:#0f172a">' + money(r.net) + '</b></div>'
    + '<div class="sub" style="margin-top:4px">غياب ' + qtyAr(r.abs, 'يوم') + ' (' + money(r.autoAbs) + ') · تأخير ' + ar(r.late) + ' مرة (' + money(r.autoLate) + ') · خصومات يدوية ' + money(r.manual) + ' · إذن ' + ar(r.excused) + ' بدون خصم</div></div>';
  var pays = [0, 1, 2].map(function (k) {
    var p = month.split('-');
    var d2 = new Date(Number(p[0]), Number(p[1]) - 1 - k, 1);
    return d2.getFullYear() + '-' + String(d2.getMonth() + 1).padStart(2, '0');
  });
  h += '<div class="card tight" style="margin-bottom:12px"><div class="sec-head" style="padding:10px 12px 0"><h2>كشوف المرتب</h2></div>';
  pays.forEach(function (m2) {
    var rr = payrollRow(e, m2);
    h += '<div class="list-row" style="cursor:default"><span class="grow"><span class="nm">' + monthArFull(m2) + '</span>'
      + '<span class="sub">خصم ' + money(rr.ded) + ' · صافي ' + money(rr.net) + '</span></span>'
      + '<span class="end"><button class="btn sm soft" data-slip="' + empId + '|' + m2 + '">كشف</button></span></div>';
  });
  h += '</div>';
  h += '<div class="btn-row"><button class="btn primary" id="emp-pay">تفاصيل مرتب الشهر + خصم</button>'
    + '<button class="btn" id="emp-print">طباعة كشف المرتب</button></div>';
  sheet(h);
  $('#emp-pay').onclick = function () { payrollSheet(empId); };
  $('#emp-print').onclick = function () { printPayslip(empId, month); };
  $$('#sheet [data-slip]').forEach(function (b) {
    b.onclick = function () {
      var p = b.getAttribute('data-slip').split('|');
      printPayslip(p[0], p[1]);
    };
  });
}
function printPayslip(empId, month) {
  var e = empById(empId); if (!e) return;
  var r = payrollRow(e, month);
  var c = attCounts(empId, month);
  var manual = deductionsOf(empId, month);
  $('#printArea').innerHTML = '<div class="cert"><div class="head"><div class="t"><h1>' + esc(DB.school.name) + '</h1>'
    + '<div class="s">كشف مرتب — ' + monthArFull(month) + '</div></div></div>'
    + '<div class="who">الموظف: <b>' + esc(e.name) + '</b> · ' + esc(e.job) + ' · ' + esc(e.dept) + '</div>'
    + '<table><tbody>'
    + '<tr><td>الأساسي</td><td>' + money(r.base) + '</td></tr>'
    + '<tr><td>البدلات</td><td>' + money(r.allow) + '</td></tr>'
    + '<tr><td>غياب (' + ar(r.abs) + ' يوم)</td><td>−' + money(r.autoAbs) + '</td></tr>'
    + '<tr><td>تأخير (' + ar(r.late) + ' مرة)</td><td>−' + money(r.autoLate) + '</td></tr>'
    + '<tr><td>خصومات يدوية</td><td>−' + money(r.manual) + '</td></tr>'
    + '<tr><td><b>الصافي</b></td><td><b>' + money(r.net) + '</b></td></tr>'
    + '</tbody></table>'
    + '<div class="foot">حضور الشهر: ' + ar(c['حاضر'] || 0) + ' · غياب ' + ar(c['غايب'] || 0) + ' · تأخير ' + ar(c['متأخر'] || 0) + ' · إذن ' + ar(c['إذن'] || 0) + (manual.length ? ' — ' + manual.map(function (d) { return esc(d.type) + ' ' + money(d.amount); }).join(' · ') : '') + '</div>'
    + '<div class="sign"><div><div class="ln">الموظف</div></div><div><div class="ln">المحاسب</div></div><div><div class="ln">مدير المدرسة<br>' + esc(DB.school.principal) + '</div></div></div></div>';
  $('#printArea').hidden = false;
  window.print();
  setTimeout(function () { $('#printArea').hidden = true; }, 400);
}

/* ---------- اعتماد المرتبات ← الخزينة ---------- */
function postPayroll() {
  var month = hrMonth();
  DB.payrollPosted = DB.payrollPosted || {};
  if (DB.payrollPosted[month]) { toast('المرتبات معتمدة بالفعل للشهر ده'); return; }
  var rows = (DB.employees || []).map(function (e) { return payrollRow(e, month); });
  var total = rows.reduce(function (a, r) { return a + r.net; }, 0);
  if (total <= 0) { toast('مفيش مرتبات تحسب للشهر ده', true); return; }
  var acc = moneyAccounts()[0];
  var exp = {
    id: uid('exp'), no: 'ص-' + String(1001 + (DB.expenses || []).length),
    date: month + '-28', category: 'مرتبات',
    desc: 'مرتبات ' + monthArFull(month) + ' — ' + qtyAr(rows.length, 'موظف'),
    amount: total, accountId: acc ? acc.id : 'acc-cash', payrollMonth: month
  };
  DB.expenses.push(exp);
  DB.payrollPosted[month] = { amount: total, expenseId: exp.id, at: todayISO(), n: rows.length };
  if (save()) { toast('اتعمدت مرتبات ' + monthArFull(month) + ' بمبلغ ' + money(total)); renderHR(); }
}

/* ---------- الموظف: حضوره ومرتبه بس ---------- */
function myEmployee() {
  var u = currentUser() || {};
  var list = DB.employees || [];
  /* المدرس: بالاسم من ملف المدرس بتاعه */
  if (SESSION.teacherId) {
    var t = (DB.teachers || []).filter(function (x) { return x.id === SESSION.teacherId; })[0];
    if (t) {
      var byName = list.filter(function (e) { return e.name === t.name; })[0];
      if (byName) return byName;
    }
  }
  if (u.empId) {
    var byId = list.filter(function (e) { return e.id === u.empId; })[0];
    if (byId) return byId;
  }
  if (u.phone) {
    var byPhone = list.filter(function (e) { return normDigits(e.phone) === normDigits(u.phone); })[0];
    if (byPhone) return byPhone;
  }
  return null;
}
function renderMyHR() {
  var e = myEmployee();
  if (!e) { $('#view').innerHTML = '<div class="sec"><div class="card empty">مفيش ملف موظف مربوط بحسابك.</div></div>'; return; }
  var month = hrMonth();
  var c = attCounts(e.id, month);
  var r = payrollRow(e, month);
  var today = attOf(e.id, hrDate());
  var h = '<div class="sec"><div class="sec-head"><h2>' + esc(e.name) + '</h2><span class="hint">' + esc(e.job) + '</span></div>'
    + '<div class="card"><div class="row-between"><div><div class="nm" style="font-size:13.5px">حضور النهاردة</div>'
    + '<div class="sub">' + fullDateAr(hrDate()) + (today && today.in ? ' · دخلت ' + ar(today.in) : '') + '</div></div>'
    + '<span class="tag ' + (today ? (today.status === 'حاضر' ? 'ok' : today.status === 'غايب' ? 'bad' : 'warn') : 'mut') + '">' + (today ? today.status : 'لسه') + '</span></div></div></div>';
  h += '<div class="sec"><div class="stat-grid">'
    + stat('حضور', ar(c['حاضر'] || 0)) + stat('غياب', ar(c['غايب'] || 0))
    + stat('تأخير', ar(c['متأخر'] || 0)) + stat('إذن', ar(c['إذن'] || 0))
    + '</div></div>';
  h += '<div class="sec"><div class="card"><div class="nm" style="font-size:14px">مرتب ' + monthArFull(month) + '</div>'
    + '<div class="sub">أساسي ' + money(r.base) + ' + بدل ' + money(r.allow) + ' − خصم ' + money(r.ded) + '</div>'
    + '<div style="font-size:20px;font-weight:800;color:#172554;margin-top:6px">' + money(r.net) + '</div></div></div>';
  h += '<div class="sec"><div class="btn-row"><button class="btn" id="my-slip">طباعة كشف المرتب</button></div></div>';
  $('#view').innerHTML = h;
  $('#my-slip').onclick = function () { printPayslip(e.id, month); };
}
