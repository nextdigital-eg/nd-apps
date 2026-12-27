/* ============================================================
   sx.js — تقارير المطعم (خاصة بالمطاعم والصالة والطلبات)
   ١) هندسة المنيو: كل صنف بيتصنّف نجمة / حصان / لغز / كلب على الكمية والهامش.
   ٢) ميكس الطلبات: صالة / دليفري / تيك أواي — عدد وقيمة كل نوع.
   ٣) متوسط الفاتورة ومتوسط الفرد (بعدد كراسي الطاولات).
   ٤) أعلى يوم في الأسبوع: إيراد وعدد فواتير لكل يوم.
   ٥) أصناف خاسرة: سعر البيع أقل من التكلفة أو الهامش ضعيف — قايمة تصحيح.
   ٦) إشغال الطاولات: كل طاولة وعدد طلباتها، والطاولات اللي مش بتشتغل.
   كل الحسابات من بيانات التطبيق نفسه — مفيش سيرفر ومفيش إنترنت.
   ============================================================ */

var SX = { days: 30, weakMargin: 25 };

var SX_CONF = {
  enabled: true,
  screens: ['menu', 'mix', 'cover', 'week', 'loss', 'tables', 'stock', 'perorder', 'kitchen', 'profit'],
  terms: {
    title: 'تقارير المطعم',
    menu: 'هندسة المنيو (نجوم وخيول وألغاز وكلاب)',
    mix: 'ميكس الطلبات (صالة / دليفري / تيك أواي)',
    cover: 'متوسط الفاتورة ومتوسط الفرد',
    week: 'أعلى يوم في الأسبوع',
    loss: 'أصناف خاسرة أو هامشها ضعيف',
    tables: 'إشغال الطاولات',
    stock: 'أصناف تحت الحد الأدنى',
    perorder: 'حجم الطلب (عدد الأصناف)',
    kitchen: 'الطلبات المعلقة على المطبخ',
    profit: 'أعلى أصناف بالربح'
  },
  features: [
    'هندسة المنيو: كل صنف نجمة أو حصان أو لغز أو كلب حسب الكمية والهامش',
    'ميكس الطلبات: صالة ودليفري وتيك أواي — عدد وقيمة كل نوع',
    'متوسط الفاتورة ومتوسط الفرد على عدد كراسي الطاولات',
    'أعلى يوم في الأسبوع بالإيراد وعدد الفواتير',
    'أصناف خاسرة: سعرها أقل من التكلفة أو هامشها ضعيف',
    'إشغال الطاولات: كل طاولة وعدد طلباتها والطاولات القاعدة',
    'أصناف تحت الحد الأدنى: قايمة الشراء الجاهزة من المخزون',
    'حجم الطلب: متوسط عدد الأصناف في الطلب وأكبر طلب',
    'الطلبات المعلقة على المطبخ: كل طلب ومرحلته وإجماليه',
    'أعلى أصناف بالربح: ترتيب الأصناف بالجنيه اللي بتكسبه'
  ]
};

function sxCfg() {
  var d = (typeof D === 'function' ? D() : {}) || {};
  return d.sx || SX_CONF;
}
function sxOn() { return !!sxCfg().enabled; }
function sxT(k, def) { var c = sxCfg().terms || {}; return c[k] || def; }
function sxM(n) { return (typeof groupNum === 'function' ? groupNum(Math.round(n || 0)) : String(Math.round(n || 0))); }
function sxA(n) { return (typeof arNum === 'function' ? arNum(n) : String(n)); }
function sxE(s) { return (typeof esc === 'function' ? esc(String(s == null ? '' : s)) : String(s == null ? '' : s)); }

function sxSales() {
  var db = (typeof DB !== 'undefined' ? DB : {}) || {};
  var list = Array.isArray(db.sales) ? db.sales : [];
  var from = new Date(); from.setDate(from.getDate() - SX.days);
  var lim = from.toISOString().slice(0, 10);
  return list.filter(function (s) { return s && String(s.date || '') >= lim; });
}
function sxItems() {
  try { return (typeof recs === 'function' ? recs() : []) || []; } catch (e) { return []; }
}
function sxOrders() {
  try { return (typeof mrecs === 'function' ? mrecs('orders') : []) || []; } catch (e) { return []; }
}
function sxTables() {
  try { return (typeof mrecs === 'function' ? mrecs('tables') : []) || []; } catch (e) { return []; }
}

