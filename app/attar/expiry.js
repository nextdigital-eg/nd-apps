/* ============================================================
   expiry.js — مراقبة الصلاحية
   الأصناف والتشغيلات اللي صلاحيتها قربت أو خلصت، بالكمية
   والقيمة، وكشف يتطبع للمراجعة.
   ============================================================ */

function axDays(exp) {
  var d = String(exp || '').slice(0, 10);
  if (!d) return null;
  var a = new Date(d + 'T00:00:00'), b = new Date(todayISO() + 'T00:00:00');
  if (isNaN(a.getTime())) return null;
  return Math.round((a - b) / 86400000);
}

function axRows() {
  var out = [];
  function push(list, kind) {
    (list || []).forEach(function (r) {
      var days = axDays(r.exp);
      if (days === null) return;
      out.push({
        id: r.id, kind: kind, name: String(r.name || '—'),
        batch: String(r.batch || ''), supplier: String(r.supplier || ''),
        qty: num(r.qty), cost: num(r.cost), price: num(r.price),
        exp: String(r.exp).slice(0, 10), days: days
      });
    });
  }
  push((typeof mrecs === 'function' ? mrecs('items') : []), 'صنف');
  push((typeof mrecs === 'function' ? mrecs('batches') : []), 'تشغيلة');
  out.sort(function (a, b) { return a.days - b.days; });
  return out;
}

function axStats() {
  var rows = axRows();
  var expired = rows.filter(function (r) { return r.days < 0; });
  var m30 = rows.filter(function (r) { return r.days >= 0 && r.days <= 30; });
  var m90 = rows.filter(function (r) { return r.days > 30 && r.days <= 90; });
  var val = function (list) { return list.reduce(function (s, r) { return s + r.qty * r.cost; }, 0); };
  return {
    total: rows.length, expired: expired.length, m30: m30.length, m90: m90.length,
    expiredVal: val(expired), m30Val: val(m30), m90Val: val(m90)
  };
}

function axRowsDue() {
  return axRows().filter(function (r) { return r.days <= 90; });
}

function axWhen(r) {
  if (r.days < 0) return 'منتهي من ' + arNum(Math.abs(r.days)) + ' يوم';
  if (r.days === 0) return 'ينتهي النهاردة';
  return 'باقي ' + arNum(r.days) + ' يوم';
}

function axSheet() {
  var rows = axRowsDue(), st = axStats();
  var h = sheetHead('مراقبة الصلاحية');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش حاجة صلاحيتها قربت خلال ٩٠ يوم.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">منتهي الصلاحية</span><span class="v mono">' + arNum(st.expired) + ' · ' + money(st.expiredVal) + '</span></div>' +
    '<div class="kv"><span class="k">خلال ٣٠ يوم</span><span class="v mono">' + arNum(st.m30) + ' · ' + money(st.m30Val) + '</span></div>' +
    '<div class="kv"><span class="k">خلال ٩٠ يوم</span><span class="v mono">' + arNum(st.m90) + ' · ' + money(st.m90Val) + '</span></div></div>';
  h += '<div class="sec-head mt12"><h2>الأقرب انتهاءً</h2><span class="hint">' + arNum(rows.length) + '</span></div>' +
    '<div class="card tight">' + rows.map(function (r) {
      return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + (r.batch ? ' · ' + esc(r.batch) : '') + '</div>' +
        '<div class="l-sub">' + esc(r.kind) + ' · ' + arNum(r.qty) + ' × ' + money(r.cost) + ' · ' + esc(r.exp) + (r.supplier ? ' · ' + esc(r.supplier) : '') + '</div></div>' +
        '<span class="st ' + (r.days < 0 ? 'noshow' : (r.days <= 30 ? 'new' : '')) + '">' + axWhen(r) + '</span></div>';
    }).join('') + '</div>';
  h += '<div class="btn-row mt12"><button class="btn block" data-a="ax-print" type="button">طباعة كشف الصلاحية</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function axPrint() {
  var rows = axRowsDue();
  if (!rows.length) { toast('مفيش حاجة قربت تنتهي'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>كشف الصلاحية</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' +
    '<h1>كشف الصلاحية</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>' +
    '<table><tr><th>الصنف</th><th>النوع</th><th>التشغيلة</th><th>الكمية</th><th>الصلاحية</th><th>الباقي</th><th>القيمة</th></tr>' +
    rows.map(function (r) {
      return '<tr><td>' + esc(r.name) + '</td><td>' + esc(r.kind) + '</td><td>' + esc(r.batch || '—') + '</td><td>' + arNum(r.qty) + '</td><td>' + esc(r.exp) + '</td><td>' + axWhen(r) + '</td><td>' + arNum(r.qty * r.cost) + '</td></tr>';
    }).join('') + '</table></body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
