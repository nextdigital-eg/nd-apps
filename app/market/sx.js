/* ============================================================
   sx.js — تقارير الماركت (بقالة/سوبرماركت)
   ١) قرب انتهاء الصلاحية: أصناف عليها تاريخ، مرتبة بالأقرب.
   ٢) أصناف واقفة: عليها مخزون ومباعتش في ٣٠ يوم — فلوس نايمة على الرف.
   ٣) نواقص وطلبية: كل صنف وصل الحد الأدنى + كمية الطلب المقترحة وتكلفتها.
   ٤) هامش الصنف: أعلى ١٠ أصناف بالهامش (سعر − تكلفة) وبنسبته.
   كل الحسابات من بيانات التطبيق نفسه — مفيش سيرفر ومفيش إنترنت.
   ============================================================ */

var SX = { days: 30 };

var SX_CONF = {
  enabled: true,
  screens: ['exp', 'dead', 'low', 'margin', 'stockval', 'avg', 'pay', 'week', 'toprev', 'weak'],
  terms: {
    title: 'تقارير الماركت',
    exp: 'قرب انتهاء الصلاحية',
    dead: 'أصناف واقفة',
    low: 'نواقص وطلبية',
    margin: 'هامش الصنف',
    stockval: 'فلوس المخزون',
    avg: 'متوسط الفاتورة',
    pay: 'كاش مقابل آجل',
    week: 'أعلى يوم في الأسبوع',
    toprev: 'أعلى أصناف بالإيراد',
    weak: 'أصناف هامشها ضعيف'
  },
  features: [
    'قرب انتهاء الصلاحية: كل صنف عليه تاريخ، مرتب بالأقرب، وبكام في المخزون',
    'أصناف واقفة: عليها مخزون ومباعتش في ٣٠ يوم — فلوس نايمة على الرف',
    'نواقص وطلبية: الأصناف اللي وصلت الحد الأدنى + كمية الطلب المقترحة وتكلفتها',
    'هامش الصنف: أعلى ١٠ أصناف بالهامش (سعر − تكلفة) وبنسبته',
    'فلوس المخزون: قيمة البضاعة بالتكلفة وبسعر البيع والربح المتوقع',
    'متوسط الفاتورة: متوسط قيمة الفاتورة ومتوسط عدد الأصناف فيها',
    'كاش مقابل آجل: كام من البيع كاش وكام آجل ونسبته',
    'أعلى يوم في الأسبوع: الإيراد وعدد الفواتير لكل يوم',
    'أعلى أصناف بالإيراد: الأصناف اللي بتجيب فلوس فعلًا مش بالهامش',
    'أصناف هامشها ضعيف: هامش أقل من ١٥٪ وقيمة اللي واقف منها في المخزون'
  ]
};

function sxCfg() { var d = (typeof D === 'function' ? D() : {}) || {}; return d.sx || SX_CONF; }
function sxOn() { return !!sxCfg().enabled; }
function sxT(k, def) { var c = sxCfg().terms || {}; return c[k] || def; }
function sxMoney(n) { return (typeof groupNum === 'function' ? groupNum(Math.round(n)) : String(Math.round(n))); }
function sxRecs() {
  if (typeof recs === 'function') { try { return recs() || []; } catch (e) {} }
  var db = (typeof DB !== 'undefined' ? DB : {}) || {};
  return (db.data && db.data.items) || [];
}
function sxDaysTo(iso) {
  if (!iso) return null;
  var d = new Date(iso + 'T00:00:00');
  if (isNaN(d)) return null;
  return Math.round((d - new Date(new Date().toISOString().slice(0, 10) + 'T00:00:00')) / 86400000);
}
function sxSoldQty(recId, days) {
  var db = (typeof DB !== 'undefined' ? DB : {}) || {};
  var list = Array.isArray(db.sales) ? db.sales : [];
  var from = new Date(); from.setDate(from.getDate() - days);
  var lim = from.toISOString().slice(0, 10), q = 0;
  for (var i = 0; i < list.length; i++) {
    if (list[i].recId === recId && String(list[i].date) >= lim) q += Number(list[i].qty) || 0;
  }
  return q;
}