/* تجميع مبيعات الأصناف: كمية + إيراد + تكلفة */
function sxByItem() {
  var rows = sxSales(), items = sxItems(), by = {}, i, r, k, it;
  var byName = {};
  for (i = 0; i < items.length; i++) { byName[String(items[i].name || '').trim()] = items[i]; }
  for (i = 0; i < rows.length; i++) {
    r = rows[i];
    k = String(r.recName || r.name || '').trim() || ('#' + (r.recId || ''));
    by[k] = by[k] || { name: k, qty: 0, rev: 0, cost: 0 };
    by[k].qty += Number(r.qty) || 0;
    by[k].rev += Number(r.total) || 0;
    by[k].cost += (Number(r.cost) || 0) * (Number(r.qty) || 0);
  }
  var out = [];
  for (k in by) {
    if (!Object.prototype.hasOwnProperty.call(by, k)) continue;
    it = byName[k] || {};
    if (!by[k].cost && it.cost) by[k].cost = (Number(it.cost) || 0) * by[k].qty;
    by[k].price = Number(it.price) || (by[k].qty ? by[k].rev / by[k].qty : 0);
    by[k].profit = by[k].rev - by[k].cost;
    by[k].margin = by[k].rev ? (by[k].profit / by[k].rev) * 100 : 0;
    out.push(by[k]);
  }
  out.sort(function (a, b) { return b.rev - a.rev; });
  return out;
}

/* ١) هندسة المنيو */
function sxMenu() {
  var list = sxByItem().filter(function (x) { return x.qty > 0; });
  if (!list.length) return { empty: true };
  var qs = list.map(function (x) { return x.qty; }).slice().sort(function (a, b) { return a - b; });
  var ms = list.map(function (x) { return x.margin; }).slice().sort(function (a, b) { return a - b; });
  var qMid = qs[Math.floor(qs.length / 2)], mMid = ms[Math.floor(ms.length / 2)];
  var g = { star: [], horse: [], puzzle: [], dog: [] };
  list.forEach(function (x) {
    var hiQ = x.qty >= qMid, hiM = x.margin >= mMid;
    if (hiQ && hiM) g.star.push(x);
    else if (hiQ && !hiM) g.horse.push(x);
    else if (!hiQ && hiM) g.puzzle.push(x);
    else g.dog.push(x);
  });
  return { g: g, qMid: qMid, mMid: mMid };
}
function sxMenuRow(x) {
  return '<div class="kv"><span class="k" style="flex:1">' + sxE(x.name) + '</span>' +
    '<span class="v">' + sxA(x.qty) + ' · ' + sxM(x.rev) + ' ج.م · هامش ' + sxA(Math.round(x.margin)) + '%</span></div>';
}
function viewSxMenu() {
  var m = sxMenu();
  var head = '<div class="sec-head"><h2>' + sxE(sxT('menu', 'هندسة المنيو')) + '</h2><span class="hint">آخر ' + sxA(SX.days) + ' يوم</span></div>';
  if (m.empty) return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">مفيش مبيعات في الفترة دي.</div></div></div>';
  var blocks = [
    ['نجوم — بيتباع وهامشه حلو', m.g.star],
    ['خيول — بيتباع وهامشه ضعيف (ارفع سعره أو قلّل تكلفته)', m.g.horse],
    ['ألغاز — هامشه حلو وقليل البيع (سوّق له)', m.g.puzzle],
    ['كلاب — قليل البيع وهامشه ضعيف (شيله أو أعد تسعيره)', m.g.dog]
  ].map(function (b) {
    return '<div class="card"><div class="kv" style="border:0"><span class="k" style="font-weight:800">' + sxE(b[0]) + '</span>' +
      '<span class="v">' + sxA(b[1].length) + ' صنف</span></div>' +
      (b[1].length ? b[1].map(sxMenuRow).join('') : '<div class="tiny muted">مفيش</div>') + '</div>';
  }).join('');
  return '<div class="sec">' + head + blocks + '</div>';
}

