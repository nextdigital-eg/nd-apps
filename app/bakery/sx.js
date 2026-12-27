/* ============================================================
   sx.js — تقارير المخبز (محسوبة من بيانات التطبيق نفسه)
   أوامر إنتاج وخامات وهالك وبيع — كل رقم من بيانات الفرن.
   ============================================================ */

var SX = { days: 30 };
var SX_CONF = {
  enabled: true,
  screens: ['stock', 'low', 'profit', 'toprev', 'avg', 'pay', 'week', 'margin', 'runs', 'raw'],
  terms: {
  'title': 'تقارير المخبز',
  'stock': 'فلوس المخزون',
  'low': 'نواقص وطلبية',
  'profit': 'أعلى أصناف بالربح',
  'toprev': 'أعلى أصناف بالإيراد',
  'avg': 'متوسط الفاتورة',
  'pay': 'كاش مقابل آجل',
  'week': 'أعلى يوم في الأسبوع',
  'margin': 'هامش الصنف',
  'runs': 'أوامر الإنتاج',
  'raw': 'الخامات والهالك'
},
  features: [
  'فلوس المخزون',
  'نواقص وطلبية',
  'أعلى أصناف بالربح وبالإيراد',
  'متوسط الفاتورة وكاش/آجل',
  'أعلى يوم في الأسبوع',
  'هامش الصنف',
  'أوامر الإنتاج: خلص وشغال وكميات',
  'الخامات تحت الحد والهالك'
]
};