/* ١) قرب انتهاء الصلاحية */
function viewSxExp() {
  var rows = sxRecs().filter(function (r) { return r.exp; });
  var list = rows.map(function (r) { return { name: r.name || '', d: sxDaysTo(r.exp), qty: Number(r.qty) || 0, exp: r.exp }; })
    .filter(function (x) { return x.d !== null && x.d <= 45; })
    .sort(function (a, b) { return a.d - b.d; });
  var head = '<div class="sec-head"><h2>' + esc(sxT('exp', 'قرب انتهاء الصلاحية')) + '</h2><span class="hint">أقرب ٤٥ يوم</span></div>';
  if (!list.length) return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">مفيش صنف قرب ينتهي.</div></div></div>';
  return '<div class="sec">' + head + '<div class="card">' + list.slice(0, 12).map(function (x) {
    var tag = x.d < 0 ? 'منتهي' : (x.d === 0 ? 'ينتهي النهاردة' : 'باقي ' + arNum(x.d) + ' يوم');
    return '<div class="kv"><span class="k" style="flex:1">' + esc(x.name) + ' · ' + arNum(x.qty) + ' في المخزون</span><span class="v">' + tag + '</span></div>';
  }).join('') + '</div></div>';
}

/* ٢) أصناف واقفة */
function viewSxDead() {
  var rows = sxRecs().filter(function (r) { return (Number(r.qty) || 0) > 0; });
  var list = rows.map(function (r) { return { name: r.name || '', qty: Number(r.qty) || 0, sold: sxSoldQty(r.id, SX.days) }; })
    .filter(function (x) { return x.sold === 0; })
    .sort(function (a, b) { return b.qty - a.qty; });
  var head = '<div class="sec-head"><h2>' + esc(sxT('dead', 'أصناف واقفة')) + '</h2><span class="hint">مباعتش في ' + arNum(SX.days) + ' يوم</span></div>';
  if (!list.length) return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">كل الأصناف اتحركت في الفترة دي.</div></div></div>';
  return '<div class="sec">' + head + '<div class="card">' + list.slice(0, 12).map(function (x) {
    return '<div class="kv"><span class="k" style="flex:1">' + esc(x.name) + '</span><span class="v">' + arNum(x.qty) + ' في المخزون · ٠ مبيع</span></div>';
  }).join('') + '<div class="kv" style="border:0"><span class="k">إجمالي الأصناف الواقفة</span><span class="v">' + arNum(list.length) + '</span></div></div></div>';
}

/* ٣) نواقص وطلبية */
function viewSxLow() {
  var rows = sxRecs();
  var list = rows.filter(function (r) {
    var q = Number(r.qty) || 0, m = Number(r.min) || 0;
    return m > 0 && q <= m;
  }).map(function (r) {
    var q = Number(r.qty) || 0, m = Number(r.min) || 0, want = Math.max(m * 2 - q, m);
    return { name: r.name || '', qty: q, min: m, want: want, cost: want * (Number(r.cost) || 0) };
  });
  var head = '<div class="sec-head"><h2>' + esc(sxT('low', 'نواقص وطلبية')) + '</h2><span class="hint">' + arNum(list.length) + ' صنف</span></div>';
  if (!list.length) return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">مفيش نواقص — كله فوق الحد الأدنى.</div></div></div>';
  var total = list.reduce(function (s, x) { return s + x.cost; }, 0);
  return '<div class="sec">' + head + '<div class="card">' + list.slice(0, 12).map(function (x) {
    return '<div class="kv"><span class="k" style="flex:1">' + esc(x.name) + '</span><span class="v">اطلب ' + arNum(x.want) + ' · ' + sxMoney(x.cost) + ' ج.م</span></div>';
  }).join('') + '<div class="kv" style="border:0"><span class="k">تكلفة الطلبية كلها</span><span class="v">' + sxMoney(total) + ' ج.م</span></div></div></div>';
}

