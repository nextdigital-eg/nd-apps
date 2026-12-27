/* ============================================================
   sx.js — تقارير الكافيه (خاصة بالمشروبات والطلبات)
   ١) ساعات الذروة: إيراد وعدد فواتير لكل ساعة + أعلى ساعة.
   ٢) متوسط الفاتورة: متوسط قيمة الطلب وأعلى فاتورة وعدد الفواتير.
   ٣) الأصناف الأكثر مبيعًا بهامش الربح لكل صنف.
   ٤) ملخص الوردية: كاش/آجل/عدد فواتير من بداية اليوم.
   كل الحسابات من فواتير التطبيق نفسه — مفيش سيرفر ومفيش إنترنت.
   ============================================================ */

var SX = { days: 30 };

var SX_CONF = {
  enabled: true,
  screens: ['peak', 'avg', 'top', 'shift'],
  terms: { title: 'تقارير الكافيه', peak: 'ساعات الذروة', avg: 'متوسط الفاتورة', top: 'الأكثر مبيعًا وهامشه', shift: 'ملخص وردية النهاردة' },
  features: [
    'ساعات الذروة: إيراد وعدد فواتير لكل ساعة في اليوم، وأعلى ساعة بفلوسها',
    'متوسط الفاتورة: متوسط قيمة الطلب وأعلى فاتورة وإجمالي البيع',
    'الأكثر مبيعًا: أعلى ١٠ أصناف بالكمية وبهامش ربح كل صنف',
    'ملخص الوردية: كاش وآجل وعدد فواتير النهاردة'
  ]
};
function sxCfg() {
  var d = (typeof D === 'function' ? D() : {}) || {};
  return d.sx || SX_CONF;
}
function sxOn() { return !!sxCfg().enabled; }
function sxT(k, def) { var c = sxCfg().terms || {}; return c[k] || def; }

function sxSales() {
  var db = (typeof DB !== 'undefined' ? DB : {}) || {};
  var list = Array.isArray(db.sales) ? db.sales : [];
  var from = new Date(); from.setDate(from.getDate() - SX.days);
  var lim = from.toISOString().slice(0, 10);
  return list.filter(function (s) { return s && String(s.date || '') >= lim; });
}
function sxHour(s) {
  var at = s.at || '';
  var m = /T(\d{2}):/.exec(at);
  if (m) return Number(m[1]);
  return -1;
}
function sxMoney(n) { return (typeof groupNum === 'function' ? groupNum(Math.round(n)) : String(Math.round(n))); }

/* ١) ساعات الذروة */
function sxPeak() {
  var rows = sxSales(), by = {}, i, h;
  for (i = 0; i < rows.length; i++) {
    h = sxHour(rows[i]);
    if (h < 0) continue;
    by[h] = by[h] || { n: 0, v: 0 };
    by[h].n++; by[h].v += Number(rows[i].total) || 0;
  }
  var keys = Object.keys(by).map(Number).sort(function (a, b) { return a - b; });
  if (!keys.length) return { empty: true };
  var top = keys.slice().sort(function (a, b) { return by[b].v - by[a].v; })[0];
  var max = Math.max.apply(null, keys.map(function (k) { return by[k].v; })) || 1;
  return { keys: keys, by: by, top: top, max: max };
}
function viewSxPeak() {
  var p = sxPeak();
  var head = '<div class="sec-head"><h2>' + esc(sxT('peak', 'ساعات الذروة')) + '</h2><span class="hint">آخر ' + arNum(SX.days) + ' يوم</span></div>';
  if (p.empty) return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">مفيش فواتير في الفترة دي.</div></div></div>';
  var bars = p.keys.map(function (k) {
    var w = Math.round((p.by[k].v / p.max) * 100);
    var hi = k === p.top ? ' style="font-weight:800"' : '';
    return '<div class="kv"' + hi + '><span class="k" style="flex:1">' + arNum(k) + ':00 — ' + arNum(k + 1) + ':00</span>' +
      '<span class="v">' + sxMoney(p.by[k].v) + ' ج.م · ' + arNum(p.by[k].n) + ' فاتورة</span></div>' +
      '<div style="height:6px;background:#eee;border-radius:4px;margin:2px 0 8px"><div style="height:6px;width:' + w + '%;background:var(--brand);border-radius:4px"></div></div>';
  }).join('');
  return '<div class="sec">' + head + '<div class="card">' + bars +
    '<div class="kv" style="border:0"><span class="k">أعلى ساعة</span><span class="v">' + arNum(p.top) + ':00 · ' + sxMoney(p.by[p.top].v) + ' ج.م</span></div></div></div>';
}