/* ٢) ميكس الطلبات */
function sxMix() {
  var os = sxOrders(), by = {}, i, t, v;
  for (i = 0; i < os.length; i++) {
    t = String(os[i].type || 'صالة').trim() || 'صالة';
    v = Number(os[i].price || os[i].total) || 0;
    by[t] = by[t] || { n: 0, v: 0 };
    by[t].n++; by[t].v += v;
  }
  var keys = Object.keys(by).sort(function (a, b) { return by[b].v - by[a].v; });
  return { keys: keys, by: by, total: keys.reduce(function (s, k) { return s + by[k].v; }, 0), count: os.length };
}
function viewSxMix() {
  var m = sxMix();
  var head = '<div class="sec-head"><h2>' + sxE(sxT('mix', 'ميكس الطلبات')) + '</h2><span class="hint">كل الطلبات</span></div>';
  if (!m.count) return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">مفيش طلبات مسجّلة.</div></div></div>';
  var rows = m.keys.map(function (k) {
    var pc = m.total ? Math.round((m.by[k].v / m.total) * 100) : 0;
    return '<div class="kv"><span class="k" style="flex:1">' + sxE(k) + '</span>' +
      '<span class="v">' + sxA(m.by[k].n) + ' طلب · ' + sxM(m.by[k].v) + ' ج.م · ' + sxA(pc) + '%</span></div>';
  }).join('');
  return '<div class="sec">' + head + '<div class="card">' + rows +
    '<div class="kv" style="border:0"><span class="k">الإجمالي</span><span class="v">' + sxA(m.count) + ' طلب · ' + sxM(m.total) + ' ج.م</span></div></div></div>';
}

/* ٣) متوسط الفاتورة ومتوسط الفرد */
function sxCover() {
  var rows = sxSales(), n = rows.length, sum = 0, top = 0, i, v;
  for (i = 0; i < n; i++) { v = Number(rows[i].total) || 0; sum += v; if (v > top) top = v; }
  var seats = 0, ts = sxTables();
  for (i = 0; i < ts.length; i++) seats += Number(ts[i].seats) || 0;
  var avg = n ? sum / n : 0;
  return { n: n, sum: sum, avg: avg, top: top, seats: seats, perSeat: seats ? sum / (seats * (n ? 1 : 1)) : 0 };
}
function viewSxCover() {
  var c = sxCover();
  var head = '<div class="sec-head"><h2>' + sxE(sxT('cover', 'متوسط الفاتورة ومتوسط الفرد')) + '</h2><span class="hint">آخر ' + sxA(SX.days) + ' يوم</span></div>';
  if (!c.n) return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">مفيش فواتير في الفترة دي.</div></div></div>';
  var perHead = c.seats ? c.avg / c.seats : 0;
  return '<div class="sec">' + head + '<div class="card">' +
    '<div class="kv"><span class="k">عدد الفواتير</span><span class="v">' + sxA(c.n) + '</span></div>' +
    '<div class="kv"><span class="k">إجمالي البيع</span><span class="v">' + sxM(c.sum) + ' ج.م</span></div>' +
    '<div class="kv"><span class="k">متوسط الفاتورة</span><span class="v">' + sxM(c.avg) + ' ج.م</span></div>' +
    '<div class="kv"><span class="k">أعلى فاتورة</span><span class="v">' + sxM(c.top) + ' ج.م</span></div>' +
    '<div class="kv" style="border:0"><span class="k">متوسط الفرد (على ' + sxA(c.seats) + ' كرسي)</span><span class="v">' + sxM(perHead) + ' ج.م</span></div>' +
    '</div></div>';
}

