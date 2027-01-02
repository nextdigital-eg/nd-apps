/* ============================================================
   zozo.js — مطبخ أكل بيتي بيوصّل بس (زوزو كيتشن)
   ------------------------------------------------------------
   ١) منيو يومي بكميات محدودة: كل طبق ليه كمية النهاردة، وأول ما تخلص
      بيتقفل لوحده ومابيتطلبش.
   ٢) طلبات توصيل: عميل + عنوان + منطقة + وقت توصيل، ومفيش طاولات ولا صالة.
   ٣) طلب مسبق لبكرة: المنيو بيتخطّط بالليل، والطلب بيتسجل على يومه.
   ٤) مسار الطلب: جديد ← بيتحضر ← جاهز ← في الطريق ← اتسلّم.
   ٥) شاشة تحضير: إجمالي كل طبق المطلوب طبخه النهاردة، وطلب طلب.
   ٦) التسليم بيسجّل البيع مرة واحدة (سطر واحد ورقم واحد) ويخصم الكمية.
   كل حاجة على الجهاز — مفيش سيرفر.
   ============================================================ */

var ZZ = { ord: '', date: '', mdate: '', kdate: '', q: '' };

var ZST = [
  { k: 'new',    label: 'جديد',      tone: 'new' },
  { k: 'prep',   label: 'بيتحضر',    tone: 'active' },
  { k: 'ready',  label: 'جاهز',      tone: 'active' },
  { k: 'way',    label: 'في الطريق', tone: 'booked' },
  { k: 'done',   label: 'اتسلّم',    tone: 'done' },
  { k: 'cancel', label: 'ملغي',      tone: 'cancel' }
];
var Z_OPEN = ['new', 'prep', 'ready', 'way'];
var Z_COOK = ['new', 'prep', 'ready'];

function zCfg() { return D().zozo || {}; }
function zDB() {
  if (!DB.zozo || typeof DB.zozo !== 'object') DB.zozo = {};
  var z = DB.zozo;
  if (!Array.isArray(z.orders)) z.orders = [];
  if (!z.menu || typeof z.menu !== 'object') z.menu = {};
  if (!z.seq) z.seq = 1;
  return z;
}
function zSt(k) { for (var i = 0; i < ZST.length; i++) if (ZST[i].k === k) return ZST[i]; return ZST[0]; }
function zStBadge(k) { var s = zSt(k); return '<span class="st tone-' + s.tone + '">' + esc(s.label) + '</span>'; }
function zNowHM() { var d = new Date(); return pad(d.getHours()) + ':' + pad(d.getMinutes()); }
function zAdd(n) { var d = new Date(); d.setDate(d.getDate() + n); return todayISO(d); }
function zDayLabel(date) {
  var d = new Date(String(date).slice(0, 10) + 'T00:00:00');
  if (isNaN(d.getTime())) return '';
  var DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  return DAYS[d.getDay()] + ' ' + arNum(d.getDate()) + ' ' + monthName(d.getMonth());
}
function zWhenLabel(date, slot) {
  var t = todayISO();
  var day = date === t ? 'النهاردة' : (date === zAdd(1) ? 'بكرة' : zDayLabel(date));
  return day + (slot ? ' الساعة ' + fmtTime(slot) : '');
}
function zDishName(id) { var r = mrec('dishes', id); return r && r.name ? r.name : 'طبق'; }
function zDishPrice(id) { var r = mrec('dishes', id); return num(r && r.price); }
function zDishCost(id) { var r = mrec('dishes', id); return num(r && r.cost); }
function zDishPhoto(id) { var r = mrec('dishes', id); return (r && r.photo) ? String(r.photo) : ''; }
function zThumb(src) {
  if (!src) return '';
  return '<img src="' + attr(src) + '" alt="" loading="lazy" style="width:54px;height:54px;border-radius:10px;object-fit:cover;flex:0 0 auto">';
}
function zAreaFee(name) {
  var l = mrecs('areas');
  for (var i = 0; i < l.length; i++) if (String(l[i].name) === String(name)) return num(l[i].fee);
  return 0;
}

/* ---------- منيو اليوم: كمية مخططة لكل طبق ---------- */
function zMenuList(date) {
  var z = zDB();
  var l = z.menu[date];
  return Array.isArray(l) ? l : [];
}
function zMenuSet(date, itemId, qty) {
  var z = zDB();
  if (!Array.isArray(z.menu[date])) z.menu[date] = [];
  var list = z.menu[date];
  for (var i = 0; i < list.length; i++) {
    if (list[i].itemId === itemId) {
      if (num(qty) <= 0) { list.splice(i, 1); return null; }
      list[i].qty = num(qty);
      return list[i];
    }
  }
  if (num(qty) <= 0) return null;
  var row = { itemId: itemId, qty: num(qty) };
  list.push(row);
  return row;
}
function zMenuIn(date, itemId) {
  var l = zMenuList(date);
  for (var i = 0; i < l.length; i++) if (l[i].itemId === itemId) return l[i];
  return null;
}
/* المبيعات (المحجوز) لطبق في يوم معيّن — الطلبات الملغية مش بتتحسب */
function zSold(date, itemId) {
  var n = 0;
  zDB().orders.forEach(function (o) {
    if (o.date !== date || o.status === 'cancel') return;
    (o.lines || []).forEach(function (l) { if (l.itemId === itemId) n += num(l.qty); });
  });
  return n;
}
function zRemain(date, itemId) {
  var row = zMenuIn(date, itemId);
  if (!row) return 0;
  return num(row.qty) - zSold(date, itemId);
}
function zSoldOut(date, itemId) { return zRemain(date, itemId) <= 0; }

