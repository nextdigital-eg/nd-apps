/* شحنتي برو — النواة: التخزين، الأرقام، الحسابات.
   كل حسابات الفلوس هنا وبس، عشان تتاختبر لوحدها وتفضل هي نفسها في كل الشاشات. */
(function (g) {
  'use strict';

  var KEY = 'shahneti.v1';
  var ARD = '٠١٢٣٤٥٦٧٨٩';
  var GOVS = ['الإسكندرية','أسوان','أسيوط','الإسماعيلية','الأقصر','البحر الأحمر','البحيرة','بني سويف','بورسعيد','الجيزة','الدقهلية','دمياط','سوهاج','السويس','الشرقية','شمال سيناء','جنوب سيناء','الغربية','فيوم','القاهرة','القليوبية','قنا','كفر الشيخ','مطروح','المنوفية','المنيا','الوادي الجديد'];

  function r2(n) { return Math.round(((+n || 0) + Number.EPSILON) * 100) / 100; }
  /* الأرقام لاتينية في كل الشاشات: ٥ و٠ في الخطوط العربية بيتلخبطوا،
     وده تطبيق فلوس — الرقم لازم يتقرأ غلط ولا مرة. النص نفسه عربي بالكامل. */
  function ar(v) { return String(v == null ? '' : v); }
  function lat(v) { return String(v == null ? '' : v).replace(/[٠-٩]/g, function (d) { return String(ARD.indexOf(d)); }); }

  function num(v) {
    var n = r2(v), neg = n < 0;
    n = Math.abs(n);
    var s = n.toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
    var parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '-' : '') + parts.join('.');
  }
  function money(n) { return num(n); }
  function pct(n) { return num(n) + '%'; }
  function cnt(n) { return ar(n); }

  /* التاريخ: 27/12 — والنسخة الطويلة 27 ديسمبر */
  function dt(iso) {
    var s = String(iso || ''); var m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return s;
    return (+m[3]) + '/' + (+m[2]);
  }
  function dtLong(iso) {
    var s = String(iso || ''); var m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return s;
    return (+m[3]) + ' ' + MONTHS[(+m[2]) - 1];
  }

  /* تاريخ محلي (مش UTC): الساعة 1 بالليل لازم تتسجل في يومها */
  function todayISO(d) {
    var x = d ? new Date(d) : new Date();
    var y = x.getFullYear(), m = String(x.getMonth() + 1).padStart(2, '0'), dd = String(x.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + dd;
  }
  function addDays(iso, n) { var d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return todayISO(d); }
  function monthKey(iso) { return String(iso || '').slice(0, 7); }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  var STATUS = {
    'new': { label: 'جديد', cls: 'new' },
    'shipped': { label: 'في الطريق', cls: 'shipped' },
    'delivered': { label: 'تم التسليم', cls: 'delivered' },
    'returned': { label: 'مرتجع', cls: 'returned' },
    'canceled': { label: 'ملغي', cls: 'canceled' }
  };
  var STATUS_ORDER = ['new', 'shipped', 'delivered', 'returned', 'canceled'];

  function blank() {
    return {
      v: 1,
      shop: { name: '', phone: '', feePct: 1.5, returnDouble: true },
      couriers: [
        { id: 'c1', name: 'بوسطه', fee: 1.5 },
        { id: 'c2', name: 'أرامكس', fee: 1.8 },
        { id: 'c3', name: 'ميرسك', fee: 1.5 }
      ],
      orders: [],
      payouts: [],
      meta: { created: new Date().toISOString(), demo: false }
    };
  }

  /* ---------- الحسابات ---------- */
  function lineTotal(o) { return r2((+o.price || 0) * (+o.qty || 1)); }
  function costTotal(o) { return r2((+o.cost || 0) * (+o.qty || 1)); }
  function feeOf(o) { return r2(lineTotal(o) * (+o.feePct || 0) / 100); }
  /* الشحن اللي بتتحسمه الشركة. في المرتجع بيتحسب رايح جاي (لو الإعداد كده). */
  function shipOf(o, db) {
    var s = +o.ship || 0;
    var dbl = !(db && db.shop && db.shop.returnDouble === false);
    return o.status === 'returned' && dbl ? r2(s * 2) : s;
  }
  /* صافي الأوردر: تم التسليم = الإجمالي - التكلفة - الشحن - رسوم التحصيل. المرتجع = خسارة الشحن. */
  function netOf(o, db) {
    if (o.status === 'canceled') return 0;
    if (o.status === 'returned') return -shipOf(o, db);
    return r2(lineTotal(o) - costTotal(o) - (+o.ship || 0) - feeOf(o));
  }
  /* المستحق من الشركة للأوردر المسلّم = COD - رسوم التحصيل - الشحن */
  function courierOwedOf(o) {
    if (o.status !== 'delivered') return 0;
    return r2(lineTotal(o) - feeOf(o) - (+o.ship || 0));
  }

  function inRange(iso, from, to) {
    if (from && String(iso) < from) return false;
    if (to && String(iso) > to) return false;
    return true;
  }

  function rangeOf(kind, now) {
    var d = now ? new Date(now) : new Date();
    var y = d.getFullYear(), m = d.getMonth();
    if (kind === 'month') {
      var f = new Date(y, m, 1), t = new Date(y, m + 1, 0);
      return { from: todayISO(f), to: todayISO(t), label: 'الشهر ده' };
    }
    if (kind === 'last') {
      var f2 = new Date(y, m - 1, 1), t2 = new Date(y, m, 0);
      return { from: todayISO(f2), to: todayISO(t2), label: 'الشهر اللي فات' };
    }
    if (kind === '90') { return { from: addDays(todayISO(d), -89), to: todayISO(d), label: 'آخر ٩٠ يوم' }; }
    return { from: '', to: '', label: 'الكل' };
  }

  function summary(db, from, to) {
    var s = {
      orders: 0, delivered: 0, returned: 0, pending: 0, canceled: 0,
      revenue: 0, cost: 0, fees: 0, ship: 0,
      profitRealized: 0, profitExpected: 0, codPending: 0, returnRate: 0, avgOrder: 0
    };
    (db.orders || []).forEach(function (o) {
      if (!inRange(o.date, from, to)) return;
      s.orders++;
      if (o.status === 'delivered') {
        s.delivered++; s.revenue = r2(s.revenue + lineTotal(o));
        s.cost = r2(s.cost + costTotal(o)); s.fees = r2(s.fees + feeOf(o)); s.ship = r2(s.ship + (+o.ship || 0));
        s.profitRealized = r2(s.profitRealized + netOf(o, db));
      } else if (o.status === 'returned') {
        s.returned++; s.ship = r2(s.ship + shipOf(o, db));
        s.profitRealized = r2(s.profitRealized + netOf(o, db));
      } else if (o.status === 'new' || o.status === 'shipped') {
        s.pending++; s.profitExpected = r2(s.profitExpected + netOf(o, db));
        s.codPending = r2(s.codPending + lineTotal(o));
      } else { s.canceled++; }
    });
    var shipped = s.delivered + s.returned;
    s.returnRate = shipped ? r2(s.returned * 100 / shipped) : 0;
    s.avgOrder = s.delivered ? r2(s.revenue / s.delivered) : 0;
    return s;
  }

  function courierStats(db, courierId, from, to) {
    var st = {
      id: courierId, count: 0, delivered: 0, returned: 0, pending: 0,
      cod: 0, fees: 0, ship: 0, net: 0, paid: 0, balance: 0, returnRate: 0, profit: 0
    };
    (db.orders || []).forEach(function (o) {
      if (o.courierId !== courierId) return;
      if (!inRange(o.date, from, to)) return;
      st.count++;
      if (o.status === 'delivered') {
        st.delivered++; st.cod = r2(st.cod + lineTotal(o));
        st.fees = r2(st.fees + feeOf(o)); st.ship = r2(st.ship + (+o.ship || 0));
        st.profit = r2(st.profit + netOf(o, db));
      } else if (o.status === 'returned') {
        st.returned++; st.ship = r2(st.ship + shipOf(o, db));
        st.profit = r2(st.profit + netOf(o, db));
      } else if (o.status === 'new' || o.status === 'shipped') { st.pending++; }
    });
    st.net = r2(st.cod - st.fees - st.ship);
    (db.payouts || []).forEach(function (p) {
      if (p.courierId !== courierId) return;
      if (!inRange(p.date, from, to)) return;
      st.paid = r2(st.paid + (+p.amount || 0));
    });
    st.balance = r2(st.net - st.paid);
    var shipped = st.delivered + st.returned;
    st.returnRate = shipped ? r2(st.returned * 100 / shipped) : 0;
    return st;
  }

  function allCourierStats(db, from, to) {
    return (db.couriers || []).map(function (c) { return courierStats(db, c.id, from, to); });
  }

  function courierName(db, id) {
    var c = (db.couriers || []).filter(function (x) { return x.id === id; })[0];
    return c ? c.name : '—';
  }

  function totalsOwed(db, from, to) {
    var t = { due: 0, paid: 0, balance: 0 };
    allCourierStats(db, from, to).forEach(function (s) {
      t.due = r2(t.due + s.net); t.paid = r2(t.paid + s.paid); t.balance = r2(t.balance + s.balance);
    });
    return t;
  }

  /* أعلى المنتجات ربحًا */
  function topProducts(db, from, to, n) {
    var m = {};
    (db.orders || []).forEach(function (o) {
      if (!inRange(o.date, from, to)) return;
      if (o.status !== 'delivered') return;
      var k = (o.product || 'بدون اسم').trim();
      m[k] = m[k] || { name: k, qty: 0, profit: 0, revenue: 0 };
      m[k].qty += (+o.qty || 1);
      m[k].profit = r2(m[k].profit + netOf(o, db));
      m[k].revenue = r2(m[k].revenue + lineTotal(o));
    });
    return Object.keys(m).map(function (k) { return m[k]; })
      .sort(function (a, b) { return b.profit - a.profit; }).slice(0, n || 5);
  }

  /* المرتجعات حسب المحافظة */
  function returnsByGov(db, from, to, n) {
    var m = {};
    (db.orders || []).forEach(function (o) {
      if (!inRange(o.date, from, to)) return;
      if (o.status !== 'delivered' && o.status !== 'returned') return;
      var k = o.gov || 'غير محدد';
      m[k] = m[k] || { name: k, shipped: 0, returned: 0, rate: 0 };
      m[k].shipped++;
      if (o.status === 'returned') m[k].returned++;
    });
    var arr = Object.keys(m).map(function (k) {
      var x = m[k]; x.rate = x.shipped ? r2(x.returned * 100 / x.shipped) : 0; return x;
    });
    return arr.sort(function (a, b) { return b.rate - a.rate || b.returned - a.returned; }).slice(0, n || 5);
  }

  /* ربح آخر ٦ شهور */
  function monthly(db, months, now) {
    var d = now ? new Date(now) : new Date();
    var out = [];
    for (var i = months - 1; i >= 0; i--) {
      var f = new Date(d.getFullYear(), d.getMonth() - i, 1);
      var t = new Date(d.getFullYear(), d.getMonth() - i + 1, 0);
      var s = summary(db, todayISO(f), todayISO(t));
      out.push({ key: monthKey(todayISO(f)), label: MONTHS[f.getMonth()], profit: s.profitRealized, delivered: s.delivered, returned: s.returned });
    }
    return out;
  }
  var MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

  /* ---------- التخزين ---------- */
  var DB = null;
  function normalize(db) {
    if (!db || typeof db !== 'object') db = blank();
    if (!db.shop) db.shop = { name: '', phone: '', feePct: 1.5, returnDouble: true };
    if (typeof db.shop.feePct !== 'number') db.shop.feePct = 1.5;
    if (typeof db.shop.returnDouble !== 'boolean') db.shop.returnDouble = true;
    if (!Array.isArray(db.couriers) || !db.couriers.length) db.couriers = blank().couriers;
    if (!Array.isArray(db.orders)) db.orders = [];
    if (!Array.isArray(db.payouts)) db.payouts = [];
    if (!db.meta) db.meta = { created: new Date().toISOString(), demo: false };
    db.orders.forEach(function (o) {
      o.qty = +o.qty || 1; o.price = +o.price || 0; o.cost = +o.cost || 0;
      o.ship = +o.ship || 0; o.feePct = (o.feePct == null ? db.shop.feePct : +o.feePct);
      if (!STATUS[o.status]) o.status = 'new';
    });
    return db;
  }
  function load() {
    var raw = null;
    try { raw = g.localStorage ? g.localStorage.getItem(KEY) : null; } catch (e) { raw = null; }
    var db = null;
    try { db = raw ? JSON.parse(raw) : null; } catch (e) { db = null; }
    DB = normalize(db || blank());
    return DB;
  }
  function save() {
    try { g.localStorage.setItem(KEY, JSON.stringify(DB)); return true; } catch (e) { return false; }
  }
  function db() { return DB || load(); }
  function replaceDB(obj) { DB = normalize(obj); save(); return DB; }

  /* ---------- بيانات الديمو ---------- */
  function demo() {
    var d = blank();
    d.meta.demo = true;
    d.shop.name = 'متجر نور';
    d.shop.phone = '01001234567';
    d.shop.feePct = 1.5;
    var prods = [
      { n: 'تيشيرت قطن', p: 350, c: 130, s: 55 },
      { n: 'بنطلون جينز', p: 550, c: 230, s: 60 },
      { n: 'شنطة جلد', p: 720, c: 300, s: 65 },
      { n: 'طقم صيف', p: 480, c: 180, s: 55 },
      { n: 'حجاب مطبوع', p: 220, c: 70, s: 50 }
    ];
    var names = ['منى سعيد','أحمد كمال','سارة عبد الله','محمود فتحي','هبة مصطفى','كريم السيد','نور حسن','عمرو إبراهيم','دعاء علي','ياسمين رفعت','مصطفى جابر','أمنية طارق','شريف عادل','رانيا يوسف','إسلام رأفت','فاطمة الزهراء','طارق منير','سلمى عيد','حسام الدين','مي عبد الرحمن'];
    var govs = ['القاهرة','الجيزة','الإسكندرية','الدقهلية','الشرقية','المنوفية','أسيوط','سوهاج','بني سويف','قنا'];
    var couriers = ['c1','c2','c3'];
    var t = todayISO();
    var i, o, prod, st;
    for (i = 0; i < 34; i++) {
      prod = prods[i % prods.length];
      var day = addDays(t, -(Math.floor(i * 0.85)));
      var rnd = (i * 37) % 100;
      st = rnd < 58 ? 'delivered' : (rnd < 74 ? 'shipped' : (rnd < 88 ? 'new' : (rnd < 96 ? 'returned' : 'canceled')));
      if (i < 4) st = 'new';
      o = {
        id: uid(), no: 1000 + i, date: day,
        customer: names[i % names.length],
        phone: '010' + String(10000000 + i * 137).slice(0, 8),
        gov: govs[i % govs.length],
        address: 'شارع ' + (i + 3) + '، الدور ' + ((i % 5) + 1),
        product: prod.n, qty: 1 + (i % 2),
        price: prod.p, cost: prod.c, ship: prod.s,
        feePct: 1.5, courierId: couriers[i % 3],
        awb: 'EG' + (78231000 + i * 91),
        status: st, note: '',
        created: day
      };
      d.orders.push(o);
    }
    /* تحويلات استلمتها من الشركات: حوالي ٦٠٪ من المستحق، فبيفضل رصيد عليهم */
    var p1 = addDays(t, -12), p2 = addDays(t, -4);
    d.couriers.forEach(function (c, idx) {
      var st = courierStats(d, c.id, '', '');
      if (st.net <= 0) return;
      var first = Math.round(st.net * 0.4 / 5) * 5;
      var second = Math.round(st.net * 0.2 / 5) * 5;
      if (first > 0) d.payouts.push({ id: uid(), courierId: c.id, date: p1, amount: first, method: idx === 1 ? 'تحويل بنكي' : 'فودافون كاش', note: 'دفعة أولى' });
      if (second > 0) d.payouts.push({ id: uid(), courierId: c.id, date: p2, amount: second, method: 'فودافون كاش', note: '' });
    });
    return d;
  }

  var API = {
    KEY: KEY, GOVS: GOVS, STATUS: STATUS, STATUS_ORDER: STATUS_ORDER, MONTHS: MONTHS,
    r2: r2, ar: ar, lat: lat, money: money, num: num, pct: pct, cnt: cnt, dt: dt, dtLong: dtLong,
    todayISO: todayISO, addDays: addDays, monthKey: monthKey, uid: uid,
    blank: blank, normalize: normalize, demo: demo,
    load: load, save: save, db: db, replaceDB: replaceDB,
    lineTotal: lineTotal, costTotal: costTotal, feeOf: feeOf, shipOf: shipOf, netOf: netOf, courierOwedOf: courierOwedOf,
    inRange: inRange, rangeOf: rangeOf, summary: summary, courierStats: courierStats, allCourierStats: allCourierStats,
    courierName: courierName, totalsOwed: totalsOwed, topProducts: topProducts, returnsByGov: returnsByGov, monthly: monthly
  };
  g.SH = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
