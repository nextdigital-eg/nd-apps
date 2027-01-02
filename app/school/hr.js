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
function lateOf(empId, month) {
  return (DB.attendance || []).filter(function (a) { return a.empId === empId && String(a.date).slice(0, 7) === month && a.status === 'متأخر'; }).length;
}
function payrollRow(e, month) {
  var base = num(e.salary);
  var allow = num(e.allowance);
  var daily = base / 30;
  var abs = absencesOf(e.id, month);
  var late = lateOf(e.id, month);
  var autoAbs = Math.round(daily * abs);
  var autoLate = Math.round(daily * 0.25 * late);
  var manual = deductionsOf(e.id, month).reduce(function (a, d) { return a + num(d.amount); }, 0);
  var ded = autoAbs + autoLate + manual;
  return { emp: e, base: base, allow: allow, abs: abs, late: late, autoAbs: autoAbs, autoLate: autoLate, manual: manual, ded: ded, net: Math.max(0, base + allow - ded) };
}

function renderHR() {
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
  var present = 0, absent = 0, late = 0;
  list.forEach(function (e) {
    var a = attOf(e.id, date);
    if (a && a.status === 'حاضر') present++;
    else if (a && a.status === 'غايب') absent++;
    else if (a && a.status === 'متأخر') late++;
  });
  var h = '<div class="sec"><div class="stat-grid">'
    + stat('الموظفين', ar(list.length))
    + stat('حاضر النهاردة', ar(present))
    + stat('غايب', ar(absent))
    + stat('متأخر', ar(late))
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
          + '<button class="btn sm' + (st === 'حاضر' ? ' ok' : '') + '" style="flex:1" data-att="' + e.id + '" data-st="حاضر">حاضر</button>'
          + '<button class="btn sm' + (st === 'غايب' ? ' danger' : '') + '" style="flex:1" data-att="' + e.id + '" data-st="غايب">غايب</button>'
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
  h += '<div class="sec"><div class="sec-head"><h2>مرتبات ' + monthArFull(month) + '</h2><span class="hint">' + ar(rows.length) + ' موظف</span></div>'
    + '<div class="card tight">';
  rows.forEach(function (r) {
    h += '<div class="list-row wrap" style="cursor:default"><span class="av">' + esc(initials(r.emp.name)) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(r.emp.name) + '</span>'
      + '<span class="sub">' + esc(r.emp.job) + ' · أساسي ' + money(r.base) + ' · بدل ' + money(r.allow) + '</span>'
      + '<span class="sub">غياب ' + ar(r.abs) + ' يوم · خصم ' + money(r.ded) + '</span>'
      + '<span class="sub" style="color:#0f172a;font-weight:800">الصافي: <span style="white-space:nowrap">' + money(r.net) + '</span></span></span>'
      + '<button class="btn sm soft" data-pay="' + r.emp.id + '">تفاصيل</button></div>';
  });
  h += '</div></div>';
  return h;
}

function hrStaff() {
  var list = DB.employees || [];
  var h = '<div class="sec"><div class="sec-head"><h2>الموظفين</h2><span class="hint">' + ar(list.length) + '</span></div><div class="card tight">';
  list.forEach(function (e) {
    h += '<div class="list-row wrap" style="cursor:default"><span class="av">' + esc(initials(e.name)) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(e.name) + '</span>'
      + '<span class="sub">' + esc(e.job) + ' · ' + esc(e.dept) + ' · ' + phone(e.phone) + '</span>'
      + '<span class="sub">أساسي ' + money(e.salary) + ' · بدل ' + money(e.allowance) + '</span></span>'
      + '<span class="tag ' + (e.status === 'شغال' ? 'ok' : 'mut') + '">' + esc(e.status) + '</span></div>';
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