/* ٢) متوسط الفاتورة */
function sxAvg() {
  var rows = sxSales(), n = rows.length, sum = 0, top = 0, i, v;
  for (i = 0; i < n; i++) { v = Number(rows[i].total) || 0; sum += v; if (v > top) top = v; }
  return { n: n, avg: n ? sum / n : 0, top: top, sum: sum };
}
function viewSxAvg() {
  var a = sxAvg();
  return '<div class="sec"><div class="sec-head"><h2>' + esc(sxT('avg', 'متوسط الفاتورة')) + '</h2><span class="hint">آخر ' + arNum(SX.days) + ' يوم</span></div>' +
    '<div class="card">' +
    '<div class="kv"><span class="k">عدد الفواتير</span><span class="v">' + arNum(a.n) + '</span></div>' +
    '<div class="kv"><span class="k">إجمالي البيع</span><span class="v">' + sxMoney(a.sum) + ' ج.م</span></div>' +
    '<div class="kv"><span class="k">متوسط الفاتورة</span><span class="v">' + sxMoney(a.avg) + ' ج.م</span></div>' +
    '<div class="kv" style="border:0"><span class="k">أعلى فاتورة</span><span class="v">' + sxMoney(a.top) + ' ج.م</span></div>' +
    '</div></div>';
}

/* ٣) الأكثر مبيعًا + هامش */
function sxTop() {
  var rows = sxSales(), by = {}, i, s, k;
  for (i = 0; i < rows.length; i++) {
    s = rows[i]; k = s.recName || s.recId || '—';
    by[k] = by[k] || { qty: 0, v: 0, profit: 0 };
    by[k].qty += Number(s.qty) || 0;
    by[k].v += Number(s.total) || 0;
    by[k].profit += (Number(s.price) - Number(s.cost)) * (Number(s.qty) || 0);
  }
  var arr = Object.keys(by).map(function (n) { return { name: n, qty: by[n].qty, v: by[n].v, profit: by[n].profit }; });
  arr.sort(function (a, b) { return b.qty - a.qty; });
  return arr.slice(0, 10);
}
function viewSxTop() {
  var list = sxTop();
  var head = '<div class="sec-head"><h2>' + esc(sxT('top', 'الأكثر مبيعًا وهامشه')) + '</h2><span class="hint">آخر ' + arNum(SX.days) + ' يوم</span></div>';
  if (!list.length) return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">مفيش مبيعات في الفترة دي.</div></div></div>';
  return '<div class="sec">' + head + '<div class="card">' + list.map(function (x, i) {
    var pct = x.v ? Math.round((x.profit / x.v) * 100) : 0;
    return '<div class="kv"><span class="k" style="flex:1">' + arNum(i + 1) + '. ' + esc(x.name) + '</span>' +
      '<span class="v">' + arNum(x.qty) + ' · ' + sxMoney(x.v) + ' ج.م · هامش ' + arNum(pct) + '%</span></div>';
  }).join('') + '</div></div>';
}

/* ٤) ملخص الوردية */
function viewSxShift() {
  var db = (typeof DB !== 'undefined' ? DB : {}) || {};
  var list = Array.isArray(db.sales) ? db.sales : [];
  var today = (typeof todayISO === 'function' ? todayISO() : new Date().toISOString().slice(0, 10));
  var cash = 0, credit = 0, n = 0, i, s;
  for (i = 0; i < list.length; i++) {
    s = list[i]; if (String(s.date) !== today) continue;
    n++;
    if (s.pay === 'credit') credit += Number(s.total) || 0; else cash += Number(s.total) || 0;
  }
  return '<div class="sec"><div class="sec-head"><h2>' + esc(sxT('shift', 'ملخص وردية النهاردة')) + '</h2><span class="hint">' + today + '</span></div>' +
    '<div class="card">' +
    '<div class="kv"><span class="k">عدد الفواتير</span><span class="v">' + arNum(n) + '</span></div>' +
    '<div class="kv"><span class="k">كاش</span><span class="v">' + sxMoney(cash) + ' ج.م</span></div>' +
    '<div class="kv" style="border:0"><span class="k">آجل</span><span class="v">' + sxMoney(credit) + ' ج.م</span></div>' +
    '</div></div>';
}

/* الشاشة الرئيسية للتاب */
function viewSx() {
  var c = sxCfg();
  var parts = [];
  var map = { peak: viewSxPeak, avg: viewSxAvg, top: viewSxTop, shift: viewSxShift };
  (c.screens || ['peak', 'avg', 'top', 'shift']).forEach(function (k) { if (map[k]) parts.push(map[k]()); });
  return '<div class="sec"><div class="sec-head"><h2>' + esc(sxT('title', 'تقارير ' + ((typeof D === 'function' && D().name) || ''))) + '</h2>' +
    '<span class="hint">من فواتير التطبيق</span></div>' +
    '<div class="btn-row mt8"><button class="btn" data-a="sx-refresh" type="button">تحديث الأرقام</button></div></div>' + parts.join('');
}

/* وصف للمميزات في صفحة التطبيق */
function sxAbout() {
  var f = sxCfg().features || [];
  if (!f.length) return '';
  return '<div class="sec"><div class="sec-head"><h2>الجديد في التحديث</h2><span class="hint">مزايا شغالة على الجهاز</span></div>' +
    '<div class="card">' + f.map(function (x) { return '<div class="kv"><span class="k" style="flex:1">' + esc(x) + '</span><span class="v">✓</span></div>'; }).join('') + '</div></div>';
}
