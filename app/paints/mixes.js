/* ============================================================
   mixes.js — كروت الخلطات
   كل لون بكوده ومعادله وأساسه، جاهز للعرض على العميل
   أو للطباعة للي بيعمل الخلطة.
   ============================================================ */

function pmRows() {
  var list = (typeof mrecs === 'function' ? mrecs('mix') : []) || [];
  return list.map(function (r) {
    return {
      id: r.id, name: String(r.name || '—'), code: String(r.code || ''),
      formula: String(r.formula || ''), base: String(r.base || ''),
      date: String(r.date || r.since || '').slice(0, 10)
    };
  }).sort(function (a, b) { return a.name.localeCompare(b.name); });
}

function pmStats() {
  var rows = pmRows();
  return { mixes: rows.length, withCode: rows.filter(function (r) { return r.code; }).length };
}

function pmSheet() {
  var rows = pmRows(), st = pmStats();
  var h = sheetHead('كروت الخلطات');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش خلطات مسجّلة.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">خلطات</span><span class="v mono">' + arNum(st.mixes) + '</span></div>' +
    '<div class="kv"><span class="k">ليها كود</span><span class="v mono">' + arNum(st.withCode) + '</span></div></div>';
  rows.forEach(function (r) {
    h += '<div class="card mt6"><div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + (r.code ? ' · ' + esc(r.code) : '') + '</div>' +
      '<div class="l-sub">' + esc(r.formula || '—') + '</div>' +
      (r.base ? '<div class="l-sub">الأساس: ' + esc(r.base) + '</div>' : '') + '</div>' +
      '<span class="st new">' + esc(r.code || '—') + '</span></div></div>';
  });
  h += '<div class="btn-row mt12"><button class="btn block" data-a="pm-print" type="button">طباعة الكروت</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function pmPrint() {
  var rows = pmRows();
  if (!rows.length) { toast('مفيش خلطات'); return; }
  var body = '<h1>كروت خلطات الألوان</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>';
  rows.forEach(function (r) {
    body += '<div class="c"><div class="h">' + esc(r.name) + (r.code ? ' — ' + esc(r.code) : '') + '</div>' +
      '<div class="t">' + esc(r.formula || '') + '</div>' +
      (r.base ? '<div class="m">الأساس: ' + esc(r.base) + '</div>' : '') + '</div>';
  });
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>كروت الخلطات</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    '.c{border:1px dashed #bbb;border-radius:10px;padding:14px;margin:12px 0}' +
    '.h{font-weight:700;font-size:15px;margin-bottom:8px}.t{font-size:16px;margin:8px 0;line-height:1.6}.m{font-size:12px;color:#555}</style></head><body>' +
    body + '</body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
