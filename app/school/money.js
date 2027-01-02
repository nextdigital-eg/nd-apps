/* مدرسة برو — الموديول ٢: الحسابات العامة والأقساط (وبنية الاشتراكات) */
'use strict';

var MONEY = { tab: 'overview', filter: 'all', q: '', cmonth: '' };

/* ---------- حسابات مساعدة ---------- */
function accById(id) { return (DB.accounts || []).filter(function (a) { return a.id === id; })[0] || { name: '—', type: '—', opening: 0 }; }
function invById(id) { return (DB.invoices || []).filter(function (i) { return i.id === id; })[0] || null; }
function invPayments(invId) { return (DB.payments || []).filter(function (p) { return p.invoiceId === invId; }); }
function invPaid(inv) {
  return invPayments(inv.id).reduce(function (a, p) { return a + num(p.amount); }, 0);
}
function invRemaining(inv) { return Math.max(0, num(inv.total) - invPaid(inv)); }
function todayISO() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function isOverdue(inv) { return invRemaining(inv) > 0 && String(inv.dueDate) < todayISO(); }
function invStatus(inv) {
  var paid = invPaid(inv);
  if (paid >= num(inv.total)) return { key: 'paid', label: 'مدفوع', cls: 'ok' };
  if (isOverdue(inv)) return { key: 'late', label: 'متأخر', cls: 'bad' };
  if (paid > 0) return { key: 'part', label: 'جزئي', cls: 'warn' };
  return { key: 'due', label: 'غير مدفوع', cls: 'mut' };
}
function invInstallments(invId) { return (DB.installments || []).filter(function (i) { return i.invoiceId === invId; }).sort(function (a, b) { return a.no - b.no; }); }
function instStatus(inst, inv) {
  var list = invInstallments(inst.invoiceId);
  var paid = invPaid(inv);
  var cum = 0;
  for (var i = 0; i < list.length; i++) {
    cum += num(list[i].amount);
    if (list[i].id === inst.id) {
      if (paid >= cum) return { label: 'مدفوع', cls: 'ok' };
      if (String(inst.dueDate) < todayISO()) return { label: 'متأخر', cls: 'bad' };
      if (paid >= cum - num(inst.amount)) return { label: 'جزئي', cls: 'warn' };
      return { label: 'مستحق', cls: 'mut' };
    }
  }
  return { label: '—', cls: 'mut' };
}
function accBalance(id) {
  var a = accById(id);
  var bal = num(a.opening);
  (DB.payments || []).forEach(function (p) { if (p.accountId === id) bal += num(p.amount); });
  (DB.expenses || []).forEach(function (e) { if (e.accountId === id) bal -= num(e.amount); });
  return bal;
}
function moneyAccounts() { return (DB.accounts || []).filter(function (a) { return !a.ledger; }); }
function totalCollected() { return (DB.payments || []).reduce(function (a, p) { return a + num(p.amount); }, 0); }
function totalBilled() { return (DB.invoices || []).reduce(function (a, i) { return a + num(i.total); }, 0); }
function totalOutstanding() { return Math.max(0, totalBilled() - totalCollected()); }
function totalOverdue() {
  return (DB.invoices || []).reduce(function (a, i) { return a + (isOverdue(i) ? invRemaining(i) : 0); }, 0);
}
function expensesIn(month) {
  return (DB.expenses || []).filter(function (e) { return String(e.date).slice(0, 7) === month; })
    .reduce(function (a, e) { return a + num(e.amount); }, 0);
}
function collectedIn(month) {
  return (DB.payments || []).filter(function (p) { return String(p.date).slice(0, 7) === month; })
    .reduce(function (a, p) { return a + num(p.amount); }, 0);
}
function monthsList() {
  var set = {};
  (DB.payments || []).forEach(function (p) { set[String(p.date).slice(0, 7)] = 1; });
  (DB.expenses || []).forEach(function (e) { set[String(e.date).slice(0, 7)] = 1; });
  return Object.keys(set).sort();
}
function monthAr(m) {
  var names = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var p = String(m).split('-');
  return (names[Number(p[1]) - 1] || '') + ' ' + ar(p[0]);
}
function dateAr(iso) { return ar(String(iso || '').split('-').reverse().join('/')); }

/* ---------- الشاشة الرئيسية للموديول ---------- */
function renderMoney() {
  var v = $('#view');
  if (role() === 'parent') return renderParentMoney();
  var tabs = [
    { id: 'overview', name: 'نظرة عامة' },
    { id: 'invoices', name: 'الفواتير' },
    { id: 'installments', name: 'الأقساط' },
    { id: 'treasury', name: 'الخزينة' },
    { id: 'expenses', name: 'المصروفات' },
    { id: 'journal', name: 'القيود' },
    { id: 'subs', name: 'الاشتراكات' }
  ];
  var h = '<div class="chips wrap2" style="margin-bottom:12px">';
  tabs.forEach(function (t) {
    h += '<button class="chip' + (MONEY.tab === t.id ? ' on' : '') + '" data-mtab="' + t.id + '">' + t.name + '</button>';
  });
  h += '</div><div id="money-body"></div>';
  v.innerHTML = h;
  $$('[data-mtab]').forEach(function (b) {
    b.onclick = function () { MONEY.tab = b.getAttribute('data-mtab'); renderMoney(); };
  });
  var body = $('#money-body');
  if (MONEY.tab === 'overview') body.innerHTML = moneyOverview();
  else if (MONEY.tab === 'invoices') body.innerHTML = moneyInvoices();
  else if (MONEY.tab === 'installments') body.innerHTML = moneyInstallments();
  else if (MONEY.tab === 'treasury') body.innerHTML = moneyTreasury();
  else if (MONEY.tab === 'expenses') body.innerHTML = moneyExpenses();
  else if (MONEY.tab === 'journal') body.innerHTML = moneyJournal();
  else body.innerHTML = moneySubs();
  bindMoney();
}