/* ---------- الطلبات ---------- */
function zOrderTotal(o) {
  if (!o) return 0;
  var s = 0;
  (o.lines || []).forEach(function (l) { s += num(l.price) * num(l.qty); });
  return Math.round((s + num(o.fee)) * 100) / 100;
}
function zOrderSub(o) {
  var s = 0;
  (o.lines || []).forEach(function (l) { s += num(l.price) * num(l.qty); });
  return Math.round(s * 100) / 100;
}
function zOrderCost(o) {
  var s = 0;
  (o.lines || []).forEach(function (l) { s += num(l.cost) * num(l.qty); });
  return Math.round(s * 100) / 100;
}
function zOrderCount(o) { return (o.lines || []).reduce(function (a, l) { return a + num(l.qty); }, 0); }
function zById(id) { var l = zDB().orders; for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null; }
function zOpenOrders() { return zDB().orders.filter(function (o) { return Z_OPEN.indexOf(o.status) >= 0; }); }
function zOrdersOn(date) { return zDB().orders.filter(function (o) { return o.date === date && o.status !== 'cancel'; }); }
function zFeesOn(date) {
  return zDB().orders.filter(function (o) { return o.date === date && o.status === 'done'; })
    .reduce(function (a, o) { return a + num(o.fee); }, 0);
}
function zCreate(d) {
  var z = zDB();
  var o = {
    id: uid('zo'), no: z.seq++, date: d.date || todayISO(), slot: d.slot || zNowHM(),
    atLocal: zNowHM(), name: d.name || 'عميل', phone: d.phone || '', address: d.address || '',
    area: d.area || '', fee: num(d.fee), note: d.note || '',
    status: 'new', pay: '', lines: [], createdAt: new Date().toISOString()
  };
  z.orders.push(o);
  zRemember(o);
  return o;
}
/* دفتر العملاء بيكبر لوحده: أي طلب برقم جديد بيسجّل صاحبه */
function zRemember(o) {
  if (!o.phone && !o.address) return;
  var list = mrecs('customers'), hit = null;
  for (var i = 0; i < list.length; i++) {
    if (o.phone && String(list[i].phone) === String(o.phone)) { hit = list[i]; break; }
    if (!o.phone && String(list[i].name) === String(o.name)) { hit = list[i]; break; }
  }
  if (hit) {
    if (o.address) hit.address = o.address;
    if (o.area) hit.area = o.area;
    return;
  }
  list.push({ id: uid('rc'), name: o.name, phone: o.phone, area: o.area, address: o.address, note: '' });
}
function zAddLine(o, itemId) {
  if (!o) return null;
  var row = zMenuIn(o.date, itemId);
  if (!row) { toast('الطبق مش في منيو اليوم — ضيفه من «المنيو» الأول', true); return null; }
  if (zRemain(o.date, itemId) <= 0) { toast('كمية «' + zDishName(itemId) + '» خلصت النهاردة', true); return null; }
  for (var i = 0; i < o.lines.length; i++) {
    if (o.lines[i].itemId === itemId) {
      o.lines[i].qty = num(o.lines[i].qty) + 1;
      return o.lines[i];
    }
  }
  var line = { id: uid('zl'), itemId: itemId, name: zDishName(itemId), qty: 1, price: zDishPrice(itemId), cost: zDishCost(itemId) };
  o.lines.push(line);
  return line;
}
function zNextStatus(o) {
  if (!o) return '';
  var i = Z_OPEN.indexOf(o.status);
  return i >= 0 && i < Z_OPEN.length - 1 ? Z_OPEN[i + 1] : '';
}
/* التسليم والتحصيل: البيع بيتسجل مرة واحدة — سطر واحد ورقم واحد */
function zClose(o, pay) {
  if (!o || !(o.lines || []).length) return null;
  var sh = (typeof shiftOpen === 'function') ? shiftOpen() : null;
  var total = zOrderTotal(o);
  var sale = {
    id: uid('sl'), at: new Date().toISOString(), date: todayISO(),
    recId: '', recName: 'طلب ' + arNum(o.no) + ' — ' + arNum((o.lines || []).length) + ' صنف',
    qty: 1, price: total, cost: zOrderCost(o), total: total,
    pay: pay || 'cash', no: (typeof invSeqNext === 'function' ? invSeqNext() : ''),
    src: 'zozo', orderId: o.id, shift: sh ? sh.id : ''
  };
  DB.sales.push(sale);
  o.status = 'done';
  o.pay = pay || 'cash';
  o.closedAt = new Date().toISOString();
  o.total = total;
  o.saleId = sale.id;
  if (typeof logAct === 'function') logAct('طلب ' + o.name, money(total) + ' · ' + arNum((o.lines || []).length) + ' صنف');
  return { total: total, id: sale.id };
}

/* ---------- رسائل الواتساب ---------- */
function zWaMsg(o, kind) {
  var shop = (DB.settings || {}).name || D().name;
  if (kind === 'ok') {
    return 'أهلاً ' + o.name + ' 👋\nاستلمنا طلبك من ' + shop + ':\n' +
      (o.lines || []).map(function (l) { return '• ' + arNum(l.qty) + ' × ' + l.name; }).join('\n') +
      '\nالإجمالي: ' + arNum(zOrderTotal(o)) + ' جنيه (منهم توصيل ' + arNum(o.fee) + ')\n' +
      'التوصيل ' + zWhenLabel(o.date, o.slot) + '.';
  }
  if (kind === 'way') {
    return 'طلبك يا ' + o.name + ' خرج مع المندوب 🛵\nهيوصلك خلال ٣٠–٤٥ دقيقة. الإجمالي ' + arNum(zOrderTotal(o)) + ' جنيه.';
  }
  return 'بالهنا والشفا يا ' + o.name + ' 🍲\nلو حابب تطلب تاني من ' + shop + '، إحنا موجودين.';
}
function zWaSend(o, kind) {
  var link = waLink(o.phone, zWaMsg(o, kind));
  if (!link) { toast('مفيش رقم موبايل للعميل', true); return; }
  window.open(link, '_blank');
}

/* ---------- بيانات الديمو ---------- */
function zSeed() {
  if (typeof DEMO === 'undefined' || !DEMO) return;
  var z = zDB();
  if (z._seeded) return;
  var dishes = mrecs('dishes');
  if (!dishes.length) return;
  z._seeded = 1;
  var byName = {};
  dishes.forEach(function (d) { byName[d.name] = d; });
  function id(n) { return byName[n] ? byName[n].id : (dishes[0] || {}).id; }
  var t = todayISO(), tm = zAdd(1);

  /* منيو النهاردة — كميات مطبوخة فعلًا */
  z.menu[t] = [
    { itemId: id('محشي كرنب'), qty: 12 },
    { itemId: id('ملوخية بالفراخ'), qty: 10 },
    { itemId: id('كفتة داود باشا'), qty: 8 },
    { itemId: id('مسقعة باللحمة المفرومة'), qty: 6 },
    { itemId: id('رز بلبن'), qty: 15 },
    { itemId: id('أم علي'), qty: 1 },
    { itemId: id('حواوشي بلدي'), qty: 20 },
    { itemId: id('طاجن بطاطس باللحمة'), qty: 6 },
    { itemId: id('بامية باللحمة'), qty: 4 },
    { itemId: id('سلطة بلدي'), qty: 10 }
  ];
  /* منيو بكرة — بيتخطّط بالليل */
  z.menu[tm] = [
    { itemId: id('حواوشي بلدي'), qty: 20 },
    { itemId: id('كفتة داود باشا'), qty: 8 },
    { itemId: id('محشي كرنب'), qty: 12 },
    { itemId: id('رز بلبن'), qty: 10 }
  ];

  var custs = mrecs('customers');
  function c(i) { return custs[i] || { name: 'عميل', phone: '', address: '', area: '' }; }
  function mk(no, date, slot, at, ci, lines, status, pay) {
    var o = {
      id: uid('zo'), no: no, date: date, slot: slot, atLocal: at,
      name: c(ci).name, phone: c(ci).phone, address: c(ci).address, area: c(ci).area,
      fee: zAreaFee(c(ci).area), note: '', status: status, pay: pay || '',
      lines: [], createdAt: new Date().toISOString()
    };
    lines.forEach(function (x) {
      o.lines.push({ id: uid('zl'), itemId: id(x[0]), name: x[0], qty: x[1], price: zDishPrice(id(x[0])), cost: zDishCost(id(x[0])) });
    });
    if (status === 'done') { o.closedAt = new Date().toISOString(); o.total = zOrderTotal(o); }
    return o;
  }
  z.seq = 7;
  z.orders = [
    mk(1, t, '14:00', '11:20', 0, [['محشي كرنب', 2], ['ملوخية بالفراخ', 1]], 'way'),
    mk(2, t, '15:30', '12:05', 1, [['كفتة داود باشا', 1], ['رز بلبن', 2]], 'prep'),
    mk(3, t, '18:00', '12:40', 2, [['مسقعة باللحمة المفرومة', 2], ['سلطة بلدي', 1]], 'new'),
    mk(4, tm, '13:00', '12:52', 3, [['حواوشي بلدي', 4]], 'new'),
    mk(5, t, '12:30', '10:15', 4, [['طاجن بطاطس باللحمة', 1], ['أم علي', 1]], 'done', 'cash'),
    mk(6, t, '13:15', '10:48', 5, [['بامية باللحمة', 1]], 'done', 'cash')
  ];
  /* الطلبات اللي اتسلّمت بتسجّل بيعها في نفس اللحظة — التقارير تقراها */
  z.orders.forEach(function (o) {
    if (o.status !== 'done' || o.saleId) return;
    var sh = (typeof shiftOpen === 'function') ? shiftOpen() : null;
    var sale = {
      id: uid('sl'), at: new Date().toISOString(), date: todayISO(),
      recId: '', recName: 'طلب ' + arNum(o.no) + ' — ' + arNum(o.lines.length) + ' صنف',
      qty: 1, price: zOrderTotal(o), cost: zOrderCost(o), total: zOrderTotal(o),
      pay: o.pay || 'cash', src: 'zozo', orderId: o.id, shift: sh ? sh.id : ''
    };
    DB.sales.push(sale);
    o.saleId = sale.id;
  });
}

