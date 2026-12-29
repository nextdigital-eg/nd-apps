/* ============================================================
   packs.js — متابعة الباقات
   كل مريض: باقي كام جلسة من باقته، الباقة خلصت امتى،
   وتذكير واتساب، وكشف يتطبع.
   ============================================================ */

function ppPatients() {
  var list = (typeof mrecs === 'function' ? mrecs('patients') : []) || [];
  var by = {};
  list.forEach(function (p, i) { by[i] = p; });
  return by;
}

function ppRows() {
  var today = todayISO();
  var list = (typeof mrecs === 'function' ? mrecs('packages') : []) || [];
  var pats = ppPatients();
  var out = [];
  list.forEach(function (p) {
    var pat = pats[p.r] || {};
    var left = num(p.left);
    var due = String(p.due || '').slice(0, 10);
    var dleft = null;
    if (due) {
      var a = new Date(due + 'T00:00:00'), b = new Date(today + 'T00:00:00');
      if (!isNaN(a.getTime())) dleft = Math.round((a - b) / 86400000);
    }
    out.push({
      id: p.id, name: String(pat.name || p.name || 'مريض'), phone: String(pat.phone || ''),
      plan: String(p.plan || ''), left: left, visits: num(p.visits),
      price: num(p.price), due: due, dleft: dleft,
      ending: left <= 2, expired: dleft !== null && dleft < 0
    });
  });
  out.sort(function (a, b) { return a.left - b.left; });
  return out;
}

function ppStats() {
  var rows = ppRows();
  return {
    packs: rows.length,
    ending: rows.filter(function (r) { return r.ending; }).length,
    expired: rows.filter(function (r) { return r.expired; }).length,
    sessions: rows.reduce(function (s, r) { return s + r.left; }, 0)
  };
}

function ppText(r) {
  var nm = (DB.settings && DB.settings.name) ? DB.settings.name : (D().name || 'المركز');
  return 'أهلاً ' + r.name + '،\nفاضل من باقتك في ' + nm + ' ' + r.left + ' جلسة' +
    (r.due ? ' (الباقة لحد ' + r.due + ')' : '') + '.\nتحب نحجزلك الجلسة الجاية؟';
}

function ppSheet() {
  var rows = ppRows(), st = ppStats();
  var h = sheetHead('متابعة الباقات');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش باقات مسجّلة.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">باقات شغالة</span><span class="v mono">' + arNum(st.packs) + '</span></div>' +
    '<div class="kv"><span class="k">جلسات متبقية</span><span class="v mono">' + arNum(st.sessions) + '</span></div>' +
    '<div class="kv"><span class="k">باقات قربت تخلص</span><span class="v mono">' + arNum(st.ending) + '</span></div>' +
    '<div class="kv"><span class="k">باقات انتهت</span><span class="v mono">' + arNum(st.expired) + '</span></div></div>';
  rows.forEach(function (r) {
    h += '<div class="card mt6"><div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + '</div>' +
      '<div class="l-sub">' + esc(r.plan || '—') + ' · فاضل ' + arNum(r.left) + ' من ' + arNum(r.visits) + ' جلسة</div>' +
      (r.due ? '<div class="l-sub">لحد ' + esc(r.due) + '</div>' : '') + '</div>' +
      '<span class="st ' + (r.expired ? 'noshow' : (r.ending ? 'new' : 'done')) + '">' + (r.expired ? 'انتهت' : (r.ending ? 'قربت' : 'شغالة')) + '</span></div>' +
      (r.phone ? '<div class="btn-row mt6"><a class="btn ok block" href="https://wa.me/2' + esc(r.phone.replace(/^0/, '')) + '?text=' + encodeURIComponent(ppText(r)) + '" target="_blank" rel="noopener">ابعتله تذكير</a></div>' : '') +
      '</div>';
  });
  h += '<div class="btn-row mt12"><button class="btn block" data-a="pp-print" type="button">طباعة كشف الباقات</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function ppPrint() {
  var rows = ppRows();
  if (!rows.length) { toast('مفيش باقات'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>كشف الباقات</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' +
    '<h1>كشف متابعة الباقات</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>' +
    '<table><tr><th>المريض</th><th>الباقة</th><th>متبقي</th><th>من إجمالي</th><th>لحد</th><th>الحالة</th></tr>' +
    rows.map(function (r) {
      return '<tr><td>' + esc(r.name) + '</td><td>' + esc(r.plan || '—') + '</td><td>' + arNum(r.left) + '</td><td>' + arNum(r.visits) + '</td><td>' + esc(r.due || '—') + '</td><td>' + (r.expired ? 'انتهت' : (r.ending ? 'قربت' : 'شغالة')) + '</td></tr>';
    }).join('') + '</table></body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