function moneyOverview() {
  var h = '<div class="sec"><div class="stat-grid">'
    + stat('إجمالي المطلوب', money(totalBilled()))
    + stat('اتحصل', money(totalCollected()))
    + stat('متأخرات', money(totalOverdue()))
    + stat('مصروفات ديسمبر', money(expensesIn('2026-12')))
    + '</div></div>';

  var ms = monthsList();
  var maxV = 1;
  ms.forEach(function (m) { maxV = Math.max(maxV, collectedIn(m), expensesIn(m)); });
  h += '<div class="sec"><div class="sec-head"><h2>التحصيل والمصروفات</h2><span class="hint">آخر ' + ar(ms.length) + ' شهور</span></div><div class="card">'
    + '<div class="bars">';
  ms.forEach(function (m) {
    var c = collectedIn(m), e = expensesIn(m);
    h += '<div class="bar-col"><div class="bars-2">'
      + '<div class="bar in" style="height:' + Math.max(4, Math.round((c / maxV) * 90)) + 'px" title="تحصيل"></div>'
      + '<div class="bar out" style="height:' + Math.max(4, Math.round((e / maxV) * 90)) + 'px" title="مصروفات"></div>'
      + '</div><div class="bar-lbl">' + monthAr(m).split(' ')[0] + '</div></div>';
  });
  h += '</div><div class="legend"><span><i class="dot in"></i> تحصيل</span><span><i class="dot out"></i> مصروفات</span></div></div></div>';

  var late = (DB.invoices || []).filter(isOverdue).sort(function (a, b) { return invRemaining(b) - invRemaining(a); }).slice(0, 5);
  h += '<div class="sec"><div class="sec-head"><h2>المتأخرات (' + ar((DB.invoices || []).filter(isOverdue).length) + ')</h2></div><div class="card tight">';
  if (!late.length) h += '<div class="empty">مفيش متأخرات 🎉</div>';
  late.forEach(function (inv) {
    var s = stu(inv.studentId);
    h += '<button class="list-row" data-inv="' + inv.id + '"><span class="av">' + esc(initials(s.name)) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(s.name) + '</span>'
      + '<span class="sub">' + esc(cls(inv.classId).name) + ' · استحقاق ' + dateAr(inv.dueDate) + '</span></span>'
      + '<span class="end"><span class="tag bad">' + money(invRemaining(inv)) + '</span></span></button>';
  });
  h += '</div></div>';
  h += '<div class="sec"><div class="btn-row"><button class="btn primary" id="m-new-inv">+ فاتورة جديدة</button>'
    + (can('money.expense') ? '<button class="btn" id="m-new-exp">+ مصروف</button>' : '')
    + (can('money.collect') ? '<button class="btn soft" id="m-collect">تحصيل دفعة</button>' : '') + '</div>'
    + '<div class="btn-row" style="margin-top:8px"><button class="btn soft" data-goto-tab="treasury">تقفيل الخزينة</button>'
    + '<button class="btn soft" data-goto-tab="journal">ميزان المراجعة</button></div></div>';
  return h;
}

function moneyInvoices() {
  var list = (DB.invoices || []).filter(function (inv) {
    var st = invStatus(inv);
    if (MONEY.filter !== 'all' && st.key !== MONEY.filter) return false;
    if (MONEY.q) {
      var s = stu(inv.studentId);
      if (s.name.indexOf(MONEY.q) < 0 && String(inv.no).indexOf(MONEY.q) < 0) return false;
    }
    return true;
  });
  var h = '<div class="sec"><input id="inv-q" placeholder="دوّر باسم الطالب أو رقم الفاتورة…" value="' + esc(MONEY.q) + '"></div>';
  h += '<div class="chips">'
    + ['all', 'paid', 'part', 'late', 'due'].map(function (k) {
      var nm = { all: 'الكل', paid: 'مدفوع', part: 'جزئي', late: 'متأخر', due: 'غير مدفوع' }[k];
      return '<button class="chip' + (MONEY.filter === k ? ' on' : '') + '" data-ifilter="' + k + '">' + nm + '</button>';
    }).join('') + '</div>';
  h += '<div class="sec"><div class="sec-head"><h2>الفواتير</h2><span class="hint">' + ar(list.length) + ' فاتورة</span></div><div class="card tight">';
  if (!list.length) h += '<div class="empty">مفيش فواتير بالفلتر ده</div>';
  list.slice(0, 60).forEach(function (inv) {
    var s = stu(inv.studentId), st = invStatus(inv);
    h += '<button class="list-row" data-inv="' + inv.id + '"><span class="av">' + esc(initials(s.name)) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(s.name) + '</span>'
      + '<span class="sub">' + esc(cls(inv.classId).name) + ' · فاتورة ' + ar(esc(inv.no)) + '</span>'
      + '<span class="sub">' + money(invPaid(inv)) + ' من ' + money(inv.total) + '</span></span>'
      + '<span class="end"><span class="tag ' + st.cls + '">' + st.label + '</span></span></button>';
  });
  h += '</div></div>';
  h += '<div class="sec"><div class="btn-row"><button class="btn primary" id="m-new-inv">+ فاتورة جديدة</button></div></div>';
  return h;
}

