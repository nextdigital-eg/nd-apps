/* ============================================================
   workshop.js — ورشة الصيانة
   الأجهزة اللي في الورشة مرتبة بالميعاد، المتأخر الأول،
   مع قطع الغيار الناقصة اللي بتمنع التسليم.
   ============================================================ */

var EW_DONE = ['اتسلّم', 'تم التسليم', 'مستلم', 'ملغي', 'اتلغى'];

function ewDone(j) {
  var s = String(j.status || '');
  for (var i = 0; i < EW_DONE.length; i++) if (s.indexOf(EW_DONE[i]) === 0) return true;
  return false;
}

function ewRows() {
  var list = (typeof mrecs === 'function' ? mrecs('jobs') : []) || [];
  var out = [];
  list.forEach(function (j) {
    if (ewDone(j)) return;
    var d = num(j.dueIn);
    out.push({
      id: j.id, device: String(j.device || 'جهاز'), issue: String(j.issue || ''),
      tech: String(j.tech || 'من غير فني'), price: num(j.price),
      dueIn: d, late: d < 0, today: d === 0, status: String(j.status || ''),
      waitingPart: /قطع/.test(String(j.status || ''))
    });
  });
  out.sort(function (a, b) { return a.dueIn - b.dueIn; });
  return out;
}

function ewParts() {
  var list = (typeof mrecs === 'function' ? mrecs('parts') : []) || [];
  return list.filter(function (p) { return num(p.qty) <= num(p.min); }).map(function (p) {
    return { name: String(p.name || '—'), qty: num(p.qty), min: num(p.min), supplier: String(p.supplier || '') };
  });
}

function ewStats() {
  var rows = ewRows();
  return {
    open: rows.length,
    late: rows.filter(function (r) { return r.late; }).length,
    today: rows.filter(function (r) { return r.today; }).length,
    parts: rows.filter(function (r) { return r.waitingPart; }).length,
    cash: rows.reduce(function (s, r) { return s + r.price; }, 0),
    short: ewParts().length
  };
}

function ewDue(r) {
  if (r.late) return 'متأخر ' + arNum(Math.abs(r.dueIn)) + ' يوم';
  if (r.today) return 'النهاردة';
  return 'بعد ' + arNum(r.dueIn) + ' يوم';
}

function ewSheet() {
  var rows = ewRows(), parts = ewParts(), st = ewStats();
  var h = sheetHead('ورشة الصيانة');
  if (!rows.length && !parts.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">الورشة فاضية، مفيش أجهزة ولا نواقص قطع.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">أجهزة في الورشة</span><span class="v mono">' + arNum(st.open) + '</span></div>' +
    '<div class="kv"><span class="k">متأخرة</span><span class="v mono">' + arNum(st.late) + '</span></div>' +
    '<div class="kv"><span class="k">تسليم النهاردة</span><span class="v mono">' + arNum(st.today) + '</span></div>' +
    '<div class="kv"><span class="k">مستنية قطع</span><span class="v mono">' + arNum(st.parts) + '</span></div>' +
    '<div class="kv"><span class="k">قيمة الشغل</span><span class="v mono">' + money(st.cash) + '</span></div></div>';
  if (rows.length) {
    h += '<div class="sec-head mt12"><h2>الأجهزة</h2><span class="hint">' + arNum(rows.length) + '</span></div>' +
      '<div class="card tight">' + rows.map(function (r) {
        return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.device) + '</div>' +
          '<div class="l-sub">' + esc(r.issue || '—') + ' · ' + esc(r.tech) + ' · ' + money(r.price) + '</div></div>' +
          '<span class="st ' + (r.late ? 'noshow' : (r.today ? 'new' : '')) + '">' + ewDue(r) + '</span></div>';
      }).join('') + '</div>';
  }
  if (parts.length) {
    h += '<div class="sec-head mt12"><h2>قطع غيار ناقصة</h2><span class="hint">' + arNum(parts.length) + '</span></div>' +
      '<div class="card tight">' + parts.map(function (p) {
        return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(p.name) + '</div>' +
          '<div class="l-sub">فاضل ' + arNum(p.qty) + ' · الأدنى ' + arNum(p.min) + (p.supplier ? ' · ' + esc(p.supplier) : '') + '</div></div>' +
          '<span class="st noshow">اطلب</span></div>';
      }).join('') + '</div>';
  }
  h += '<div class="btn-row mt12"><button class="btn block" data-a="ew-print" type="button">طباعة كشف الورشة</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function ewPrint() {
  var rows = ewRows(), parts = ewParts();
  if (!rows.length && !parts.length) { toast('الورشة فاضية'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  var body = '<h1>كشف ورشة الصيانة</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>';
  if (rows.length) {
    body += '<h2>الأجهزة</h2><table><tr><th>الجهاز</th><th>العيب</th><th>الفني</th><th>الميعاد</th><th>الحالة</th><th>الحساب</th></tr>' +
      rows.map(function (r) {
        return '<tr><td>' + esc(r.device) + '</td><td>' + esc(r.issue) + '</td><td>' + esc(r.tech) + '</td><td>' + esc(ewDue(r)) + '</td><td>' + esc(r.status || '—') + '</td><td>' + arNum(r.price) + '</td></tr>';
      }).join('') + '</table>';
  }
  if (parts.length) {
    body += '<h2>قطع غيار ناقصة</h2><table><tr><th>القطعة</th><th>فاضل</th><th>الأدنى</th><th>المورد</th></tr>' +
      parts.map(function (p) { return '<tr><td>' + esc(p.name) + '</td><td>' + arNum(p.qty) + '</td><td>' + arNum(p.min) + '</td><td>' + esc(p.supplier || '—') + '</td></tr>'; }).join('') + '</table>';
  }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>كشف الورشة</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'h2{font-size:15px;margin:16px 0 6px}table{width:100%;border-collapse:collapse;font-size:13px}' +
    'th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' + body + '</body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
