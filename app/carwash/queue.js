/* ============================================================
   queue.js — طابور الغسيل
   العربيات اللي في المغسلة دلوقتي، كل واحدة عند مين ووصلت
   فين، وواتساب «عربيتك جاهزة»، وكشف يتطبع.
   ============================================================ */

var CW_DONE = ['اتسلّم', 'تم التسليم', 'مستلم', 'ملغي', 'اتلغى'];

function cwOrders() {
  var list = (typeof mrecs === 'function' ? mrecs('orders') : []) || [];
  var by = {};
  list.forEach(function (o, i) { by[i] = o; });
  return by;
}

function cwRows() {
  var list = (typeof mrecs === 'function' ? mrecs('tickets') : []) || [];
  var orders = cwOrders();
  var out = [];
  list.forEach(function (t) {
    var s = String(t.status || '');
    var done = false, i;
    for (i = 0; i < CW_DONE.length; i++) if (s.indexOf(CW_DONE[i]) === 0) done = true;
    if (done) return;
    var o = orders[t.r] || {};
    out.push({
      id: t.id, plate: String(t.plate || '—'), model: String(t.model || ''),
      pkg: String(t.package || ''), worker: String(t.worker || 'من غير عامل'),
      status: s, price: num(t.price),
      name: String(o.name || t.name || ''), phone: String(o.phone || t.phone || ''),
      washing: /بتتغسل|شغال|جاري/.test(s), ready: /جاهز|خلص|تم/.test(s)
    });
  });
  out.sort(function (a, b) { return (b.ready ? 1 : 0) - (a.ready ? 1 : 0); });
  return out;
}

function cwStats() {
  var rows = cwRows();
  return {
    cars: rows.length,
    washing: rows.filter(function (r) { return r.washing; }).length,
    ready: rows.filter(function (r) { return r.ready; }).length,
    cash: rows.reduce(function (s, r) { return s + r.price; }, 0)
  };
}

function cwText(r) {
  var nm = (DB.settings && DB.settings.name) ? DB.settings.name : (D().name || 'المغسلة');
  return 'أهلاً ' + (r.name || '') + '،\nعربيتك ' + r.plate + ' خلصت في ' + nm + '.\nتقدر تيجي تستلمها.';
}

function cwSheet() {
  var rows = cwRows(), st = cwStats();
  var h = sheetHead('طابور الغسيل');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش عربيات في المغسلة دلوقتي.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">عربيات في المغسلة</span><span class="v mono">' + arNum(st.cars) + '</span></div>' +
    '<div class="kv"><span class="k">بتتغسل دلوقتي</span><span class="v mono">' + arNum(st.washing) + '</span></div>' +
    '<div class="kv"><span class="k">جاهزة للتسليم</span><span class="v mono">' + arNum(st.ready) + '</span></div>' +
    '<div class="kv"><span class="k">قيمة الشغل</span><span class="v mono">' + money(st.cash) + '</span></div></div>';
  rows.forEach(function (r) {
    h += '<div class="card mt6"><div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.plate) + (r.model ? ' · ' + esc(r.model) : '') + '</div>' +
      '<div class="l-sub">' + esc(r.pkg || '—') + ' · ' + esc(r.worker) + ' · ' + money(r.price) + '</div>' +
      (r.name ? '<div class="l-sub">' + esc(r.name) + '</div>' : '') + '</div>' +
      '<span class="st ' + (r.ready ? 'done' : 'new') + '">' + esc(r.status || '—') + '</span></div>' +
      (r.phone ? '<div class="btn-row mt6"><a class="btn ok block" href="https://wa.me/2' + esc(r.phone.replace(/^0/, '')) + '?text=' + encodeURIComponent(cwText(r)) + '" target="_blank" rel="noopener">ابعتله عربيتك جاهزة</a></div>' : '') +
      '</div>';
  });
  h += '<div class="btn-row mt12"><button class="btn block" data-a="cw-print" type="button">طباعة طابور الغسيل</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function cwPrint() {
  var rows = cwRows();
  if (!rows.length) { toast('مفيش عربيات'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>طابور الغسيل</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' +
    '<h1>طابور الغسيل</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>' +
    '<table><tr><th>النمرة</th><th>العربية</th><th>الباكدج</th><th>العامل</th><th>الحالة</th><th>الحساب</th></tr>' +
    rows.map(function (r) {
      return '<tr><td>' + esc(r.plate) + '</td><td>' + esc(r.model || '—') + '</td><td>' + esc(r.pkg || '—') + '</td><td>' + esc(r.worker) + '</td><td>' + esc(r.status || '—') + '</td><td>' + arNum(r.price) + '</td></tr>';
    }).join('') + '</table></body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