/* ٤) هامش الصنف */
function viewSxMargin() {
  var rows = sxRecs().filter(function (r) { return (Number(r.price) || 0) > 0; });
  var list = rows.map(function (r) {
    var p = Number(r.price) || 0, c = Number(r.cost) || 0;
    return { name: r.name || '', p: p, m: p - c, pct: p ? Math.round(((p - c) / p) * 100) : 0 };
  }).sort(function (a, b) { return b.pct - a.pct; });
  var head = '<div class="sec-head"><h2>' + esc(sxT('margin', 'هامش الصنف')) + '</h2><span class="hint">أعلى ١٠</span></div>';
  if (!list.length) return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">مفيش أسعار مسجلة.</div></div></div>';
  return '<div class="sec">' + head + '<div class="card">' + list.slice(0, 10).map(function (x) {
    return '<div class="kv"><span class="k" style="flex:1">' + esc(x.name) + '</span><span class="v">' + arNum(x.pct) + '% · ' + sxMoney(x.m) + ' ج.م</span></div>';
  }).join('') + '</div></div>';
}


/* ---------- عدّاد موحّد (نفس .stat في كل التطبيقات) ---------- */
function sxStat(k, v) { return '<div class="stat"><div class="k">' + esc(k) + '</div><div class="v mono">' + v + '</div></div>'; }
function sxStats(arr) { return '<div class="stat-grid">' + arr.map(function (x) { return sxStat(x[0], x[1]); }).join('') + '</div>'; }

function sxSales(days) {
  var db = (typeof DB !== 'undefined' ? DB : {}) || {};
  var list = Array.isArray(db.sales) ? db.sales : [];
  var d = days || 30;
  var from = new Date(); from.setDate(from.getDate() - d);
  var lim = from.toISOString().slice(0, 10);
  return list.filter(function (s) { return s && String(s.date || '') >= lim; });
}

/* ٥) فلوس المخزون */
function viewSxStockValue() {
  var rs = sxRecs(), cost = 0, sell = 0, n = 0, i, q, c, p;
  for (i = 0; i < rs.length; i++) {
    q = Number(rs[i].qty) || 0;
    if (!q) continue;
    n++;
    c = Number(rs[i].cost) || 0; p = Number(rs[i].price) || 0;
    cost += c * q; sell += p * q;
  }
  var head = '<div class="sec-head"><h2>' + esc(sxT('stockval', 'فلوس المخزون')) + '</h2><span class="hint">' + arNum(n) + ' صنف عليه كمية</span></div>';
  if (!n) return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">مفيش كميات في المخزون.</div></div></div>';
  return '<div class="sec">' + head + sxStats([
    ['قيمة المخزون بالتكلفة', sxMoney(cost) + ' ج.م'],
    ['قيمته بسعر البيع', sxMoney(sell) + ' ج.م'],
    ['الربح المتوقع لو اتباع', sxMoney(sell - cost) + ' ج.م'],
    ['أصناف عليها كمية', arNum(n)]
  ]) + '</div>';
}

/* ٦) متوسط الفاتورة */
function viewSxAvg() {
  var rows = sxSales(30), n = rows.length, sum = 0, items = 0, top = 0, i, v, q;
  for (i = 0; i < n; i++) {
    v = Number(rows[i].total) || 0; q = Number(rows[i].qty) || 0;
    sum += v; items += q; if (v > top) top = v;
  }
  var head = '<div class="sec-head"><h2>' + esc(sxT('avg', 'متوسط الفاتورة')) + '</h2><span class="hint">آخر ٣٠ يوم</span></div>';
  if (!n) return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">مفيش فواتير في الفترة دي.</div></div></div>';
  return '<div class="sec">' + head + sxStats([
    ['متوسط الفاتورة', sxMoney(sum / n) + ' ج.م'],
    ['أعلى فاتورة', sxMoney(top) + ' ج.م'],
    ['عدد الفواتير', arNum(n)],
    ['متوسط الأصناف في الفاتورة', arNum(Math.round((items / n) * 10) / 10)]
  ]) + '</div>';
}