function sxCfg() { var d = (typeof D === 'function' ? D() : {}) || {}; return d.sx || SX_CONF; }
function sxOn() { return !!sxCfg().enabled; }
function sxT(k, def) { var c = sxCfg().terms || {}; return c[k] || def; }
function sxE(x) { return (typeof esc === 'function' ? esc(String(x == null ? '' : x)) : String(x == null ? '' : x)); }
function sxM(n) { return (typeof groupNum === 'function' ? groupNum(Math.round(n || 0)) : String(Math.round(n || 0))); }
function sxA(n) { return (typeof arNum === 'function' ? arNum(n) : String(n)); }
function sxStat(k, v) { return '<div class="stat"><div class="k">' + sxE(k) + '</div><div class="v mono">' + v + '</div></div>'; }
function sxStats(arr) { return '<div class="stat-grid">' + arr.map(function (x) { return sxStat(x[0], x[1]); }).join('') + '</div>'; }
function sxHead(k, def, hint) {
  return '<div class="sec-head"><h2>' + sxE(sxT(k, def)) + '</h2>' + (hint ? '<span class="hint">' + sxE(hint) + '</span>' : '') + '</div>';
}
function sxItems() { try { return (typeof recs === 'function' ? recs() : []) || []; } catch (e) { return []; } }
function sxMod(k) { try { return (typeof mrecs === 'function' ? mrecs(k) : []) || []; } catch (e) { return []; } }
function sxSales(days) {
  var db = (typeof DB !== 'undefined' ? DB : {}) || {};
  var list = Array.isArray(db.sales) ? db.sales : [];
  var d = days || SX.days;
  var from = new Date(); from.setDate(from.getDate() - d);
  var lim = from.toISOString().slice(0, 10);
  return list.filter(function (s) { return s && String(s.date || '') >= lim; });
}
function sxEmpty(head, msg) { return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">' + sxE(msg) + '</div></div></div>'; }
var SX_DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

/* ١) فلوس المخزون */
function viewSxStock() {
  var rs = sxItems(), cost = 0, sell = 0, n = 0, i, q;
  for (i = 0; i < rs.length; i++) {
    q = Number(rs[i].qty) || 0; if (!q) continue;
    n++; cost += (Number(rs[i].cost) || 0) * q; sell += (Number(rs[i].price) || 0) * q;
  }
  var head = sxHead('stock', 'فلوس المخزون', sxA(n) + ' صنف عليه كمية');
  if (!n) return sxEmpty(head, 'مفيش كميات في المخزون.');
  return '<div class="sec">' + head + sxStats([
    ['قيمة المخزون بالتكلفة', sxM(cost) + ' ج.م'],
    ['قيمته بسعر البيع', sxM(sell) + ' ج.م'],
    ['الربح المتوقع', sxM(sell - cost) + ' ج.م'],
    ['أصناف عليها كمية', sxA(n)]
  ]) + '</div>';
}

/* ٢) نواقص وطلبية */
function viewSxLow() {
  var rs = sxItems(), list = [], i, q, mn;
  for (i = 0; i < rs.length; i++) {
    q = Number(rs[i].qty) || 0; mn = Number(rs[i].min) || 0;
    if (!mn || q > mn) continue;
    var need = Math.max(mn * 2 - q, mn - q);
    list.push({ name: rs[i].name || '', q: q, mn: mn, need: need, cost: need * (Number(rs[i].cost) || 0) });
  }
  list.sort(function (a, b) { return a.q - b.q; });
  var tot = list.reduce(function (a, b) { return a + b.cost; }, 0);
  var head = sxHead('low', 'نواقص وطلبية', sxA(list.length) + ' صنف');
  if (!list.length) return sxEmpty(head, 'تمام — مفيش صنف تحت الحد الأدنى.');
  return '<div class="sec">' + head + sxStats([['أصناف ناقصة', sxA(list.length)], ['تكلفة الطلبية المقترحة', sxM(tot) + ' ج.م']]) +
    '<div class="card">' + list.slice(0, 15).map(function (x) {
      return '<div class="kv"><span class="k" style="flex:1">' + sxE(x.name) + '</span><span class="v">متاح ' + sxA(x.q) + ' · الحد ' + sxA(x.mn) + ' · اطلب ' + sxA(x.need) + '</span></div>';
    }).join('') + '</div></div>';
}

/* ٣) أعلى أصناف بالربح */
function sxByItem() {
  var rows = sxSales(), by = {}, i, k, r;
  for (i = 0; i < rows.length; i++) {
    r = rows[i];
    k = String(r.recName || r.name || '').trim() || ('#' + (r.recId || ''));
    by[k] = by[k] || { n: k, q: 0, v: 0, c: 0 };
    by[k].q += Number(r.qty) || 0;
    by[k].v += Number(r.total) || 0;
    by[k].c += (Number(r.cost) || 0) * (Number(r.qty) || 0);
  }
  return Object.keys(by).map(function (x) { var o = by[x]; o.p = o.v - o.c; return o; });
}
function viewSxProfit() {
  var list = sxByItem().filter(function (x) { return x.q > 0; }).sort(function (a, b) { return b.p - a.p; }).slice(0, 10);
  var head = sxHead('profit', 'أعلى أصناف بالربح', 'آخر ' + sxA(SX.days) + ' يوم');
  if (!list.length) return sxEmpty(head, 'مفيش مبيعات في الفترة دي.');
  var max = list[0].p || 1;
  return '<div class="sec">' + head + '<div class="card">' + list.map(function (x) {
    var pc = Math.max(2, Math.round((x.p / max) * 100));
    return '<div class="kv"><span class="k" style="flex:1">' + sxE(x.n) + '</span><span class="v">' + sxM(x.p) + ' ج.م · ' + sxA(x.q) + '</span></div>' +
      '<div style="height:6px;background:#eee;border-radius:4px;margin:2px 0 8px"><div style="height:6px;width:' + pc + '%;background:var(--brand);border-radius:4px"></div></div>';
  }).join('') + '</div></div>';
}

/* ٤) أعلى أصناف بالإيراد */
function viewSxTopRev() {
  var list = sxByItem().sort(function (a, b) { return b.v - a.v; }).slice(0, 10);
  var head = sxHead('toprev', 'أعلى أصناف بالإيراد', 'آخر ' + sxA(SX.days) + ' يوم');
  if (!list.length) return sxEmpty(head, 'مفيش مبيعات في الفترة دي.');
  var max = list[0].v || 1;
  return '<div class="sec">' + head + '<div class="card">' + list.map(function (x) {
    var pc = Math.max(2, Math.round((x.v / max) * 100));
    return '<div class="kv"><span class="k" style="flex:1">' + sxE(x.n) + '</span><span class="v">' + sxM(x.v) + ' ج.م · ' + sxA(x.q) + '</span></div>' +
      '<div style="height:6px;background:#eee;border-radius:4px;margin:2px 0 8px"><div style="height:6px;width:' + pc + '%;background:var(--brand);border-radius:4px"></div></div>';
  }).join('') + '</div></div>';
}

/* ٥) متوسط الفاتورة */
function viewSxAvg() {
  var rows = sxSales(), n = rows.length, sum = 0, items = 0, top = 0, i, v;
  for (i = 0; i < n; i++) { v = Number(rows[i].total) || 0; sum += v; items += Number(rows[i].qty) || 0; if (v > top) top = v; }
  var head = sxHead('avg', 'متوسط الفاتورة', 'آخر ' + sxA(SX.days) + ' يوم');
  if (!n) return sxEmpty(head, 'مفيش فواتير في الفترة دي.');
  return '<div class="sec">' + head + sxStats([
    ['متوسط الفاتورة', sxM(sum / n) + ' ج.م'],
    ['أعلى فاتورة', sxM(top) + ' ج.م'],
    ['عدد الفواتير', sxA(n)],
    ['متوسط الكمية في الفاتورة', sxA(Math.round((items / n) * 10) / 10)]
  ]) + '</div>';
}

/* ٦) كاش مقابل آجل */
function viewSxPay() {
  var rows = sxSales(), cash = 0, credit = 0, nc = 0, ncr = 0, i, v;
  for (i = 0; i < rows.length; i++) {
    v = Number(rows[i].total) || 0;
    if (rows[i].pay === 'credit') { credit += v; ncr++; } else { cash += v; nc++; }
  }
  var tot = cash + credit;
  var head = sxHead('pay', 'كاش مقابل آجل', 'آخر ' + sxA(SX.days) + ' يوم');
  if (!tot) return sxEmpty(head, 'مفيش مبيعات في الفترة دي.');
  return '<div class="sec">' + head + sxStats([
    ['كاش', sxM(cash) + ' ج.م'],
    ['آجل', sxM(credit) + ' ج.م'],
    ['نسبة الآجل', sxA(Math.round((credit / tot) * 100)) + '%'],
    ['فواتير كاش / آجل', sxA(nc) + ' / ' + sxA(ncr)]
  ]) + '</div>';
}

/* ٧) أعلى يوم في الأسبوع */
function viewSxWeek() {
  var rows = sxSales(), by = [0, 0, 0, 0, 0, 0, 0], cnt = [0, 0, 0, 0, 0, 0, 0], i, d, v, sum = 0;
  for (i = 0; i < rows.length; i++) {
    d = new Date(String(rows[i].date || '') + 'T00:00:00');
    if (isNaN(d.getTime())) continue;
    v = Number(rows[i].total) || 0; by[d.getDay()] += v; cnt[d.getDay()]++;
  }
  var top = 0; for (i = 0; i < 7; i++) { sum += by[i]; if (by[i] > by[top]) top = i; }
  var head = sxHead('week', 'أعلى يوم في الأسبوع', 'آخر ' + sxA(SX.days) + ' يوم');
  if (!sum) return sxEmpty(head, 'مفيش مبيعات في الفترة دي.');
  var max = Math.max.apply(null, by) || 1;
  return '<div class="sec">' + head + '<div class="card">' + by.map(function (v2, i2) {
    var pc = Math.round((v2 / max) * 100);
    return '<div class="kv"' + (i2 === top ? ' style="font-weight:800"' : '') + '><span class="k" style="flex:1">' + SX_DAYS[i2] + '</span><span class="v">' + sxM(v2) + ' ج.م · ' + sxA(cnt[i2]) + ' فاتورة</span></div>' +
      '<div style="height:6px;background:#eee;border-radius:4px;margin:2px 0 8px"><div style="height:6px;width:' + pc + '%;background:var(--brand);border-radius:4px"></div></div>';
  }).join('') + '<div class="kv" style="border:0"><span class="k">أعلى يوم</span><span class="v">' + SX_DAYS[top] + ' · ' + sxM(by[top]) + ' ج.م</span></div></div></div>';
}

/* ٨) هامش الصنف */
function viewSxMargin() {
  var rs = sxItems(), list = [], i, p, c;
  for (i = 0; i < rs.length; i++) {
    p = Number(rs[i].price) || 0; c = Number(rs[i].cost) || 0;
    if (!p) continue;
    list.push({ name: rs[i].name || '', p: p, m: p - c, pct: Math.round(((p - c) / p) * 100) });
  }
  list.sort(function (a, b) { return b.pct - a.pct; });
  var head = sxHead('margin', 'هامش الصنف', 'أعلى ١٠');
  if (!list.length) return sxEmpty(head, 'مفيش أسعار مسجلة.');
  return '<div class="sec">' + head + '<div class="card">' + list.slice(0, 10).map(function (x) {
    return '<div class="kv"><span class="k" style="flex:1">' + sxE(x.name) + '</span><span class="v">' + sxA(x.pct) + '% · ' + sxM(x.m) + ' ج.م</span></div>';
  }).join('') + '</div></div>';
}


/* ٩) أوامر الإنتاج */
function viewSxRuns() {
  var list = sxMod('runs'), done = 0, open = 0, q = 0, i, st;
  for (i = 0; i < list.length; i++) {
    st = String(list[i].status || '');
    if (/خلص|اتسلّم|تم|done/i.test(st)) done++; else open++;
    q += Number(list[i].qty) || 0;
  }
  var head = sxHead('runs', 'أوامر الإنتاج', sxA(list.length) + ' أمر');
  if (!list.length) return sxEmpty(head, 'مفيش أوامر إنتاج مسجلة.');
  return '<div class="sec">' + head + sxStats([['أوامر خلصت', sxA(done)], ['أوامر شغالة', sxA(open)], ['إجمالي الكمية', sxA(q)]]) +
    '<div class="card">' + list.slice(0, 10).map(function (r) {
      return '<div class="kv"><span class="k" style="flex:1">' + sxE(r.product || r.name || r.title || 'أمر') + '</span><span class="v">' + sxE(r.status || '—') + ' · ' + sxA(Number(r.qty) || 0) + '</span></div>';
    }).join('') + '</div></div>';
}
/* ١٠) الخامات والهالك */
function viewSxRaw() {
  var raw = sxMod('raw'), waste = sxMod('waste'), low = [], i, r, wv = 0;
  for (i = 0; i < raw.length; i++) {
    r = raw[i];
    if (Number(r.min) > 0 && (Number(r.qty) || 0) <= Number(r.min)) low.push(r);
  }
  for (i = 0; i < waste.length; i++) wv += Number(waste[i].cost || waste[i].value) || 0;
  var head = sxHead('raw', 'الخامات والهالك', sxA(raw.length) + ' خامة');
  if (!raw.length && !waste.length) return sxEmpty(head, 'مفيش خامات مسجلة.');
  return '<div class="sec">' + head + sxStats([['خامات تحت الحد', sxA(low.length)], ['قيمة الهالك', sxM(wv) + ' ج.م']]) +
    (low.length ? '<div class="card">' + low.slice(0, 10).map(function (r) {
      return '<div class="kv"><span class="k" style="flex:1">' + sxE(r.name || 'خامة') + '</span><span class="v">متاح ' + sxA(Number(r.qty) || 0) + ' · الحد ' + sxA(Number(r.min) || 0) + '</span></div>';
    }).join('') + '</div>' : '') + '</div>';
}

var SX_VIEWS = { stock: viewSxStock, low: viewSxLow, profit: viewSxProfit, toprev: viewSxTopRev,
  avg: viewSxAvg, pay: viewSxPay, week: viewSxWeek, margin: viewSxMargin, runs: viewSxRuns, raw: viewSxRaw };

function viewSx() {
  var c = sxCfg(), parts = [];
  (c.screens || []).forEach(function (k) { if (SX_VIEWS[k]) parts.push(SX_VIEWS[k]()); });
  return '<div class="sec"><div class="sec-head"><h2>' + sxE(sxT('title', 'تقارير')) + '</h2>' +
    '<span class="hint">من بيانات التطبيق</span></div>' +
    '<div class="btn-row mt8"><button class="btn" data-a="sx-refresh" type="button">تحديث الأرقام</button></div></div>' + parts.join('');
}
function sxAbout() {
  var f = sxCfg().features || [];
  if (!f.length) return '';
  return '<div class="sec"><div class="sec-head"><h2>الجديد في التحديث</h2><span class="hint">مزايا شغالة على الجهاز</span></div>' +
    '<div class="card">' + f.map(function (x) { return '<div class="kv"><span class="k" style="flex:1">' + sxE(x) + '</span><span class="v">✓</span></div>'; }).join('') + '</div></div>';
}
