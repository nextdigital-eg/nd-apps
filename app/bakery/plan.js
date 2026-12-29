/* ============================================================
   plan.js — خطة الفرن
   طلبات النهاردة وبكرة والمتأخرة، متجمّعة باليوم وبالكميات،
   عشان الفرن يعرف يخبز قد إيه، وتتطبع خطة إنتاج.
   ============================================================ */

var BP_DONE = ['تم', 'اتسلّم', 'مستلم', 'ملغي', 'اتلغى'];

function bpOpen(o) {
  var s = String(o.status || '');
  for (var i = 0; i < BP_DONE.length; i++) if (s.indexOf(BP_DONE[i]) === 0) return false;
  return true;
}

function bpParse(txt) {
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

function bpDays() {
  var today = todayISO();
  var tom = shiftISO(today, 1);
  var list = (typeof mrecs === 'function' ? mrecs('orders') : []) || [];
  var groups = {}, order = [];
  list.forEach(function (r) {
    if (!bpOpen(r)) return;
    var d = String(r.due || r.date || r.since || '').slice(0, 10);
    if (!d) return;
    var key = d < today ? 'متأخر' : (d === today ? 'النهاردة' : (d === tom ? 'بكرة' : 'بعده'));
    if (!groups[key]) { groups[key] = { key: key, date: d, orders: [], by: {} }; order.push(key); }
    var g = groups[key];
    g.orders.push({
      id: r.id, name: String(r.cname || r.name || 'عميل'), phone: String(r.cphone || ''),
      occasion: String(r.occasion || ''), price: num(r.price), items: String(r.items || ''),
      status: String(r.status || ''), due: d
    });
    bpParse(r.items).forEach(function (it) {
      if (!g.by[it.name]) g.by[it.name] = { name: it.name, qty: 0, orders: 0 };
      g.by[it.name].qty += it.qty;
      g.by[it.name].orders += 1;
    });
  });
  var rank = { 'متأخر': 0, 'النهاردة': 1, 'بكرة': 2, 'بعده': 3 };
  order.sort(function (a, b) { return (rank[a] == null ? 4 : rank[a]) - (rank[b] == null ? 4 : rank[b]); });
  return order.map(function (k) {
    var g = groups[k];
    g.dishes = Object.keys(g.by).map(function (n) { return g.by[n]; }).sort(function (a, b) { return b.qty - a.qty; });
    g.cash = g.orders.reduce(function (s, o) { return s + o.price; }, 0);
    g.qty = g.dishes.reduce(function (s, d) { return s + d.qty; }, 0);
    return g;
  });
}

function bpStats() {
  var gs = bpDays(), s = { orders: 0, qty: 0, cash: 0, late: 0, today: 0, tom: 0 };
  gs.forEach(function (g) {
    s.orders += g.orders.length; s.qty += g.qty; s.cash += g.cash;
    if (g.key === 'متأخر') s.late += g.orders.length;
    if (g.key === 'النهاردة') s.today += g.orders.length;
    if (g.key === 'بكرة') s.tom += g.orders.length;
  });
  return s;
}

function bpSheet() {
  var gs = bpDays(), st = bpStats();
  var h = sheetHead('خطة الفرن');
  if (!gs.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش طلبات مفتوحة مستحقة.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">طلبات مفتوحة</span><span class="v mono">' + arNum(st.orders) + '</span></div>' +
    '<div class="kv"><span class="k">النهاردة</span><span class="v mono">' + arNum(st.today) + '</span></div>' +
    '<div class="kv"><span class="k">بكرة</span><span class="v mono">' + arNum(st.tom) + '</span></div>' +
    '<div class="kv"><span class="k">متأخر</span><span class="v mono">' + arNum(st.late) + '</span></div>' +
    '<div class="kv"><span class="k">إجمالي القطع</span><span class="v mono">' + arNum(st.qty) + '</span></div></div>';
  gs.forEach(function (g) {
    h += '<div class="sec-head mt12"><h2>' + esc(g.key) + ' · ' + esc(g.date) + '</h2><span class="hint">' + arNum(g.orders.length) + '</span></div>';
    h += '<div class="card tight">' + g.dishes.map(function (d) {
      return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(d.name) + '</div>' +
        '<div class="l-sub">في ' + arNum(d.orders) + ' طلب</div></div>' +
        '<span class="st new mono">' + arNum(d.qty) + '</span></div>';
    }).join('') + '</div>';
    h += '<div class="card tight mt6">' + g.orders.map(function (o) {
      return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(o.name) + '</div>' +
        '<div class="l-sub">' + esc(o.items || '—') + (o.occasion ? ' · ' + esc(o.occasion) : '') + '</div></div>' +
        '<span class="st">' + esc(o.status || '—') + '</span></div>';
    }).join('') + '</div>';
  });
  h += '<div class="btn-row mt12"><button class="btn block" data-a="bp-print" type="button">طباعة خطة الإنتاج</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function bpPrint() {
  var gs = bpDays();
  if (!gs.length) { toast('مفيش طلبات مستحقة'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  var body = '<h1>خطة إنتاج الفرن</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>';
  gs.forEach(function (g) {
    body += '<h2>' + esc(g.key) + ' — ' + esc(g.date) + '</h2>' +
      '<table><tr><th>الصنف</th><th>الكمية</th><th>عدد الطلبات</th></tr>' +
      g.dishes.map(function (d) { return '<tr><td>' + esc(d.name) + '</td><td>' + arNum(d.qty) + '</td><td>' + arNum(d.orders) + '</td></tr>'; }).join('') +
      '</table>' +
      '<table style="margin-top:6px"><tr><th>العميل</th><th>الطلب</th><th>المناسبة</th><th>الحالة</th></tr>' +
      g.orders.map(function (o) { return '<tr><td>' + esc(o.name) + '</td><td>' + esc(o.items) + '</td><td>' + esc(o.occasion || '—') + '</td><td>' + esc(o.status || '—') + '</td></tr>'; }).join('') +
      '</table>';
  });
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>خطة الإنتاج</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'h2{font-size:15px;margin:16px 0 6px}table{width:100%;border-collapse:collapse;font-size:13px}' +
    'th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' + body + '</body></html>');
  w.document.close();
  w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
