/* ============================================================
   waste.js — الهالك والقصاصات
   قيمة اللي بيتلف من القص والتالف، نسبته من المشتريات،
   وكشف يتطبع للمراجعة.
   ============================================================ */

function hwRows() {
  var today = todayISO();
  var cuts = (typeof mrecs === 'function' ? mrecs('cuts') : []) || [];
  var st = (typeof mrecs === 'function' ? mrecs('stocktake') : []) || [];
  var items = (typeof mrecs === 'function' ? mrecs('items') : []) || [];
  var byName = {};
  items.forEach(function (it) { byName[String(it.name || '').trim()] = num(it.cost); });

  function costOf(name, given) {
    if (given > 0) return given;
    var s = String(name || '').trim(), k;
    if (byName[s]) return byName[s];
    for (k in byName) { if (k && (k.indexOf(s) >= 0 || s.indexOf(k) >= 0)) return byName[k]; }
    return 0;
  }

  var out = [];
  cuts.forEach(function (c) {
    var qty = num(c.qty), unit = costOf(c.name, num(c.cost) / (qty || 1));
    out.push({
      id: c.id, kind: 'قصاصات', name: String(c.name || '—'), reason: String(c.reason || ''),
      qty: qty, value: num(c.cost) || qty * unit, date: String(c.date || c.since || '').slice(0, 10)
    });
  });
  st.forEach(function (s) {
    var diff = num(s.counted) - num(s.sys);
    if (diff >= 0) return;
    var unit = costOf(s.name, 0);
    out.push({
      id: s.id, kind: 'فرق جرد', name: String(s.name || '—'), reason: 'نقص جرد',
      qty: Math.abs(diff), value: Math.abs(diff) * unit, date: String(s.date || s.since || '').slice(0, 10)
    });
  });
  out.sort(function (a, b) { return b.value - a.value; });
  return out;
}

function hwStats() {
  var rows = hwRows();
  var purchases = (typeof mrecs === 'function' ? mrecs('purchases') : []) || [];
  var bought = purchases.reduce(function (s, p) { return s + num(p.total); }, 0);
  var loss = rows.reduce(function (s, r) { return s + r.value; }, 0);
  return {
    rows: rows.length, loss: loss, bought: bought,
    pct: bought > 0 ? Math.round((loss / bought) * 1000) / 10 : 0
  };
}

function hwSheet() {
  var rows = hwRows(), st = hwStats();
  var h = sheetHead('الهالك والقصاصات');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش هالك مسجّل.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">بنود الهالك</span><span class="v mono">' + arNum(st.rows) + '</span></div>' +
    '<div class="kv"><span class="k">قيمة الهالك</span><span class="v mono">' + money(st.loss) + '</span></div>' +
    '<div class="kv"><span class="k">إجمالي المشتريات</span><span class="v mono">' + money(st.bought) + '</span></div>' +
    '<div class="kv"><span class="k">نسبة الهالك</span><span class="v mono">' + arNum(st.pct) + '٪</span></div></div>';
  h += '<div class="card tight mt12">' + rows.map(function (r) {
    return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + '</div>' +
      '<div class="l-sub">' + esc(r.kind) + (r.reason ? ' · ' + esc(r.reason) : '') + ' · ' + arNum(r.qty) + (r.date ? ' · ' + esc(r.date) : '') + '</div></div>' +
      '<span class="v mono">' + money(r.value) + '</span></div>';
  }).join('') + '</div>';
  h += '<div class="btn-row mt12"><button class="btn block" data-a="hw-print" type="button">طباعة كشف الهالك</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function hwPrint() {
  var rows = hwRows();
  if (!rows.length) { toast('مفيش هالك'); return; }
  var st = hwStats();
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>كشف الهالك</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}' +
    '.tot{margin-top:10px;font-size:13px}</style></head><body>' +
    '<h1>كشف الهالك والقصاصات</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>' +
    '<table><tr><th>الصنف</th><th>النوع</th><th>السبب</th><th>الكمية</th><th>القيمة</th><th>التاريخ</th></tr>' +
    rows.map(function (r) {
      return '<tr><td>' + esc(r.name) + '</td><td>' + esc(r.kind) + '</td><td>' + esc(r.reason || '—') + '</td><td>' + arNum(r.qty) + '</td><td>' + arNum(r.value) + '</td><td>' + esc(r.date || '—') + '</td></tr>';
    }).join('') + '</table>' +
    '<div class="tot">إجمالي الهالك ' + arNum(st.loss) + ' من مشتريات ' + arNum(st.bought) + ' — النسبة ' + arNum(st.pct) + '٪</div></body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
