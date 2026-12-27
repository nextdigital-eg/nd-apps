/* ============================================================
   sx.js — تقارير غسيل السجاد (محسوبة من أوردرات وموديولات التطبيق)
   ============================================================ */

var SX = { days: 30 };
var SX_CONF = {
  enabled: true,
  screens: ['orders', 'services', 'customers', 'repeat', 'bands', 'focus', 'lowservice', 'm_tickets', 'm_moves', 'm_prices'],
  terms: {
  'title': 'تقارير غسيل السجاد',
  'orders': 'الأوردرات وقيمتها',
  'services': 'أعلى الخدمات إيرادًا',
  'customers': 'أعلى العملاء',
  'repeat': 'عملاء راجعين',
  'bands': 'شرائح قيمة الأوردر',
  'focus': 'تركيز الإيراد',
  'lowservice': 'خدمات قليلة الطلب',
  'm_tickets': 'تذاكر الغسيل',
  'm_moves': 'حركة الاستلام والتسليم',
  'm_prices': 'قايمة الأسعار'
},
  features: [
  'الأوردرات وقيمتها ومتوسطها',
  'أعلى الخدمات إيرادًا',
  'أعلى العملاء صرفًا',
  'عملاء راجعين ونسبتهم',
  'شرائح قيمة الأوردر',
  'تركيز الإيراد في أعلى ٣ عملاء',
  'خدمات قليلة الطلب',
  'تذاكر الغسيل: عدد وقيمة وحالات',
  'حركة الاستلام والتسليم: عدد وقيمة وحالات',
  'قايمة الأسعار: عدد وقيمة وحالات'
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
function sxHead(k, def, hint) { return '<div class="sec-head"><h2>' + sxE(sxT(k, def)) + '</h2>' + (hint ? '<span class="hint">' + sxE(hint) + '</span>' : '') + '</div>'; }
function sxEmpty(head, msg) { return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">' + sxE(msg) + '</div></div></div>'; }
function sxRecs() { try { return (typeof recs === 'function' ? recs() : []) || []; } catch (e) { return []; } }
function sxMod(k) { try { return (typeof mrecs === 'function' ? mrecs(k) : []) || []; } catch (e) { return []; } }
function sxVal(r) { return Number(r.total || r.price || r.value || r.cost || r.amount) || 0; }

/* ١) الأوردرات وقيمتها */
function viewSxOrders() {
  var rs = sxRecs(), n = rs.length, tot = 0, i;
  for (i = 0; i < n; i++) tot += sxVal(rs[i]);
  var head = sxHead('orders', 'الأوردرات وقيمتها', sxA(n) + ' أوردر');
  if (!n) return sxEmpty(head, 'مفيش أوردرات مسجلة.');
  return '<div class="sec">' + head + sxStats([
    ['عدد الأوردرات', sxA(n)],
    ['قيمتها', sxM(tot) + ' ج.م'],
    ['متوسط الأوردر', sxM(tot / n) + ' ج.م'],
    ['أعلى أوردر', sxM(Math.max.apply(null, rs.map(sxVal))) + ' ج.م']
  ]) + '</div>';
}

/* ٢) أعلى الخدمات إيرادًا */
function viewSxServices() {
  var rs = sxRecs(), by = {}, i, k;
  for (i = 0; i < rs.length; i++) {
    k = String(rs[i].service || rs[i].kind || rs[i].type || 'خدمة').trim() || 'خدمة';
    by[k] = by[k] || { n: k, c: 0, v: 0 };
    by[k].c++; by[k].v += sxVal(rs[i]);
  }
  var list = Object.keys(by).map(function (x) { return by[x]; }).sort(function (a, b) { return b.v - a.v; });
  var head = sxHead('services', 'أعلى الخدمات إيرادًا', sxA(list.length) + ' خدمة');
  if (!list.length) return sxEmpty(head, 'مفيش خدمات مسجلة.');
  var max = list[0].v || 1;
  return '<div class="sec">' + head + '<div class="card">' + list.slice(0, 10).map(function (x) {
    var pc = Math.max(2, Math.round((x.v / max) * 100));
    return '<div class="kv"><span class="k" style="flex:1">' + sxE(x.n) + '</span><span class="v">' + sxM(x.v) + ' ج.م · ' + sxA(x.c) + ' مرة</span></div>' +
      '<div style="height:6px;background:#eee;border-radius:4px;margin:2px 0 8px"><div style="height:6px;width:' + pc + '%;background:var(--brand);border-radius:4px"></div></div>';
  }).join('') + '</div></div>';
}

/* ٣) أعلى العملاء */
function sxByCustomer() {
  var rs = sxRecs(), by = {}, i, k;
  for (i = 0; i < rs.length; i++) {
    k = String(rs[i].name || rs[i].customer || 'عميل').trim() || 'عميل';
    by[k] = by[k] || { n: k, c: 0, v: 0 };
    by[k].c++; by[k].v += sxVal(rs[i]);
  }
  return Object.keys(by).map(function (x) { return by[x]; }).sort(function (a, b) { return b.v - a.v; });
}
function viewSxCustomers() {
  var list = sxByCustomer();
  var head = sxHead('customers', 'أعلى العملاء', sxA(list.length) + ' عميل');
  if (!list.length) return sxEmpty(head, 'مفيش عملاء لسه.');
  var max = list[0].v || 1;
  return '<div class="sec">' + head + '<div class="card">' + list.slice(0, 10).map(function (x) {
    var pc = Math.max(2, Math.round((x.v / max) * 100));
    return '<div class="kv"><span class="k" style="flex:1">' + sxE(x.n) + '</span><span class="v">' + sxM(x.v) + ' ج.م · ' + sxA(x.c) + ' أوردر</span></div>' +
      '<div style="height:6px;background:#eee;border-radius:4px;margin:2px 0 8px"><div style="height:6px;width:' + pc + '%;background:var(--brand);border-radius:4px"></div></div>';
  }).join('') + '</div></div>';
}

/* ٤) عملاء راجعين */
function viewSxRepeat() {
  var list = sxByCustomer(), rep = list.filter(function (x) { return x.c > 1; });
  var head = sxHead('repeat', 'عملاء راجعين', sxA(rep.length) + ' من ' + sxA(list.length));
  if (!list.length) return sxEmpty(head, 'مفيش عملاء لسه.');
  var pct = list.length ? Math.round((rep.length / list.length) * 100) : 0;
  return '<div class="sec">' + head + sxStats([
    ['عملاء راجعين', sxA(rep.length)],
    ['عملاء جداد', sxA(list.length - rep.length)],
    ['نسبة الرجوع', sxA(pct) + '%'],
    ['إجمالي العملاء', sxA(list.length)]
  ]) + (rep.length ? '<div class="card">' + rep.slice(0, 8).map(function (x) {
    return '<div class="kv"><span class="k" style="flex:1">' + sxE(x.n) + '</span><span class="v">' + sxA(x.c) + ' أوردر · ' + sxM(x.v) + ' ج.م</span></div>';
  }).join('') + '</div>' : '') + '</div>';
}

/* ٥) شرائح قيمة الأوردر */
function viewSxBands() {
  var rs = sxRecs(), b = [[0, 250], [250, 500], [500, 1000], [1000, 1e9]];
  var names = ['أقل من ٢٥٠', '٢٥٠ – ٥٠٠', '٥٠٠ – ١٠٠٠', 'أكتر من ١٠٠٠'];
  var cnt = [0, 0, 0, 0], val = [0, 0, 0, 0], i, j, v;
  for (i = 0; i < rs.length; i++) {
    v = sxVal(rs[i]);
    for (j = 0; j < b.length; j++) if (v >= b[j][0] && v < b[j][1]) { cnt[j]++; val[j] += v; break; }
  }
  var head = sxHead('bands', 'شرائح قيمة الأوردر', sxA(rs.length) + ' أوردر');
  if (!rs.length) return sxEmpty(head, 'مفيش أوردرات مسجلة.');
  var max = Math.max.apply(null, cnt) || 1;
  return '<div class="sec">' + head + '<div class="card">' + names.map(function (nm, i2) {
    var pc = Math.round((cnt[i2] / max) * 100);
    return '<div class="kv"><span class="k" style="flex:1">' + nm + ' ج.م</span><span class="v">' + sxA(cnt[i2]) + ' أوردر · ' + sxM(val[i2]) + ' ج.م</span></div>' +
      '<div style="height:6px;background:#eee;border-radius:4px;margin:2px 0 8px"><div style="height:6px;width:' + pc + '%;background:var(--brand);border-radius:4px"></div></div>';
  }).join('') + '</div></div>';
}

/* ٦) تركيز الإيراد */
function viewSxFocus() {
  var list = sxByCustomer(), tot = list.reduce(function (a, b) { return a + b.v; }, 0);
  var head = sxHead('focus', 'تركيز الإيراد', 'أعلى ٣ عملاء');
  if (!list.length) return sxEmpty(head, 'مفيش عملاء لسه.');
  var top3 = list.slice(0, 3).reduce(function (a, b) { return a + b.v; }, 0);
  var pct = tot ? Math.round((top3 / tot) * 100) : 0;
  return '<div class="sec">' + head + sxStats([
    ['أعلى ٣ عملاء', sxM(top3) + ' ج.م'],
    ['نسبتهم من الإيراد', sxA(pct) + '%'],
    ['إجمالي الإيراد', sxM(tot) + ' ج.م'],
    ['عدد العملاء', sxA(list.length)]
  ]) + '<div class="card"><div class="tiny muted">' + (pct >= 60 ? 'الإيراد مركّز في كام عميل — خد بالك لو واحد منهم مشي.' : 'التوزيع صحي — مفيش عميل بيمسك أغلب الشغل.') + '</div></div></div>';
}

/* ٧) الخدمات الأقل طلبًا */
function viewSxLowService() {
  var rs = sxRecs(), by = {}, i, k;
  for (i = 0; i < rs.length; i++) {
    k = String(rs[i].service || rs[i].kind || 'خدمة').trim() || 'خدمة';
    by[k] = (by[k] || 0) + 1;
  }
  var list = Object.keys(by).map(function (x) { return { n: x, c: by[x] }; }).sort(function (a, b) { return a.c - b.c; });
  var head = sxHead('lowservice', 'خدمات قليلة الطلب', sxA(list.length) + ' خدمة');
  if (!list.length) return sxEmpty(head, 'مفيش خدمات مسجلة.');
  return '<div class="sec">' + head + '<div class="card">' + list.slice(0, 10).map(function (x) {
    return '<div class="kv"><span class="k" style="flex:1">' + sxE(x.n) + '</span><span class="v">' + sxA(x.c) + ' مرة</span></div>';
  }).join('') + '</div></div>';
}

/* تقرير موديول */
function sxModReport(key, label) {
  var list = sxMod(key), head = sxHead('m_' + key, label, sxA(list.length) + ' سجل');
  if (!list.length) return sxEmpty(head, 'مفيش سجلات في ' + label + ' لسه.');
  var total = 0, byStatus = {}, i, r, v, st;
  for (i = 0; i < list.length; i++) {
    r = list[i]; total += sxVal(r);
    st = String(r.status || '').trim();
    if (st) byStatus[st] = (byStatus[st] || 0) + 1;
  }
  var rows = list.map(function (r) { return { n: String(r.name || r.title || r.customer || r.device || r.item || 'سجل'), v: sxVal(r) }; })
    .sort(function (a, b) { return b.v - a.v; }).slice(0, 6);
  var sts = Object.keys(byStatus).map(function (k) { return '<div class="kv"><span class="k" style="flex:1">' + sxE(k) + '</span><span class="v">' + sxA(byStatus[k]) + '</span></div>'; }).join('');
  return '<div class="sec">' + head + sxStats([
    ['عدد السجلات', sxA(list.length)],
    ['القيمة الإجمالية', sxM(total) + ' ج.م'],
    ['متوسط السجل', sxM(list.length ? total / list.length : 0) + ' ج.م']
  ]) + (sts ? '<div class="card">' + sts + '</div>' : '') + '<div class="card">' + rows.map(function (x) {
    return '<div class="kv"><span class="k" style="flex:1">' + sxE(x.n) + '</span><span class="v">' + sxM(x.v) + ' ج.م</span></div>';
  }).join('') + '</div></div>';
}

function viewSxM_tickets() { return sxModReport("tickets", "تذاكر الغسيل"); }
function viewSxM_moves() { return sxModReport("moves", "حركة الاستلام والتسليم"); }
function viewSxM_prices() { return sxModReport("prices", "قايمة الأسعار"); }

var SX_VIEWS = { orders: viewSxOrders, services: viewSxServices, customers: viewSxCustomers, repeat: viewSxRepeat,
  bands: viewSxBands, focus: viewSxFocus, lowservice: viewSxLowService, m_tickets: viewSxM_tickets, m_moves: viewSxM_moves, m_prices: viewSxM_prices };

function viewSx() {
  var c = sxCfg(), parts = [];
  (c.screens || []).forEach(function (k) { if (SX_VIEWS[k]) parts.push(SX_VIEWS[k]()); });
  return '<div class="sec"><div class="sec-head"><h2>' + sxE(sxT('title', 'تقارير')) + '</h2><span class="hint">من أوردرات التطبيق</span></div>' +
    '<div class="btn-row mt8"><button class="btn" data-a="sx-refresh" type="button">تحديث الأرقام</button></div></div>' + parts.join('');
}
function sxAbout() {
  var f = sxCfg().features || [];
  if (!f.length) return '';
  return '<div class="sec"><div class="sec-head"><h2>الجديد في التحديث</h2><span class="hint">مزايا شغالة على الجهاز</span></div>' +
    '<div class="card">' + f.map(function (x) { return '<div class="kv"><span class="k" style="flex:1">' + sxE(x) + '</span><span class="v">✓</span></div>'; }).join('') + '</div></div>';
}