function moneyInstallments() {
  var rows = (DB.installments || []).map(function (i) {
    var inv = invById(i.invoiceId);
    return { i: i, inv: inv, st: inv ? instStatus(i, inv) : { label: '—', cls: 'mut' } };
  }).filter(function (r) { return r.inv; });
  var pending = rows.filter(function (r) { return r.st.label !== 'مدفوع'; });
  pending.sort(function (a, b) { return String(a.i.dueDate) < String(b.i.dueDate) ? -1 : 1; });
  var dueSoon = pending.filter(function (r) { return String(r.i.dueDate) >= todayISO(); }).slice(0, 3);
  var late = pending.filter(function (r) { return String(r.i.dueDate) < todayISO(); });

  var h = '<div class="sec"><div class="stat-grid">'
    + stat('أقساط مستحقة', ar(pending.length))
    + stat('أقساط متأخرة', ar(late.length))
    + stat('قيمة المتأخر', money(late.reduce(function (a, r) { return a + num(r.i.amount); }, 0)))
    + stat('أقرب استحقاق', dueSoon.length ? dateAr(dueSoon[0].i.dueDate) : '—')
    + '</div></div>';

  h += '<div class="sec"><div class="sec-head"><h2>أقساط متأخرة</h2><span class="hint">' + ar(late.length) + '</span></div><div class="card tight">';
  if (!late.length) h += '<div class="empty">مفيش أقساط متأخرة</div>';
  late.slice(0, 40).forEach(function (r) {
    var s = stu(r.inv.studentId);
    h += '<div class="list-row" style="cursor:default"><span class="av">' + ar(r.i.no) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(s.name) + '</span>'
      + '<span class="sub">' + money(r.i.amount) + ' · استحقاق ' + dateAr(r.i.dueDate) + ' · ' + esc(cls(r.inv.classId).name) + '</span></span>'
      + '<span class="end"><a class="btn sm ok" target="_blank" rel="noopener" href="' + waHref(s.phone, 'تذكير: قسط ' + money(r.i.amount) + ' مستحق على ' + s.name + ' بتاريخ ' + dateAr(r.i.dueDate) + ' — ' + DB.school.name) + '">تذكير</a></span></div>';
  });
  h += '</div></div>';

  h += '<div class="sec"><div class="sec-head"><h2>أقساط جاية</h2><span class="hint">' + ar(dueSoon.length) + '</span></div><div class="card tight">';
  dueSoon.forEach(function (r) {
    var s = stu(r.inv.studentId);
    h += '<div class="list-row" style="cursor:default"><span class="av">' + ar(r.i.no) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(s.name) + '</span>'
      + '<span class="sub">' + money(r.i.amount) + ' · استحقاق ' + dateAr(r.i.dueDate) + '</span></span>'
      + '<span class="end"><span class="tag ' + r.st.cls + '">' + r.st.label + '</span></span></div>';
  });
  h += '</div></div>';
  return h;
}


/* ---------- تقفيل الخزينة وميزان المراجعة ---------- */
function closeMonth() {
  if (MONEY.cmonth) return MONEY.cmonth;
  var ms = monthsList();
  return ms.length ? ms[ms.length - 1] : todayISO().slice(0, 7);
}
function accFlows(id, month) {
  var a = accById(id);
  var open = num(a.opening || 0), inn = 0, out = 0;
  (DB.payments || []).forEach(function (p) {
    if (p.accountId !== id) return;
    var m = String(p.date).slice(0, 7);
    if (m < month) open += num(p.amount); else if (m === month) inn += num(p.amount);
  });
  (DB.expenses || []).forEach(function (e) {
    if (e.accountId !== id) return;
    var m = String(e.date).slice(0, 7);
    if (m < month) open -= num(e.amount); else if (m === month) out += num(e.amount);
  });
  return { open: open, inn: inn, out: out, close: open + inn - out };
}
function closingOf(month) {
  return (DB.closings || []).filter(function (c) { return c.month === month; })[0] || null;
}
function closingSection() {
  var month = closeMonth();
  var closed = closingOf(month);
  var accs = moneyAccounts();
  var h = '<div class="sec"><div class="sec-head"><h2>تقفيل الخزينة</h2>'
    + (closed ? '<span class="tag ok">مقفّل</span>' : '<span class="hint">لسه مفتوح</span>') + '</div>'
    + '<div class="field"><label>شهر التقفيل</label>'
    + '<button type="button" class="btn block" id="m-cmonth-btn" style="justify-content:space-between"><span>' + monthArFull(month) + '</span><span style="opacity:.6">تغيير</span></button>'
    + '<input type="month" id="m-cmonth" data-arskip="1" value="' + month + '" style="position:absolute;opacity:0;width:1px;height:1px;pointer-events:none"></div>'
    + '<div class="card tight" style="margin-top:10px">';
  var tO = 0, tI = 0, tX = 0, tC = 0;
  accs.forEach(function (a) {
    var f = accFlows(a.id, month);
    tO += f.open; tI += f.inn; tX += f.out; tC += f.close;
    h += '<div class="list-row wrap" style="cursor:default"><span class="av">' + esc(a.type.slice(0, 2)) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(a.name) + '</span>'
      + '<span class="sub">افتتاحي ' + money(f.open) + '</span>'
      + '<span class="sub">دخل ' + money(f.inn) + ' · خرج ' + money(f.out) + '</span></span>'
      + '<span class="end">' + money(f.close) + '</span></div>';
  });
  h += '<div class="list-row wrap" style="cursor:default;background:var(--brand-soft)"><span class="av">Σ</span>'
    + '<span class="grow"><span class="nm">الإجمالي</span>'
    + '<span class="sub">افتتاحي ' + money(tO) + '</span>'
    + '<span class="sub">دخل ' + money(tI) + ' · خرج ' + money(tX) + '</span></span>'
    + '<span class="end">' + money(tC) + '</span></div></div>';
  h += '<div class="btn-row" style="margin-top:10px">'
    + (can('money.close')
      ? (closed
        ? '<button class="btn soft" id="m-reopen">فتح الشهر تاني</button>'
        : '<button class="btn primary" id="m-close">تقفيل ' + monthAr(month) + '</button>')
      : '<span class="hint">التقفيل صلاحية المدير والمحاسب بس</span>')
    + '</div>';
  if (closed) h += '<div class="note">اتقفل في ' + fullDateAr(String(closed.at).slice(0, 10)) + ' برصيد ختامي ' + money(closed.total) + '. أي حركة جديدة بتتحسب على الشهر اللي بعده.</div>';
  h += '</div>';
  var prev = (DB.closings || []).slice().sort(function (a, b) { return a.month < b.month ? 1 : -1; });
  if (prev.length) {
    h += '<div class="sec"><div class="sec-head"><h2>تقفيلات سابقة</h2><span class="hint">' + ar(prev.length) + '</span></div><div class="card tight">';
    prev.forEach(function (c) {
      h += '<div class="list-row" style="cursor:default"><span class="av">✓</span>'
        + '<span class="grow"><span class="nm">' + monthArFull(c.month) + '</span>'
        + '<span class="sub">' + ar(c.moves) + ' حركة · اتقفل ' + fullDateAr(String(c.at).slice(0, 10)) + '</span></span>'
        + '<span class="end">' + money(c.total) + '</span></div>';
    });
    h += '</div></div>';
  }
  return h;
}

