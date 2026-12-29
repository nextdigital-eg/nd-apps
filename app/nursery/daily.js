/* ============================================================
   daily.js — تقرير اليوم للأهل
   يوم كل طفل (أكل · نوم · مود · ملاحظة) + أي حادثة،
   ويتابعت للأم على واتساب أو يتطبع.
   ============================================================ */

function ndKids() {
  var list = (typeof mrecs === 'function' ? mrecs('kids') : []) || [];
  var by = {};
  list.forEach(function (k, i) { by[i] = k; });
  return by;
}

function ndRows() {
  var today = todayISO();
  var kids = ndKids();
  var daily = (typeof mrecs === 'function' ? mrecs('daily') : []) || [];
  var inc = (typeof mrecs === 'function' ? mrecs('incidents') : []) || [];
  var byKid = {};

  daily.forEach(function (d) {
    var day = String(d.date || d.since || d.at || '').slice(0, 10);
    if (day && day !== today) return;
    var k = kids[d.r] || {};
    byKid[d.r] = byKid[d.r] || {
      idx: d.r, name: String(k.name || d.name || 'طفل'), phone: String(k.phone || ''),
      group: String(k.group || ''), meal: '', sleep: '', mood: '', note: '', incidents: []
    };
    var row = byKid[d.r];
    row.meal = String(d.meal || row.meal);
    row.sleep = String(d.sleep || row.sleep);
    row.mood = String(d.mood || row.mood);
    row.note = String(d.note || row.note);
  });

  inc.forEach(function (i) {
    var day = String(i.date || i.since || i.at || '').slice(0, 10);
    if (day && day !== today) return;
    var k = kids[i.r] || {};
    byKid[i.r] = byKid[i.r] || {
      idx: i.r, name: String(k.name || i.name || 'طفل'), phone: String(k.phone || ''),
      group: String(k.group || ''), meal: '', sleep: '', mood: '', note: '', incidents: []
    };
    byKid[i.r].incidents.push(String(i.name || i.kind || 'حادثة') + (i.action ? ' — ' + i.action : ''));
  });

  var out = Object.keys(byKid).map(function (k) { return byKid[k]; });
  out.sort(function (a, b) { return a.name.localeCompare(b.name); });
  return out;
}

function ndStats() {
  var rows = ndRows();
  return {
    kids: rows.length,
    inc: rows.reduce(function (s, r) { return s + r.incidents.length; }, 0),
    withPhone: rows.filter(function (r) { return r.phone; }).length
  };
}

function ndText(r) {
  var nm = (DB.settings && DB.settings.name) ? DB.settings.name : (D().name || 'الحضانة');
  var s = 'تقرير يوم ' + r.name + ' في ' + nm + '\n';
  if (r.meal) s += 'الأكل: ' + r.meal + '\n';
  if (r.sleep) s += 'النوم: ' + r.sleep + '\n';
  if (r.mood) s += 'المزاج: ' + r.mood + '\n';
  if (r.note) s += 'ملاحظة: ' + r.note + '\n';
  if (r.incidents.length) s += 'لازم تعرف: ' + r.incidents.join(' · ') + '\n';
  s += 'لو في أي حاجة كلّمنا.';
  return s;
}

function ndSheet() {
  var rows = ndRows(), st = ndStats();
  var h = sheetHead('تقرير اليوم للأهل');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش تقارير مسجّلة النهاردة.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">أطفال عندهم تقرير النهاردة</span><span class="v mono">' + arNum(st.kids) + '</span></div>' +
    '<div class="kv"><span class="k">فيهم حادثة</span><span class="v mono">' + arNum(st.inc) + '</span></div>' +
    '<div class="kv"><span class="k">أرقام أهل متاحة</span><span class="v mono">' + arNum(st.withPhone) + '</span></div></div>';
  rows.forEach(function (r) {
    h += '<div class="card mt6"><div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + '</div>' +
      '<div class="l-sub">' + esc(r.group || '') + (r.meal ? ' · أكل: ' + esc(r.meal) : '') + (r.sleep ? ' · نوم: ' + esc(r.sleep) : '') + '</div>' +
      (r.mood ? '<div class="l-sub">مزاج: ' + esc(r.mood) + '</div>' : '') +
      (r.note ? '<div class="l-sub">' + esc(r.note) + '</div>' : '') +
      (r.incidents.length ? '<div class="l-sub">لازم تعرف: ' + esc(r.incidents.join(' · ')) + '</div>' : '') +
      '</div><span class="st ' + (r.incidents.length ? 'noshow' : 'done') + '">' + (r.incidents.length ? 'حادثة' : 'تمام') + '</span></div>' +
      '<div class="btn-row mt6">' +
      (r.phone ? '<a class="btn ok block" href="https://wa.me/2' + esc(r.phone.replace(/^0/, '')) + '?text=' + encodeURIComponent(ndText(r)) + '" target="_blank" rel="noopener">ابعت التقرير لولي الأمر</a>' : '') +
      '</div></div>';
  });
  h += '<div class="btn-row mt12"><button class="btn block" data-a="nd-print" type="button">طباعة تقارير اليوم</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function ndPrint() {
  var rows = ndRows();
  if (!rows.length) { toast('مفيش تقارير النهاردة'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>تقارير اليوم</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' +
    '<h1>تقارير اليوم</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>' +
    '<table><tr><th>الطفل</th><th>الفصل</th><th>الأكل</th><th>النوم</th><th>المزاج</th><th>ملاحظة</th><th>حادثة</th></tr>' +
    rows.map(function (r) {
      return '<tr><td>' + esc(r.name) + '</td><td>' + esc(r.group || '—') + '</td><td>' + esc(r.meal || '—') + '</td><td>' + esc(r.sleep || '—') + '</td><td>' + esc(r.mood || '—') + '</td><td>' + esc(r.note || '—') + '</td><td>' + esc(r.incidents.join(' · ') || '—') + '</td></tr>';
    }).join('') + '</table></body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