/* ٧) كاش مقابل آجل */
function viewSxPay() {
  var rows = sxSales(30), cash = 0, credit = 0, nc = 0, ncr = 0, i, v;
  for (i = 0; i < rows.length; i++) {
    v = Number(rows[i].total) || 0;
    if (rows[i].pay === 'credit') { credit += v; ncr++; } else { cash += v; nc++; }
  }
  var tot = cash + credit;
  var head = '<div class="sec-head"><h2>' + esc(sxT('pay', 'كاش مقابل آجل')) + '</h2><span class="hint">آخر ٣٠ يوم</span></div>';
  if (!tot) return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">مفيش مبيعات في الفترة دي.</div></div></div>';
  return '<div class="sec">' + head + sxStats([
    ['كاش', sxMoney(cash) + ' ج.م'],
    ['آجل', sxMoney(credit) + ' ج.م'],
    ['نسبة الآجل', arNum(Math.round((credit / tot) * 100)) + '%'],
    ['فواتير كاش / آجل', arNum(nc) + ' / ' + arNum(ncr)]
  ]) + '</div>';
}

/* ٨) أعلى يوم في الأسبوع */
var SX_DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
function viewSxWeek() {
  var rows = sxSales(30), by = [0, 0, 0, 0, 0, 0, 0], cnt = [0, 0, 0, 0, 0, 0, 0], i, d, v;
  for (i = 0; i < rows.length; i++) {
    d = new Date(String(rows[i].date || '') + 'T00:00:00');
    if (isNaN(d.getTime())) continue;
    v = Number(rows[i].total) || 0;
    by[d.getDay()] += v; cnt[d.getDay()]++;
  }
  var top = 0, sum = 0;
  for (i = 0; i < 7; i++) { sum += by[i]; if (by[i] > by[top]) top = i; }
  var head = '<div class="sec-head"><h2>' + esc(sxT('week', 'أعلى يوم في الأسبوع')) + '</h2><span class="hint">آخر ٣٠ يوم</span></div>';
  if (!sum) return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">مفيش مبيعات في الفترة دي.</div></div></div>';
  var max = Math.max.apply(null, by) || 1;
  var bars = by.map(function (v, i2) {
    var pc = Math.round((v / max) * 100);
    return '<div class="kv"' + (i2 === top ? ' style="font-weight:800"' : '') + '><span class="k" style="flex:1">' + SX_DAYS[i2] + '</span>' +
      '<span class="v">' + sxMoney(v) + ' ج.م · ' + arNum(cnt[i2]) + ' فاتورة</span></div>' +
      '<div style="height:6px;background:#eee;border-radius:4px;margin:2px 0 8px"><div style="height:6px;width:' + pc + '%;background:var(--brand);border-radius:4px"></div></div>';
  }).join('');
  return '<div class="sec">' + head + '<div class="card">' + bars +
    '<div class="kv" style="border:0"><span class="k">أعلى يوم</span><span class="v">' + SX_DAYS[top] + ' · ' + sxMoney(by[top]) + ' ج.م</span></div></div></div>';
}