function trialRows() {
  var rows = [];
  var openTotal = 0;
  moneyAccounts().forEach(function (a) {
    var inn = 0, out = 0;
    (DB.payments || []).forEach(function (p) { if (p.accountId === a.id) inn += num(p.amount); });
    (DB.expenses || []).forEach(function (e) { if (e.accountId === a.id) out += num(e.amount); });
    openTotal += num(a.opening || 0);
    var bal = num(a.opening || 0) + inn - out;
    rows.push({ name: a.name, dr: inn + Math.max(0, num(a.opening || 0)), cr: out + Math.max(0, -num(a.opening || 0)), bal: bal, side: bal >= 0 ? 'مدين' : 'دائن' });
  });
  var rev = 0, exp = 0;
  (DB.payments || []).forEach(function (p) { rev += num(p.amount); });
  (DB.expenses || []).forEach(function (e) { exp += num(e.amount); });
  rows.push({ name: 'إيرادات المصروفات الدراسية', dr: 0, cr: rev, bal: rev, side: 'دائن' });
  rows.push({ name: 'مصروفات التشغيل', dr: exp, cr: 0, bal: exp, side: 'مدين' });
  rows.push({ name: 'أرصدة افتتاحية / رأس المال', dr: 0, cr: openTotal, bal: openTotal, side: 'دائن' });
  return rows;
}
function trialSection() {
  var rows = trialRows();
  var td = rows.reduce(function (a, r) { return a + r.dr; }, 0);
  var tc = rows.reduce(function (a, r) { return a + r.cr; }, 0);
  var diff = Math.round((td - tc) * 100) / 100;
  var h = '<div class="sec"><div class="sec-head"><h2>ميزان المراجعة</h2>'
    + (diff === 0 ? '<span class="tag ok">متوازن</span>' : '<span class="tag bad">فرق ' + money(Math.abs(diff)) + '</span>') + '</div>'
    + '<div class="card tight"><div class="tbl-wrap"><table class="tbl tbl-tight"><thead><tr><th>الحساب</th><th>مدين</th><th>دائن</th></tr></thead><tbody>';
  rows.forEach(function (r) {
    h += '<tr><td>' + esc(r.name) + '</td><td class="num">' + numAr(r.dr) + '</td><td class="num">' + numAr(r.cr) + '</td></tr>';
  });
  h += '</tbody><tfoot><tr><th>الإجمالي</th><th class="num">' + numAr(td) + '</th><th class="num">' + numAr(tc) + '</th></tr></tfoot></table></div></div>';
  h += '<div class="note">' + (diff === 0 ? 'المدين يساوي الدائن — الدفاتر مظبوطة.' : 'في فرق ' + money(Math.abs(diff)) + ' محتاج مراجعة قيود.') + ' الأرقام محسوبة من كل التحصيلات والمصروفات والأرصدة الافتتاحية، وبالجنيه.</div></div>';
  return h;
}

function moneyTreasury() {
  var accs = moneyAccounts();
  var h = closingSection();
  h += '<div class="sec"><div class="stat-grid">';
  accs.forEach(function (a) { h += stat(a.name, money(accBalance(a.id))); });
  h += '</div></div>';

  var moves = [];
  (DB.payments || []).forEach(function (p) {
    moves.push({ date: p.date, desc: 'تحصيل ' + p.no + ' — ' + stu(p.studentId).name, acc: p.accountId, in: num(p.amount), out: 0, method: p.method });
  });
  (DB.expenses || []).forEach(function (e) {
    moves.push({ date: e.date, desc: e.desc, acc: e.accountId, in: 0, out: num(e.amount), method: e.category });
  });
  moves.sort(function (a, b) { return String(b.date) < String(a.date) ? -1 : 1; });
  h += '<div class="sec"><div class="sec-head"><h2>آخر الحركات</h2><span class="hint">' + ar(moves.length) + ' حركة</span></div><div class="card tight">';
  moves.slice(0, 25).forEach(function (m) {
    var acc = accById(m.acc);
    h += '<div class="list-row" style="cursor:default"><span class="av">' + (m.in ? 'ق' : 'ص') + '</span>'
      + '<span class="grow"><span class="nm">' + esc(m.desc) + '</span>'
      + '<span class="sub">' + esc(acc.name) + ' · ' + esc(m.method) + ' · ' + dateAr(m.date) + '</span></span>'
      + '<span class="end" style="color:' + (m.in ? '#15803d' : '#b91c1c') + '">' + (m.in ? '+' : '−') + money(m.in || m.out) + '</span></div>';
  });
  h += '</div></div>';
  h += '<div class="sec"><div class="btn-row">'
    + (can('money.expense') ? '<button class="btn primary" id="m-new-exp">+ مصروف</button>' : '')
    + (can('money.collect') ? '<button class="btn soft" id="m-collect">تحصيل دفعة</button>' : '') + '</div></div>';
  return h;
}

