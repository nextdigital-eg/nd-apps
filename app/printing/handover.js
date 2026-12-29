/* ============================================================
   handover.js — تسليم الأوردرات
   أوردرات المطبعة اللي لسه ما اتسلّمتش، المتأخر الأول،
   وزر واتساب للعميل لما يبقى جاهز، وكشف تسليم يتطبع.
   ============================================================ */

var PH_DONE = ['اتسلّم', 'مستلم', 'ملغي', 'اتلغى'];

function phDone(o) {
  var s = String(o.status || '');
  for (var i = 0; i < PH_DONE.length; i++) if (s.indexOf(PH_DONE[i]) === 0) return true;
  return false;
}

function phRows() {
  var today = todayISO();
  var list = (typeof mrecs === 'function' ? mrecs('jobs') : []) || [];
  var out = [];
  list.forEach(function (r) {
    if (phDone(r)) return;
    var d = String(r.due || r.date || r.since || '').slice(0, 10);
    var st = String(r.status || '');
    out.push({
      id: r.id, name: String(r.cname || r.name || 'عميل'), phone: String(r.cphone || ''),
      items: String(r.items || ''), size: String(r.size || ''), qty: num(r.qty),
      paper: String(r.paper || ''), due: d, status: st, price: num(r.price),
      late: d && d < today, ready: /جاهز|خلص|تم/.test(st)
    });
  });
  out.sort(function (a, b) {
    if (a.late !== b.late) return a.late ? -1 : 1;
    return String(a.due).localeCompare(String(b.due));
  });
  return out;
}

function phStats() {
  var rows = phRows();
  return {
    open: rows.length,
    late: rows.filter(function (r) { return r.late; }).length,
    ready: rows.filter(function (r) { return r.ready; }).length,
    qty: rows.reduce(function (s, r) { return s + r.qty; }, 0),
    cash: rows.reduce(function (s, r) { return s + r.price; }, 0)
  };
}

function phText(r) {
  var nm = (DB.settings && DB.settings.name) ? DB.settings.name : (D().name || 'المطبعة');
  return 'أهلاً ' + r.name + '،\nأوردر ' + (r.items || 'الطباعة') + ' جاهز في ' + nm + '.\nتقدر تستلمه من الفرع.';
}

function phSheet() {
  var rows = phRows(), st = phStats();
  var h = sheetHead('تسليم الأوردرات');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش أوردرات مفتوحة، كله اتسلّم.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">أوردرات مفتوحة</span><span class="v mono">' + arNum(st.open) + '</span></div>' +
    '<div class="kv"><span class="k">منها متأخر</span><span class="v mono">' + arNum(st.late) + '</span></div>' +
    '<div class="kv"><span class="k">جاهز للتسليم</span><span class="v mono">' + arNum(st.ready) + '</span></div>' +
    '<div class="kv"><span class="k">إجمالي القطع</span><span class="v mono">' + arNum(st.qty) + '</span></div>' +
    '<div class="kv"><span class="k">قيمة الأوردرات</span><span class="v mono">' + money(st.cash) + '</span></div></div>';
  rows.forEach(function (r) {
    h += '<div class="card mt6"><div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + '</div>' +
      '<div class="l-sub">' + esc(r.items || '—') + (r.size ? ' · ' + esc(r.size) : '') + ' · ' + arNum(r.qty) + ' قطعة</div>' +
      '<div class="l-sub">' + esc(r.paper || '') + (r.due ? ' · التسليم ' + esc(r.due) : '') + ' · ' + money(r.price) + '</div></div>' +
      '<span class="st ' + (r.late ? 'noshow' : (r.ready ? 'done' : 'new')) + '">' + (r.late ? 'متأخر' : esc(r.status || 'شغال')) + '</span></div>' +
      '<div class="btn-row mt6">' +
      (r.phone ? '<a class="btn ok block" href="https://wa.me/2' + esc(r.phone.replace(/^0/, '')) + '?text=' + encodeURIComponent(phText(r)) + '" target="_blank" rel="noopener">ابعتله الأوردر جاهز</a>' : '') +
      '</div></div>';
  });
  h += '<div class="btn-row mt12"><button class="btn block" data-a="ph-print" type="button">طباعة كشف التسليم</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function phPrint() {
  var rows = phRows();
  if (!rows.length) { toast('مفيش أوردرات مفتوحة'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>كشف التسليم</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' +
    '<h1>كشف تسليم أوردرات المطبعة</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>' +
    '<table><tr><th>العميل</th><th>الشغل</th><th>المقاس</th><th>الكمية</th><th>الورق</th><th>التسليم</th><th>الحالة</th><th>الحساب</th></tr>' +
    rows.map(function (r) {
      return '<tr><td>' + esc(r.name) + '</td><td>' + esc(r.items) + '</td><td>' + esc(r.size || '—') + '</td><td>' + arNum(r.qty) + '</td><td>' + esc(r.paper || '—') + '</td><td>' + esc(r.due || '—') + '</td><td>' + esc(r.status || 'شغال') + '</td><td>' + arNum(r.price) + '</td></tr>';
    }).join('') + '</table></body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