/* ============================================================
   منيو العميل: الصفحة اللي العميل بيطلب منها (order.html)
   الطلب بيوصل واتساب برقم كود، والكود بيفتح التطبيق ويستورد الطلب
   ============================================================ */
function zOrderPage() { return 'order.html'; }
var ZZ_HASH0 = String(location.hash || '');
function zImportParse() {
  try {
    var h = String(location.hash || '') || ZZ_HASH0;
    if (h.indexOf('z=') < 0) { try { h = sessionStorage.getItem('zimp') || ''; sessionStorage.removeItem('zimp'); } catch (e0) { } }
    if (h.indexOf('z=') < 0) return null;
    var raw = decodeURIComponent(h.split('z=')[1].split('&')[0]).replace(/-/g, '+').replace(/_/g, '/');
    while (raw.length % 4) raw += '=';
    var json = decodeURIComponent(escape(atob(raw)));
    var d = JSON.parse(json);
    return (d && d.l && d.l.length) ? d : null;
  } catch (e) { return null; }
}
function zImportSheet(d) {
  ZZ.imp = d;
  var lines = (d.l || []).map(function (x) {
    return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(x.n) + '</div>' +
      '<div class="l-sub">' + arNum(x.q) + ' × ' + money(x.p) + '</div></div><span class="mono">' + money(num(x.q) * num(x.p)) + '</span></div>';
  }).join('');
  openSheet(sheetHead('طلب وارد — ' + (d.c || '')) +
    '<div class="card tight">' + lines + '</div>' +
    '<div class="card mt8">' +
    '<div class="kv"><span class="k">العميل</span><span class="v">' + esc(d.n || '') + '</span></div>' +
    '<div class="kv"><span class="k">الموبايل</span><span class="v mono" dir="ltr">' + esc(d.p || '') + '</span></div>' +
    (d.md === 'delivery'
      ? '<div class="kv"><span class="k">العنوان</span><span class="v" style="font-size:13px">' + esc((d.ar ? d.ar + ' — ' : '') + (d.a || '')) + '</span></div>' +
        '<div class="kv"><span class="k">التوصيل</span><span class="v mono">' + money(d.f) + '</span></div>'
      : '<div class="kv"><span class="k">استلام</span><span class="v">من المطبخ</span></div>') +
    '<div class="kv"><span class="k">وقت الطلب</span><span class="v mono">' + esc(String(d.t || '')) + '</span></div>' +
    '<div class="kv"><span class="k"><b>الإجمالي</b></span><span class="v mono"><b>' + money(d.tt) + '</b></span></div>' +
    '</div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="z-imp-do" type="button">استورد الطلب للتطبيق</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">بعدين</button></div>' +
    '<div class="hintline mt8">أول ما تستورده بيبقى طلب في التطبيق برقمه وكوده — ويتسجل في الطلبات والتحضير والتقارير.</div>', 'طلب وارد');
}
function zImportDo() {
  var d = ZZ.imp;
  if (!d) return null;
  var z = zDB();
  var dishes = mrecs('dishes');
  function dishByName(n) {
    for (var i = 0; i < dishes.length; i++) if (String(dishes[i].name) === String(n)) return dishes[i];
    return null;
  }
  var o = {
    id: uid('zo'), no: z.seq++, code: d.c || '', date: todayISO(), slot: d.t || zNowHM(),
    atLocal: zNowHM(), name: d.n || 'عميل', phone: d.p || '', address: d.a || '',
    area: d.ar || '', fee: num(d.f), note: d.nt || '', status: 'new', pay: '', lines: [],
    src: 'menu', createdAt: new Date().toISOString()
  };
  (d.l || []).forEach(function (x) {
    var dd = dishByName(x.n);
    o.lines.push({ id: uid('zl'), itemId: dd ? dd.id : '', name: x.n, qty: num(x.q), price: num(x.p), cost: dd ? num(dd.cost) : 0 });
  });
  z.orders.push(o);
  zRemember(o);
  /* الطبق اللي مش في منيو النهاردة بيتضاف بكميته عشان الكمية تتحسب */
  o.lines.forEach(function (l) {
    if (!l.itemId) return;
    var row = zMenuIn(o.date, l.itemId);
    if (!row) zMenuSet(o.date, l.itemId, num(l.qty));
    else if (num(row.qty) < zSold(o.date, l.itemId)) row.qty = zSold(o.date, l.itemId);
  });
  ZZ.imp = null;
  return o;
}

/* ============================================================
   الشاشات
   ============================================================ */
