/* ============================================================
   stocktake.js — فرق الجرد
   مقارنة النظام بالجرد الفعلي لكل مقاس: الفرق وقيمته بالتكلفة،
   ونسبة الفقد، وكشف يتطبع.
   ============================================================ */

function csRows() {
  var list = (typeof mrecs === 'function' ? mrecs('stocktake') : []) || [];
  var items = (typeof mrecs === 'function' ? mrecs('items') : []) || [];
  var byName = {};
  items.forEach(function (it) { byName[String(it.name || '').trim()] = it; });
  function findItem(n) {
    var s = String(n || '').trim();
    if (!s) return {};
    if (byName[s]) return byName[s];
    var k;
    for (k in byName) { if (k && (k.indexOf(s) === 0 || s.indexOf(k) === 0)) return byName[k]; }
    for (k in byName) { if (k && (k.indexOf(s) >= 0 || s.indexOf(k) >= 0)) return byName[k]; }
    return {};
  }
  return list.map(function (r) {
    var sys = num(r.sys), counted = num(r.counted);
    var diff = counted - sys;
    var match = findItem(r.name);
    var cost = num(match.cost);
    return {
      id: r.id, name: String(r.name || '—'), size: String(r.size || ''),
      sys: sys, counted: counted, diff: diff, cost: cost,
      value: diff * cost, short: diff < 0, extra: diff > 0
    };
  });
}

function csStats() {
  var rows = csRows();
  var short = rows.filter(function (r) { return r.short; });
  var extra = rows.filter(function (r) { return r.extra; });
  var sysAll = rows.reduce(function (s, r) { return s + r.sys; }, 0);
  var cntAll = rows.reduce(function (s, r) { return s + r.counted; }, 0);
  return {
    lines: rows.length, short: short.length, extra: extra.length,
    shortVal: short.reduce(function (s, r) { return s + Math.abs(r.value); }, 0),
    sysAll: sysAll, cntAll: cntAll,
    pct: sysAll > 0 ? Math.round((Math.abs(cntAll - sysAll) / sysAll) * 100) : 0
  };
}

function csSheet() {
  var rows = csRows(), st = csStats();
  var h = sheetHead('فرق الجرد');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش جرد مسجّل.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">سطور الجرد</span><span class="v mono">' + arNum(st.lines) + '</span></div>' +
    '<div class="kv"><span class="k">النظام / الفعلي</span><span class="v mono">' + arNum(st.sysAll) + ' / ' + arNum(st.cntAll) + '</span></div>' +
    '<div class="kv"><span class="k">نسبة الفرق</span><span class="v mono">' + arNum(st.pct) + '٪</span></div>' +
    '<div class="kv"><span class="k">سطور ناقصة</span><span class="v mono">' + arNum(st.short) + '</span></div>' +
    '<div class="kv"><span class="k">قيمة النقص بالتكلفة</span><span class="v mono">' + money(st.shortVal) + '</span></div></div>';
  h += '<div class="sec-head mt12"><h2>التفاصيل</h2><span class="hint">' + arNum(rows.length) + '</span></div>' +
    '<div class="card tight">' + rows.map(function (r) {
      return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + (r.size ? ' · ' + esc(r.size) : '') + '</div>' +
        '<div class="l-sub">النظام ' + arNum(r.sys) + ' · الفعلي ' + arNum(r.counted) + ' · التكلفة ' + money(r.cost) + '</div></div>' +
        '<span class="st ' + (r.short ? 'noshow' : (r.extra ? 'new' : 'done')) + '">' + (r.diff === 0 ? 'مطابق' : (r.diff > 0 ? '+' : '') + arNum(r.diff)) + '</span></div>';
    }).join('') + '</div>';
  h += '<div class="btn-row mt12"><button class="btn block" data-a="cs-print" type="button">طباعة كشف الجرد</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function csPrint() {
  var rows = csRows();
  if (!rows.length) { toast('مفيش جرد'); return; }
  var st = csStats();
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>فرق الجرد</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}' +
    '.tot{margin-top:10px;font-size:13px}</style></head><body>' +
    '<h1>كشف فرق الجرد</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>' +
    '<table><tr><th>الصنف</th><th>المقاس</th><th>النظام</th><th>الفعلي</th><th>الفرق</th><th>القيمة</th></tr>' +
    rows.map(function (r) {
      return '<tr><td>' + esc(r.name) + '</td><td>' + esc(r.size || '—') + '</td><td>' + arNum(r.sys) + '</td><td>' + arNum(r.counted) + '</td><td>' + arNum(r.diff) + '</td><td>' + arNum(r.value) + '</td></tr>';
    }).join('') + '</table>' +
    '<div class="tot">إجمالي الفرق ' + arNum(st.pct) + '٪ · قيمة النقص ' + arNum(st.shortVal) + '</div></body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
