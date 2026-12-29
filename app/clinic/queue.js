/* ============================================================
   queue.js — طابور العيادة النهاردة
   مواعيد النهاردة بالترتيب، مين مستني ومين خلص،
   وزر «دورك قرّب» للمريض اللي جاي، وطباعة الطابور.
   ============================================================ */

function cqName(t) {
  var s = String(t || '');
  var i = s.indexOf('—');
  return (i > 0 ? s.slice(0, i) : s).trim();
}

function cqKind(t) {
  var s = String(t || '');
  var i = s.indexOf('—');
  return i > 0 ? s.slice(i + 1).trim() : '';
}

function cqPhone(name) {
  var list = (typeof mrecs === 'function' ? mrecs('patients') : []) || [];
  var n = String(name || '').trim();
  for (var i = 0; i < list.length; i++) {
    if (String(list[i].name || '').trim() === n) return String(list[i].phone || '');
  }
  return '';
}

function cqRows() {
  var today = todayISO();
  var list = (typeof mrecs === 'function' ? mrecs('appts') : []) || [];
  var out = [];
  list.forEach(function (r) {
    var d = String(r.date || r.since || r.at || '').slice(0, 10);
    if (d && d !== today) return;
    var st = String(r.status || '');
    var done = (st === 'done' || st === 'خلص' || st === 'تم');
    out.push({
      id: r.id, time: String(r.time || '—'), name: cqName(r.title), kind: cqKind(r.title),
      price: num(r.price), done: done, phone: cqPhone(cqName(r.title))
    });
  });
  out.sort(function (a, b) {
    if (a.done !== b.done) return a.done ? 1 : -1;
    return String(a.time).localeCompare(String(b.time));
  });
  return out;
}

function cqStats() {
  var rows = cqRows();
  var wait = rows.filter(function (r) { return !r.done; });
  var total = 0;
  rows.forEach(function (r) { total += r.price; });
  return { total: rows.length, wait: wait.length, done: rows.length - wait.length, cash: total, next: wait[0] || null };
}

function cqText(r) {
  var nm = (DB.settings && DB.settings.name) ? DB.settings.name : (D().name || 'العيادة');
  return 'أهلاً ' + r.name + '،\nدورك قرّب في ' + nm + ' — ميعادك ' + r.time + '.' +
    (r.kind ? '\n' + r.kind : '') + '\nلو مش هتقدر تيجي كلّمنا.';
}

function cqSheet() {
  var rows = cqRows(), st = cqStats();
  var h = sheetHead('طابور العيادة النهاردة');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش مواعيد مسجّلة النهاردة.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">مواعيد النهاردة</span><span class="v mono">' + arNum(st.total) + '</span></div>' +
    '<div class="kv"><span class="k">مستنيين الدور</span><span class="v mono">' + arNum(st.wait) + '</span></div>' +
    '<div class="kv"><span class="k">خلصوا</span><span class="v mono">' + arNum(st.done) + '</span></div>' +
    '<div class="kv"><span class="k">إجمالي الكشف</span><span class="v mono">' + money(st.cash) + '</span></div></div>';
  if (st.next) {
    h += '<div class="card mt12"><div class="tiny muted">اللي جاي دلوقتي</div>' +
      '<div class="l-title mt6">' + esc(st.next.name) + ' — ' + esc(st.next.time) + '</div>' +
      '<div class="l-sub">' + esc(st.next.kind || 'كشف') + ' · ' + money(st.next.price) + '</div>' +
      '<div class="btn-row mt12">' +
      (st.next.phone ? '<a class="btn ok block" href="https://wa.me/2' + esc(st.next.phone.replace(/^0/, '')) + '?text=' + encodeURIComponent(cqText(st.next)) + '" target="_blank" rel="noopener">ابعتله دورك قرّب</a>' : '') +
      '</div></div>';
  }
  h += '<div class="sec-head mt12"><h2>الترتيب</h2><span class="hint">' + arNum(rows.length) + '</span></div>' +
    '<div class="card tight">' + rows.map(function (r, i) {
      return '<div class="list-row"><div class="l-main"><div class="l-title">' + arNum(i + 1) + '. ' + esc(r.name) + '</div>' +
        '<div class="l-sub">' + esc(r.time) + ' · ' + esc(r.kind || 'كشف') + ' · ' + money(r.price) + '</div></div>' +
        '<span class="st ' + (r.done ? 'done' : 'new') + '">' + (r.done ? 'خلص' : 'مستني') + '</span></div>';
    }).join('') + '</div>';
  h += '<div class="btn-row mt12"><button class="btn block" data-a="clinic-queue-print" type="button">طباعة الطابور</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function cqPrint() {
  var rows = cqRows();
  if (!rows.length) { toast('مفيش مواعيد النهاردة'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>طابور العيادة</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 10px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' +
    '<h1>طابور ' + fullDate(todayISO()) + '</h1><table><tr><th>#</th><th>المريض</th><th>الميعاد</th><th>النوع</th><th>الحالة</th></tr>' +
    rows.map(function (r, i) {
      return '<tr><td>' + (i + 1) + '</td><td>' + esc(r.name) + '</td><td>' + esc(r.time) + '</td><td>' + esc(r.kind || 'كشف') + '</td><td>' + (r.done ? 'خلص' : 'مستني') + '</td></tr>';
    }).join('') + '</table></body></html>');
  w.document.close();
  w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
