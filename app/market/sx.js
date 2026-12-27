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
  screens: ['exp', 'dead', 'low', 'margin'],
  terms: {
    title: 'تقارير الماركت',
    exp: 'قرب انتهاء الصلاحية',
    dead: 'أصناف واقفة',
    low: 'نواقص وطلبية',
    margin: 'هامش الصنف'
  },
  features: [
    'قرب انتهاء الصلاحية: كل صنف عليه تاريخ، مرتب بالأقرب، وبكام في المخزون',
    'أصناف واقفة: عليها مخزون ومباعتش في ٣٠ يوم — فلوس نايمة على الرف',
    'نواقص وطلبية: الأصناف اللي وصلت الحد الأدنى + كمية الطلب المقترحة وتكلفتها',
    'هامش الصنف: أعلى ١٠ أصناف بالهامش (سعر − تكلفة) وبنسبته'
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

function viewSx() {
  var c = sxCfg(), parts = [];
  var map = { exp: viewSxExp, dead: viewSxDead, low: viewSxLow, margin: viewSxMargin };
  (c.screens || ['exp', 'dead', 'low', 'margin']).forEach(function (k) { if (map[k]) parts.push(map[k]()); });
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