/* ٩) أعلى أصناف بالإيراد */
function viewSxTopRev() {
  var rows = sxSales(30), by = {}, i, k, r;
  for (i = 0; i < rows.length; i++) {
    r = rows[i];
    k = String(r.recName || r.name || '').trim() || ('#' + (r.recId || ''));
    by[k] = by[k] || { n: k, q: 0, v: 0 };
    by[k].q += Number(r.qty) || 0;
    by[k].v += Number(r.total) || 0;
  }
  var list = Object.keys(by).map(function (x) { return by[x]; }).sort(function (a, b) { return b.v - a.v; }).slice(0, 10);
  var head = '<div class="sec-head"><h2>' + esc(sxT('toprev', 'أعلى أصناف بالإيراد')) + '</h2><span class="hint">آخر ٣٠ يوم</span></div>';
  if (!list.length) return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">مفيش مبيعات في الفترة دي.</div></div></div>';
  var max = list[0].v || 1;
  return '<div class="sec">' + head + '<div class="card">' + list.map(function (x) {
    var pc = Math.max(2, Math.round((x.v / max) * 100));
    return '<div class="kv"><span class="k" style="flex:1">' + esc(x.n) + '</span><span class="v">' + sxMoney(x.v) + ' ج.م · ' + arNum(x.q) + ' وحدة</span></div>' +
      '<div style="height:6px;background:#eee;border-radius:4px;margin:2px 0 8px"><div style="height:6px;width:' + pc + '%;background:var(--brand);border-radius:4px"></div></div>';
  }).join('') + '</div></div>';
}

/* ١٠) أصناف هامشها ضعيف */
function viewSxWeak() {
  var rs = sxRecs(), list = [], i, p, c, q;
  for (i = 0; i < rs.length; i++) {
    p = Number(rs[i].price) || 0; c = Number(rs[i].cost) || 0; q = Number(rs[i].qty) || 0;
    if (!p) continue;
    var pct = Math.round(((p - c) / p) * 100);
    if (pct < 15) list.push({ name: rs[i].name || '', pct: pct, val: c * q, q: q });
  }
  list.sort(function (a, b) { return a.pct - b.pct; });
  var val = list.reduce(function (a, b) { return a + b.val; }, 0);
  var head = '<div class="sec-head"><h2>' + esc(sxT('weak', 'أصناف هامشها ضعيف')) + '</h2><span class="hint">هامش أقل من ١٥٪</span></div>';
  if (!list.length) return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">تمام — كل الأصناف هامشها ١٥٪ أو أكتر.</div></div></div>';
  return '<div class="sec">' + head + sxStats([
    ['عدد الأصناف', arNum(list.length)],
    ['فلوس واقفة فيها بالتكلفة', sxMoney(val) + ' ج.م']
  ]) + '<div class="card">' + list.map(function (x) {
    return '<div class="kv"><span class="k" style="flex:1">' + esc(x.name) + '</span><span class="v">هامش ' + arNum(x.pct) + '% · متاح ' + arNum(x.q) + '</span></div>';
  }).join('') + '</div></div>';
}

function viewSx() {
  var c = sxCfg(), parts = [];
  var map = { exp: viewSxExp, dead: viewSxDead, low: viewSxLow, margin: viewSxMargin,
    stockval: viewSxStockValue, avg: viewSxAvg, pay: viewSxPay, week: viewSxWeek, toprev: viewSxTopRev, weak: viewSxWeak };
  (c.screens || ['exp', 'dead', 'low', 'margin', 'stockval', 'avg', 'pay', 'week', 'toprev', 'weak']).forEach(function (k) { if (map[k]) parts.push(map[k]()); });
  return '<div class="sec"><div class="sec-head"><h2>' + esc(sxT('title', 'تقارير الماركت')) + '</h2>' +
    '<span class="hint">من أصناف التطبيق</span></div>' +
    '<div class="btn-row mt8"><button class="btn" data-a="sx-refresh" type="button">تحديث الأرقام</button></div></div>' + parts.join('');
}

function sxAbout() {
  var f = sxCfg().features || [];
  if (!f.length) return '';
  return '<div class="sec"><div class="sec-head"><h2>الجديد في التحديث</h2><span class="hint">مزايا شغالة على الجهاز</span></div>' +
    '<div class="card">' + f.map(function (x) { return '<div class="kv"><span class="k" style="flex:1">' + esc(x) + '</span><span class="v">✓</span></div>'; }).join('') + '</div></div>';
}
