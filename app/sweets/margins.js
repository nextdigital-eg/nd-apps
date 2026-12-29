/* ============================================================
   margins.js — هامش الربح
   كل صنف: التكلفة وسعر البيع والهامش بالنسبة المئوية،
   الأصناف اللي هامشها ضعيف، وكشف يتطبع.
   ============================================================ */

function smRows() {
  var list = (typeof mrecs === 'function' ? mrecs('items') : []) || [];
  return list.map(function (r) {
    var cost = num(r.cost), price = num(r.price);
    var profit = price - cost;
    var pct = price > 0 ? Math.round((profit / price) * 100) : 0;
    return {
      id: r.id, name: String(r.name || '—'), cost: cost, price: price,
      qty: num(r.qty), profit: profit, pct: pct,
      weak: price > 0 && pct < 25, loss: profit < 0
    };
  });
}

function smStats() {
  var rows = smRows();
  var weak = rows.filter(function (r) { return r.weak; });
  var avg = rows.length ? Math.round(rows.reduce(function (s, r) { return s + r.pct; }, 0) / rows.length) : 0;
  var stockProfit = rows.reduce(function (s, r) { return s + r.profit * r.qty; }, 0);
  return { items: rows.length, avg: avg, weak: weak.length, loss: rows.filter(function (r) { return r.loss; }).length, stockProfit: stockProfit };
}

function smSheet() {
  var rows = smRows(), st = smStats();
  var h = sheetHead('هامش الربح');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش أصناف مسجّلة.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  var weak = rows.filter(function (r) { return r.weak; }).sort(function (a, b) { return a.pct - b.pct; });
  h += '<div class="card"><div class="kv"><span class="k">أصناف</span><span class="v mono">' + arNum(st.items) + '</span></div>' +
    '<div class="kv"><span class="k">متوسط الهامش</span><span class="v mono">' + arNum(st.avg) + '٪</span></div>' +
    '<div class="kv"><span class="k">أصناف هامشها ضعيف (أقل من ٢٥٪)</span><span class="v mono">' + arNum(st.weak) + '</span></div>' +
    '<div class="kv"><span class="k">أصناف بتتبيع بخسارة</span><span class="v mono">' + arNum(st.loss) + '</span></div>' +
    '<div class="kv"><span class="k">ربح المخزون لو اتباع كله</span><span class="v mono">' + money(st.stockProfit) + '</span></div></div>';
  if (weak.length) {
    h += '<div class="sec-head mt12"><h2>محتاجة مراجعة سعر</h2><span class="hint">' + arNum(weak.length) + '</span></div>' +
      '<div class="card tight">' + weak.map(function (r) {
        return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + '</div>' +
          '<div class="l-sub">تكلفة ' + money(r.cost) + ' · بيع ' + money(r.price) + ' · ربح ' + money(r.profit) + '</div></div>' +
          '<span class="st ' + (r.loss ? 'noshow' : 'new') + ' mono">' + arNum(r.pct) + '٪</span></div>';
      }).join('') + '</div>';
  }
  h += '<div class="sec-head mt12"><h2>كل الأصناف</h2><span class="hint">' + arNum(rows.length) + '</span></div>' +
    '<div class="card tight">' + rows.slice().sort(function (a, b) { return b.pct - a.pct; }).map(function (r) {
      return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + '</div>' +
        '<div class="l-sub">' + money(r.cost) + ' → ' + money(r.price) + '</div></div>' +
        '<span class="v mono">' + arNum(r.pct) + '٪</span></div>';
    }).join('') + '</div>';
  h += '<div class="btn-row mt12"><button class="btn block" data-a="sm-print" type="button">طباعة كشف الهوامش</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function smPrint() {
  var rows = smRows();
  if (!rows.length) { toast('مفيش أصناف'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>كشف الهوامش</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' +
    '<h1>كشف هوامش الربح</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>' +
    '<table><tr><th>الصنف</th><th>التكلفة</th><th>سعر البيع</th><th>الربح</th><th>الهامش</th><th>الكمية</th></tr>' +
    rows.map(function (r) {
      return '<tr><td>' + esc(r.name) + '</td><td>' + arNum(r.cost) + '</td><td>' + arNum(r.price) + '</td><td>' + arNum(r.profit) + '</td><td>' + arNum(r.pct) + '٪</td><td>' + arNum(r.qty) + '</td></tr>';
    }).join('') + '</table></body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