function moneyExpenses() {
  var list = (DB.expenses || []).slice().sort(function (a, b) { return String(b.date) < String(a.date) ? -1 : 1; });
  var byCat = {};
  list.forEach(function (e) { byCat[e.category] = (byCat[e.category] || 0) + num(e.amount); });
  var h = '<div class="sec"><div class="stat-grid">'
    + stat('إجمالي المصروفات', money(list.reduce(function (a, e) { return a + num(e.amount); }, 0)))
    + stat('عدد الحركات', ar(list.length))
    + '</div></div>';
  h += '<div class="sec"><div class="sec-head"><h2>بند المصروف</h2></div><div class="chips">';
  Object.keys(byCat).sort(function (a, b) { return byCat[b] - byCat[a]; }).forEach(function (c) {
    h += '<span class="chip">' + esc(c) + ' · ' + money(byCat[c]) + '</span>';
  });
  h += '</div></div>';
  h += '<div class="sec"><div class="card tight">';
  list.forEach(function (e) {
    h += '<div class="list-row" style="cursor:default"><span class="av">' + esc(e.category.slice(0, 2)) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(e.desc) + '</span>'
      + '<span class="sub">' + ar(esc(e.no)) + ' · ' + dateAr(e.date) + ' · ' + esc(accById(e.accountId).name) + '</span></span>'
      + '<span class="end" style="color:#b91c1c">−' + money(e.amount) + '</span></div>';
  });
  h += '</div></div><div class="sec"><div class="btn-row">'
    + (can('money.expense') ? '<button class="btn primary" id="m-new-exp">+ مصروف جديد</button>' : '') + '</div></div>';
  return h;
}

function moneyJournal() {
  var rows = [];
  (DB.payments || []).forEach(function (p) {
    rows.push({ date: p.date, desc: 'تحصيل ' + p.no + ' — ' + stu(p.studentId).name, dr: accById(p.accountId).name, cr: 'إيرادات المصروفات الدراسية', amount: num(p.amount), ref: p.no });
  });
  (DB.expenses || []).forEach(function (e) {
    rows.push({ date: e.date, desc: e.desc, dr: 'مصروفات التشغيل — ' + e.category, cr: accById(e.accountId).name, amount: num(e.amount), ref: e.no });
  });
  rows.sort(function (a, b) { return String(b.date) < String(a.date) ? -1 : 1; });
  var h = trialSection();
  h += '<div class="sec"><div class="sec-head"><h2>القيود اليومية</h2><span class="hint">' + ar(rows.length) + ' قيد</span></div>'
    + '<div class="card tight"><div class="tbl-wrap"><table class="tbl tbl-tight"><thead><tr><th>التاريخ</th><th>البيان</th><th>المبلغ</th></tr></thead><tbody>';
  rows.slice(0, 80).forEach(function (r) {
    h += '<tr><td>' + dateAr(r.date) + '</td><td>' + esc(r.desc) + '<div class="tbl-sub">من ' + esc(r.dr) + ' إلى ' + esc(r.cr) + '</div></td><td class="num">' + numAr(r.amount) + '</td></tr>';
  });
  h += '</tbody></table></div></div></div>';
  h += '<div class="note">القيود بتتولد أوتوماتيك من كل تحصيل ومصروف — مفيش إدخال مزدوج مطلوب من المحاسب.</div>';
  return h;
}

function moneySubs() {
  var list = DB.subscriptions || [];
  var h = '<div class="sec"><div class="stat-grid">'
    + stat('اشتراكات سارية', ar(list.filter(function (s) { return s.status === 'ساري'; }).length))
    + stat('قيمة الاشتراكات', money(list.reduce(function (a, s) { return a + num(s.price); }, 0)))
    + '</div></div>';
  h += '<div class="sec"><div class="sec-head"><h2>الاشتراكات</h2><span class="hint">' + ar(list.length) + '</span></div><div class="card tight">';
  list.forEach(function (s) {
    var st = stu(s.studentId);
    h += '<div class="list-row" style="cursor:default"><span class="av">' + esc(initials(st.name)) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(s.title) + '</span>'
      + '<span class="sub">' + esc(st.name) + ' · ' + esc(s.teacher) + ' · ' + dateAr(s.from) + ' → ' + dateAr(s.to) + '</span></span>'
      + '<span class="end"><span class="tag ' + (s.status === 'ساري' ? 'ok' : 'mut') + '">' + esc(s.status) + '</span> ' + money(s.price) + '</span></div>';
  });
  h += '</div></div>';
  h += '<div class="note">كل اشتراك مربوط بفاتورة في نفس جدول الحسابات، فلما الدفع يشتغل من الأكاديمية هيدخل هنا على طول كإيراد.</div>';
  return h;
}