function zHome() {
  zSeed();
  var t = todayISO(), tm = zAdd(1);
  var todays = zOrdersOn(t);
  var open = zOpenOrders().filter(function (o) { return o.date <= t; });
  var ds = (typeof dayStats === 'function') ? dayStats(t) : { sales: 0 };
  var avg = todays.length ? Math.round(num(ds.sales) / todays.length) : 0;
  var out = zMenuList(t).filter(function (m) { return zSoldOut(t, m.itemId); });
  var lowRaw = zLowRaw();

  var h = '';
  /* تنبيهات حقيقية أول حاجة */
  var alerts = [];
  if (open.length) alerts.push({ t: 'طلبات مستنية', n: open.length, tab: 'zo', tone: 'booked' });
  if (out.length) alerts.push({ t: 'أطباق خلصت', n: out.length, tab: 'zm', tone: 'noshow' });
  if (lowRaw.length) alerts.push({ t: 'خامات ناقصة', n: lowRaw.length, act: 'mod', id: 'raw', tone: 'noshow' });
  if (alerts.length) {
    h += '<div class="alert-row">' + alerts.map(function (a) {
      var inner = '<span class="st ' + a.tone + '">' + esc(a.t) + '</span><b class="mono chip-n">' + arNum(a.n) + '</b>';
      return a.act
        ? '<button class="alert-chip" data-a="' + attr(a.act) + '" data-id="' + attr(a.id) + '" type="button">' + inner + '</button>'
        : '<button class="alert-chip" data-a="tab" data-tab="' + attr(a.tab) + '" type="button">' + inner + '</button>';
    }).join('') + '</div>';
  }

  /* كروت النهاردة — الفلوس بتتعرض فلوس */
  h += '<div class="stat-grid">' +
    '<div class="stat"><div class="k">مبيعات النهاردة</div><div class="v mono">' + money(ds.sales) + '</div></div>' +
    '<div class="stat"><div class="k">طلبات النهاردة</div><div class="v mono">' + arNum(todays.length) + '</div></div>' +
    '<div class="stat"><div class="k">متوسط الطلب</div><div class="v mono">' + money(avg) + '</div></div>' +
    '<div class="stat"><div class="k">رسوم توصيل النهاردة</div><div class="v mono">' + money(zFeesOn(t)) + '</div></div>' +
    '</div>';

  /* شغّال دلوقتي */
  h += '<div class="sec"><div class="sec-head"><h2>شغّال دلوقتي</h2><span class="hint">' + arNum(open.length) + ' طلب</span></div><div class="card tight">' +
    (open.length ? open.map(function (o) {
      var nx = zNextStatus(o);
      return '<div class="list-row"><div class="l-main" data-a="z-order" data-id="' + attr(o.id) + '">' +
        '<div class="l-title">' + esc(o.name) + ' · ' + money(zOrderTotal(o)) + '</div>' +
        '<div class="l-sub">' + esc(zWhenLabel(o.date, o.slot)) + ' · ' + esc(o.area || '—') + ' · ' + arNum(zOrderCount(o)) + ' صنف</div></div>' +
        zStBadge(o.status) +
        (nx ? '<button class="btn sm" data-a="z-next" data-id="' + attr(o.id) + '" type="button">' + esc(zSt(nx).label) + '</button>' : '') +
        '</div>';
    }).join('') : '<div class="empty">مفيش طلبات مفتوحة — ابدأ بطلب جديد</div>') + '</div>' +
    '<div class="btn-row mt8"><button class="btn primary block" data-a="z-new" type="button">+ طلب جديد</button></div></div>';

  /* أدوات سريعة */
  h += '<div class="sec tools-sec"><div class="sec-head"><h2>أدوات سريعة</h2></div><div class="card"><div class="btn-row">' +
    '<button class="btn block" data-a="tab" data-tab="zm" type="button">منيو النهاردة</button>' +
    '<button class="btn block" data-a="tab" data-tab="zk" type="button">قايمة التحضير</button>' +
    '<button class="btn block" data-a="mod" data-id="dishes" type="button">الأطباق</button></div>' +
    '<div class="btn-row mt8"><button class="btn block" data-a="z-menu-link" type="button">منيو العميل (لينك الطلب)</button></div></div></div>';

  /* منيو النهاردة مختصر */
  var menu = zMenuList(t);
  h += '<div class="sec"><div class="sec-head"><h2>منيو النهاردة</h2><span class="hint">' + arNum(menu.length) + ' طبق</span></div><div class="card tight">' +
    (menu.length ? menu.slice(0, 6).map(function (m) {
      var rem = zRemain(t, m.itemId), sold = zSold(t, m.itemId);
      return '<div class="list-row" data-a="tab" data-tab="zm"><div class="l-main">' +
        '<div class="l-title">' + esc(zDishName(m.itemId)) + '</div>' +
        '<div class="l-sub">' + money(zDishPrice(m.itemId)) + ' · اتباع ' + arNum(sold) + ' من ' + arNum(m.qty) + '</div></div>' +
        (rem > 0 ? '<span class="st done">متبقي ' + arNum(rem) + '</span>' : '<span class="st noshow">خلص</span>') + '</div>';
    }).join('') : '<div class="empty">منيو النهاردة فاضي — ضيف أطباق</div>') + '</div>' +
    '<div class="btn-row mt8"><button class="btn block" data-a="tab" data-tab="zm" type="button">افتح المنيو وعدّل الكميات</button></div>' +
    '<div class="hintline mt8">الكميات محدودة بالعدد — أول ما الطبق يخلص بيتقفل لوحده ومابيتطلبش.</div></div>';

  /* طلبات بكرة (مسبقة) */
  var tmr = zOrdersOn(tm);
  if (tmr.length) {
    h += '<div class="sec"><div class="sec-head"><h2>طلبات بكرة</h2><span class="hint">' + arNum(tmr.length) + '</span></div><div class="card tight">' +
      tmr.map(function (o) {
        return '<div class="list-row" data-a="z-order" data-id="' + attr(o.id) + '"><div class="l-main">' +
          '<div class="l-title">' + esc(o.name) + ' · ' + money(zOrderTotal(o)) + '</div>' +
          '<div class="l-sub">' + esc(fmtTime(o.slot)) + ' · ' + esc(o.area || '—') + ' · ' + arNum(zOrderCount(o)) + ' صنف</div></div>' +
          zStBadge(o.status) + '</div>';
      }).join('') + '</div></div>';
  }
  return h;
}

function zLowRaw() {
  return mrecs('raw').filter(function (r) {
    var q = num(r.qty), mn = num(r.min);
    return mn > 0 && q <= mn;
  });
}

/* ---------- الطلبات ---------- */
function zOrders() {
  zSeed();
  var t = todayISO();
  var f = ZZ.ofilter || 'open';
  var when = ZZ.odate || 'today';
  var list = zDB().orders.slice().sort(function (a, b) {
    var x = String(a.date) + String(a.slot), y = String(b.date) + String(b.slot);
    return x < y ? 1 : x > y ? -1 : 0;
  });
  if (when === 'today') list = list.filter(function (o) { return o.date === t; });
  else if (when === 'tomorrow') list = list.filter(function (o) { return o.date === zAdd(1); });
  if (f === 'open') list = list.filter(function (o) { return Z_OPEN.indexOf(o.status) >= 0; });
  else if (f !== 'all') list = list.filter(function (o) { return o.status === f; });

  var h = '<div class="sec"><div class="sec-head"><h2>الطلبات</h2><span class="hint">' + arNum(list.length) + '</span></div>' +
    '<div class="chips">' +
    [['today', 'النهاردة'], ['tomorrow', 'بكرة'], ['all', 'الكل']].map(function (x) {
      return '<button class="chip' + (when === x[0] ? ' on' : '') + '" data-a="z-odate" data-id="' + x[0] + '" type="button">' + x[1] + '</button>';
    }).join('') + '</div>' +
    '<div class="chips mt8">' +
    [['open', 'المفتوح'], ['new', 'جديد'], ['prep', 'بيتحضر'], ['ready', 'جاهز'], ['way', 'في الطريق'], ['done', 'اتسلّم'], ['all', 'الكل']].map(function (x) {
      return '<button class="chip' + (f === x[0] ? ' on' : '') + '" data-a="z-ofilter" data-id="' + x[0] + '" type="button">' + x[1] + '</button>';
    }).join('') + '</div></div>';

  h += '<div class="sec"><div class="card tight">' + (list.length ? list.map(function (o) {
    return '<div class="list-row" data-a="z-order" data-id="' + attr(o.id) + '"><div class="l-main">' +
      '<div class="l-title">#' + arNum(o.no) + ' · ' + esc(o.name) + ' · ' + money(zOrderTotal(o)) + '</div>' +
      '<div class="l-sub">' + esc(zWhenLabel(o.date, o.slot)) + ' · ' + esc(o.area || '—') + ' · ' + arNum(zOrderCount(o)) + ' صنف</div></div>' +
      zStBadge(o.status) + '</div>';
  }).join('') : '<div class="empty">مفيش طلبات في الفلتر ده</div>') + '</div>' +
    '<div class="btn-row mt8"><button class="btn primary block" data-a="z-new" type="button">+ طلب جديد</button></div></div>';
  return h;
}

