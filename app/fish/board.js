/* ============================================================
   board.js — لوحة أسعار اليوم
   قايمة الأسعار اللي تتعلّق على المحل، بالكيلو والقطعة،
   بتاريخ اليوم، وجاهزة للطباعة.
   ============================================================ */

function fbRows() {
  var list = (typeof mrecs === 'function' ? mrecs('items') : []) || [];
  return list.map(function (r) {
    return {
      id: r.id, name: String(r.name || '—'), price: num(r.price),
      unit: String(r.unit || 'كيلو'), qty: num(r.qty), min: num(r.min),
      soldout: num(r.qty) <= 0
    };
  }).filter(function (r) { return r.price > 0; });
}

function fbStats() {
  var rows = fbRows();
  var prices = rows.map(function (r) { return r.price; });
  return {
    items: rows.length,
    min: prices.length ? Math.min.apply(null, prices) : 0,
    max: prices.length ? Math.max.apply(null, prices) : 0,
    soldout: rows.filter(function (r) { return r.soldout; }).length
  };
}

function fbSheet() {
  var rows = fbRows(), st = fbStats();
  var h = sheetHead('لوحة أسعار اليوم');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش أصناف ليها سعر.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">أصناف على اللوحة</span><span class="v mono">' + arNum(st.items) + '</span></div>' +
    '<div class="kv"><span class="k">أرخص سعر</span><span class="v mono">' + money(st.min) + '</span></div>' +
    '<div class="kv"><span class="k">أغلى سعر</span><span class="v mono">' + money(st.max) + '</span></div>' +
    '<div class="kv"><span class="k">خلص من المخزن</span><span class="v mono">' + arNum(st.soldout) + '</span></div></div>';
  h += '<div class="card tight mt12">' + rows.map(function (r) {
    return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + '</div>' +
      '<div class="l-sub">' + esc(r.unit) + (r.soldout ? ' · خلص' : '') + '</div></div>' +
      '<span class="v mono">' + money(r.price) + '</span></div>';
  }).join('') + '</div>';
  h += '<div class="btn-row mt12"><button class="btn block" data-a="fb-print" type="button">طباعة لوحة الأسعار</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function fbPrint() {
  var rows = fbRows();
  if (!rows.length) { toast('مفيش أصناف ليها سعر'); return; }
  var nm = (DB.settings && DB.settings.name) ? DB.settings.name : (D().name || 'المحل');
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>أسعار اليوم</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:24px;color:#111}' +
    'h1{font-size:26px;margin:0 0 2px}.sub{font-size:13px;color:#555;margin-bottom:16px}' +
    'table{width:100%;border-collapse:collapse;font-size:17px}th,td{border-bottom:1px solid #ddd;padding:11px 8px;text-align:right}' +
    'th{background:#f4f4f4;font-size:15px}.p{font-weight:700;font-size:19px}</style></head><body>' +
    '<h1>' + esc(nm) + ' — أسعار اليوم</h1><div class="sub">' + fullDate(todayISO()) + '</div>' +
    '<table><tr><th>الصنف</th><th>الوحدة</th><th>السعر</th></tr>' +
    rows.map(function (r) {
      return '<tr><td>' + esc(r.name) + '</td><td>' + esc(r.unit) + '</td><td class="p">' + arNum(r.price) + ' جنيه</td></tr>';
    }).join('') + '</table></body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