/* ---------- ولي الأمر: فواتيره بس ---------- */
function renderParentMoney() {
  var sid = SESSION.studentId;
  var s = stu(sid);
  var invs = (DB.invoices || []).filter(function (i) { return i.studentId === sid; });
  var h = '<div class="sec"><div class="stat-grid">'
    + stat('إجمالي المصروفات', money(invs.reduce(function (a, i) { return a + num(i.total); }, 0)))
    + stat('اتدفع', money(invs.reduce(function (a, i) { return a + invPaid(i); }, 0)))
    + stat('الباقي', money(invs.reduce(function (a, i) { return a + invRemaining(i); }, 0)))
    + stat('فواتير', ar(invs.length))
    + '</div></div>';
  h += '<div class="sec"><div class="sec-head"><h2>' + esc(s.name) + '</h2></div><div class="card tight">';
  invs.forEach(function (inv) {
    var st = invStatus(inv);
    h += '<div class="list-row" style="cursor:default"><span class="av">' + esc(inv.no.slice(-4)) + '</span>'
      + '<span class="grow"><span class="nm">' + ar(esc(inv.no)) + '</span>'
      + '<span class="sub">استحقاق ' + dateAr(inv.dueDate) + ' · ' + money(invPaid(inv)) + ' من ' + money(inv.total) + '</span></span>'
      + '<span class="end"><span class="tag ' + st.cls + '">' + st.label + '</span></span></div>';
    invInstallments(inv.id).forEach(function (i2) {
      var st2 = instStatus(i2, inv);
      h += '<div class="list-row" style="cursor:default;padding-inline-start:34px"><span class="grow">'
        + '<span class="nm">القسط ' + ar(i2.no) + ' — ' + money(i2.amount) + '</span>'
        + '<span class="sub">استحقاق ' + dateAr(i2.dueDate) + '</span></span>'
        + '<span class="end"><span class="tag ' + st2.cls + '">' + st2.label + '</span></span></div>';
    });
  });
  h += '</div></div>';
  $('#view').innerHTML = h;
  return h;
}

/* ---------- ربط الأزرار ---------- */
function bindMoney() {
  $$('[data-inv]').forEach(function (b) { b.onclick = function () { invoiceSheet(b.getAttribute('data-inv')); }; });
  $$('[data-ifilter]').forEach(function (b) { b.onclick = function () { MONEY.filter = b.getAttribute('data-ifilter'); renderMoney(); }; });
  var q = $('#inv-q');
  if (q) q.oninput = function () { MONEY.q = this.value.trim(); renderMoney(); var el = $('#inv-q'); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } };
  if ($('#m-new-inv')) $('#m-new-inv').onclick = newInvoiceSheet;
  if ($('#m-new-exp')) $('#m-new-exp').onclick = newExpenseSheet;
  if ($('#m-collect')) $('#m-collect').onclick = function () { collectSheet(null); };
  $$('[data-goto-tab]').forEach(function (b) { b.onclick = function () { MONEY.tab = b.getAttribute('data-goto-tab'); renderMoney(); }; });
  var cm = $('#m-cmonth');
  if (cm) cm.onchange = function () { MONEY.cmonth = this.value; renderMoney(); };
  var cmb = $('#m-cmonth-btn');
  if (cmb && cm) cmb.onclick = function () { try { cm.showPicker(); } catch (e) { cm.style.pointerEvents = 'auto'; cm.focus(); cm.click(); } };
  var cl = $('#m-close');
  if (cl) cl.onclick = function () {
    var month = closeMonth();
    var accs = moneyAccounts();
    var total = accs.reduce(function (a, x) { return a + accFlows(x.id, month).close; }, 0);
    var moves = (DB.payments || []).filter(function (p) { return String(p.date).slice(0, 7) === month; }).length
      + (DB.expenses || []).filter(function (e) { return String(e.date).slice(0, 7) === month; }).length;
    DB.closings = DB.closings || [];
    DB.closings.push({ id: 'cl-' + (DB.closings.length + 1), month: month, total: total, moves: moves, at: new Date().toISOString(),
      accounts: accs.map(function (x) { var f = accFlows(x.id, month); return { id: x.id, open: f.open, inn: f.inn, out: f.out, close: f.close }; }) });
    save();
    toast('اتقفل شهر ' + monthAr(month) + ' برصيد ' + money(total));
    renderMoney();
  };
  var ro = $('#m-reopen');
  if (ro) ro.onclick = function () {
    var month = closeMonth();
    DB.closings = (DB.closings || []).filter(function (c) { return c.month !== month; });
    save(); toast('اتفتح شهر ' + monthAr(month) + ' تاني'); renderMoney();
  };
}