/* ٤) أعلى يوم في الأسبوع */
var SX_DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
function sxWeek() {
  var rows = sxSales(), by = [0, 0, 0, 0, 0, 0, 0], cnt = [0, 0, 0, 0, 0, 0, 0], i, d, v;
  for (i = 0; i < rows.length; i++) {
    d = new Date(String(rows[i].date || '') + 'T00:00:00');
    if (isNaN(d.getTime())) continue;
    v = Number(rows[i].total) || 0;
    by[d.getDay()] += v; cnt[d.getDay()]++;
  }
  var top = 0;
  for (i = 1; i < 7; i++) if (by[i] > by[top]) top = i;
  var sum = by.reduce(function (a, b) { return a + b; }, 0);
  return { by: by, cnt: cnt, top: top, sum: sum };
}
function viewSxWeek() {
  var w = sxWeek();
  var head = '<div class="sec-head"><h2>' + sxE(sxT('week', 'أعلى يوم في الأسبوع')) + '</h2><span class="hint">آخر ' + sxA(SX.days) + ' يوم</span></div>';
  if (!w.sum) return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">مفيش مبيعات في الفترة دي.</div></div></div>';
  var max = Math.max.apply(null, w.by) || 1;
  var bars = w.by.map(function (v, i) {
    var pc = Math.round((v / max) * 100);
    return '<div class="kv"' + (i === w.top ? ' style="font-weight:800"' : '') + '><span class="k" style="flex:1">' + sxE(SX_DAYS[i]) + '</span>' +
      '<span class="v">' + sxM(v) + ' ج.م · ' + sxA(w.cnt[i]) + ' فاتورة</span></div>' +
      '<div style="height:6px;background:#eee;border-radius:4px;margin:2px 0 8px"><div style="height:6px;width:' + pc + '%;background:var(--brand);border-radius:4px"></div></div>';
  }).join('');
  return '<div class="sec">' + head + '<div class="card">' + bars +
    '<div class="kv" style="border:0"><span class="k">أعلى يوم</span><span class="v">' + sxE(SX_DAYS[w.top]) + ' · ' + sxM(w.by[w.top]) + ' ج.م</span></div></div></div>';
}

/* ٥) أصناف خاسرة */
function sxLoss() {
  var items = sxItems(), out = [], i, it, p, c, m;
  for (i = 0; i < items.length; i++) {
    it = items[i];
    p = Number(it.price) || 0; c = Number(it.cost) || 0;
    if (!p && !c) continue;
    m = p ? ((p - c) / p) * 100 : -100;
    if (c >= p || m < SX.weakMargin) out.push({ name: it.name || '', price: p, cost: c, margin: m });
  }
  out.sort(function (a, b) { return a.margin - b.margin; });
  return out;
}
function viewSxLoss() {
  var list = sxLoss();
  var head = '<div class="sec-head"><h2>' + sxE(sxT('loss', 'أصناف خاسرة أو هامشها ضعيف')) + '</h2><span class="hint">هامش أقل من ' + sxA(SX.weakMargin) + '%</span></div>';
  if (!list.length) return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">تمام — كل الأصناف هامشها ' + sxA(SX.weakMargin) + '% أو أكتر.</div></div></div>';
  var rows = list.map(function (x) {
    var tone = x.margin < 0 ? ' style="color:#b91c1c;font-weight:800"' : '';
    return '<div class="kv"><span class="k" style="flex:1">' + sxE(x.name) + '</span>' +
      '<span class="v"' + tone + '>سعر ' + sxM(x.price) + ' · تكلفة ' + sxM(x.cost) + ' · هامش ' + sxA(Math.round(x.margin)) + '%</span></div>';
  }).join('');
  return '<div class="sec">' + head + '<div class="card">' + rows + '</div></div>';
}

/* ٦) إشغال الطاولات */
function sxTablesUse() {
  var ts = sxTables(), os = sxOrders(), by = {}, i, key, list = [];
  for (i = 0; i < os.length; i++) {
    key = String(os[i].table || '').trim();
    if (!key) continue;
    by[key] = (by[key] || 0) + 1;
  }
  for (i = 0; i < ts.length; i++) {
    var t = ts[i], k1 = String(t.id || ''), k2 = String(t.name || '').trim();
    list.push({ name: k2 || k1, seats: Number(t.seats) || 0, zone: t.zone || '', n: (by[k1] || 0) + (by[k2] || 0) });
  }
  list.sort(function (a, b) { return b.n - a.n; });
  var idle = list.filter(function (x) { return !x.n; }).length;
  return { list: list, idle: idle, used: list.length - idle };
}
function viewSxTables() {
  var u = sxTablesUse();
  var head = '<div class="sec-head"><h2>' + sxE(sxT('tables', 'إشغال الطاولات')) + '</h2><span class="hint">' + sxA(u.used) + ' شغالة من ' + sxA(u.list.length) + '</span></div>';
  if (!u.list.length) return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">مفيش طاولات مضافة.</div></div></div>';
  var rows = u.list.map(function (x) {
    return '<div class="kv"><span class="k" style="flex:1">' + sxE(x.name) + (x.zone ? ' · ' + sxE(x.zone) : '') + '</span>' +
      '<span class="v">' + (x.n ? sxA(x.n) + ' طلب' : 'قاعدة') + ' · ' + sxA(x.seats) + ' كرسي</span></div>';
  }).join('');
  return '<div class="sec">' + head + '<div class="card">' + rows +
    '<div class="kv" style="border:0"><span class="k">طاولات مش بتشتغل</span><span class="v">' + sxA(u.idle) + '</span></div></div></div>';
}

