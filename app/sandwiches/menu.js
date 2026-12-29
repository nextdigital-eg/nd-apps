/* ============================================================
   menu.js — المنيو المتاح النهاردة
   كل ساندوتش: مكوناته، واللي ناقص من الخامات، عشان تعرف
   تقوله إيه للعميل قبل ما يطلب، وتطبع المنيو المتاح.
   ============================================================ */

function mnNorm(s) {
  return String(s || '').trim().replace(/\s+/g, ' ');
}

function mnRaw() {
  var list = (typeof mrecs === 'function' ? mrecs('raw') : []) || [];
  var by = {};
  list.forEach(function (r) { by[mnNorm(r.name)] = { qty: num(r.qty), min: num(r.min), supplier: String(r.supplier || '') }; });
  return by;
}

function mnMatch(raw, part) {
  var p = mnNorm(part);
  if (!p) return null;
  if (raw[p]) return raw[p];
  var k;
  for (k in raw) {
    if (k && (k.indexOf(p) >= 0 || p.indexOf(k) >= 0)) return raw[k];
  }
  return null;
}

function mnRows() {
  var raw = mnRaw();
  var list = (typeof mrecs === 'function' ? mrecs('recipes') : []) || [];
  return list.map(function (r) {
    var parts = String(r.parts || '').split(/[+،,]/).map(mnNorm).filter(Boolean);
    var missing = [], short = [];
    parts.forEach(function (p) {
      var s = mnMatch(raw, p);
      if (!s) { missing.push(p); return; }
      if (s.qty <= 0) short.push(p);
    });
    return {
      id: r.id, name: String(r.name || '—'), parts: parts,
      cost: num(r.cost), price: num(r.price), profit: num(r.price) - num(r.cost),
      untracked: missing, short: short,
      ok: short.length === 0
    };
  }).sort(function (a, b) { return (a.ok === b.ok) ? 0 : (a.ok ? -1 : 1); });
}

function mnStats() {
  var rows = mnRows();
  return {
    total: rows.length,
    ok: rows.filter(function (r) { return r.ok; }).length,
    blocked: rows.filter(function (r) { return !r.ok; }).length
  };
}

function mnSheet() {
  var rows = mnRows(), st = mnStats();
  var h = sheetHead('المنيو المتاح النهاردة');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش خلطات مسجّلة.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">أصناف المنيو</span><span class="v mono">' + arNum(st.total) + '</span></div>' +
    '<div class="kv"><span class="k">متاح النهاردة</span><span class="v mono">' + arNum(st.ok) + '</span></div>' +
    '<div class="kv"><span class="k">مش متاح لنقص خامة</span><span class="v mono">' + arNum(st.blocked) + '</span></div></div>';
  rows.forEach(function (r) {
    var why = [];
    if (r.short.length) why.push('خلص من المخزن: ' + r.short.join(' · '));
    if (r.untracked.length) why.push('مش متابَع في الخامات: ' + r.untracked.join(' · '));
    h += '<div class="card mt6"><div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + '</div>' +
      '<div class="l-sub">' + esc(r.parts.join(' + ')) + '</div>' +
      '<div class="l-sub">' + money(r.price) + ' · ربح ' + money(r.profit) + '</div>' +
      (why.length ? '<div class="l-sub">' + esc(why.join(' — ')) + '</div>' : '') + '</div>' +
      '<span class="st ' + (r.ok ? 'done' : 'noshow') + '">' + (r.ok ? 'متاح' : 'ناقص') + '</span></div></div>';
  });
  h += '<div class="btn-row mt12"><button class="btn block" data-a="mn-print" type="button">طباعة المنيو المتاح</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function mnPrint() {
  var rows = mnRows();
  if (!rows.length) { toast('مفيش خلطات'); return; }
  var nm = (DB.settings && DB.settings.name) ? DB.settings.name : (D().name || 'المحل');
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  var body = '<h1>' + esc(nm) + ' — المنيو المتاح</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>' +
    '<table><tr><th>الصنف</th><th>المكونات</th><th>السعر</th><th>الحالة</th></tr>' +
    rows.map(function (r) {
      return '<tr><td>' + esc(r.name) + '</td><td>' + esc(r.parts.join(' + ')) + '</td><td>' + arNum(r.price) + '</td><td>' + (r.ok ? 'متاح' : 'ناقص') + '</td></tr>';
    }).join('') + '</table>';
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>المنيو المتاح</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' +
    body + '</body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
