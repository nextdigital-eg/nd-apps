/* ============================================================
   prep.js — تحضير الطلبات
   طلبات النهاردة بالحجم والسكر والإضافات، شاشة للبار،
   وزر واتساب للعميل لما يبقى جاهز، وكشف يتطبع.
   ============================================================ */

var JP_DONE = ['اتسلّم', 'تم التسليم', 'مستلم', 'ملغي', 'اتلغى'];

function jpRows() {
  var list = (typeof mrecs === 'function' ? mrecs('orders') : []) || [];
  var out = [];
  list.forEach(function (o) {
    var s = String(o.status || ''), done = false, i;
    for (i = 0; i < JP_DONE.length; i++) if (s.indexOf(JP_DONE[i]) === 0) done = true;
    if (done) return;
    out.push({
      id: o.id, name: String(o.cname || o.name || 'عميل'), phone: String(o.cphone || ''),
      items: String(o.items || ''), size: String(o.size || ''), sugar: String(o.sugar || ''),
      addons: String(o.addons || ''), status: s, price: num(o.price),
      ready: /جاهز|خلص|تم/.test(s)
    });
  });
  out.sort(function (a, b) { return (b.ready ? 1 : 0) - (a.ready ? 1 : 0); });
  return out;
}

function jpStats() {
  var rows = jpRows();
  return {
    open: rows.length,
    ready: rows.filter(function (r) { return r.ready; }).length,
    cash: rows.reduce(function (s, r) { return s + r.price; }, 0)
  };
}

function jpText(r) {
  var nm = (DB.settings && DB.settings.name) ? DB.settings.name : (D().name || 'المحل');
  return 'أهلاً ' + r.name + '،\nطلبك (' + r.items + ') جاهز في ' + nm + '.\nتقدر تستلمه دلوقتي.';
}

function jpSheet() {
  var rows = jpRows(), st = jpStats();
  var h = sheetHead('تحضير الطلبات');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش طلبات مفتوحة دلوقتي.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">طلبات مفتوحة</span><span class="v mono">' + arNum(st.open) + '</span></div>' +
    '<div class="kv"><span class="k">جاهزة</span><span class="v mono">' + arNum(st.ready) + '</span></div>' +
    '<div class="kv"><span class="k">قيمة الطلبات</span><span class="v mono">' + money(st.cash) + '</span></div></div>';
  rows.forEach(function (r) {
    var bits = [];
    if (r.size) bits.push('حجم ' + r.size);
    if (r.sugar) bits.push('سكر ' + r.sugar);
    if (r.addons) bits.push(r.addons);
    h += '<div class="card mt6"><div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.items || '—') + '</div>' +
      '<div class="l-sub">' + esc(r.name) + (bits.length ? ' · ' + esc(bits.join(' · ')) : '') + ' · ' + money(r.price) + '</div></div>' +
      '<span class="st ' + (r.ready ? 'done' : 'new') + '">' + esc(r.status || 'مستني') + '</span></div>' +
      (r.phone ? '<div class="btn-row mt6"><a class="btn ok block" href="https://wa.me/2' + esc(r.phone.replace(/^0/, '')) + '?text=' + encodeURIComponent(jpText(r)) + '" target="_blank" rel="noopener">ابعتله الطلب جاهز</a></div>' : '') +
      '</div>';
  });
  h += '<div class="btn-row mt12"><button class="btn block" data-a="jp-print" type="button">طباعة الطلبات</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function jpPrint() {
  var rows = jpRows();
  if (!rows.length) { toast('مفيش طلبات مفتوحة'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>تحضير الطلبات</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' +
    '<h1>تحضير الطلبات</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>' +
    '<table><tr><th>العميل</th><th>الطلب</th><th>الحجم</th><th>السكر</th><th>إضافات</th><th>الحالة</th><th>الحساب</th></tr>' +
    rows.map(function (r) {
      return '<tr><td>' + esc(r.name) + '</td><td>' + esc(r.items) + '</td><td>' + esc(r.size || '—') + '</td><td>' + esc(r.sugar || '—') + '</td><td>' + esc(r.addons || '—') + '</td><td>' + esc(r.status || '—') + '</td><td>' + arNum(r.price) + '</td></tr>';
    }).join('') + '</table></body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