/* ٧) أصناف تحت الحد الأدنى */
function sxStock() {
  var items = sxItems(), out = [], i, it, q, mn;
  for (i = 0; i < items.length; i++) {
    it = items[i];
    if (it.min == null || it.min === '') continue;
    q = Number(it.qty) || 0; mn = Number(it.min) || 0;
    if (q <= mn) out.push({ name: it.name || '', qty: q, min: mn, need: Math.max(0, mn - q) });
  }
  out.sort(function (a, b) { return (a.qty - a.min) - (b.qty - b.min); });
  return out;
}
function viewSxStock() {
  var list = sxStock();
  var head = '<div class="sec-head"><h2>' + sxE(sxT('stock', 'أصناف تحت الحد الأدنى')) + '</h2><span class="hint">' + sxA(list.length) + ' صنف</span></div>';
  if (!list.length) return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">تمام — مفيش صنف تحت الحد الأدنى.</div></div></div>';
  var rows = list.map(function (x) {
    return '<div class="kv"><span class="k" style="flex:1">' + sxE(x.name) + '</span>' +
      '<span class="v">متاح ' + sxA(x.qty) + ' · الحد ' + sxA(x.min) + ' · اطلب ' + sxA(x.need) + '</span></div>';
  }).join('');
  return '<div class="sec">' + head + '<div class="card">' + rows + '</div></div>';
}

/* ٨) حجم الطلب */
function sxPerOrder() {
  var os = sxOrders(), n = 0, sum = 0, best = 0, bestName = '', i, o, c;
  for (i = 0; i < os.length; i++) {
    o = os[i];
    c = Array.isArray(o.items) ? o.items.length : (o.items ? String(o.items).split(/[،,\n]/).filter(function (x) { return String(x).trim(); }).length : 0);
    n++; sum += c;
    if (c > best) { best = c; bestName = String(o.table || o.custName || o.customer || 'طلب'); }
  }
  return { n: n, avg: n ? sum / n : 0, best: best, bestName: bestName, total: sum };
}
function viewSxPerOrder() {
  var x = sxPerOrder();
  var head = '<div class="sec-head"><h2>' + sxE(sxT('perorder', 'حجم الطلب')) + '</h2><span class="hint">كل الطلبات</span></div>';
  if (!x.n) return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">مفيش طلبات مسجّلة.</div></div></div>';
  return '<div class="sec">' + head + '<div class="card">' +
    '<div class="kv"><span class="k">عدد الطلبات</span><span class="v">' + sxA(x.n) + '</span></div>' +
    '<div class="kv"><span class="k">إجمالي الأصناف المطلوبة</span><span class="v">' + sxA(x.total) + '</span></div>' +
    '<div class="kv"><span class="k">متوسط عدد الأصناف في الطلب</span><span class="v">' + sxA(Math.round(x.avg * 10) / 10) + '</span></div>' +
    '<div class="kv" style="border:0"><span class="k">أكبر طلب</span><span class="v">' + sxA(x.best) + ' صنف · ' + sxE(x.bestName) + '</span></div>' +
    '</div></div>';
}

