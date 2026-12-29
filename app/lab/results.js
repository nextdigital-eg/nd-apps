/* ============================================================
   results.js — تسليم النتايج
   الأوردرات اللي نتيجتها خلصت ومستنية تتسلّم، وزر واتساب
   لكل مريض، وكشف تسليم يتطبع.
   ============================================================ */

var LR_DONE = ['اتسلّم', 'تم التسليم', 'مستلم'];

function lrDelivered(o) {
  var s = String(o.status || '');
  for (var i = 0; i < LR_DONE.length; i++) if (s.indexOf(LR_DONE[i]) === 0) return true;
  return false;
}

function lrCases() {
  var list = (typeof mrecs === 'function' ? mrecs('cases') : []) || [];
  var by = {};
  list.forEach(function (c, i) { by[i] = c; });
  return by;
}

function lrRows() {
  var list = (typeof mrecs === 'function' ? mrecs('orders') : []) || [];
  var cases = lrCases();
  var out = [];
  list.forEach(function (r) {
    if (lrDelivered(r)) return;
    var c = cases[r.r] || {};
    var st = String(r.status || '');
    out.push({
      id: r.id, name: String(c.name || r.cname || 'مريض'), phone: String(c.phone || r.cphone || ''),
      tests: String(r.tests || ''), ref: String(r.ref || ''), fasting: String(r.fasting || ''),
      deliver: String(r.deliver || 'استلام'), status: st, price: num(r.price),
      ready: /جاهز|خلص|تم/.test(st)
    });
  });
  out.sort(function (a, b) { return (b.ready ? 1 : 0) - (a.ready ? 1 : 0); });
  return out;
}

function lrStats() {
  var rows = lrRows();
  return {
    open: rows.length,
    ready: rows.filter(function (r) { return r.ready; }).length,
    cash: rows.reduce(function (s, r) { return s + r.price; }, 0),
    whats: rows.filter(function (r) { return r.deliver === 'واتساب'; }).length
  };
}

function lrText(r) {
  var nm = (DB.settings && DB.settings.name) ? DB.settings.name : (D().name || 'المعمل');
  return 'أهلاً ' + r.name + '،\nنتيجة ' + (r.tests || 'التحليل') + ' جاهزة في ' + nm + '.\nتقدر تستلمها من الاستقبال.';
}

function lrSheet() {
  var rows = lrRows(), st = lrStats();
  var h = sheetHead('تسليم النتايج');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش نتايج مستنية تسليم.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">أوردرات مفتوحة</span><span class="v mono">' + arNum(st.open) + '</span></div>' +
    '<div class="kv"><span class="k">نتايجها جاهزة</span><span class="v mono">' + arNum(st.ready) + '</span></div>' +
    '<div class="kv"><span class="k">هتتبعت واتساب</span><span class="v mono">' + arNum(st.whats) + '</span></div>' +
    '<div class="kv"><span class="k">قيمة الأوردرات</span><span class="v mono">' + money(st.cash) + '</span></div></div>';
  h += '<div class="sec-head mt12"><h2>الأوردرات</h2><span class="hint">' + arNum(rows.length) + '</span></div>';
  rows.forEach(function (r) {
    h += '<div class="card mt6"><div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + '</div>' +
      '<div class="l-sub">' + esc(r.tests || '—') + (r.ref ? ' · ' + esc(r.ref) : '') + (r.fasting ? ' · ' + esc(r.fasting) : '') + '</div></div>' +
      '<span class="st ' + (r.ready ? 'done' : 'new') + '">' + esc(r.status || 'جاري') + '</span></div>' +
      '<div class="btn-row mt6">' +
      (r.phone ? '<a class="btn ok block" href="https://wa.me/2' + esc(r.phone.replace(/^0/, '')) + '?text=' + encodeURIComponent(lrText(r)) + '" target="_blank" rel="noopener">ابعتله النتيجة</a>' : '') +
      '</div></div>';
  });
  h += '<div class="btn-row mt12"><button class="btn block" data-a="lr-print" type="button">طباعة كشف التسليم</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function lrPrint() {
  var rows = lrRows();
  if (!rows.length) { toast('مفيش نتايج مستنية'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>كشف التسليم</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' +
    '<h1>كشف تسليم النتايج</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>' +
    '<table><tr><th>المريض</th><th>التحليل</th><th>الدكتور</th><th>التسليم</th><th>الحالة</th><th>الحساب</th></tr>' +
    rows.map(function (r) {
      return '<tr><td>' + esc(r.name) + '</td><td>' + esc(r.tests) + '</td><td>' + esc(r.ref || '—') + '</td><td>' + esc(r.deliver) + '</td><td>' + esc(r.status || 'جاري') + '</td><td>' + arNum(r.price) + '</td></tr>';
    }).join('') + '</table></body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
