/* ============================================================
   lab.js — طلبات المعمل
   النظارات اللي في المعمل، وصلت فين، والعدسات اللي خلصت من
   المخزن، وكشف يتطبع للمتابعة.
   ============================================================ */

var OL_DONE = ['اتسلّم', 'تم التسليم', 'مستلم', 'ملغي', 'اتلغى'];

function olRows() {
  var list = (typeof mrecs === 'function' ? mrecs('lab') : []) || [];
  var exams = (typeof mrecs === 'function' ? mrecs('exams') : []) || [];
  var out = [];
  list.forEach(function (r) {
    var s = String(r.status || ''), done = false, i;
    for (i = 0; i < OL_DONE.length; i++) if (s.indexOf(OL_DONE[i]) === 0) done = true;
    if (done) return;
    var e = exams[r.r] || {};
    out.push({
      id: r.id, who: String(e.name || r.name || 'عميل').replace(/^كشف\s*—\s*/, ''),
      frame: String(r.frame || '—'), lens: String(r.lens || ''), rx: String(r.rx || ''),
      lab: String(r.lab || ''), status: s, price: num(r.price),
      ready: /جاهز|خلص|تم/.test(s)
    });
  });
  out.sort(function (a, b) { return (b.ready ? 1 : 0) - (a.ready ? 1 : 0); });
  return out;
}

function olLens() {
  var list = (typeof mrecs === 'function' ? mrecs('lens') : []) || [];
  return list.filter(function (l) { return num(l.qty) <= num(l.min); }).map(function (l) {
    return { name: String(l.name || '—'), kind: String(l.kind || ''), qty: num(l.qty), min: num(l.min) };
  });
}

function olStats() {
  var rows = olRows();
  return {
    open: rows.length,
    ready: rows.filter(function (r) { return r.ready; }).length,
    cash: rows.reduce(function (s, r) { return s + r.price; }, 0),
    lens: olLens().length
  };
}

function olSheet() {
  var rows = olRows(), lens = olLens(), st = olStats();
  var h = sheetHead('طلبات المعمل');
  if (!rows.length && !lens.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش طلبات في المعمل ولا عدسات ناقصة.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">طلبات في المعمل</span><span class="v mono">' + arNum(st.open) + '</span></div>' +
    '<div class="kv"><span class="k">جاهزة للتسليم</span><span class="v mono">' + arNum(st.ready) + '</span></div>' +
    '<div class="kv"><span class="k">قيمة الطلبات</span><span class="v mono">' + money(st.cash) + '</span></div>' +
    '<div class="kv"><span class="k">عدسات ناقصة</span><span class="v mono">' + arNum(st.lens) + '</span></div></div>';
  if (rows.length) {
    h += '<div class="sec-head mt12"><h2>الطلبات</h2><span class="hint">' + arNum(rows.length) + '</span></div>' +
      '<div class="card tight">' + rows.map(function (r) {
        return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.who) + ' · ' + esc(r.frame) + '</div>' +
          '<div class="l-sub">' + esc(r.lens || '—') + (r.rx ? ' · ' + esc(r.rx) : '') + ' · ' + money(r.price) + '</div>' +
          (r.lab ? '<div class="l-sub">' + esc(r.lab) + '</div>' : '') + '</div>' +
          '<span class="st ' + (r.ready ? 'done' : 'new') + '">' + esc(r.status || '—') + '</span></div>';
      }).join('') + '</div>';
  }
  if (lens.length) {
    h += '<div class="sec-head mt12"><h2>عدسات محتاجة طلب</h2><span class="hint">' + arNum(lens.length) + '</span></div>' +
      '<div class="card tight">' + lens.map(function (l) {
        return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(l.name) + '</div>' +
          '<div class="l-sub">' + esc(l.kind || '') + ' · فاضل ' + arNum(l.qty) + ' · الأدنى ' + arNum(l.min) + '</div></div>' +
          '<span class="st noshow">اطلب</span></div>';
      }).join('') + '</div>';
  }
  h += '<div class="btn-row mt12"><button class="btn block" data-a="ol-print" type="button">طباعة كشف المعمل</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function olPrint() {
  var rows = olRows();
  if (!rows.length) { toast('مفيش طلبات في المعمل'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>طلبات المعمل</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' +
    '<h1>كشف طلبات المعمل</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>' +
    '<table><tr><th>العميل</th><th>الفريم</th><th>العدسة</th><th>المقاس</th><th>المعمل</th><th>الحالة</th><th>الحساب</th></tr>' +
    rows.map(function (r) {
      return '<tr><td>' + esc(r.who) + '</td><td>' + esc(r.frame) + '</td><td>' + esc(r.lens || '—') + '</td><td>' + esc(r.rx || '—') + '</td><td>' + esc(r.lab || '—') + '</td><td>' + esc(r.status || '—') + '</td><td>' + arNum(r.price) + '</td></tr>';
    }).join('') + '</table></body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