function zOrderView(o) {
  var total = zOrderTotal(o), sub = zOrderSub(o);
  var h = '<div class="sec"><div class="sec-head"><h2>طلب #' + arNum(o.no) + (o.code ? ' · ' + esc(o.code) : '') + '</h2>' + zStBadge(o.status) + '</div>' +
    '<div class="card">' +
    '<div class="kv"><span class="k">العميل</span><span class="v">' + esc(o.name) + '</span></div>' +
    (o.phone ? '<div class="kv"><span class="k">الموبايل</span><span class="v mono" dir="ltr">' + esc(typeof maskVal === 'function' ? maskVal(o.phone) : o.phone) + '</span></div>' : '') +
    '<div class="kv"><span class="k">التوصيل</span><span class="v">' + esc(zWhenLabel(o.date, o.slot)) + '</span></div>' +
    '<div class="kv"><span class="k">المنطقة</span><span class="v">' + esc(o.area || '—') + ' · ' + money(o.fee) + '</span></div>' +
    (o.address ? '<div class="kv"><span class="k">العنوان</span><span class="v" style="font-size:13px">' + esc(o.address) + '</span></div>' : '') +
    (o.note ? '<div class="kv"><span class="k">ملاحظة</span><span class="v">' + esc(o.note) + '</span></div>' : '') +
    '</div></div>';

  h += '<div class="sec"><div class="sec-head"><h2>الأصناف</h2><span class="hint">' + arNum(zOrderCount(o)) + '</span></div><div class="card tight">' +
    ((o.lines || []).length ? o.lines.map(function (l) {
      return '<div class="list-row">' + zThumb(zDishPhoto(l.itemId)) + '<div class="l-main"><div class="l-title" style="white-space:normal;overflow:visible;text-overflow:clip">' + esc(l.name) + '</div>' +
        '<div class="l-sub">' + arNum(l.qty) + ' × ' + money(l.price) + ' = ' + money(num(l.price) * num(l.qty)) + '</div></div>' +
        '<button class="btn sm" data-a="z-qty" data-id="' + attr(o.id + '|' + l.id + '|1') + '" type="button">+</button>' +
        '<button class="btn sm soft" data-a="z-qty" data-id="' + attr(o.id + '|' + l.id + '|-1') + '" type="button">−</button>' +
        '</div>';
    }).join('') : '<div class="empty">لسه مفيش أصناف — دوس «أضف طبق»</div>') + '</div>' +
    '<div class="btn-row mt8"><button class="btn primary block" data-a="z-pick" data-id="' + attr(o.id) + '" type="button">+ أضف طبق</button></div></div>';

  h += '<div class="sec"><div class="card">' +
    '<div class="kv"><span class="k">الأصناف</span><span class="v mono">' + money(sub) + '</span></div>' +
    '<div class="kv"><span class="k">التوصيل</span><span class="v mono">' + money(o.fee) + '</span></div>' +
    '<div class="kv"><span class="k"><b>الإجمالي</b></span><span class="v mono"><b>' + money(total) + '</b></span></div></div></div>';

  /* الحركة */
  var nx = zNextStatus(o);
  h += '<div class="sec"><div class="btn-row">' +
    (o.status === 'done' || o.status === 'cancel' ? '' :
      (nx ? '<button class="btn block" data-a="z-next" data-id="' + attr(o.id) + '" type="button">حوّله لـ «' + esc(zSt(nx).label) + '»</button>' : '') +
      '<button class="btn primary block" data-a="z-pay" data-id="' + attr(o.id) + '" type="button">اتسلّم وتحصيل ' + money(total) + '</button>') +
    '<button class="btn block" data-a="z-print" data-id="' + attr(o.id) + '" type="button">اطبع الفاتورة</button>' +
    '</div>' +
    '<div class="btn-row mt8">' +
    '<button class="btn block" data-a="z-wa" data-id="' + attr(o.id + '|ok') + '" type="button">واتساب: استلمنا الطلب</button>' +
    (o.status === 'way' || o.status === 'done' ? '<button class="btn block" data-a="z-wa" data-id="' + attr(o.id + '|way') + '" type="button">واتساب: في الطريق</button>' : '') +
    '</div>' +
    (o.status === 'done' || o.status === 'cancel' ? '' :
      '<div class="btn-row mt8"><button class="btn block soft" data-a="z-cancel" data-id="' + attr(o.id) + '" type="button">إلغاء الطلب</button></div>') +
    '<div class="btn-row mt8"><button class="btn block" data-a="z-back" type="button">رجوع للطلبات</button></div></div>';
  return h;
}

/* ---------- المنيو اليومي ---------- */
function zMenuScreen() {
  zSeed();
  var t = todayISO();
  var date = ZZ.mdate || t;
  var list = zMenuList(date);
  var h = '<div class="sec"><div class="sec-head"><h2>منيو ' + (date === t ? 'النهاردة' : date === zAdd(1) ? 'بكرة' : zDayLabel(date)) + '</h2><span class="hint">' + arNum(list.length) + ' طبق</span></div>' +
    '<div class="chips">' +
    '<button class="chip' + (date === t ? ' on' : '') + '" data-a="z-mdate" data-id="' + t + '" type="button">النهاردة</button>' +
    '<button class="chip' + (date === zAdd(1) ? ' on' : '') + '" data-a="z-mdate" data-id="' + zAdd(1) + '" type="button">بكرة</button>' +
    '<button class="chip' + (date !== t && date !== zAdd(1) ? ' on' : '') + '" data-a="z-mdate" data-id="' + zAdd(2) + '" type="button">' + zDayLabel(zAdd(2)) + '</button>' +
    '</div></div>';

  h += '<div class="sec"><div class="card tight">' + (list.length ? list.map(function (m) {
    var sold = zSold(date, m.itemId), rem = num(m.qty) - sold;
    var photo = zDishPhoto(m.itemId);
    return '<div class="list-row">' + zThumb(photo) + '<div class="l-main"><div class="l-title">' + esc(zDishName(m.itemId)) + ' · ' + money(zDishPrice(m.itemId)) + '</div>' +
      '<div class="l-sub">مطبوخ ' + arNum(m.qty) + ' · اتباع ' + arNum(sold) + (rem > 0 ? ' · متبقي ' + arNum(rem) : '') + '</div></div>' +
      (rem > 0
        ? '<button class="btn sm soft" data-a="z-mqty" data-id="' + attr(date + '|' + m.itemId + '|-1') + '" type="button">−</button>' +
          '<button class="btn sm" data-a="z-mqty" data-id="' + attr(date + '|' + m.itemId + '|1') + '" type="button">+</button>'
        : '<span class="st noshow">خلص النهاردة</span>') +
      '</div>';
  }).join('') : '<div class="empty">مفيش أطباق في منيو اليوم ده</div>') + '</div>' +
    '<div class="btn-row mt8"><button class="btn primary block" data-a="z-madd" data-id="' + attr(date) + '" type="button">+ ضيف طبق للمنيو</button></div>' +
    '<div class="hintline mt8">الكمية هنا هي اللي هتتعمل النهاردة. أول ما تخلص، الطبق بيتقفل لوحده في الطلب.</div></div>';
  return h;
}