/* ٩) الطلبات المعلقة على المطبخ */
function sxKitchen() {
  var os = sxOrders(), open = [], i, o, st;
  for (i = 0; i < os.length; i++) {
    o = os[i];
    st = String(o.status || '');
    if (/اتحاسب|ملغي|اتقدم/.test(st)) continue;
    open.push({ name: String(o.table || o.custName || o.customer || 'طلب'), st: st || 'مفتوح', v: Number(o.price || o.total) || 0, items: Array.isArray(o.items) ? o.items.length : 0 });
  }
  var bySt = {};
  open.forEach(function (x) { bySt[x.st] = (bySt[x.st] || 0) + 1; });
  return { open: open, bySt: bySt, sum: open.reduce(function (a, b) { return a + b.v; }, 0) };
}
function viewSxKitchen() {
  var k = sxKitchen();
  var head = '<div class="sec-head"><h2>' + sxE(sxT('kitchen', 'الطلبات المعلقة على المطبخ')) + '</h2><span class="hint">' + sxA(k.open.length) + ' طلب</span></div>';
  if (!k.open.length) return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">مفيش طلبات معلقة — كله اتقدم واتحاسب.</div></div></div>';
  var sts = Object.keys(k.bySt).map(function (s) {
    return '<div class="kv"><span class="k" style="flex:1">' + sxE(s) + '</span><span class="v">' + sxA(k.bySt[s]) + ' طلب</span></div>';
  }).join('');
  var rows = k.open.slice(0, 12).map(function (x) {
    return '<div class="kv"><span class="k" style="flex:1">' + sxE(x.name) + '</span>' +
      '<span class="v">' + sxE(x.st) + ' · ' + sxM(x.v) + ' ج.م</span></div>';
  }).join('');
  return '<div class="sec">' + head + '<div class="card">' + sts +
    '<div class="kv" style="border:0"><span class="k">قيمة المعلّق</span><span class="v">' + sxM(k.sum) + ' ج.م</span></div></div>' +
    '<div class="card">' + rows + '</div></div>';
}

/* ١٠) أعلى أصناف بالربح */
function sxProfit() {
  var list = sxByItem().filter(function (x) { return x.qty > 0; });
  list.sort(function (a, b) { return b.profit - a.profit; });
  return list.slice(0, 8);
}
function viewSxProfit() {
  var list = sxProfit();
  var head = '<div class="sec-head"><h2>' + sxE(sxT('profit', 'أعلى أصناف بالربح')) + '</h2><span class="hint">آخر ' + sxA(SX.days) + ' يوم</span></div>';
  if (!list.length) return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">مفيش مبيعات في الفترة دي.</div></div></div>';
  var max = list[0].profit || 1;
  var rows = list.map(function (x) {
    var pc = Math.max(2, Math.round((x.profit / max) * 100));
    return '<div class="kv"><span class="k" style="flex:1">' + sxE(x.name) + '</span>' +
      '<span class="v">' + sxM(x.profit) + ' ج.م ربح · ' + sxA(x.qty) + ' كمية</span></div>' +
      '<div style="height:6px;background:#eee;border-radius:4px;margin:2px 0 8px"><div style="height:6px;width:' + pc + '%;background:var(--brand);border-radius:4px"></div></div>';
  }).join('');
  return '<div class="sec">' + head + '<div class="card">' + rows + '</div></div>';
}

var SX_VIEWS = {
  menu: viewSxMenu, mix: viewSxMix, cover: viewSxCover,
  week: viewSxWeek, loss: viewSxLoss, tables: viewSxTables,
  stock: viewSxStock, perorder: viewSxPerOrder, kitchen: viewSxKitchen, profit: viewSxProfit
};
function viewSx() {
  var c = sxCfg();
  var scr = (c.screens || []).filter(function (k) { return SX_VIEWS[k]; });
  if (!scr.length) scr = ['menu'];
  return '<div class="sec">' +
    '<div class="card"><div class="kv" style="border:0"><span class="k" style="font-weight:800">' + sxE(sxT('title', 'تقارير المطعم')) + '</span>' +
    '<span class="v"><button class="btn sm soft" data-a="sx-refresh" type="button">تحديث</button></span></div>' +
    '<div class="tiny muted">كل رقم هنا محسوب من طلبات وفواتير وأصناف التطبيق نفسه.</div></div>' +
    scr.map(function (k) { return SX_VIEWS[k](); }).join('') + '</div>';
}
