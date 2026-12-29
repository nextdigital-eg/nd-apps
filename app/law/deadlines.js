/* ============================================================
   deadlines.js — المواعيد النهائية
   آخر يوم لكل ميعاد (طعن · استئناف · مذكرة)، المتأخر الأول،
   مع تذكير للعميل على واتساب وكشف يتطبع.
   ============================================================ */

function ldCases() {
  var list = (typeof mrecs === 'function' ? mrecs('cases') : []) || [];
  var by = {};
  list.forEach(function (c, i) { by[i] = c; });
  return by;
}

function ldRows() {
  var today = todayISO();
  var list = (typeof mrecs === 'function' ? mrecs('deadlines') : []) || [];
  var cases = ldCases();
  var out = [];
  list.forEach(function (d) {
    var c = cases[d.r] || {};
    var due = String(d.due || d.date || d.since || '').slice(0, 10);
    var left = null;
    if (due) {
      var a = new Date(due + 'T00:00:00'), b = new Date(today + 'T00:00:00');
      left = Math.round((a - b) / 86400000);
    }
    out.push({
      id: d.id, caseName: String(d.case || c.subject || 'قضية'),
      client: String(c.name || d.name || ''), phone: String(c.phone || ''),
      kind: String(d.kind || 'ميعاد'), due: due, note: String(d.note || ''),
      left: left, late: left !== null && left < 0, today: left === 0, soon: left !== null && left > 0 && left <= 7
    });
  });
  out.sort(function (a, b) { return String(a.due).localeCompare(String(b.due)); });
  return out;
}

function ldStats() {
  var rows = ldRows();
  return {
    total: rows.length,
    late: rows.filter(function (r) { return r.late; }).length,
    today: rows.filter(function (r) { return r.today; }).length,
    week: rows.filter(function (r) { return r.soon; }).length
  };
}

function ldWhen(r) {
  if (r.left === null) return '—';
  if (r.left < 0) return 'متأخر ' + arNum(Math.abs(r.left)) + ' يوم';
  if (r.left === 0) return 'النهاردة';
  return 'باقي ' + arNum(r.left) + ' يوم';
}

function ldText(r) {
  var nm = (DB.settings && DB.settings.name) ? DB.settings.name : (D().name || 'المكتب');
  return 'أهلاً ' + r.client + '،\nتذكير من ' + nm + ' بخصوص ' + r.caseName + '.\n' +
    r.kind + ' ميعاده ' + r.due + '.' + (r.note ? '\n' + r.note : '') + '\nلو محتاجين أي ورق كلّمنا.';
}

function ldSheet() {
  var rows = ldRows(), st = ldStats();
  var h = sheetHead('المواعيد النهائية');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش مواعيد نهائية مسجّلة.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">مواعيد مسجّلة</span><span class="v mono">' + arNum(st.total) + '</span></div>' +
    '<div class="kv"><span class="k">متأخرة</span><span class="v mono">' + arNum(st.late) + '</span></div>' +
    '<div class="kv"><span class="k">النهاردة</span><span class="v mono">' + arNum(st.today) + '</span></div>' +
    '<div class="kv"><span class="k">خلال ٧ أيام</span><span class="v mono">' + arNum(st.week) + '</span></div></div>';
  rows.forEach(function (r) {
    h += '<div class="card mt6"><div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.kind) + ' — ' + esc(r.caseName) + '</div>' +
      '<div class="l-sub">' + esc(r.due || '—') + (r.client ? ' · ' + esc(r.client) : '') + '</div>' +
      (r.note ? '<div class="l-sub">' + esc(r.note) + '</div>' : '') + '</div>' +
      '<span class="st ' + (r.late ? 'noshow' : (r.today ? 'new' : (r.soon ? 'new' : ''))) + '">' + ldWhen(r) + '</span></div>' +
      '<div class="btn-row mt6">' +
      (r.phone ? '<a class="btn ok block" href="https://wa.me/2' + esc(r.phone.replace(/^0/, '')) + '?text=' + encodeURIComponent(ldText(r)) + '" target="_blank" rel="noopener">ابعت تذكير للعميل</a>' : '') +
      '</div></div>';
  });
  h += '<div class="btn-row mt12"><button class="btn block" data-a="ld-print" type="button">طباعة كشف المواعيد</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function ldPrint() {
  var rows = ldRows();
  if (!rows.length) { toast('مفيش مواعيد'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>المواعيد النهائية</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' +
    '<h1>كشف المواعيد النهائية</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>' +
    '<table><tr><th>القضية</th><th>العميل</th><th>النوع</th><th>آخر يوم</th><th>الباقي</th><th>ملاحظة</th></tr>' +
    rows.map(function (r) {
      return '<tr><td>' + esc(r.caseName) + '</td><td>' + esc(r.client || '—') + '</td><td>' + esc(r.kind) + '</td><td>' + esc(r.due || '—') + '</td><td>' + ldWhen(r) + '</td><td>' + esc(r.note || '—') + '</td></tr>';
    }).join('') + '</table></body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