/* ---------- شاشة التحضير ---------- */
function zKitchen() {
  zSeed();
  var t = todayISO();
  var date = ZZ.kdate || t;
  var orders = zDB().orders.filter(function (o) { return o.date === date && Z_COOK.indexOf(o.status) >= 0; });
  var need = {};
  orders.forEach(function (o) {
    (o.lines || []).forEach(function (l) { need[l.itemId] = (need[l.itemId] || 0) + num(l.qty); });
  });
  var keys = Object.keys(need);
  var totalDishes = keys.reduce(function (a, k) { return a + need[k]; }, 0);

  var h = '<div class="sec"><div class="sec-head"><h2>التحضير</h2><span class="hint">' + arNum(orders.length) + ' طلب</span></div>' +
    '<div class="chips">' +
    '<button class="chip' + (date === t ? ' on' : '') + '" data-a="z-kdate" data-id="' + t + '" type="button">النهاردة</button>' +
    '<button class="chip' + (date === zAdd(1) ? ' on' : '') + '" data-a="z-kdate" data-id="' + zAdd(1) + '" type="button">بكرة</button>' +
    '</div></div>';

  h += '<div class="sec"><div class="sec-head"><h2>المطلوب طبخه</h2><span class="hint">' + arNum(totalDishes) + ' طبق</span></div><div class="card tight">' +
    (keys.length ? keys.map(function (k) {
      return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(zDishName(k)) + '</div>' +
        '<div class="l-sub">' + arNum(need[k]) + ' × ' + money(zDishPrice(k)) + '</div></div>' +
        '<span class="st booked mono">' + arNum(need[k]) + '</span></div>';
    }).join('') : '<div class="empty">مفيش حاجة مطلوبة — مفيش طلبات مفتوحة في اليوم ده</div>') + '</div></div>';

  h += '<div class="sec"><div class="sec-head"><h2>طلب طلب</h2><span class="hint">' + arNum(orders.length) + '</span></div><div class="card tight">' +
    (orders.length ? orders.map(function (o) {
      var nx = zNextStatus(o);
      return '<div class="list-row"><div class="l-main" data-a="z-order" data-id="' + attr(o.id) + '">' +
        '<div class="l-title">#' + arNum(o.no) + ' · ' + esc(o.name) + ' · ' + esc(fmtTime(o.slot)) + '</div>' +
        '<div class="l-sub">' + (o.lines || []).map(function (l) { return arNum(l.qty) + ' ' + esc(l.name); }).join(' + ') + '</div></div>' +
        (nx ? '<button class="btn sm" data-a="z-next" data-id="' + attr(o.id) + '" type="button">' + esc(zSt(nx).label) + '</button>' : '') +
        '</div>';
    }).join('') : '<div class="empty">مفيش طلبات محتاجة تحضير</div>') + '</div></div>';
  return h;
}

/* ============================================================
   النوافذ (شيتات)
   ============================================================ */
function zNewSheet() {
  var t = todayISO(), tm = zAdd(1);
  var areas = mrecs('areas');
  var custs = mrecs('customers');
  var opts = areas.map(function (a) { return '<option value="' + attr(a.name) + '">' + esc(a.name) + ' — توصيل ' + arNum(num(a.fee)) + '</option>'; }).join('');
  openSheet(sheetHead('طلب جديد') +
    '<div class="field"><label for="zo-name">اسم العميل</label><input id="zo-name" list="zo-custs" placeholder="اسم العميل" autocomplete="off">' +
    '<datalist id="zo-custs">' + custs.map(function (c) { return '<option value="' + attr(c.name) + '">'; }).join('') + '</datalist></div>' +
    '<div class="two"><div class="field"><label for="zo-phone">الموبايل</label><input id="zo-phone" type="tel" inputmode="tel" dir="ltr" placeholder="01xxxxxxxxx"></div>' +
    '<div class="field"><label for="zo-slot">وقت التوصيل</label><input id="zo-slot" type="time" value="' + attr(zNowHM()) + '"></div></div>' +
    '<div class="field"><label for="zo-date">يوم التوصيل</label><select id="zo-date">' +
    '<option value="' + t + '">النهاردة — ' + esc(zDayLabel(t)) + '</option>' +
    '<option value="' + tm + '">بكرة — ' + esc(zDayLabel(tm)) + '</option></select></div>' +
    '<div class="field"><label for="zo-area">المنطقة</label><select id="zo-area">' + (opts || '<option value="">مفيش مناطق مسجلة</option>') + '</select></div>' +
    '<div class="field"><label for="zo-addr">العنوان</label><input id="zo-addr" placeholder="شارع وعمارة ودور"></div>' +
    '<div class="field"><label for="zo-note">ملاحظة</label><input id="zo-note" placeholder="من غير شطة…"></div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="z-new-do" type="button">افتح الطلب</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">إلغاء</button></div>' +
    '<div class="hintline mt8">لو العميل سجّل قبل كده، اكتب اسمه من القايمة وهنكمّل بياناته لوحده.</div>', 'طلب جديد');
}
function zPickSheet(orderId) {
  var o = zById(orderId);
  if (!o) return;
  var menu = zMenuList(o.date);
  var q = String(ZZ.q || '').trim().toLowerCase();
  var list = menu.filter(function (m) { return !q || zDishName(m.itemId).toLowerCase().indexOf(q) >= 0; });
  openSheet(sheetHead('أضف طبق — طلب #' + arNum(o.no)) +
    '<div class="searchbar"><input type="search" id="zq" placeholder="دوّر على طبق" value="' + attr(ZZ.q || '') + '" data-a="z-q"></div>' +
    '<div class="card tight">' + (list.length ? list.map(function (m) {
      var rem = zRemain(o.date, m.itemId);
      return '<div class="list-row">' + zThumb(zDishPhoto(m.itemId)) + '<div class="l-main" data-a="z-add" data-id="' + attr(orderId + '|' + m.itemId) + '">' +
        '<div class="l-title">' + esc(zDishName(m.itemId)) + '</div>' +
        '<div class="l-sub">' + money(zDishPrice(m.itemId)) + ' · ' + (rem > 0 ? 'متبقي ' + arNum(rem) : 'خلص') + '</div></div>' +
        (rem > 0 ? '<button class="btn sm primary" data-a="z-add" data-id="' + attr(orderId + '|' + m.itemId) + '" type="button">أضف</button>' : '<span class="st noshow">خلص</span>') +
        '</div>';
    }).join('') : '<div class="empty">مفيش أطباق في منيو اليوم ده — ضيفها من تاب «المنيو»</div>') + '</div>' +
    '<div class="btn-row mt8"><button class="btn block" data-a="z-order" data-id="' + attr(orderId) + '" type="button">خلصت</button></div>', 'أضف طبق');
}
function zPaySheet(orderId) {
  var o = zById(orderId);
  if (!o) return;
  var total = zOrderTotal(o);
  openSheet(sheetHead('تسليم وتحصيل') +
    '<div class="total-box"><span>طلب #' + arNum(o.no) + ' · ' + esc(o.name) + '</span><b class="mono">' + money(total) + '</b></div>' +
    '<div class="field"><label for="zo-pay">الدفع</label><select id="zo-pay">' +
    '<option value="cash">كاش عند التسليم</option><option value="wallet">فودافون كاش</option>' +
    '<option value="insta">إنستاباي</option><option value="card">فيزا</option></select></div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="z-pay-do" data-id="' + attr(orderId) + '" type="button">اتسلّم وسجّل البيع</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">لسه</button></div>' +
    '<div class="hintline mt8">أول ما تسلّم: البيع بيتسجل في المبيعات مرة واحدة، والكمية بتتخصم من منيو اليوم.</div>', 'تسليم');
}
function zMenuAddSheet(date) {
  var menu = zMenuList(date);
  var inMenu = {};
  menu.forEach(function (m) { inMenu[m.itemId] = 1; });
  var list = mrecs('dishes').filter(function (d) { return !inMenu[d.id]; });
  openSheet(sheetHead('ضيف طبق للمنيو') +
    '<div class="card tight">' + (list.length ? list.map(function (d) {
      return '<div class="list-row" data-a="z-madd-do" data-id="' + attr(date + '|' + d.id) + '"><div class="l-main">' +
        '<div class="l-title">' + esc(d.name) + '</div><div class="l-sub">' + money(num(d.price)) + ' · ' + esc(d.cat || '') + '</div></div>' +
        '<span class="btn sm primary" aria-hidden="true">ضيف</span></div>';
    }).join('') : '<div class="empty">كل الأطباق في المنيو خلاص</div>') + '</div>' +
    '<div class="btn-row mt8"><button class="btn block" data-a="close-sheet" type="button">قفل</button></div>', 'ضيف طبق');
}
function zReceipt(o) {
  var s = DB.settings || {};
  var when = zWhenLabel(o.date, o.slot);
  var items = (o.lines || []).map(function (l) {
    return '<div>' + arNum(l.qty) + ' × ' + esc(l.name) + ' — ' + money(num(l.price) * num(l.qty)) + '</div>';
  }).join('');
  return '<div class="receipt"><h2>' + esc(s.name || D().name) + '</h2>' +
    '<div>' + esc(s.phone || '') + '</div><hr>' +
    '<div>طلب ' + arNum(o.no) + ' · ' + esc(o.name) + '</div>' +
    '<div>' + esc(when) + '</div>' +
    (o.area ? '<div>' + esc(o.area) + '</div>' : '') + '<hr>' +
    items + '<hr>' +
    '<div>الأصناف: ' + money(zOrderSub(o)) + '</div>' +
    '<div>التوصيل: ' + money(o.fee) + '</div>' +
    '<div><b>الإجمالي: ' + money(zOrderTotal(o)) + '</b></div><hr>' +
    '<div>شكرًا لتعاملكم معانا</div></div>';
}

