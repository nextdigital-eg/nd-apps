/* ============================================================
   dues.js — متابعة الأقساط
   الأقساط المستحقة والمتأخرة لكل عميل، وإجمالي اللي لسه
   عليه، وزر واتساب تذكير، وكشف يتطبع.
   ============================================================ */

function fdOrders() {
  var list = (typeof mrecs === 'function' ? mrecs('orders') : []) || [];
  var by = {};
  list.forEach(function (o, i) { by[i] = o; });
  return by;
}

function fdRows() {
  var today = todayISO();
  var list = (typeof mrecs === 'function' ? mrecs('installments') : []) || [];
  var orders = fdOrders();
  var out = [];
  list.forEach(function (r) {
    var o = orders[r.r] || {};
    var d = String(r.due || '').slice(0, 10);
    var left = num(r.visits) > 0 ? num(r.price) * Math.max(0, num(r.visits)) : num(r.price);
    out.push({
      id: r.id, name: String(o.cname || r.name || 'عميل'), phone: String(o.cphone || ''),
      item: String(r.item || o.item || '—'), plan: String(r.plan || ''), due: d,
      amount: num(r.price), visits: num(r.visits), left: left,
      late: d && d < today, today: d === today
    });
  });
  out.sort(function (a, b) { return String(a.due).localeCompare(String(b.due)); });
  return out;
}

function fdStats() {
  var rows = fdRows();
  var late = rows.filter(function (r) { return r.late; });
  return {
    rows: rows.length,
    late: late.length,
    lateCash: late.reduce(function (s, r) { return s + r.amount; }, 0),
    dueCash: rows.reduce(function (s, r) { return s + r.amount; }, 0),
    left: rows.reduce(function (s, r) { return s + r.left; }, 0)
  };
}

function fdText(r) {
  var nm = (DB.settings && DB.settings.name) ? DB.settings.name : (D().name || 'المعرض');
  return 'أهلاً ' + r.name + '،\nتذكير بخصوص ' + r.item + ' من ' + nm + '.\nقسط ' + money(r.amount) + ' مستحق ' + r.due + '.\nشكراً ليك.';
}

function fdSheet() {
  var rows = fdRows(), st = fdStats();
  var h = sheetHead('متابعة الأقساط');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش أقساط مسجّلة.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">أقساط مسجّلة</span><span class="v mono">' + arNum(st.rows) + '</span></div>' +
    '<div class="kv"><span class="k">متأخرة</span><span class="v mono">' + arNum(st.late) + '</span></div>' +
    '<div class="kv"><span class="k">قيمة المتأخر</span><span class="v mono">' + money(st.lateCash) + '</span></div>' +
    '<div class="kv"><span class="k">إجمالي المستحق</span><span class="v mono">' + money(st.dueCash) + '</span></div>' +
    '<div class="kv"><span class="k">اللي لسه على العملاء</span><span class="v mono">' + money(st.left) + '</span></div></div>';
  rows.forEach(function (r) {
    h += '<div class="card mt6"><div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + '</div>' +
      '<div class="l-sub">' + esc(r.item) + (r.plan ? ' · ' + esc(r.plan) : '') + ' · ' + money(r.amount) + '</div>' +
      '<div class="l-sub">مستحق ' + esc(r.due || '—') + (r.visits ? ' · باقي ' + arNum(r.visits) + ' قسط' : '') + '</div></div>' +
      '<span class="st ' + (r.late ? 'noshow' : (r.today ? 'new' : '')) + '">' + (r.late ? 'متأخر' : (r.today ? 'النهاردة' : 'مستحق')) + '</span></div>' +
      '<div class="btn-row mt6">' +
      (r.phone ? '<a class="btn ok block" href="https://wa.me/2' + esc(r.phone.replace(/^0/, '')) + '?text=' + encodeURIComponent(fdText(r)) + '" target="_blank" rel="noopener">ابعت تذكير واتساب</a>' : '') +
      '</div></div>';
  });
  h += '<div class="btn-row mt12"><button class="btn block" data-a="fd-print" type="button">طباعة كشف الأقساط</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function fdPrint() {
  var rows = fdRows();
  if (!rows.length) { toast('مفيش أقساط'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>كشف الأقساط</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' +
    '<h1>كشف الأقساط</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>' +
    '<table><tr><th>العميل</th><th>الطلب</th><th>الخطة</th><th>القسط</th><th>الاستحقاق</th><th>الحالة</th></tr>' +
    rows.map(function (r) {
      return '<tr><td>' + esc(r.name) + '</td><td>' + esc(r.item) + '</td><td>' + esc(r.plan || '—') + '</td><td>' + arNum(r.amount) + '</td><td>' + esc(r.due || '—') + '</td><td>' + (r.late ? 'متأخر' : 'مستحق') + '</td></tr>';
    }).join('') + '</table></body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
