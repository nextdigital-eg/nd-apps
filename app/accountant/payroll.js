/* ============================================================
   payroll.js — مسير رواتب الشهر
   بيقرا موديول «المرتبات» (الإجمالي · الضريبة · الصافي)،
   بيجمع الإجمالي، ويطبع المسير أو يبعته واتساب.
   ============================================================ */

function payRows() {
  var list = (typeof mrecs === 'function' ? mrecs('payroll') : []) || [];
  return list.map(function (r) {
    var gross = num(r.gross), tax = num(r.tax);
    var net = num(r.net);
    if (!net && (gross || tax)) net = gross - tax;
    return { id: r.id, name: String(r.name || 'موظف'), gross: gross, tax: tax, net: net };
  }).sort(function (a, b) { return b.net - a.net; });
}

function payTotals(rows) {
  var t = { gross: 0, tax: 0, net: 0 };
  (rows || payRows()).forEach(function (r) { t.gross += r.gross; t.tax += r.tax; t.net += r.net; });
  return t;
}

function payText() {
  var rows = payRows(), t = payTotals(rows);
  var s = 'مسير رواتب — ' + (DB.settings && DB.settings.name ? DB.settings.name : D().name) + '\n';
  s += 'التاريخ: ' + fullDate(todayISO()) + '\n';
  rows.forEach(function (r, i) {
    s += (i + 1) + ') ' + r.name + ': صافي ' + money(r.net) + ' (إجمالي ' + money(r.gross) + ' - ضريبة ' + money(r.tax) + ')\n';
  });
  s += '\nالإجمالي: ' + money(t.net) + ' · عدد الموظفين: ' + arNum(rows.length);
  return s;
}

function payrollSheet() {
  var rows = payRows(), t = payTotals(rows);
  var h = sheetHead('مسير الرواتب');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش مرتبات مسجلة. ضيفها من «المرتبات» في أقسام الشغل.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">عدد الموظفين</span><span class="v mono">' + arNum(rows.length) + '</span></div>' +
    '<div class="kv"><span class="k">إجمالي المرتبات</span><span class="v mono">' + money(t.gross) + '</span></div>' +
    '<div class="kv"><span class="k">إجمالي الضريبة</span><span class="v mono">' + money(t.tax) + '</span></div>' +
    '<div class="kv"><span class="k">الصافي المستحق</span><span class="v mono">' + money(t.net) + '</span></div></div>';
  h += '<div class="card tight mt12">' + rows.map(function (r) {
    return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + '</div>' +
      '<div class="l-sub">إجمالي ' + money(r.gross) + ' - ضريبة ' + money(r.tax) + '</div></div>' +
      '<span class="mono">' + money(r.net) + '</span></div>';
  }).join('') + '</div>';
  h += '<div class="btn-row mt12"><a class="btn ok block" href="https://wa.me/?text=' + encodeURIComponent(payText()) + '" target="_blank" rel="noopener">ابعت المسير على واتساب</a></div>' +
    '<div class="btn-row"><button class="btn block" data-a="pay-print" type="button">طباعة المسير</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function payrollPrint() {
  var rows = payRows(), t = payTotals(rows);
  if (!rows.length) { toast('مفيش مرتبات مسجلة'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>مسير الرواتب</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}p{margin:0 0 14px;color:#555;font-size:13px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}tfoot td{font-weight:700;background:#fafafa}</style></head><body>' +
    '<h1>مسير الرواتب</h1><p>' + esc(DB.settings && DB.settings.name ? DB.settings.name : D().name) + ' · ' + fullDate(todayISO()) + '</p>' +
    '<table><thead><tr><th>الموظف</th><th>الإجمالي</th><th>الضريبة</th><th>الصافي</th></tr></thead><tbody>' +
    rows.map(function (r) {
      return '<tr><td>' + esc(r.name) + '</td><td>' + money(r.gross) + '</td><td>' + money(r.tax) + '</td><td>' + money(r.net) + '</td></tr>';
    }).join('') +
    '</tbody><tfoot><tr><td>الإجمالي</td><td>' + money(t.gross) + '</td><td>' + money(t.tax) + '</td><td>' + money(t.net) + '</td></tr></tfoot></table></body></html>');
  w.document.close();
  w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