/* ============================================================
   الأكشنز
   ============================================================ */
function zAct(a, id, mk, el) {
  if (!a || a.indexOf('z-') !== 0) return false;
  var parts = String(id || '').split('|');
  var write = /-do$|-qty$|-add$|-next$|-pay-do$|-cancel$|-madd-do$|-mqty$/;
  if (write.test(a) && typeof licCanWrite === 'function' && !licCanWrite()) { toast(licBlockedMsg(), true); return true; }
  switch (a) {
    case 'z-new': zNewSheet(); return true;
    case 'z-imp-do': {
      var io = zImportDo();
      if (!io) { toast('مفيش طلب للاستيراد', true); return true; }
      save(); closeSheet(); ZZ.ord = io.id; UI.tab = 'zo'; UI.rec = null; render();
      toast('اتاستورد طلب ' + (io.code || ('#' + arNum(io.no))) + ' — ضيف الأطباق الناقصة');
      return true;
    }
    case 'z-menu-link': {
      window.open(zOrderPage(), '_blank');
      return true;
    }
    case 'z-new-do': {
      var name = (($('#zo-name') || {}).value || '').trim();
      if (!name) { toast('اكتب اسم العميل', true); return true; }
      var phone = (($('#zo-phone') || {}).value || '').trim();
      var area = (($('#zo-area') || {}).value || '');
      var addr = (($('#zo-addr') || {}).value || '').trim();
      /* عميل مسجّل: نكمّل بياناته لو الحقول فاضية */
      mrecs('customers').forEach(function (c) {
        if (String(c.name) !== name) return;
        if (!phone) phone = c.phone || '';
        if (!addr) addr = c.address || '';
        if (!area) area = c.area || '';
      });
      var o = zCreate({
        name: name, phone: phone, area: area, address: addr,
        fee: zAreaFee(area),
        slot: (($('#zo-slot') || {}).value || zNowHM()),
        date: (($('#zo-date') || {}).value || todayISO()),
        note: (($('#zo-note') || {}).value || '').trim()
      });
      save(); closeSheet(); ZZ.ord = o.id; UI.tab = 'zo'; UI.rec = null; render();
      toast('اتفتح طلب #' + arNum(o.no) + ' — ضيف الأطباق');
      return true;
    }
    case 'z-order': closeSheet(); ZZ.ord = parts[0]; UI.tab = 'zo'; UI.rec = null; render(); return true;
    case 'z-back': ZZ.ord = ''; UI.tab = 'zo'; UI.rec = null; render(); return true;
    case 'z-odate': ZZ.odate = parts[0]; render(); return true;
    case 'z-ofilter': ZZ.ofilter = parts[0]; render(); return true;
    case 'z-mdate': ZZ.mdate = parts[0]; render(); return true;
    case 'z-kdate': ZZ.kdate = parts[0]; render(); return true;
    case 'z-pick': ZZ.q = ''; zPickSheet(parts[0]); return true;
    case 'z-q': ZZ.q = (el && el.value) || ''; zPickSheet(ZZ._pick || ''); return true;
    case 'z-add': {
      var o2 = zById(parts[0]);
      if (!o2) return true;
      ZZ._pick = parts[0];
      zAddLine(o2, parts[1]);
      save(); zPickSheet(parts[0]); render(true);
      return true;
    }
    case 'z-qty': {
      var o3 = zById(parts[0]);
      if (!o3) return true;
      var line = null;
      (o3.lines || []).forEach(function (l) { if (l.id === parts[1]) line = l; });
      if (!line) return true;
      var add = num(parts[2]);
      if (add > 0 && zRemain(o3.date, line.itemId) <= 0) { toast('كمية «' + line.name + '» خلصت', true); return true; }
      line.qty = num(line.qty) + add;
      if (line.qty <= 0) o3.lines = o3.lines.filter(function (l) { return l.id !== line.id; });
      save(); render(); return true;
    }
    case 'z-next': {
      var o4 = zById(parts[0]);
      if (!o4) return true;
      var nx = zNextStatus(o4);
      if (!nx) return true;
      o4.status = nx;
      save(); render();
      toast('الطلب بقى «' + zSt(nx).label + '»');
      return true;
    }
    case 'z-pay': zPaySheet(parts[0]); return true;
    case 'z-pay-do': {
      var o5 = zById(parts[0]);
      if (!o5) return true;
      if (!(o5.lines || []).length) { toast('الطلب فاضي', true); return true; }
      var pay = (($('#zo-pay') || {}).value || 'cash');
      var res = zClose(o5, pay);
      save(); closeSheet(); ZZ.ord = ''; UI.tab = 'zo'; render();
      openSheet(sheetHead('اتسلّم — ' + money(res.total)) +
        '<div class="note mb8">اتسجل في المبيعات، والكمية اتخصمت من منيو اليوم.</div>' +
        '<div class="btn-row"><button class="btn primary block" data-a="z-print" data-id="' + attr(o5.id) + '" type="button">اطبع الفاتورة</button>' +
        '<button class="btn block" data-a="close-sheet" type="button">تم</button></div>', 'تم');
      return true;
    }
    case 'z-cancel': {
      var o6 = zById(parts[0]);
      if (!o6) return true;
      o6.status = 'cancel';
      save(); ZZ.ord = ''; UI.tab = 'zo'; render(); toast('الطلب اتلغى');
      return true;
    }
    case 'z-wa': zWaSend(zById(parts[0]), parts[1]); return true;
    case 'z-print': {
      var o7 = zById(parts[0]);
      if (o7) printHTML(zReceipt(o7));
      return true;
    }
    case 'z-madd': zMenuAddSheet(parts[0]); return true;
    case 'z-madd-do': {
      var d0 = parts[0], it = parts[1];
      var r = mrec('dishes', it);
      var q = 10;
      if (String(r.prep) && num(r.prep) <= 0) q = 10;
      zMenuSet(d0, it, q);
      save(); closeSheet(); render(); toast('اتضاف للمنيو بكمية ' + arNum(q) + ' — عدّلها بالـ + و −');
      return true;
    }
    case 'z-mqty': {
      var date = parts[0], itemId = parts[1], delta = num(parts[2]);
      var row = zMenuIn(date, itemId);
      if (!row) return true;
      var next = num(row.qty) + delta;
      if (next <= 0) { toast('الحد الأدنى ١ — امسح الطبق من المنيو لو مش هتعمله', true); return true; }
      if (next < zSold(date, itemId)) { toast('فيه ' + arNum(zSold(date, itemId)) + ' مطبوخين ومحجوزين بالفعل', true); return true; }
      zMenuSet(date, itemId, next);
      save(); render(); return true;
    }
  }
  return false;
}

