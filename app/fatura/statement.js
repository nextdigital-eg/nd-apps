/* ============================================================
   statement.js — كشف حساب العميل
   بيجمع فواتير كل عميل ويطلّع: إجمالي · مدفوع · متبقي،
   ومعاه تذكير واتساب برسالة جاهزة فيها أرقامه.
   ============================================================ */

function stmtCustomers() {
  var ms = (typeof MODS === 'function' ? MODS() : []) || [];
  for (var i = 0; i < ms.length; i++) if (ms[i].k === 'customers') return ms[i];
  return null;
}

function stmtPhone(name) {
  var m = stmtCustomers();
  if (!m) return '';
  var list = mrecs(m.k) || [];
  for (var i = 0; i < list.length; i++) {
    if (String(list[i][titleKey()] || list[i].name || '') === String(name)) {
      var f = (m.fields || []).filter(function (x) { return x.type === 'tel'; })[0];
      return f ? String(list[i][f.k] || '') : '';
    }
  }
  return '';
}

function stmtRows() {
  var inv = (typeof mrecs === 'function' ? mrecs('invoices') : []) || [];
  var pays = (DB && Array.isArray(DB.payments)) ? DB.payments : [];
  var byRec = {};
  pays.forEach(function (p) { if (p && p.recId) byRec[p.recId] = (byRec[p.recId] || 0) + num(p.amount); });
  var by = {};
  inv.forEach(function (r) {
    var name = String(r.cust || r.cname || r.name || 'عميل غير محدد');
    var v = num(r.amount != null ? r.amount : r.total);
    var tone = (typeof sxTone === 'function' ? sxTone(r.status) : '') || String(r.status || '');
    var got = byRec[r.id] || 0;
    if (tone === 'done') got = Math.max(got, v);
    if (got > v) got = v;
    var b = by[name] || (by[name] = { name: name, total: 0, paid: 0, open: 0, n: 0, last: '' });
    b.total += v; b.n++;
    b.paid += got; b.open += Math.max(0, v - got);
    var d = String(r.date || '').slice(0, 10);
    if (d > b.last) b.last = d;
  });
  return Object.keys(by).map(function (k) { return by[k]; }).sort(function (a, b) { return b.open - a.open || b.total - a.total; });
}

function stmtInvoices(name) {
  var inv = (typeof mrecs === 'function' ? mrecs('invoices') : []) || [];
  return inv.filter(function (r) { return String(r.cust || r.cname || r.name || 'عميل غير محدد') === String(name); })
    .sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')); });
}

function stmtWaText(name) {
  var rows = stmtRows().filter(function (x) { return x.name === name; })[0];
  if (!rows) return '';
  var t = 'الأستاذ/ة ' + name + '،\n';
  t += 'كشف حساب من ' + (DB.settings && DB.settings.name ? DB.settings.name : D().name) + ':\n';
  t += 'إجمالي الفواتير: ' + money(rows.total) + '\n';
  t += 'المدفوع: ' + money(rows.paid) + '\n';
  t += 'المتبقي: ' + money(rows.open) + '\n';
  t += 'عدد الفواتير: ' + arNum(rows.n) + '\n';
  t += 'لو في أي استفسار، رد على الرسالة دي. شكرًا.';
  return t;
}

function stmtListSheet() {
  var rows = stmtRows();
  var h = sheetHead('كشوف حساب العملاء');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش فواتير مسجلة لسه.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card tight">' + rows.map(function (r) {
    return '<div class="list-row" data-a="stmt" data-id="' + attr(r.name) + '"><div class="l-main">' +
      '<div class="l-title">' + esc(r.name) + '</div>' +
      '<div class="l-sub">' + arNum(r.n) + ' فاتورة · مدفوع ' + money(r.paid) + '</div></div>' +
      '<span class="st ' + (r.open > 0 ? 'noshow' : 'done') + '">' + (r.open > 0 ? money(r.open) : 'مسدد') + '</span></div>';
  }).join('') + '</div><div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function stmtSheet(name) {
  var list = stmtInvoices(name), row = stmtRows().filter(function (x) { return x.name === name; })[0];
  var h = sheetHead('كشف حساب · ' + name);
  if (!row) { openSheet(h + '<div class="card"><div class="tiny muted">مفيش فواتير للعميل ده.</div></div>'); return; }
  var phone = stmtPhone(name);
  var wa = 'https://wa.me/' + (phone ? phone.replace(/[^0-9]/g, '') : '') + '?text=' + encodeURIComponent(stmtWaText(name));
  h += '<div class="card"><div class="kv"><span class="k">إجمالي الفواتير</span><span class="v mono">' + money(row.total) + '</span></div>' +
    '<div class="kv"><span class="k">المدفوع</span><span class="v mono">' + money(row.paid) + '</span></div>' +
    '<div class="kv"><span class="k">المتبقي</span><span class="v mono">' + money(row.open) + '</span></div>' +
    '<div class="kv"><span class="k">عدد الفواتير</span><span class="v mono">' + arNum(row.n) + '</span></div>' +
    '<div class="kv"><span class="k">آخر فاتورة</span><span class="v mono">' + esc(row.last || '—') + '</span></div></div>';
  h += '<div class="card tight mt12">' + list.map(function (r) {
    var lab = (typeof sxLab === 'function' ? sxLab(r.status) : r.status) || '—';
    return '<div class="list-row"><div class="l-main"><div class="l-title">فاتورة ' + esc(r.no || r.title || '') + '</div>' +
      '<div class="l-sub">' + esc(String(r.date || '').slice(0, 10)) + ' · ' + esc(lab) + '</div></div>' +
      '<span class="mono">' + money(num(r.amount != null ? r.amount : r.total)) + '</span></div>';
  }).join('') + '</div>';
  h += '<div class="btn-row mt12"><a class="btn ok block" href="' + wa + '" target="_blank" rel="noopener">ابعت الكشف على واتساب</a></div>' +
    '<div class="btn-row"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function stmtPrint(name) {
  var list = stmtInvoices(name), row = stmtRows().filter(function (x) { return x.name === name; })[0];
  if (!row) return;
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>كشف حساب</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 12px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}' +
    '.sum{margin:12px 0;font-size:14px}</style></head><body><h1>كشف حساب · ' + esc(name) + '</h1>' +
    '<div class="sum">إجمالي: ' + money(row.total) + ' · مدفوع: ' + money(row.paid) + ' · متبقي: ' + money(row.open) + '</div>' +
    '<table><tr><th>الفاتورة</th><th>التاريخ</th><th>القيمة</th><th>الحالة</th></tr>' +
    list.map(function (r) {
      var lab = (typeof sxLab === 'function' ? sxLab(r.status) : r.status) || '—';
      return '<tr><td>' + esc(r.no || r.title || '') + '</td><td>' + esc(String(r.date || '').slice(0, 10)) + '</td><td>' + money(num(r.amount != null ? r.amount : r.total)) + '</td><td>' + esc(lab) + '</td></tr>';
    }).join('') + '</table></body></html>');
  w.document.close();
  w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