/* ---------- فاتورة: التفاصيل والتحصيل ---------- */
function invoiceSheet(invId) {
  var inv = invById(invId); if (!inv) return;
  var s = stu(inv.studentId), st = invStatus(inv);
  var pays = invPayments(invId);
  var h = '<h3>فاتورة ' + ar(esc(inv.no)) + ' — ' + esc(s.name) + '</h3>'
    + '<div class="note">' + esc(cls(inv.classId).name) + ' · تاريخ ' + dateAr(inv.date) + ' · استحقاق ' + dateAr(inv.dueDate)
    + ' · <span class="tag ' + st.cls + '">' + st.label + '</span></div>'
    + '<div class="stat-grid" style="margin:12px 0">'
    + stat('الإجمالي', money(inv.total)) + stat('اتدفع', money(invPaid(inv)))
    + stat('الباقي', money(invRemaining(inv))) + stat('عدد الدفعات', ar(pays.length))
    + '</div>';
  h += '<div class="card tight" style="margin-bottom:12px"><div class="sec-head" style="padding:10px 12px 0"><h2>بنود الفاتورة</h2></div>';
  inv.items.forEach(function (it) {
    h += '<div class="list-row" style="cursor:default"><span class="grow"><span class="nm">' + esc(it.desc) + '</span></span><span class="end">' + money(it.amount) + '</span></div>';
  });
  h += '</div>';
  h += '<div class="card tight" style="margin-bottom:12px"><div class="sec-head" style="padding:10px 12px 0"><h2>خطة الأقساط</h2></div>';
  invInstallments(invId).forEach(function (i2) {
    var st2 = instStatus(i2, inv);
    h += '<div class="list-row" style="cursor:default"><span class="av">' + ar(i2.no) + '</span>'
      + '<span class="grow"><span class="nm">' + money(i2.amount) + '</span><span class="sub">استحقاق ' + dateAr(i2.dueDate) + '</span></span>'
      + '<span class="end"><span class="tag ' + st2.cls + '">' + st2.label + '</span></span></div>';
  });
  h += '</div>';
  if (pays.length) {
    h += '<div class="card tight" style="margin-bottom:12px"><div class="sec-head" style="padding:10px 12px 0"><h2>الدفعات</h2></div>';
    pays.forEach(function (p) {
      h += '<div class="list-row" style="cursor:default"><span class="av">' + esc(p.method.slice(0, 2)) + '</span>'
        + '<span class="grow"><span class="nm">' + money(p.amount) + ' — ' + esc(p.method) + '</span>'
        + '<span class="sub">' + ar(esc(p.no)) + ' · ' + dateAr(p.date) + ' · ' + esc(accById(p.accountId).name) + '</span></span></div>';
    });
    h += '</div>';
  }
  h += '<div class="btn-row">';
  if (invRemaining(inv) > 0) h += '<button class="btn primary" id="iv-collect">تحصيل دفعة</button>';
  h += '<a class="btn ok" target="_blank" rel="noopener" href="' + waHref(s.phone, 'فاتورة ' + inv.no + ' — ' + s.name + ': الإجمالي ' + inv.total + '، المدفوع ' + invPaid(inv) + '، الباقي ' + invRemaining(inv) + '. ' + DB.school.name) + '">إرسال لولي الأمر</a>'
    + '<button class="btn" id="iv-print">طباعة الفاتورة</button></div>';
  sheet(h);
  if ($('#iv-collect')) $('#iv-collect').onclick = function () { collectSheet(invId); };
  $('#iv-print').onclick = function () { printInvoice(inv); };
}

function collectSheet(invId) {
  var inv = invId ? invById(invId) : null;
  var students = inv ? [stu(inv.studentId)] : DB.students.slice(0, 40);
  var h = '<h3>تحصيل دفعة</h3>';
  if (!inv) {
    h += '<div class="field"><label>الطالب</label><select id="c-stu">'
      + students.map(function (s) { return '<option value="' + s.id + '">' + esc(s.name) + '</option>'; }).join('')
      + '</select></div>';
  } else {
    h += '<div class="note">' + esc(stu(inv.studentId).name) + ' — فاتورة ' + ar(esc(inv.no)) + ' · الباقي ' + money(invRemaining(inv)) + '</div>';
  }
  h += '<div class="two"><div class="field"><label>المبلغ</label><input id="c-amt" inputmode="decimal" value="' + (inv ? invRemaining(inv) : '') + '"></div>'
    + '<div class="field"><label>التاريخ</label><input id="c-date" type="date" value="' + todayISO() + '"></div></div>'
    + '<div class="two"><div class="field"><label>طريقة الدفع</label><select id="c-method"><option>نقدي</option><option>تحويل بنكي</option><option>محفظة إلكترونية</option><option>شيك</option></select></div>'
    + '<div class="field"><label>الحساب</label><select id="c-acc">'
    + moneyAccounts().map(function (a) { return '<option value="' + a.id + '">' + esc(a.name) + '</option>'; }).join('')
    + '</select></div></div>'
    + '<div class="btn-row"><button class="btn primary block" id="c-save">تسجيل الدفعة</button></div>';
  sheet(h);
  $('#c-save').onclick = function () {
    var amount = num($('#c-amt').value);
    if (!amount || amount <= 0) { toast('اكتب مبلغ صحيح', true); return; }
    var targetInv = inv;
    if (!targetInv) {
      var sid = $('#c-stu').value;
      var open = (DB.invoices || []).filter(function (i) { return i.studentId === sid && invRemaining(i) > 0; });
      if (!open.length) { toast('الطالب ده مفيش عليه فاتورة مفتوحة', true); return; }
      targetInv = open[0];
    }
    if (amount > invRemaining(targetInv) + 0.5) { toast('المبلغ أكبر من الباقي (' + money(invRemaining(targetInv)) + ')', true); return; }
    var no = 'ق-' + String(1001 + (DB.payments || []).length);
    DB.payments.push({
      id: uid('pay'), no: no, invoiceId: targetInv.id, studentId: targetInv.studentId,
      date: $('#c-date').value || todayISO(), amount: amount,
      method: $('#c-method').value, accountId: $('#c-acc').value, note: ''
    });
    if (save()) {
      closeSheet();
      toast('اتسجلت دفعة ' + money(amount) + ' — إيصال ' + ar(no));
      renderMoney();
    }
  };
}