/* ============================================================
   التابات: الطلبات · المنيو · التحضير + المزيد
   ============================================================ */
var _tabDefs0 = tabDefs;
window.tabDefs = function () {
  var _t = [
    { k: 'home', label: 'الرئيسية', icon: TAB_ICON.home },
    { k: 'zo', label: 'الطلبات', icon: 'M7 3h10v18l-2.5-1.7L12 21l-2.5-1.7L7 21zM9.5 8h5M9.5 12h5' },
    { k: 'zm', label: 'المنيو', icon: 'M4 5h16v14H4zM8 9h8M8 13h8M8 17h5' },
    { k: 'zk', label: 'التحضير', icon: 'M5 10h14v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM9 6c0-1 1-1.5 1-2.5M13 6c0-1 1-1.5 1-2.5M17 6c0-1 1-1.5 1-2.5' }
  ];
  /* تاب التقارير موحّد — يظهر قبل «المزيد» */
  if (typeof sxOn === 'function' && sxOn()) _t.push({ k: 'sx', label: 'تقارير', icon: (TAB_ICON.rep || TAB_ICON.more) });
  _t.push({ k: 'more', label: 'المزيد', icon: TAB_ICON.more });
  return dedupeTabIcons(_t);
};

var _render0 = render;
window.render = function (keep) {
  if (UI.locked) return;
  var t = UI.rec ? '' : UI.tab;
  if (t === 'zo' || t === 'zm' || t === 'zk') {
    _render0(keep);
    var v = $('#view');
    if (v) {
      if (t === 'zo') {
        var o = ZZ.ord ? zById(ZZ.ord) : null;
        v.innerHTML = o ? zOrderView(o) : zOrders();
      } else if (t === 'zm') v.innerHTML = zMenuScreen();
      else v.innerHTML = zKitchen();
    }
    if (!keep) window.scrollTo(0, 0);
    if (typeof translateDOM === 'function') { try { translateDOM(document.body); } catch (e) { } }
    return;
  }
  _render0(keep);
};

/* الرئيسية: شاشة المطبخ مش شاشة المحل — ومعاها بانر الصورة */
var _viewHome0 = viewHome;
window.viewHome = function () {
  var h = zHome();
  if (typeof heroBand === 'function') { try { var _hb = heroBand(); if (_hb) h = '<div class="sec">' + _hb + '</div>' + h; } catch (e0) { } }
  return h;
};

/* كارت في «المزيد» بدل كارت المطبخ القديم */
function zMoreCard() {
  var t = todayISO();
  var todays = zOrdersOn(t), open = zOpenOrders();
  return '<div class="sec"><div class="sec-head"><h2>الطلبات والتوصيل</h2><span class="hint">' + arNum(todays.length) + ' النهاردة</span></div><div class="card">' +
    '<div class="kv"><span class="k">مفتوح دلوقتي</span><span class="v mono">' + arNum(open.length) + '</span></div>' +
    '<div class="kv"><span class="k">رسوم توصيل النهاردة</span><span class="v mono">' + money(zFeesOn(t)) + '</span></div>' +
    '<div class="kv"><span class="k">أطباق في منيو النهاردة</span><span class="v mono">' + arNum(zMenuList(t).length) + '</span></div>' +
    '<div class="btn-row mt12"><button class="btn primary block" data-a="tab" data-tab="zo" type="button">الطلبات</button>' +
    '<button class="btn block" data-a="tab" data-tab="zm" type="button">منيو النهاردة</button></div>' +
    '<div class="btn-row mt8"><button class="btn block" data-a="z-menu-link" type="button">منيو العميل — ابعت اللينك للعملاء</button></div></div></div>';
}

/* boot.js بينادي fnbAct — هنا بقى اسمه zAct */
window.fnbAct = zAct;

/* طلب وارد من منيو العميل؟ نفتحه ونستورده */
(function () {
  function check() {
    var d = zImportParse();
    if (!d) return;
    /* طلب وارد = صاحب المطبخ بيستورد، مش أول تشغيل — نقفل شاشة الترحيب الأول */
    try {
      var w = document.getElementById('nd-welcome');
      if (w) { w.hidden = true; w.style.display = 'none'; w.setAttribute('aria-hidden', 'true'); }
    } catch (e0) { }
    try { if (typeof UI !== 'undefined') { UI.tab = 'home'; UI.rec = null; } } catch (e) { }
    zSeed();
    setTimeout(function () { zImportSheet(d); }, 1400);
  }
  if (document.readyState === 'complete') setTimeout(check, 500);
  else window.addEventListener('load', function () { setTimeout(check, 500); });
})();
