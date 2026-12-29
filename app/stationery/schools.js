/* ============================================================
   schools.js — طلبيات المدارس
   طلبيات المذكرات والملازم لكل مدرسة، مستحقة امتى، والكمية
   اللي لازم تتطبع، وكشف يتطبع للمطبعة.
   ============================================================ */

function ssRows() {
  var today = todayISO();
  var list = (typeof mrecs === 'function' ? mrecs('school') : []) || [];
  return list.map(function (r) {
    var due = String(r.due || r.date || r.since || '').slice(0, 10);
    var left = null;
    if (due) {
      var a = new Date(due + 'T00:00:00'), b = new Date(today + 'T00:00:00');
      if (!isNaN(a.getTime())) left = Math.round((a - b) / 86400000);
    }
    return {
      id: r.id, name: String(r.name || '—'), school: String(r.school || ''),
      qty: num(r.qty), due: due, left: left,
      late: left !== null && left < 0, today: left === 0, soon: left !== null && left > 0 && left <= 7
    };
  }).sort(function (a, b) { return String(a.due).localeCompare(String(b.due)); });
}

function ssStats() {
  var rows = ssRows();
  return {
    orders: rows.length,
    qty: rows.reduce(function (s, r) { return s + r.qty; }, 0),
    late: rows.filter(function (r) { return r.late; }).length,
    week: rows.filter(function (r) { return r.soon || r.today; }).length
  };
}

function ssWhen(r) {
  if (r.left === null) return '—';
  if (r.left < 0) return 'متأخر ' + arNum(Math.abs(r.left)) + ' يوم';
  if (r.left === 0) return 'النهاردة';
  return 'باقي ' + arNum(r.left) + ' يوم';
}

function ssSheet() {
  var rows = ssRows(), st = ssStats();
  var h = sheetHead('طلبيات المدارس');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش طلبيات مدارس مسجّلة.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">طلبيات</span><span class="v mono">' + arNum(st.orders) + '</span></div>' +
    '<div class="kv"><span class="k">إجمالي النسخ</span><span class="v mono">' + arNum(st.qty) + '</span></div>' +
    '<div class="kv"><span class="k">متأخرة</span><span class="v mono">' + arNum(st.late) + '</span></div>' +
    '<div class="kv"><span class="k">النهاردة وخلال أسبوع</span><span class="v mono">' + arNum(st.week) + '</span></div></div>';
  h += '<div class="card tight mt12">' + rows.map(function (r) {
    return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + '</div>' +
      '<div class="l-sub">' + esc(r.school || '—') + ' · ' + arNum(r.qty) + ' نسخة · ' + esc(r.due || '—') + '</div></div>' +
      '<span class="st ' + (r.late ? 'noshow' : (r.today || r.soon ? 'new' : '')) + '">' + ssWhen(r) + '</span></div>';
  }).join('') + '</div>';
  h += '<div class="btn-row mt12"><button class="btn block" data-a="ss-print" type="button">طباعة خطة الطبع</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function ssPrint() {
  var rows = ssRows();
  if (!rows.length) { toast('مفيش طلبيات'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>طلبيات المدارس</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' +
    '<h1>خطة طبع طلبيات المدارس</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>' +
    '<table><tr><th>المذكرة</th><th>المدرسة</th><th>النسخ</th><th>التسليم</th><th>الباقي</th></tr>' +
    rows.map(function (r) {
      return '<tr><td>' + esc(r.name) + '</td><td>' + esc(r.school || '—') + '</td><td>' + arNum(r.qty) + '</td><td>' + esc(r.due || '—') + '</td><td>' + ssWhen(r) + '</td></tr>';
    }).join('') + '</table></body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
