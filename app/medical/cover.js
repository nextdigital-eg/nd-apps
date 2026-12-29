/* ============================================================
   cover.js — تغطية الطلبات من المخزون
   كل طلب مفتوح: أصنافه، المتاح في المخزن، والناقص اللي لازم
   يتورّد قبل التسليم، وكشف يتطبع.
   ============================================================ */

var MC_DONE = ['اتسلّم', 'تم التسليم', 'مستلم', 'ملغي', 'اتلغى'];

function mcOpen(o) {
  var s = String(o.status || '');
  for (var i = 0; i < MC_DONE.length; i++) if (s.indexOf(MC_DONE[i]) === 0) return false;
  return true;
}

function mcParse(txt) {
  var out = [];
  String(txt || '').split(/[+،,\n]/).forEach(function (part) {
    var s = String(part || '').trim();
    if (!s) return;
    var m = s.match(/^([\u0660-\u0669\d]+)\s*[x×]?\s*(.+)$/);
    var q = 1, name = s;
    if (m && normDigits(m[1]) && num(m[1]) > 0) { q = num(m[1]); name = m[2].trim(); }
    out.push({ qty: q, name: name });
  });
  return out;
}

function mcStock() {
  var list = (typeof mrecs === 'function' ? mrecs('items') : []) || [];
  return list.map(function (r) {
    return { name: String(r.name || ''), qty: num(r.qty), unit: String(r.unit || '') };
  });
}

function mcFind(stock, name) {
  var n = String(name || '').trim();
  if (!n) return null;
  var i;
  for (i = 0; i < stock.length; i++) if (stock[i].name === n) return stock[i];
  for (i = 0; i < stock.length; i++) {
    if (stock[i].name && (stock[i].name.indexOf(n) === 0 || n.indexOf(stock[i].name) === 0)) return stock[i];
  }
  return null;
}

function mcRows() {
  var list = (typeof mrecs === 'function' ? mrecs('orders') : []) || [];
  var stock = mcStock();
  var out = [];
  list.forEach(function (o) {
    if (!mcOpen(o)) return;
    var lines = [], short = 0, unknown = 0;
    mcParse(o.items).forEach(function (it) {
      var s = mcFind(stock, it.name);
      if (!s) { unknown += 1; lines.push({ name: it.name, need: it.qty, have: null, gap: it.qty }); return; }
      var gap = Math.max(0, it.qty - s.qty);
      if (gap > 0) short += 1;
      lines.push({ name: s.name, need: it.qty, have: s.qty, gap: gap });
    });
    out.push({
      id: o.id, name: String(o.cname || o.clinic || 'عميل'), phone: String(o.cphone || ''),
      status: String(o.status || ''), price: num(o.price), lines: lines,
      short: short, unknown: unknown
    });
  });
  out.sort(function (a, b) { return (b.short + b.unknown) - (a.short + a.unknown); });
  return out;
}

function mcStats() {
  var rows = mcRows();
  var gaps = 0, partial = 0;
  rows.forEach(function (r) {
    gaps += r.short + r.unknown;
    if (r.short || r.unknown) partial += 1;
  });
  return { orders: rows.length, partial: partial, gaps: gaps };
}

function mcSheet() {
  var rows = mcRows(), st = mcStats();
  var h = sheetHead('تغطية الطلبات من المخزون');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش طلبات مفتوحة.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">طلبات مفتوحة</span><span class="v mono">' + arNum(st.orders) + '</span></div>' +
    '<div class="kv"><span class="k">طلبات ناقصها حاجة</span><span class="v mono">' + arNum(st.partial) + '</span></div>' +
    '<div class="kv"><span class="k">أصناف ناقصة</span><span class="v mono">' + arNum(st.gaps) + '</span></div></div>';
  rows.forEach(function (r) {
    var bad = r.short + r.unknown;
    h += '<div class="card mt6"><div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + '</div>' +
      '<div class="l-sub">' + esc(r.status || '—') + ' · ' + money(r.price) + '</div></div>' +
      '<span class="st ' + (bad ? 'noshow' : 'done') + '">' + (bad ? 'ناقص ' + arNum(bad) : 'متاح') + '</span></div>' +
      '<div class="card tight mt6">' + r.lines.map(function (l) {
        var txt = arNum(l.need) + ' مطلوب';
        if (l.have === null) txt += ' · مش في المخزن';
        else txt += ' · متاح ' + arNum(l.have) + (l.gap > 0 ? ' · ناقص ' + arNum(l.gap) : '');
        return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(l.name) + '</div>' +
          '<div class="l-sub">' + txt + '</div></div>' +
          '<span class="st ' + (l.gap > 0 ? 'noshow' : 'done') + '">' + (l.gap > 0 ? 'ناقص' : 'تمام') + '</span></div>';
      }).join('') + '</div></div>';
  });
  h += '<div class="btn-row mt12"><button class="btn block" data-a="mc-print" type="button">طباعة كشف التغطية</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function mcPrint() {
  var rows = mcRows();
  if (!rows.length) { toast('مفيش طلبات مفتوحة'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  var body = '<h1>تغطية الطلبات من المخزون</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>';
  rows.forEach(function (r) {
    body += '<h2>' + esc(r.name) + ' — ' + esc(r.status || '') + '</h2><table><tr><th>الصنف</th><th>مطلوب</th><th>متاح</th><th>ناقص</th></tr>' +
      r.lines.map(function (l) {
        return '<tr><td>' + esc(l.name) + '</td><td>' + arNum(l.need) + '</td><td>' + (l.have === null ? '—' : arNum(l.have)) + '</td><td>' + arNum(l.gap) + '</td></tr>';
      }).join('') + '</table>';
  });
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>كشف التغطية</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'h2{font-size:15px;margin:16px 0 6px}table{width:100%;border-collapse:collapse;font-size:13px}' +
    'th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' + body + '</body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
