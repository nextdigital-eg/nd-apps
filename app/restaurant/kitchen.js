/* ============================================================
   kitchen.js — قايمة المطبخ
   بتجمّع أصناف كل الأوردرات المفتوحة في قايمة واحدة بالكميات،
   عشان المطبخ يجهّز مرة واحدة، وتتطبع كتذكرة.
   ============================================================ */

var KQ_CLOSED = ['مخلص', 'مدفوع', 'ملغي', 'اتلغى', 'مرتجع'];

function kqOpen(o) {
  var s = String(o.status || '');
  for (var i = 0; i < KQ_CLOSED.length; i++) if (s.indexOf(KQ_CLOSED[i]) === 0 || s === KQ_CLOSED[i]) return false;
  return true;
}

function kqParse(txt) {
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

function kqRows() {
  var list = (typeof mrecs === 'function' ? mrecs('orders') : []) || [];
  var by = {}, orders = [];
  list.forEach(function (r) {
    if (!kqOpen(r)) return;
    var who = String(r.table || r.cname || r.name || 'أوردر');
    orders.push({
      id: r.id, who: who, type: String(r.type || ''), status: String(r.status || ''),
      price: num(r.price), items: String(r.items || '')
    });
    kqParse(r.items).forEach(function (it) {
      var k = it.name;
      if (!by[k]) by[k] = { name: k, qty: 0, orders: 0 };
      by[k].qty += it.qty;
      by[k].orders += 1;
    });
  });
  var dishes = Object.keys(by).map(function (k) { return by[k]; });
  dishes.sort(function (a, b) { return b.qty - a.qty; });
  orders.sort(function (a, b) { return a.who.localeCompare(b.who); });
  return { dishes: dishes, orders: orders };
}

function kqStats() {
  var r = kqRows(), q = 0;
  r.dishes.forEach(function (d) { q += d.qty; });
  return { orders: r.orders.length, dishes: r.dishes.length, qty: q, cash: r.orders.reduce(function (s, o) { return s + o.price; }, 0) };
}

function kqSheet() {
  var r = kqRows(), st = kqStats();
  var h = sheetHead('قايمة المطبخ');
  if (!r.orders.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش أوردرات مفتوحة دلوقتي.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">أوردرات مفتوحة</span><span class="v mono">' + arNum(st.orders) + '</span></div>' +
    '<div class="kv"><span class="k">أصناف مختلفة</span><span class="v mono">' + arNum(st.dishes) + '</span></div>' +
    '<div class="kv"><span class="k">إجمالي الأطباق</span><span class="v mono">' + arNum(st.qty) + '</span></div>' +
    '<div class="kv"><span class="k">قيمة الأوردرات</span><span class="v mono">' + money(st.cash) + '</span></div></div>';
  h += '<div class="sec-head mt12"><h2>المطلوب تجهيزه</h2><span class="hint">' + arNum(r.dishes.length) + '</span></div>' +
    '<div class="card tight">' + r.dishes.map(function (d) {
      return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(d.name) + '</div>' +
        '<div class="l-sub">في ' + arNum(d.orders) + ' أوردر</div></div>' +
        '<span class="st new mono">' + arNum(d.qty) + '</span></div>';
    }).join('') + '</div>';
  h += '<div class="sec-head mt12"><h2>الأوردرات</h2><span class="hint">' + arNum(r.orders.length) + '</span></div>' +
    '<div class="card tight">' + r.orders.map(function (o) {
      return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(o.who) + '</div>' +
        '<div class="l-sub">' + esc(o.items || '—') + '</div></div>' +
        '<span class="st ' + (o.status === 'في المطبخ' ? 'new' : '') + '">' + esc(o.status || 'مفتوح') + '</span></div>';
    }).join('') + '</div>';
  h += '<div class="btn-row mt12"><button class="btn block" data-a="kq-print" type="button">طباعة تذكرة المطبخ</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function kqPrint() {
  var r = kqRows();
  if (!r.orders.length) { toast('مفيش أوردرات مفتوحة'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>تذكرة المطبخ</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'h2{font-size:15px;margin:16px 0 6px}table{width:100%;border-collapse:collapse;font-size:13px}' +
    'th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' +
    '<h1>تذكرة المطبخ</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>' +
    '<h2>الأصناف المطلوبة</h2><table><tr><th>الصنف</th><th>الكمية</th><th>عدد الأوردرات</th></tr>' +
    r.dishes.map(function (d) { return '<tr><td>' + esc(d.name) + '</td><td>' + arNum(d.qty) + '</td><td>' + arNum(d.orders) + '</td></tr>'; }).join('') +
    '</table><h2>الأوردرات</h2><table><tr><th>الأوردر</th><th>النوع</th><th>الحالة</th></tr>' +
    r.orders.map(function (o) { return '<tr><td>' + esc(o.who) + '</td><td>' + esc(o.type || '—') + '</td><td>' + esc(o.status || 'مفتوح') + '</td></tr>'; }).join('') +
    '</table></body></html>');
  w.document.close();
  w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