function newInvoiceSheet() {
  var h = '<h3>فاتورة جديدة</h3>'
    + '<div class="field"><label>الطالب</label><select id="n-stu">'
    + DB.students.map(function (s) { return '<option value="' + s.id + '">' + esc(s.name) + ' — ' + esc(cls(s.classId).name) + '</option>'; }).join('')
    + '</select></div>'
    + '<div class="two"><div class="field"><label>البند</label><input id="n-desc" value="مصروفات الفصل الدراسي التاني"></div>'
    + '<div class="field"><label>المبلغ</label><input id="n-amt" inputmode="decimal" value="4500"></div></div>'
    + '<div class="two"><div class="field"><label>تاريخ الفاتورة</label><input id="n-date" type="date" value="' + todayISO() + '"></div>'
    + '<div class="field"><label>الاستحقاق</label><input id="n-due" type="date" value="2027-02-20"></div></div>'
    + '<div class="hintline">هيتعمل خطة تقسيط ٣ أقساط (40٪ / 30٪ / 30٪) أوتوماتيك.</div>'
    + '<div class="btn-row"><button class="btn primary block" id="n-save">حفظ الفاتورة</button></div>';
  sheet(h);
  $('#n-save').onclick = function () {
    var amount = num($('#n-amt').value);
    if (!amount || amount <= 0) { toast('اكتب مبلغ صحيح', true); return; }
    var sid = $('#n-stu').value;
    var invN = (DB.invoices || []).length + 1;
    var inv = {
      id: uid('inv'), no: 'ف-' + String(1001 + invN), studentId: sid, classId: stu(sid).classId,
      date: $('#n-date').value, dueDate: $('#n-due').value, term: 'term2',
      items: [{ desc: $('#n-desc').value.trim() || 'مصروفات', amount: amount }], total: amount
    };
    DB.invoices.push(inv);
    var p1 = Math.round(amount * 0.4), p2 = Math.round(amount * 0.3), p3 = amount - p1 - p2;
    DB.installments.push({ id: uid('in'), invoiceId: inv.id, no: 1, dueDate: inv.dueDate, amount: p1 });
    DB.installments.push({ id: uid('in'), invoiceId: inv.id, no: 2, dueDate: shiftMonths(inv.dueDate, 2), amount: p2 });
    DB.installments.push({ id: uid('in'), invoiceId: inv.id, no: 3, dueDate: shiftMonths(inv.dueDate, 4), amount: p3 });
    if (save()) { closeSheet(); toast('اتعملت الفاتورة ' + ar(inv.no)); renderMoney(); }
  };
}

function shiftMonths(iso, n) {
  var p = String(iso).split('-').map(Number);
  var d = new Date(p[0], p[1] - 1 + n, p[2]);
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function newExpenseSheet() {
  var cats = ['مرتبات', 'كهرباء ومياه', 'صيانة', 'مستلزمات', 'أنشطة', 'مواصلات', 'نظافة', 'أخرى'];
  var h = '<h3>مصروف جديد</h3>'
    + '<div class="field"><label>البند</label><select id="e-cat">' + cats.map(function (c) { return '<option>' + c + '</option>'; }).join('') + '</select></div>'
    + '<div class="field"><label>البيان</label><input id="e-desc" placeholder="مثال: صيانة سبورة فصل رابع/أ"></div>'
    + '<div class="two"><div class="field"><label>المبلغ</label><input id="e-amt" inputmode="decimal"></div>'
    + '<div class="field"><label>التاريخ</label><input id="e-date" type="date" value="' + todayISO() + '"></div></div>'
    + '<div class="field"><label>مدفوع من</label><select id="e-acc">'
    + moneyAccounts().map(function (a) { return '<option value="' + a.id + '">' + esc(a.name) + ' — ' + money(accBalance(a.id)) + '</option>'; }).join('')
    + '</select></div>'
    + '<div class="btn-row"><button class="btn primary block" id="e-save">حفظ المصروف</button></div>';
  sheet(h);
  $('#e-save').onclick = function () {
    var amount = num($('#e-amt').value);
    if (!amount || amount <= 0) { toast('اكتب مبلغ صحيح', true); return; }
    var no = 'ص-' + String(1001 + (DB.expenses || []).length);
    DB.expenses.push({
      id: uid('exp'), no: no, date: $('#e-date').value || todayISO(),
      category: $('#e-cat').value, desc: $('#e-desc').value.trim() || $('#e-cat').value,
      amount: amount, accountId: $('#e-acc').value
    });
    if (save()) { closeSheet(); toast('اتسجل المصروف — ' + ar(no)); renderMoney(); }
  };
}

function printInvoice(inv) {
  var s = stu(inv.studentId);
  var rows = inv.items.map(function (it) {
    return '<tr><td>' + esc(it.desc) + '</td><td>' + money(it.amount) + '</td></tr>';
  }).join('');
  var pays = invPayments(inv.id).map(function (p) {
    return '<tr><td>' + ar(esc(p.no)) + '</td><td>' + dateAr(p.date) + '</td><td>' + esc(p.method) + '</td><td>' + money(p.amount) + '</td></tr>';
  }).join('');
  $('#printArea').innerHTML = '<div class="cert"><div class="head"><div class="t"><h1>' + esc(DB.school.name) + '</h1>'
    + '<div class="s">فاتورة مصروفات دراسية — ' + ar(esc(inv.no)) + '</div></div></div>'
    + '<div class="who">الطالب: <b>' + esc(s.name) + '</b> · ' + esc(cls(s.classId).name) + ' · ولي الأمر: ' + esc(s.guardian) + '</div>'
    + '<table><thead><tr><th>البند</th><th>المبلغ</th></tr></thead><tbody>' + rows
    + '<tr><td><b>الإجمالي</b></td><td><b>' + money(inv.total) + '</b></td></tr>'
    + '<tr><td>المدفوع</td><td>' + money(invPaid(inv)) + '</td></tr>'
    + '<tr><td>الباقي</td><td><b>' + money(invRemaining(inv)) + '</b></td></tr></tbody></table>'
    + (pays ? '<h2 style="font-size:14px;margin-top:16px">الدفعات</h2><table><thead><tr><th>الإيصال</th><th>التاريخ</th><th>الطريقة</th><th>المبلغ</th></tr></thead><tbody>' + pays + '</tbody></table>' : '')
    + '<div class="sign"><div><div class="ln">المحاسب</div></div><div><div class="ln">شؤون الطلبة</div></div><div><div class="ln">مدير المدرسة<br>' + esc(DB.school.principal) + '</div></div></div></div>';
  $('#printArea').hidden = false;
  window.print();
  setTimeout(function () { $('#printArea').hidden = true; }, 400);
}
