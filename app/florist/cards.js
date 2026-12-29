/* ============================================================
   cards.js — كروت الإهداء
   كل أوردر ليه كارت: نص الكارت، المناسبة، وميعاد التسليم،
   عشان اللي بيكتب الكروت يلاقيهم في ورقة واحدة.
   ============================================================ */

var FC_DONE = ['اتسلّم', 'تم التسليم', 'مستلم', 'ملغي', 'اتلغى'];

function fcOpen(o) {
  var s = String(o.status || '');
  for (var i = 0; i < FC_DONE.length; i++) if (s.indexOf(FC_DONE[i]) === 0) return false;
  return true;
}

function fcRows() {
  var list = (typeof mrecs === 'function' ? mrecs('orders') : []) || [];
  var dels = (typeof mrecs === 'function' ? mrecs('deliveries') : []) || [];
  var timeByItem = {};
  dels.forEach(function (d) {
    var k = String(d.items || '').trim();
    if (k) timeByItem[k] = { time: String(d.time || ''), address: String(d.address || ''), status: String(d.status || '') };
  });
  var out = [];
  list.forEach(function (o) {
    if (!fcOpen(o)) return;
    var items = String(o.items || '');
    var hit = null, k;
    for (k in timeByItem) {
      if (k && (items.indexOf(k) >= 0 || k.indexOf(items) >= 0)) { hit = timeByItem[k]; break; }
    }
    out.push({
      id: o.id, name: String(o.cname || 'عميل'), phone: String(o.cphone || ''),
      items: items, occasion: String(o.occasion || ''), card: String(o.card || ''),
      status: String(o.status || ''), price: num(o.price),
      time: hit ? hit.time : '', address: hit ? hit.address : String(o.address || '')
    });
  });
  out.sort(function (a, b) { return String(a.time).localeCompare(String(b.time)); });
  return out;
}

function fcStats() {
  var rows = fcRows();
  return {
    orders: rows.length,
    cards: rows.filter(function (r) { return r.card; }).length,
    timed: rows.filter(function (r) { return r.time; }).length
  };
}

function fcSheet() {
  var rows = fcRows(), st = fcStats();
  var h = sheetHead('كروت الإهداء');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش أوردرات مفتوحة النهاردة.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">أوردرات مفتوحة</span><span class="v mono">' + arNum(st.orders) + '</span></div>' +
    '<div class="kv"><span class="k">كروت مكتوبة</span><span class="v mono">' + arNum(st.cards) + '</span></div>' +
    '<div class="kv"><span class="k">ليها ميعاد تسليم</span><span class="v mono">' + arNum(st.timed) + '</span></div></div>';
  rows.forEach(function (r) {
    h += '<div class="card mt6"><div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + (r.occasion ? ' · ' + esc(r.occasion) : '') + '</div>' +
      '<div class="l-sub">' + esc(r.items || '—') + '</div>' +
      (r.time ? '<div class="l-sub">التسليم ' + esc(r.time) + (r.address ? ' · ' + esc(r.address) : '') + '</div>' : '') + '</div>' +
      '<span class="st ' + (r.card ? 'done' : 'new') + '">' + (r.card ? 'الكارت جاهز' : 'محتاج كارت') + '</span></div>' +
      (r.card ? '<div class="card tight mt6"><div class="tiny muted">نص الكارت</div><div class="l-title mt6">' + esc(r.card) + '</div></div>' : '') +
      '</div>';
  });
  h += '<div class="btn-row mt12"><button class="btn block" data-a="fc-print" type="button">طباعة الكروت</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function fcPrint() {
  var rows = fcRows();
  if (!rows.length) { toast('مفيش أوردرات'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  var body = '<h1>كروت الإهداء</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>';
  rows.forEach(function (r) {
    body += '<div class="c"><div class="h">' + esc(r.name) + (r.occasion ? ' — ' + esc(r.occasion) : '') + '</div>' +
      '<div class="t">' + esc(r.card || 'مفيش نص كارت') + '</div>' +
      '<div class="m">' + esc(r.items) + (r.time ? ' · تسليم ' + esc(r.time) : '') + (r.address ? ' · ' + esc(r.address) : '') + '</div></div>';
  });
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>كروت الإهداء</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    '.c{border:1px dashed #bbb;border-radius:10px;padding:14px;margin:12px 0}' +
    '.h{font-weight:700;font-size:15px;margin-bottom:8px}.t{font-size:17px;margin:8px 0;line-height:1.6}.m{font-size:12px;color:#555}</style></head><body>' +
    body + '</body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
