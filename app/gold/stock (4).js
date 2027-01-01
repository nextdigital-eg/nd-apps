/* ============================================================
   stock.js — تقييم المخزون
   قيمة اللي في التلاجة بالتكلفة وبسعر البيع، النواقص،
   وفلوس التزويد لحد الأدنى، وتتطبع كشف جرد.
   ============================================================ */

function bsRows() {
  var list = (typeof mrecs === 'function' ? mrecs('items') : []) || [];
  return list.map(function (r) {
    var q = num(r.qty), min = num(r.min), cost = num(r.cost), price = num(r.price);
    var need = Math.max(0, min - q);
    return {
      id: r.id, name: String(r.name || '—'), qty: q, min: min, need: need,
      cost: cost, price: price, costVal: q * cost, priceVal: q * price,
      low: q <= min, out: q <= 0
    };
  });
}

function bsStats() {
  var rows = bsRows(), s = { items: rows.length, costVal: 0, priceVal: 0, low: 0, out: 0, needCost: 0, needUnits: 0 };
  rows.forEach(function (r) {
    s.costVal += r.costVal; s.priceVal += r.priceVal;
    if (r.low) s.low += 1;
    if (r.out) s.out += 1;
    s.needCost += r.need * r.cost; s.needUnits += r.need;
  });
  return s;
}

function bsSheet() {
  var rows = bsRows(), st = bsStats();
  var h = sheetHead('تقييم المخزون');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش أصناف مسجّلة.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  var low = rows.filter(function (r) { return r.low; }).sort(function (a, b) { return b.need - a.need; });
  h += '<div class="card"><div class="kv"><span class="k">قيمة المخزون بالتكلفة</span><span class="v mono">' + money(st.costVal) + '</span></div>' +
    '<div class="kv"><span class="k">قيمته بسعر البيع</span><span class="v mono">' + money(st.priceVal) + '</span></div>' +
    '<div class="kv"><span class="k">الربح المتوقع لو اتباع كله</span><span class="v mono">' + money(st.priceVal - st.costVal) + '</span></div>' +
    '<div class="kv"><span class="k">أصناف تحت الحد الأدنى</span><span class="v mono">' + arNum(st.low) + '</span></div>' +
    '<div class="kv"><span class="k">منها خلص خالص</span><span class="v mono">' + arNum(st.out) + '</span></div>' +
    '<div class="kv"><span class="k">فلوس التزويد للأدنى</span><span class="v mono">' + money(st.needCost) + '</span></div></div>';
  if (low.length) {
    h += '<div class="sec-head mt12"><h2>محتاج تزويد</h2><span class="hint">' + arNum(low.length) + '</span></div>' +
      '<div class="card tight">' + low.map(function (r) {
        return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + '</div>' +
          '<div class="l-sub">فاضل ' + arNum(r.qty) + ' · الأدنى ' + arNum(r.min) + ' · محتاج ' + arNum(r.need) + '</div></div>' +
          '<span class="st ' + (r.out ? 'noshow' : 'new') + '">' + (r.out ? 'خلص' : 'ناقص') + '</span></div>';
      }).join('') + '</div>';
  }
  h += '<div class="sec-head mt12"><h2>الأصناف</h2><span class="hint">' + arNum(rows.length) + '</span></div>' +
    '<div class="card tight">' + rows.slice().sort(function (a, b) { return b.costVal - a.costVal; }).map(function (r) {
      return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + '</div>' +
        '<div class="l-sub">' + arNum(r.qty) + ' × ' + money(r.cost) + '</div></div>' +
        '<span class="v mono">' + money(r.costVal) + '</span></div>';
    }).join('') + '</div>';
  h += '<div class="btn-row mt12"><button class="btn block" data-a="bs-print" type="button">طباعة كشف الجرد</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function bsPrint() {
  var rows = bsRows();
  if (!rows.length) { toast('مفيش أصناف'); return; }
  var st = bsStats();
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>كشف الجرد</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}' +
    '.tot{margin-top:10px;font-size:13px}</style></head><body>' +
    '<h1>كشف جرد المخزون</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>' +
    '<table><tr><th>الصنف</th><th>الكمية</th><th>التكلفة</th><th>سعر البيع</th><th>قيمة التكلفة</th><th>الأدنى</th></tr>' +
    rows.map(function (r) {
      return '<tr><td>' + esc(r.name) + '</td><td>' + arNum(r.qty) + '</td><td>' + arNum(r.cost) + '</td><td>' + arNum(r.price) + '</td><td>' + arNum(r.costVal) + '</td><td>' + arNum(r.min) + '</td></tr>';
    }).join('') + '</table>' +
    '<div class="tot">قيمة المخزون بالتكلفة: ' + arNum(st.costVal) + ' — بسعر البيع: ' + arNum(st.priceVal) + ' — تزويد: ' + arNum(st.needCost) + '</div>' +
    '</body></html>');
  w.document.close();
  w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
