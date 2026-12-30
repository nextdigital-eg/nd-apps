/* ============================================================
   tailor.js — متابعة الخياط
   الأوردرات اللي عند الخياط، ميعادها، والمتأخر منها،
   وواتساب للعميل، وكشف يتطبع.
   ============================================================ */

var FT_DONE = ['اتسلّم', 'تم التسليم', 'مستلم', 'ملغي', 'اتلغى'];

function ftRows() {
  var today = todayISO();
  var list = (typeof mrecs === 'function' ? mrecs('orders') : []) || [];
  var out = [];
  list.forEach(function (o) {
    var s = String(o.status || ''), done = false, i;
    for (i = 0; i < FT_DONE.length; i++) if (s.indexOf(FT_DONE[i]) === 0) done = true;
    if (done) return;
    var due = String(o.due || o.date || o.since || '').slice(0, 10);
    var left = null;
    if (due) {
      var a = new Date(due + 'T00:00:00'), b = new Date(today + 'T00:00:00');
      if (!isNaN(a.getTime())) left = Math.round((a - b) / 86400000);
    }
    out.push({
      id: o.id, name: String(o.cname || 'عميل'), phone: String(o.cphone || ''),
      item: String(o.item || ''), meters: num(o.meters), tailor: String(o.tailor || 'من غير خياط'),
      fit: String(o.fit || ''), status: s, price: num(o.price), due: due, left: left,
      late: left !== null && left < 0, today: left === 0, ready: /جاهز|خلص|تم/.test(s)
    });
  });
  out.sort(function (a, b) { return String(a.due).localeCompare(String(b.due)); });
  return out;
}

function ftStats() {
  var rows = ftRows();
  return {
    open: rows.length,
    late: rows.filter(function (r) { return r.late; }).length,
    cash: rows.reduce(function (s, r) { return s + r.price; }, 0),
    meters: rows.reduce(function (s, r) { return s + r.meters; }, 0)
  };
}

function ftWhen(r) {
  if (r.left === null) return '—';
  if (r.left < 0) return 'متأخر ' + arNum(Math.abs(r.left)) + ' يوم';
  if (r.left === 0) return 'النهاردة';
  return 'باقي ' + arNum(r.left) + ' يوم';
}

function ftText(r) {
  var nm = (DB.settings && DB.settings.name) ? DB.settings.name : (D().name || 'المحل');
  return 'أهلاً ' + r.name + '،\nأوردر ' + (r.item || 'القماش') + (r.fit ? ' — ' + r.fit : '') + ' جاهز في ' + nm + '.\nتقدر تيجي تستلمه.';
}

function ftSheet() {
  var rows = ftRows(), st = ftStats();
  var h = sheetHead('متابعة الخياط');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش أوردرات عند الخياط.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">أوردرات شغالة</span><span class="v mono">' + arNum(st.open) + '</span></div>' +
    '<div class="kv"><span class="k">متأخرة</span><span class="v mono">' + arNum(st.late) + '</span></div>' +
    '<div class="kv"><span class="k">إجمالي الأمتار</span><span class="v mono">' + arNum(st.meters) + '</span></div>' +
    '<div class="kv"><span class="k">قيمة الأوردرات</span><span class="v mono">' + money(st.cash) + '</span></div></div>';
  rows.forEach(function (r) {
    h += '<div class="card mt6"><div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + ' · ' + esc(r.item) + '</div>' +
      '<div class="l-sub">' + esc(r.tailor) + (r.fit ? ' · ' + esc(r.fit) : '') + ' · ' + arNum(r.meters) + ' متر · ' + money(r.price) + '</div>' +
      '<div class="l-sub">التسليم ' + esc(r.due || '—') + '</div></div>' +
      '<span class="st ' + (r.late ? 'noshow' : (r.ready ? 'done' : 'new')) + '">' + (r.late ? 'متأخر' : (r.ready ? 'جاهز' : ftWhen(r))) + '</span></div>' +
      (r.phone ? '<div class="btn-row mt6"><a class="btn ok block" href="https://wa.me/2' + esc(r.phone.replace(/^0/, '')) + '?text=' + encodeURIComponent(ftText(r)) + '" target="_blank" rel="noopener">ابعتله الأوردر جاهز</a></div>' : '') +
      '</div>';
  });
  h += '<div class="btn-row mt12"><button class="btn block" data-a="ft-print" type="button">طباعة كشف الخياط</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function ftPrint() {
  var rows = ftRows();
  if (!rows.length) { toast('مفيش أوردرات'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>كشف الخياط</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' +
    '<h1>كشف متابعة الخياط</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>' +
    '<table><tr><th>العميل</th><th>القماش</th><th>الخياط</th><th>التفصيل</th><th>الأمتار</th><th>التسليم</th><th>الحالة</th></tr>' +
    rows.map(function (r) {
      return '<tr><td>' + esc(r.name) + '</td><td>' + esc(r.item) + '</td><td>' + esc(r.tailor) + '</td><td>' + esc(r.fit || '—') + '</td><td>' + arNum(r.meters) + '</td><td>' + esc(r.due || '—') + '</td><td>' + (r.late ? 'متأخر' : ftWhen(r)) + '</td></tr>';
    }).join('') + '</table></body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
