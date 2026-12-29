/* ============================================================
   supply.js — طلبية الموزّع
   الأصناف اللي وصلت للحد الأدنى متجمّعة على الموزّع،
   وتتبعتله رسالة واتساب بطلبية جاهزة أو تتطبع.
   ============================================================ */

function spRows() {
  var list = (typeof mrecs === 'function' ? mrecs('items') : []) || [];
  return list.map(function (r) {
    var q = num(r.qty), min = num(r.min), need = Math.max(0, min - q);
    return {
      id: r.id, name: String(r.name || '—'), qty: q, min: min, need: need,
      cost: num(r.cost), supplier: String(r.supplier || 'من غير موزّع'),
      exp: String(r.exp || ''), low: q <= min
    };
  });
}

function spBySupplier() {
  var by = {};
  spRows().forEach(function (r) {
    if (!r.low) return;
    var k = r.supplier || 'من غير موزّع';
    (by[k] = by[k] || []).push(r);
  });
  return by;
}

function spStats() {
  var rows = spRows(), low = rows.filter(function (r) { return r.low; });
  var cost = 0;
  low.forEach(function (r) { cost += r.need * r.cost; });
  return { items: rows.length, low: low.length, suppliers: Object.keys(spBySupplier()).length, cost: cost };
}

function spText(sup) {
  var rows = spBySupplier()[sup] || [];
  var nm = (DB.settings && DB.settings.name) ? DB.settings.name : (D().name || 'الصيدلية');
  var s = 'طلبية من ' + nm + '\n';
  rows.forEach(function (r, i) { s += (i + 1) + ') ' + r.name + ' — ' + arNum(r.need) + ' علبة\n'; });
  s += 'إجمالي ' + arNum(rows.length) + ' صنف';
  return s;
}

function spSheet() {
  var by = spBySupplier(), st = spStats();
  var sups = Object.keys(by);
  var h = sheetHead('طلبية الموزّع');
  if (!sups.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">كل الأصناف فوق الحد الأدنى، مفيش حاجة تتطلب.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">أصناف ناقصة</span><span class="v mono">' + arNum(st.low) + '</span></div>' +
    '<div class="kv"><span class="k">موزّعين</span><span class="v mono">' + arNum(st.suppliers) + '</span></div>' +
    '<div class="kv"><span class="k">تكلفة الطلبية</span><span class="v mono">' + money(st.cost) + '</span></div></div>';
  sups.forEach(function (sup) {
    h += '<div class="sec-head mt12"><h2>' + esc(sup) + '</h2><span class="hint">' + arNum(by[sup].length) + '</span></div>' +
      '<div class="card tight">' + by[sup].map(function (r) {
        return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + '</div>' +
          '<div class="l-sub">فاضل ' + arNum(r.qty) + ' · الأدنى ' + arNum(r.min) + ' · اطلب ' + arNum(r.need) + '</div></div>' +
          '<span class="v mono">' + money(r.need * r.cost) + '</span></div>';
      }).join('') + '</div>' +
      '<div class="btn-row"><a class="btn ok block" href="https://wa.me/?text=' + encodeURIComponent(spText(sup)) + '" target="_blank" rel="noopener">ابعت الطلبية لـ' + esc(sup) + '</a></div>';
  });
  h += '<div class="btn-row"><button class="btn block" data-a="sp-print" type="button">طباعة الطلبية</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function spPrint() {
  var by = spBySupplier(), sups = Object.keys(by);
  if (!sups.length) { toast('مفيش نواقص'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  var body = '<h1>طلبية الموزّعين</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>';
  sups.forEach(function (sup) {
    body += '<h2>' + esc(sup) + '</h2><table><tr><th>الصنف</th><th>فاضل</th><th>اطلب</th><th>التكلفة</th></tr>' +
      by[sup].map(function (r) {
        return '<tr><td>' + esc(r.name) + '</td><td>' + arNum(r.qty) + '</td><td>' + arNum(r.need) + '</td><td>' + arNum(r.need * r.cost) + '</td></tr>';
      }).join('') + '</table>';
  });
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>طلبية الموزّعين</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'h2{font-size:15px;margin:16px 0 6px}table{width:100%;border-collapse:collapse;font-size:13px}' +
    'th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' + body + '</body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
