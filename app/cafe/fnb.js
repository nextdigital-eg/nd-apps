/* ============================================================
   fnb.js — الصالة والطلبات (كافيه · مطعم · ساندوتشات · عصائر · حلويات · مخبز)
   ------------------------------------------------------------
   ١) فاتورة مفتوحة على الطاولة أو تيك أواي: تتفتح، تتزوّد أصناف، وتتقفل بيع.
   ٢) أحجام وإضافات بسعر، بتتحسب في سطر الفاتورة لوحده.
   ٣) شاشة تحضير (بار/مطبخ): جديد ← بيتحضر ← جاهز ← اتقدم.
   ٤) وصفة الصنف من الخامات: تكلفة حقيقية + خصم خامات أول ما الفاتورة تتقفل.
   ٥) سجل هالك بسبب، بيخصم من المخزون وبيظهر تكلفته.
   ٦) تقسيم الفاتورة على عدد الأفراد.
   كل حاجة على الجهاز — مفيش سيرفر.
   ============================================================ */

var FNB = { bill: '', q: '' };

/* مصطلحات المجال — القالب بيغيّرها، والافتراضي بتاع الأكل */
function fnbT(k) {
  var t = fnbCfg().terms || {};
  var def = {
    newOrder: 'طلب تيك أواي', waste: 'سجّل هالك', wasteTitle: 'سجّل هالك',
    kdsBtn: 'شاشة التحضير', recipesBtn: 'وصفات الأصناف وتكلفتها', floor: 'الصالة',
    bill: 'فاتورة', openBills: 'طلبات مفتوحة', addItem: '+ أضف صنف', send: 'ابعت للتحضير',
    items: 'الأصناف', tables: 'الطاولات', takeaway: 'تيك أواي',
    openStat: 'طلبات مفتوحة', openTotal: 'إجمالي المفتوح', inPrep: 'في التحضير'
  };
  return t[k] || def[k] || k;
}
/* بيانات ديمو: طلبات مفتوحة فعلية عشان الديمو مايفتحش على صفر */
function fnbSeedDemo() {
  if (!DEMO) return;
  var f = fnbDB();
  if (f._seeded || f.bills.length) return;
  f._seeded = 1;
  var menu = fnbMenuMod(); if (!menu) return;
  var items = mrecs(menu.k).slice(0, 4);
  if (!items.length) return;
  var tm = fnbTablesMod();
  var t1 = tm ? mrecs(tm.k)[0] : null;
  var b1 = fnbNewBill({ tableId: t1 ? t1.id : '', tableName: t1 ? mtitle(tm, t1) : '', guests: 2, waiter: 'حسن' });
  fnbAddLine(b1, items[0], { qty: 2, size: (fnbSizes()[0] || {}).k || '', extras: [] });
  fnbAddLine(b1, items[1], { qty: 1, size: '', extras: [] });
  b1.lines[0].kds = 'new';
  var b2 = fnbNewBill({ guests: 1, pickup: fnbDefaultPickup() });
  fnbAddLine(b2, items[2] || items[0], { qty: 1, size: '', extras: [] });
  b2.lines[0].kds = 'cook';
  f.bills.forEach(function (b) { b.openedAt = new Date(Date.now() - 12 * 60000).toISOString(); });
}


function fnbCfg() { return D().fnb || {}; }
function fnbOn() { var c = fnbCfg(); return !!(c && c.enabled !== false && (c.menu || c.tables || c.raw)); }
function fnbR2(x) { return Math.round(num(x) * 100) / 100; }
function fnbDB() {
  if (!DB.fnb || typeof DB.fnb !== 'object') DB.fnb = {};
  var f = DB.fnb;
  if (!Array.isArray(f.bills)) f.bills = [];
  if (!Array.isArray(f.waste)) f.waste = [];
  if (!f.bom || typeof f.bom !== 'object') f.bom = {};
  if (!f.seq) f.seq = 1;
  return f;
}
function fnbModByKey(k) {
  if (!k) return null;
  var all = MODS();
  for (var i = 0; i < all.length; i++) if (all[i].k === k) return all[i];
  return null;
}
/* المنيو = موديول الأصناف (أو السجل الأساسي لو التطبيق مفيهوش موديولات) */
function fnbMenuMod() {
  var c = fnbCfg(), m = fnbModByKey(c.menu);
  if (m) return m;
  var rec = D().record || {}, rk = rec.key || 'items';
  m = fnbModByKey(rk);
  if (m) return m;
  /* في تطبيقات كتير الأصناف هي «السجل الأساسي» مش موديول — بنبنيها موديول مؤقت */
  return {
    k: rk, t: 'record', label: rec.label || 'الأصناف', one: rec.one || 'صنف',
    title: rec.title || 'name', sub: rec.sub || '', fields: rec.fields || [],
    nav: false, statuses: [], statusField: '',
    price: st().price || 'price', cost: st().cost || 'cost'
  };
}
function fnbTablesMod() { return fnbModByKey(fnbCfg().tables); }
function fnbRawMod() {
  var c = fnbCfg(), m = fnbModByKey(c.raw);
  if (m) return m;
  var all = MODS();
  for (var i = 0; i < all.length; i++) if (all[i].t === 'stock' && all[i] !== fnbMenuMod()) return all[i];
  return null;
}
function fnbWasteMod() { return fnbModByKey(fnbCfg().waste); }
function fnbNameKey(mod) { return (mod && mod.title) || 'name'; }
function fnbPriceKey(mod) { return (mod && mod.price) || st().price || 'price'; }
function fnbCostKey(mod) { return (mod && mod.cost) || st().cost || 'cost'; }
function fnbItemName(r) { var m = fnbMenuMod(); return (r && (r[fnbNameKey(m)] || r.name)) || 'صنف'; }
function fnbItemPrice(r) {
  var m = fnbMenuMod(), dp = dayPriceOf(r.id);
  return dp != null ? dp : num(r[fnbPriceKey(m)]);
}
function fnbSizes() { var s = fnbCfg().sizes; return Array.isArray(s) ? s : []; }
function fnbExtras() { var s = fnbCfg().extras; return Array.isArray(s) ? s : []; }
function fnbSizeOf(k) {
  var list = fnbSizes();
  for (var i = 0; i < list.length; i++) if (list[i].k === k) return list[i];
  return null;
}
function fnbExtraOf(k) {
  var list = fnbExtras();
  for (var i = 0; i < list.length; i++) if (list[i].k === k) return list[i];
  return null;
}
function fnbExtraSum(keys) {
  var s = 0;
  (keys || []).forEach(function (k) { var e = fnbExtraOf(k); if (e) s += num(e.p); });
  return s;
}
function fnbLineUnit(line) {
  var sz = fnbSizeOf(line.size);
  return fnbR2(num(line.price) + (sz ? num(sz.d) : 0) + fnbExtraSum(line.extras));
}
function fnbLineTotal(line) { return fnbR2(fnbLineUnit(line) * num(line.qty)); }
function fnbBillTotal(bill) {
  var items = fnbR2((bill && bill.lines ? bill.lines : []).reduce(function (s, l) { return s + fnbLineTotal(l); }, 0));
  return fnbR2(items + (num(bill && bill.fee) || 0));
}
function fnbBillLabel(bill) {
  if (!bill) return '';
  if (bill.tableName) return (typeof arText === 'function' ? arText(bill.tableName) : bill.tableName);
  if (bill.kind === 'delivery') return 'توصيل ' + arNum(bill.no) + (bill.customer ? ' · ' + bill.customer : '');
  return fnbT('takeaway') + ' ' + arNum(bill.no);
}
function fnbBillById(id) {
  var list = fnbDB().bills;
  for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
  return null;
}
function fnbOpenBills() { return fnbDB().bills.filter(function (b) { return b.status === 'open'; }); }
function fnbBillForTable(tableId) {
  var list = fnbOpenBills();
  for (var i = 0; i < list.length; i++) if (list[i].tableId === tableId) return list[i];
  return null;
}
function fnbLineById(bill, lineId) {
  if (!bill || !bill.lines) return null;
  for (var i = 0; i < bill.lines.length; i++) if (bill.lines[i].id === lineId) return bill.lines[i];
  return null;
}
function fnbDefaultPickup() {
  var d = new Date(Date.now() + 15 * 60000);
  return pad(d.getHours()) + ':' + pad(d.getMinutes());
}
function fnbNewBill(opts) {
  opts = opts || {};
  var f = fnbDB();
  var bill = {
    id: uid('fb'), no: f.seq++, tableId: opts.tableId || '', tableName: opts.tableName || '', pickup: opts.pickup || '',
    guests: num(opts.guests) || 1, waiter: opts.waiter || '', openedAt: new Date().toISOString(),
    kind: opts.kind || 'takeaway', customer: opts.customer || '', phone: opts.phone || '',
    address: opts.address || '', fee: num(opts.fee) || 0,
    status: 'open', lines: [], pay: '', total: 0
  };
  f.bills.push(bill);
  return bill;
}
function fnbAddLine(bill, item, o) {
  o = o || {};
  var qty = num(o.qty) || 1;
  var size = o.size || '';
  var extras = Array.isArray(o.extras) ? o.extras : [];
  /* نفس الصنف بنفس الحجم والإضافات = سطر واحد بكمية أكبر */
  for (var i = 0; i < bill.lines.length; i++) {
    var l = bill.lines[i];
    if (l.itemId === item.id && (l.size || '') === size && String((l.extras || []).join(',')) === String(extras.join(',')) && l.kds !== 'served') {
      l.qty = fnbR2(num(l.qty) + qty);
      return l;
    }
  }
  var line = {
    id: uid('fl'), itemId: item.id, name: fnbItemName(item), qty: qty,
    price: fnbItemPrice(item), size: size, extras: extras, note: o.note || '',
    kds: '', addedAt: new Date().toISOString()
  };
  bill.lines.push(line);
  return line;
}
/* ---------- وصفة الصنف: خامات + كمية ---------- */
function fnbBom(itemId) {
  var b = fnbDB().bom[itemId];
  return Array.isArray(b) ? b : [];
}
function fnbBomCost(itemId) {
  var raw = fnbRawMod();
  if (!raw) return 0;
  return fnbR2(fnbBom(itemId).reduce(function (s, p) {
    var r = mrec(raw.k, p.rawId);
    if (!r) return s;
    return s + num(p.qty) * num(r[fnbCostKey(raw)]);
  }, 0));
}
function fnbItemCost(item) {
  var m = fnbMenuMod();
  var direct = num(item[fnbCostKey(m)]);
  var bom = fnbBomCost(item.id);
  return bom > 0 ? bom : direct;
}
function fnbDeductBom(itemId, qty) {
  var raw = fnbRawMod();
  if (!raw) return 0;
  var qk = st().qty || 'qty', n = 0;
  fnbBom(itemId).forEach(function (p) {
    var r = mrec(raw.k, p.rawId);
    if (!r) return;
    var use = num(p.qty) * num(qty);
    if (!use) return;
    r[raw.qty || qk] = fnbR2(num(r[raw.qty || qk]) - use);
    n++;
  });
  return n;
}
/* ---------- إغلاق الفاتورة = بيع ---------- */
function fnbClose(bill, pay) {
  if (!bill) return null;
  var sh = (typeof shiftOpen === 'function') ? shiftOpen() : null;
  /* رقم الفاتورة بيتاخد مرة واحدة للطلب كله — مش سطر سطر */
  var invNo = (typeof invSeqNext === 'function' ? invSeqNext() : '');
  var menu = fnbMenuMod();
  var ids = [];
  bill.lines.forEach(function (l) {
    var unit = fnbLineUnit(l), qty = num(l.qty);
    var item = menu ? mrec(menu.k, l.itemId) : null;
    var cost = item ? fnbItemCost(item) : 0;
    var sale = {
      id: uid('sl'), at: new Date().toISOString(), date: todayISO(),
      recId: l.itemId, recName: l.name + (l.size ? ' (' + (fnbSizeOf(l.size) || {}).label + ')' : '') + (l.extras && l.extras.length ? ' + ' + l.extras.map(function (k) { return (fnbExtraOf(k) || {}).label || k; }).join(' + ') : ''),
      qty: qty, price: unit, cost: cost, total: fnbR2(unit * qty), pay: pay || 'cash', no: invNo,
      src: 'fnb', billId: bill.id, table: bill.tableName || '', shift: sh ? sh.id : ''
    };
    DB.sales.push(sale);
    ids.push(sale.id);
    /* خصم الصنف نفسه لو المنيو بيتتبّع بالمخزون */
    if (item && hasStock() && item[st().qty || 'qty'] != null) {
      item[st().qty || 'qty'] = fnbR2(num(item[st().qty || 'qty']) - qty);
    }
    /* خصم خامات الوصفة */
    fnbDeductBom(l.itemId, qty);
    l.kds = 'served';
  });
  bill.status = 'closed';
  bill.invNo = invNo;
  bill.closedAt = new Date().toISOString();
  bill.pay = pay || 'cash';
  bill.total = fnbBillTotal(bill);
  bill.saleIds = ids;
  /* الطاولة تفضى لوحدها */
  var tm = fnbTablesMod();
  if (tm && bill.tableId) {
    var t = mrec(tm.k, bill.tableId);
    if (t && tm.statuses && tm.statuses.length) {
      var free = tm.statuses.filter(function (s) { return /فاضي|متاح|free/i.test(String(s.k) + ' ' + String(s.label)); })[0];
      if (free) t[tm.statusField || 'status'] = free.k;
    }
  }
  if (typeof logAct === 'function') logAct('فاتورة ' + (bill.tableName || 'تيك أواي'), money(bill.total) + ' · ' + arNum(bill.lines.length) + ' سطر');
  return { total: bill.total, ids: ids };
}
/* ---------- شاشة التحضير ---------- */
function fnbKdsLines() {
  var out = [];
  fnbOpenBills().forEach(function (b) {
    (b.lines || []).forEach(function (l) {
      if (!l.kds || l.kds === 'served') return;
      out.push({ bill: b, line: l });
    });
  });
  return out.sort(function (a, b) { return String(a.line.addedAt).localeCompare(String(b.line.addedAt)); });
}
function fnbKdsCount() { return fnbKdsLines().length; }
function fnbKdsLabel(k) { return k === 'new' ? 'جديد' : k === 'cook' ? 'بيتحضر' : k === 'ready' ? 'جاهز' : k === 'served' ? 'اتقدم' : 'لسه ما اتبعتش'; }
function fnbKdsNext(k) { return k === 'new' ? 'cook' : k === 'cook' ? 'ready' : k === 'ready' ? 'served' : ''; }
/* ---------- الهالك ---------- */
function fnbWasteAdd(o) {
  var f = fnbDB();
  var row = {
    id: uid('fw'), at: new Date().toISOString(), date: todayISO(),
    kind: o.kind, refId: o.refId, name: o.name, qty: num(o.qty),
    unitCost: num(o.unitCost), cost: fnbR2(num(o.qty) * num(o.unitCost)), reason: o.reason || ''
  };
  f.waste.push(row);
  /* خصم من المخزون: خامة أو صنف */
  var mod = o.kind === 'raw' ? fnbRawMod() : fnbMenuMod();
  if (mod && o.refId) {
    var r = mrec(mod.k, o.refId);
    if (r && r[st().qty || 'qty'] != null) r[st().qty || 'qty'] = fnbR2(num(r[st().qty || 'qty']) - num(o.qty));
  }
  /* لو المجال عنده موديول هالك جاهز، بنسجل فيه كمان عشان التقارير تشوفه */
  var wm = fnbWasteMod();
  if (wm) {
    var rec = { id: uid('rc'), since: todayISO(), createdAt: new Date().toISOString() };
    var flds = wm.fields || [];
    var nameF = flds.filter(function (x) { return /name|صنف|بيان/i.test(String(x.k) + ' ' + String(x.label)); })[0];
    var qtyF = flds.filter(function (x) { return /qty|كمية|عدد/i.test(String(x.k) + ' ' + String(x.label)) && !x.money; })[0];
    var valF = flds.filter(function (x) { return x.money; })[0];
    var whyF = flds.filter(function (x) { return /reason|سبب/i.test(String(x.k) + ' ' + String(x.label)); })[0];
    if (nameF) rec[nameF.k] = row.name;
    if (qtyF) rec[qtyF.k] = row.qty;
    if (valF) rec[valF.k] = row.cost;
    if (whyF) rec[whyF.k] = row.reason;
    if (wm.statuses && wm.statuses.length) rec[wm.statusField || 'status'] = wm.statuses[0].k;
    mrecs(wm.k).push(rec);
  }
  return row;
}
function fnbWasteTotal() {
  var t = todayISO();
  return fnbR2(fnbDB().waste.filter(function (w) { return w.date === t; }).reduce(function (s, w) { return s + num(w.cost); }, 0));
}
/* ---------- الطباعة ---------- */
function fnbBillHTML(bill) {
  var s = DB.settings || {};
  var h = '<div class="receipt"><h2>' + esc(s.name || D().name) + '</h2>' +
    '<div>' + esc(s.address || '') + (s.phone ? ' · ' + esc(s.phone) : '') + '</div><hr>' +
    '<div>فاتورة ' + esc(String(bill.invNo || bill.no || '')) + (bill.tableName ? ' · ' + esc(bill.tableName) : '') + '</div>' +
    '<div>التاريخ: ' + esc(fullDate(todayISO(bill.openedAt))) + ' · ' + esc(fnbClock(bill.openedAt)) + '</div><hr>';
  (bill.lines || []).forEach(function (l) {
    var sz = fnbSizeOf(l.size), ex = (l.extras || []).map(function (k) { return (fnbExtraOf(k) || {}).label || k; });
    h += '<div>' + arNum(l.qty) + ' × ' + esc(l.name) + (sz ? ' ' + esc(sz.label) : '') + (ex.length ? ' + ' + esc(ex.join(' + ')) : '') + ' — ' + money(fnbLineTotal(l)) + '</div>';
  });
  h += '<hr><div><b>الإجمالي: ' + money(fnbBillTotal(bill)) + '</b></div>' +
    '<div>' + (bill.pay === 'credit' ? 'على الحساب' : (bill.pay ? fnbPayLabel(bill.pay) : 'غير مدفوع بعد')) + '</div><hr><div>شكرًا لتعاملكم معانا</div></div>';
  return h;
}
function fnbClock(iso) {
  var d = new Date(iso || Date.now());
  if (isNaN(d.getTime())) return '';
  return fmtTime(pad(d.getHours()) + ':' + pad(d.getMinutes()));
}
function fnbAge(iso) {
  var d = new Date(iso || Date.now());
  if (isNaN(d.getTime())) return '';
  var m = Math.max(0, Math.round((Date.now() - d.getTime()) / 60000));
  /* أقل من دقيقة: مفيش شيب «٠ د» — الشيب بيظهر بس لما يبقى فيه وقت فعلي */
  if (m < 1) return '';
  return m < 60 ? 'فاتح من ' + arNum(m) + ' د' : 'فاتح من ' + arNum(Math.floor(m / 60)) + ' س ' + arNum(m % 60) + ' د';
}

/* ============================================================
   الشاشات
   ============================================================ */
function fnbTableCard(t) {
  var tm = fnbTablesMod();
  var bill = fnbBillForTable(t.id);
  var stt = bill ? 'مشغولة' : String(t[tm.statusField || 'status'] || 'فاضية');
  /* اللون من الحالة نفسها: طاولة حالتها «مشغولة» من غير فاتورة مفتوحة لازم تبان مشغولة */
  var cls = (bill || /مشغول/.test(stt)) ? 'on' : /محجوز/.test(stt) ? 'res' : /مقفول/.test(stt) ? 'off' : 'free';
  var full = String(mtitle(tm, t) || '');
  /* رقم الطاولة هو البطل: «طاولة 7» بتتقري «7» كبير و«طاولة» صغيرة تحته */
  var mnum = full.match(/^(.*?)(\d+)\s*$/);
  var big = mnum ? (typeof arNum === 'function' ? arNum(mnum[2]) : mnum[2]) : full;
  var small = mnum ? mnum[1].trim() : '';
  var seats = t.seats ? (arNum(t.seats) + ' كراسي') : '';
  return '<button class="fnb-tbl ' + cls + '" data-a="fnb-table" data-id="' + attr(t.id) + '" type="button">' +
    '<span class="fnb-tbl-badge">' + esc(stt || 'فاضية') + '</span>' +
    (small ? '<span class="fnb-tbl-lbl">' + esc(small) + '</span>' : '') +
    '<span class="fnb-tbl-n">' + esc(big) + '</span>' +
    '<span class="fnb-tbl-s">' + (bill ? money(fnbBillTotal(bill)) + (fnbAge(bill.openedAt) ? ' · ' + fnbAge(bill.openedAt) : '') : esc(seats)) + '</span>' +
    '</button>';
}
function viewFnb() {
  fnbSeedDemo();
  if (FNB.bill) {
    var b0 = fnbBillById(FNB.bill);
    if (b0) return viewFnbBill(b0);
    FNB.bill = '';
  }
  var open = fnbOpenBills();
  var openTotal = open.reduce(function (s, b) { return s + fnbBillTotal(b); }, 0);
  var h = '<div class="sec"><div class="sec-head"><h2>' + esc(fnbCfg().label || 'الصالة والطلبات') + '</h2><span class="hint">' + arNum(open.length) + ' مفتوح</span></div>' +
    '<div class="stat-grid">' +
    '<div class="stat"><div class="k">' + esc(fnbT('openStat')) + '</div><div class="v mono">' + arNum(open.length) + '</div></div>' +
    '<div class="stat"><div class="k">' + esc(fnbT('openTotal')) + '</div><div class="v mono">' + money(openTotal) + '</div></div>' +
    (fnbOn() && fnbKdsCount() ? '<div class="stat"><div class="k">' + esc(fnbT('inPrep')) + '</div><div class="v mono">' + arNum(fnbKdsCount()) + '</div></div>' : '') +
    (fnbDB().waste.length ? '<div class="stat"><div class="k">هالك النهاردة</div><div class="v mono">' + money(fnbWasteTotal()) + '</div></div>' : '') +
    '</div></div>';
  var tm = fnbTablesMod();
  if (tm) {
    var tables = mrecs(tm.k);
    h += '<div class="sec"><div class="sec-head"><h2>' + esc(tm.label) + '</h2><span class="hint">دوس على الطاولة تفتح فاتورة</span></div>' +
      (tables.length ? '<div class="fnb-floor">' + tables.map(fnbTableCard).join('') + '</div>'
        : '<div class="empty">مفيش طاولات — ضيفها من «' + esc(tm.label) + '»</div>') + '</div>';
  }
  h += '<div class="sec"><div class="sec-head"><h2>' + esc(fnbT('openBills')) + '</h2><span class="hint">' + arNum(open.length) + '</span></div><div class="card tight">' +
    (open.length ? open.map(function (b) {
      return '<div class="list-row"><div class="l-main" data-a="fnb-bill" data-id="' + attr(b.id) + '">' +
        '<div class="l-title">' + esc(fnbBillLabel(b)) + ' · ' + money(fnbBillTotal(b)) + '</div>' +
        '<div class="l-sub">' + arNum((b.lines || []).length) + ' سطر · فتحت ' + fnbAge(b.openedAt) +
        (b.pickup ? ' · استلام ' + esc(fmtTime(b.pickup)) : '') + (b.guests > 1 ? ' · ' + arNum(b.guests) + ' أفراد' : '') + '</div></div>' +
        '<button class="btn sm" data-a="fnb-bill" data-id="' + attr(b.id) + '" type="button">افتح</button></div>';
    }).join('') : '<div class="empty">مفيش طلبات مفتوحة</div>') + '</div>' +
    '<div class="btn-row mt8"><button class="btn primary block" data-a="fnb-takeaway" type="button">+ ' + esc(fnbT('newOrder')) + '</button></div></div>';
  h += '<div class="sec"><div class="btn-row">' +
    '<button class="btn block" data-a="fnb-kds" type="button">' + esc(fnbT('kdsBtn')) + ' (' + arNum(fnbKdsCount()) + ')</button>' +
    '<button class="btn block" data-a="fnb-waste" type="button">' + esc(fnbT('waste')) + '</button>' +
    '<button class="btn block" data-a="fnb-recipes" type="button">' + esc(fnbT('recipesBtn')) + '</button>' +
    '</div><div class="hintline mt8">كل حاجة بتتحسب على الجهاز. الفاتورة لما تتقفل بتتسجل في المبيعات وبتخصم الخامات لوحده.</div></div>';
  return h;
}
function viewFnbBill(bill) {
  var total = fnbBillTotal(bill);
  var _age = fnbAge(bill.openedAt);
  var h = '<div class="sec"><div class="sec-head"><h2>' + esc(fnbBillLabel(bill)) + '</h2>' + (_age ? '<span class="hint">' + _age + '</span>' : '') + '</div>' +
    '<div class="card"><div class="kv"><span class="k">أفراد</span><span class="v mono">' + arNum(bill.guests) + '</span></div>' +
    (bill.pickup ? '<div class="kv"><span class="k">وقت الاستلام</span><span class="v mono">' + esc(fmtTime(bill.pickup)) + '</span></div>' : '') +
    (bill.waiter ? '<div class="kv"><span class="k">الويتر</span><span class="v">' + esc(bill.waiter) + '</span></div>' : '') +
    (bill.kind === 'delivery'
      ? '<div class="kv"><span class="k">العميل</span><span class="v">' + esc(bill.customer || '') + '</span></div>' +
        '<div class="kv"><span class="k">الموبايل</span><span class="v mono" dir="ltr">' + esc(bill.phone || '') + '</span></div>' +
        '<div class="kv"><span class="k">العنوان</span><span class="v">' + esc(bill.address || '') + '</span></div>' +
        '<div class="kv"><span class="k">رسوم التوصيل</span><span class="v mono">' + money(bill.fee || 0) + '</span></div>'
      : '') +
    '<div class="kv"><span class="k">الإجمالي</span><span class="v mono">' + money(total) + '</span></div></div></div>';
  h += '<div class="sec"><div class="sec-head"><h2>الأصناف</h2><span class="hint">' + arNum((bill.lines || []).length) + '</span></div><div class="card tight">' +
    ((bill.lines || []).length ? bill.lines.map(function (l) {
      var sz = fnbSizeOf(l.size), ex = (l.extras || []).map(function (k) { return (fnbExtraOf(k) || {}).label || k; });
      var bits = [];
      if (sz) bits.push(sz.label);
      if (ex.length) bits.push(ex.join(' + '));
      var _it = mrec((fnbMenuMod() || {}).k, l.itemId);
      return '<div class="list-row">' + (typeof window.itemThumb === 'function' ? window.itemThumb(_it || { name: l.name }) : '') + '<div class="l-main"><div class="l-title">' + esc(l.name) + '</div>' +
        '<div class="l-sub">' + arNum(l.qty) + ' × ' + money(fnbLineUnit(l)) + (l.qty > 1 ? ' = ' + money(fnbLineTotal(l)) : '') + (bits.length ? ' · ' + esc(bits.join(' · ')) : '') +
        (l.kds ? ' · ' + esc(fnbKdsLabel(l.kds)) : '') + '</div></div>' +
        '<button class="btn sm" data-a="fnb-qty" data-id="' + attr(bill.id + '|' + l.id + '|1') + '" type="button">+</button>' +
        '<button class="btn sm soft" data-a="fnb-qty" data-id="' + attr(bill.id + '|' + l.id + '|-1') + '" type="button">−</button>' +
        '</div>';
    }).join('') : '<div class="empty">لسه مفيش أصناف — دوس «أضف صنف»</div>') + '</div>' +
    '<div class="btn-row mt8"><button class="btn primary block" data-a="fnb-menu" data-id="' + attr(bill.id) + '" type="button">+ أضف صنف</button></div></div>';
  var unsent = (bill.lines || []).filter(function (l) { return !l.kds; }).length;
  h += '<div class="sec"><div class="btn-row">' +
    (unsent ? '<button class="btn block" data-a="fnb-send" data-id="' + attr(bill.id) + '" type="button">ابعت للتحضير (' + arNum(unsent) + ')</button>' : '') +
    '<button class="btn block" data-a="fnb-split" data-id="' + attr(bill.id) + '" type="button">تقسيم الفاتورة</button>' +
    '<button class="btn block" data-a="fnb-print" data-id="' + attr(bill.id) + '" type="button">اطبع الفاتورة</button>' +
    '</div><div class="btn-row mt8"><button class="btn primary block" data-a="fnb-pay" data-id="' + attr(bill.id) + '" type="button">إغلاق ودفع ' + money(total) + '</button>' +
    '<button class="btn block" data-a="fnb-back" type="button">رجوع للصالة</button></div></div>';
  return h;
}
function viewKds() {
  var rows = fnbKdsLines();
  var h = '<div class="sec"><div class="sec-head"><h2>' + esc(fnbCfg().kdsLabel || 'شاشة التحضير') + '</h2><span class="hint">' + arNum(rows.length) + ' تذكرة</span></div>';
  h += rows.length ? '<div class="card tight">' + rows.map(function (x) {
    var l = x.line, next = fnbKdsNext(l.kds);
    return '<div class="list-row"><div class="l-main"><div class="l-title">' + arNum(l.qty) + ' × ' + esc(l.name) +
      (l.size ? ' (' + esc((fnbSizeOf(l.size) || {}).label) + ')' : '') + '</div>' +
      '<div class="l-sub">' + esc(fnbBillLabel(x.bill)) + (x.bill.pickup ? ' · استلام ' + esc(fmtTime(x.bill.pickup)) : '') + ' · ' + fnbAge(l.addedAt) + ' · ' + esc(fnbKdsLabel(l.kds)) + '</div></div>' +
      (next ? '<button class="btn sm ' + (l.kds === 'ready' ? 'ok' : 'primary') + '" data-a="fnb-kds-set" data-id="' + attr(x.bill.id + '|' + l.id) + '" type="button">' + esc(fnbKdsLabel(next)) + '</button>' : '') +
      '</div>';
  }).join('') + '</div>' : '<div class="empty">مفيش طلبات في التحضير دلوقتي — افتح «الصالة والطلبات» وابعت طلب للتحضير</div>';
  h += '<div class="btn-row mt12"><button class="btn block" data-a="fnb-back" type="button">رجوع للصالة</button></div></div>';
  return h;
}
function fnbRecipesView() {
  var menu = fnbMenuMod();
  if (!menu) return '<div class="empty">مفيش أصناف</div>';
  var list = mrecs(menu.k);
  var h = '<div class="sec"><div class="sec-head"><h2>وصفات الأصناف وتكلفتها</h2><span class="hint">' + arNum(list.length) + ' صنف</span></div><div class="card tight">' +
    list.map(function (r) {
      var cost = fnbItemCost(r), price = fnbItemPrice(r);
      var margin = price > 0 ? Math.round((price - cost) / price * 100) : 0;
      var n = fnbBom(r.id).length;
      return '<div class="list-row"><div class="l-main" data-a="fnb-bom" data-id="' + attr(r.id) + '"><div class="l-title">' + esc(fnbItemName(r)) + '</div>' +
        '<div class="l-sub">تكلفة ' + money(cost) + ' · بيع ' + money(price) + (n ? ' · ' + arNum(n) + ' خامة' : ' · مفيش وصفة') + '</div></div>' +
        '<span class="st ' + (margin >= 50 ? 'done' : margin >= 30 ? 'booked' : 'noshow') + '">' + arNum(margin) + '%</span></div>';
    }).join('') + '</div><div class="hintline mt8">الهامش = (سعر البيع − التكلفة) ÷ سعر البيع. التكلفة بتتحسب من خامات الوصفة لو موجودة.</div>' +
    '<div class="btn-row mt12"><button class="btn block" data-a="fnb-back" type="button">رجوع</button></div></div>';
  return h;
}

/* ============================================================
   الشيتات (النوافذ)
   ============================================================ */
function fnbNormPickup(v) {
  v = String(v || '').trim().replace(/[\u0660-\u0669]/g, function (d) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); }).replace(/\s+/g, '');
  var m = v.match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return fnbDefaultPickup();
  var h = Math.min(23, parseInt(m[1], 10)), mi = Math.min(59, parseInt(m[2], 10));
  return pad(h) + ':' + pad(mi);
}
function fnbNewBillSheet(tableId) {
  var tm = fnbTablesMod();
  var t = tm && tableId ? mrec(tm.k, tableId) : null;
  openSheet(sheetHead(t ? fnbT('bill') + ' ' + mtitle(tm, t) : fnbT('newOrder')) +
    '<div class="field"><label for="fb-g">عدد الأفراد</label><input id="fb-g" inputmode="numeric" value="' + (t ? attr(num(t.seats) || 1) : '1') + '"></div>' +
    (t ? '' :
      /* نوع الطلب: تيك أواي ولا توصيل — التوصيل بياخد عميل وعنوان ورسوم */
      '<div class="field"><label for="fb-kind">نوع الطلب</label><select id="fb-kind" data-a="fnb-kind">' +
        '<option value="takeaway">تيك أواي</option><option value="delivery">توصيل</option></select></div>' +
      '<div id="fb-dlv" hidden>' +
        '<div class="field"><label for="fb-name">اسم العميل</label><input id="fb-name" value=""></div>' +
        '<div class="field"><label for="fb-phone">الموبايل</label><input id="fb-phone" type="tel" inputmode="numeric" dir="ltr" value=""></div>' +
        '<div class="field"><label for="fb-addr">العنوان</label><input id="fb-addr" value=""></div>' +
        '<div class="field"><label for="fb-fee">رسوم التوصيل</label><input id="fb-fee" inputmode="numeric" dir="ltr" placeholder="15" value="15"></div>' +
      '</div>' +
      '<div class="field"><label for="fb-p">وقت الاستلام (٢٤ ساعة)</label><input id="fb-p" type="text" inputmode="numeric" dir="ltr" placeholder="14:30" value="' + attr(fnbDefaultPickup()) + '"></div>') +
    '<div class="field"><label for="fb-w">الويتر (اختياري)</label><input id="fb-w" value=""></div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="fnb-new-do" data-id="' + attr(tableId || '') + '" type="button">افتح الفاتورة</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">إلغاء</button></div>', 'فاتورة جديدة');
}
function fnbMenuSheet(billId) {
  var menu = fnbMenuMod();
  if (!menu) { toast('مفيش أصناف', true); return; }
  var q = String(FNB.q || '').trim().toLowerCase();
  var list = mrecs(menu.k).filter(function (r) {
    if (!q) return true;
    return (fnbItemName(r) + ' ' + (r.barcode || '')).toLowerCase().indexOf(q) >= 0;
  });
  openSheet(sheetHead('أضف صنف') +
    '<div class="searchbar"><input type="search" id="fnb-q" placeholder="دوّر على صنف" value="' + attr(FNB.q || '') + '" data-a="fnb-q"></div>' +
    '<div class="card tight">' + (list.length ? list.slice(0, 60).map(function (r) {
      return '<div class="list-row" data-a="fnb-pick" data-id="' + attr(billId + '|' + r.id) + '">' +
        (typeof window.itemThumb === 'function' ? window.itemThumb(r) : '') +
        '<div class="l-main"><div class="l-title">' + esc(fnbItemName(r)) + '</div><div class="l-sub">' + money(fnbItemPrice(r)) + '</div></div>' +
        '<span class="btn sm primary" aria-hidden="true">أضف</span></div>';
    }).join('') : '<div class="empty">مفيش صنف بالاسم ده</div>') + '</div>' +
    '<div class="btn-row mt8"><button class="btn block" data-a="close-sheet" type="button">قفل</button></div>', 'أضف صنف');
}
function fnbAddSheet(billId, itemId) {
  var menu = fnbMenuMod(), r = mrec(menu.k, itemId);
  if (!r) return;
  var sizes = fnbSizes(), extras = fnbExtras(), midSize = Math.floor(sizes.length / 2);
  openSheet(sheetHead('أضف ' + fnbItemName(r)) +
    (sizes.length ? '<div class="field"><label>الحجم</label><div class="btn-row">' + sizes.map(function (s, i) {
      return '<button class="btn block' + (i === midSize ? ' primary' : '') + '" data-a="fnb-size" data-id="' + attr(s.k) + '" type="button">' + esc(s.label) +
        (num(s.d) ? ' ' + (num(s.d) > 0 ? '+' : '−') + money(Math.abs(num(s.d))) : '') + '</button>';
    }).join('') + '</div></div>' : '') +
    (extras.length ? '<div class="field"><label>إضافات</label>' + extras.map(function (e) {
      return '<label class="fnb-chk"><input type="checkbox" data-a="fnb-extra" value="' + attr(e.k) + '"> ' + esc(e.label) + (num(e.p) ? ' +' + money(e.p) : '') + '</label>';
    }).join('') + '</div>' : '') +
    '<div class="two"><div class="field"><label for="fb-qty">الكمية</label><input id="fb-qty" inputmode="numeric" value="1"></div>' +
    '<div class="field"><label for="fb-note">ملاحظة</label><input id="fb-note" placeholder="من غير سكر…"></div></div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="fnb-add" data-id="' + attr(billId + '|' + itemId) + '" type="button">أضف للفاتورة</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">إلغاء</button></div>', 'أضف صنف');
}
function fnbPaySheet(billId) {
  var bill = fnbBillById(billId);
  if (!bill) return;
  var total = fnbBillTotal(bill);
  openSheet(sheetHead('إغلاق الفاتورة') +
    '<div class="total-box"><span>' + esc(fnbBillLabel(bill)) + '</span><b class="mono">' + money(total) + '</b></div>' +
    '<div class="field"><label for="fb-pay">الدفع</label><select id="fb-pay"><option value="cash">كاش</option><option value="wallet">محفظة (فودافون كاش)</option><option value="insta">إنستاباي</option><option value="card">فيزا</option><option value="credit">على الحساب</option></select></div>' +
    '<div id="fnb-msg" class="hintline"></div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="fnb-pay-do" data-id="' + attr(billId) + '" type="button">اقفل وسجّل البيع</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">لسه</button></div>' +
    '<div class="hintline mt8">أول ما تقفل: بتتسجل في المبيعات، بتخصم الخامات، والطاولة تفضى.</div>', 'إغلاق الفاتورة');
}
function fnbSplitSheet(billId) {
  var bill = fnbBillById(billId);
  if (!bill) return;
  var total = fnbBillTotal(bill);
  var n = Math.max(1, num(bill.guests) || 1);
  openSheet(sheetHead('تقسيم الفاتورة') +
    '<div class="field"><label for="fb-n">عدد الأفراد</label><input id="fb-n" inputmode="numeric" value="' + arNum(n) + '"></div>' +
    '<div id="fnb-split-out" class="card"><div class="kv"><span class="k">الإجمالي</span><span class="v mono">' + money(total) + '</span></div>' +
    '<div class="kv"><span class="k">نصيب الفرد</span><span class="v mono">' + money(total / n) + '</span></div></div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="fnb-split-print" data-id="' + attr(billId) + '" type="button">اطبع نصيب كل فرد</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">قفل</button></div>', 'تقسيم الفاتورة');
}
function fnbWasteSheet() {
  var menu = fnbMenuMod(), raw = fnbRawMod();
  var opts = function (mod, kind) {
    if (!mod) return '';
    return mrecs(mod.k).slice(0, 200).map(function (r) {
      return '<option value="' + attr(kind + '|' + r.id) + '">' + esc(fnbItemName(r)) + '</option>';
    }).join('');
  };
  openSheet(sheetHead(fnbT('wasteTitle')) +
    '<div class="field"><label for="fw-ref">الحاجة اللي تلفت</label><select id="fw-ref">' + opts(menu, 'item') + opts(raw, 'raw') + '</select></div>' +
    '<div class="two"><div class="field"><label for="fw-q">الكمية</label><input id="fw-q" inputmode="decimal" value="1"></div>' +
    '<div class="field"><label for="fw-r">السبب</label><select id="fw-r"><option>تلف</option><option>انتهاء صلاحية</option><option>خطأ تحضير</option><option>كسر</option><option>ترجيع عميل</option></select></div></div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="fnb-waste-save" type="button">سجّل واخصم من المخزون</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">إلغاء</button></div>' +
    '<div class="hintline mt8">الهالك بيتخصم من المخزون فورًا، وبيظهر بتكلفته في التقرير.</div>', 'هالك');
}
function fnbBomSheet(itemId) {
  var menu = fnbMenuMod(), raw = fnbRawMod();
  var item = menu ? mrec(menu.k, itemId) : null;
  if (!item) return;
  if (!raw) { toast('مفيش موديول خامات في التطبيق', true); return; }
  var rows = fnbBom(itemId);
  var rawOpts = mrecs(raw.k).slice(0, 300).map(function (r) {
    return '<option value="' + attr(r.id) + '">' + esc(fnbItemName(r)) + '</option>';
  }).join('');
  openSheet(sheetHead('وصفة ' + fnbItemName(item)) +
    '<div class="note mb8">اكتب كل خامة والكمية اللي بتاخدها في الوحدة الواحدة. التكلفة بتتحسب لوحدها، والخامات بتتخصم مع كل بيع.</div>' +
    '<div id="fnb-bom-rows">' + (rows.length ? rows.map(function (p, i) {
      var r = mrec(raw.k, p.rawId);
      return '<div class="two fnb-bom-row"><div class="field"><label>خامة</label><select data-bom="raw" data-i="' + i + '">' + rawOpts + '</select></div>' +
        '<div class="field"><label>كمية</label><input data-bom="qty" data-i="' + i + '" inputmode="decimal" value="' + attr(p.qty) + '"></div></div>' +
        '<input type="hidden" data-bom="sel" data-i="' + i + '" value="' + attr(p.rawId) + '">';
    }).join('') : '') + '</div>' +
    '<button class="btn block mt8" data-a="fnb-bom-addrow" type="button">+ خامة</button>' +
    '<div class="btn-row mt8"><button class="btn primary block" data-a="fnb-bom-save" data-id="' + attr(itemId) + '" type="button">حفظ الوصفة</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">إلغاء</button></div>', 'وصفة الصنف');
  /* اختيار الخامة الحالية في كل صف */
  setTimeout(function () {
    document.querySelectorAll('[data-bom="sel"]').forEach(function (inp) {
      var i = inp.getAttribute('data-i');
      var sel = document.querySelector('[data-bom="raw"][data-i="' + i + '"]');
      if (sel) sel.value = inp.value;
    });
  }, 30);
}

/* ============================================================
   الأكشنز
   ============================================================ */
function fnbAct(a, id, mk, el) {
  if (!a || a.indexOf('fnb-') !== 0) return false;
  if (typeof licCanWrite === 'function' && /do$|save$|-add$|-qty$|-send$|-set$/.test(a) && !licCanWrite()) { toast(licBlockedMsg(), true); return true; }
  var parts = String(id || '').split('|');
  switch (a) {
    case 'fnb-tab': FNB.bill = ''; UI.tab = 'fnb'; UI.rec = null; render(); return true;
    case 'fnb-back': FNB.bill = ''; UI.tab = 'fnb'; UI.rec = null; render(); return true;
    case 'fnb-kds': UI.tab = 'kds'; UI.rec = null; render(); return true;
    case 'fnb-recipes': UI.tab = 'fnbrec'; UI.rec = null; render(); return true;
    case 'fnb-table': {
      var tm = fnbTablesMod(), t = tm ? mrec(tm.k, parts[0]) : null;
      var ex = fnbBillForTable(parts[0]);
      if (ex) { FNB.bill = ex.id; UI.tab = 'fnb'; render(); return true; }
      fnbNewBillSheet(parts[0]);
      return true;
    }
    case 'fnb-takeaway': fnbNewBillSheet(''); return true;
    case 'fnb-new-do': {
      var g = num(($('#fb-g') || {}).value) || 1, w = (($('#fb-w') || {}).value || '').trim();
      var tmm = fnbTablesMod(), tname = '';
      if (parts[0] && tmm) { var tr = mrec(tmm.k, parts[0]); tname = tr ? mtitle(tmm, tr) : ''; }
      var pk = fnbNormPickup(($('#fb-p') || {}).value);
      /* طلب توصيل: عميل وعنوان ورسوم — الرسوم بتتضاف على إجمالي الفاتورة */
      var kindEl = $('#fb-kind'), kind = kindEl ? String(kindEl.value || 'takeaway') : 'takeaway';
      var cust = '', cphone = '', caddr = '', fee = 0;
      if (kind === 'delivery') {
        cust = (($('#fb-name') || {}).value || '').trim();
        cphone = String((($('#fb-phone') || {}).value || '')).replace(/[^\d+]/g, '');
        caddr = (($('#fb-addr') || {}).value || '').trim();
        fee = num(($('#fb-fee') || {}).value) || 0;
        if (!cust || !cphone) { toast('التوصيل محتاج اسم العميل والموبايل', true); return true; }
      }
      var b = fnbNewBill({ tableId: parts[0] || '', tableName: tname, guests: g, waiter: w, pickup: pk,
        kind: kind, customer: cust, phone: cphone, address: caddr, fee: fee });
      /* الطاولة تتعلّم إنها مشغولة */
      if (tmm && parts[0] && tmm.statuses && tmm.statuses.length) {
        var rr = mrec(tmm.k, parts[0]);
        var busy = tmm.statuses.filter(function (s) { return /مشغول|busy/i.test(String(s.k) + ' ' + String(s.label)); })[0];
        if (rr && busy) rr[tmm.statusField || 'status'] = busy.k;
      }
      save(); closeSheet(); FNB.bill = b.id; UI.tab = 'fnb'; render(); toast('اتفتحت فاتورة ' + fnbBillLabel(b));
      return true;
    }
    case 'fnb-bill': FNB.bill = parts[0]; UI.tab = 'fnb'; UI.rec = null; render(); return true;
    case 'fnb-menu': FNB.q = ''; fnbMenuSheet(parts[0]); return true;
    case 'fnb-pick': fnbAddSheet(parts[0], parts[1]); return true;
    case 'fnb-size': {
      var sheet = document.getElementById('sheet');
      if (sheet) sheet.querySelectorAll('[data-a="fnb-size"]').forEach(function (b) { b.className = 'btn block'; });
      if (el) el.className = 'btn block primary';
      FNB.size = parts[0];
      return true;
    }
    case 'fnb-add': {
      var bill = fnbBillById(parts[0]), menu = fnbMenuMod();
      var item = menu ? mrec(menu.k, parts[1]) : null;
      if (!bill || !item) { toast('مش لاقي الفاتورة أو الصنف', true); return true; }
      var sizeSel = document.querySelector('[data-a="fnb-size"].primary');
      var sizeK = sizeSel ? sizeSel.getAttribute('data-id') : (fnbSizes()[0] || {}).k || '';
      var exs = [];
      document.querySelectorAll('[data-a="fnb-extra"]:checked').forEach(function (c) { exs.push(c.value); });
      var qty = num(($('#fb-qty') || {}).value) || 1;
      var note = (($('#fb-note') || {}).value || '').trim();
      fnbAddLine(bill, item, { qty: qty, size: sizeK, extras: exs, note: note });
      save(); closeSheet(); FNB.bill = bill.id; UI.tab = 'fnb'; render(); toast('اتضاف');
      return true;
    }
    case 'fnb-qty': {
      var bl = fnbBillById(parts[0]), ln = fnbLineById(bl, parts[1]);
      if (!bl || !ln) return true;
      ln.qty = fnbR2(num(ln.qty) + num(parts[2]));
      if (ln.qty <= 0) bl.lines = bl.lines.filter(function (x) { return x.id !== ln.id; });
      else if (ln.kds && ln.kds !== 'served') ln.kds = 'new';  /* الكمية اتغيرت → تذكرة جديدة للتحضير */
      save(); render(); return true;
    }
    case 'fnb-send': {
      var b3 = fnbBillById(parts[0]);
      if (!b3) return true;
      var n3 = 0;
      b3.lines.forEach(function (l) { if (!l.kds) { l.kds = 'new'; n3++; } });
      save(); render(); toast(n3 ? 'اتبعت ' + arNum(n3) + ' للتحضير' : 'كله مبعوت خلاص');
      return true;
    }
    case 'fnb-kds-set': {
      var bk = fnbBillById(parts[0]), lk = fnbLineById(bk, parts[1]);
      if (!lk) return true;
      var nx = fnbKdsNext(lk.kds);
      if (nx) lk.kds = nx;
      save(); render(); return true;
    }
    case 'fnb-pay': fnbPaySheet(parts[0]); return true;
    case 'fnb-pay-do': {
      var bp = fnbBillById(parts[0]);
      if (!bp) return true;
      if (!bp.lines.length) { toast('الفاتورة فاضية', true); return true; }
      var pay = (($('#fb-pay') || {}).value) || 'cash';
      var res = fnbClose(bp, pay);
      save(); closeSheet(); FNB.bill = ''; UI.tab = 'fnb'; render();
      openSheet(sheetHead('اتقفلت — ' + money(res.total)) +
        '<div class="note mb8">اتسجلت في المبيعات' + (pay === 'credit' ? ' على الحساب' : ' ' + fnbPayLabel(pay)) + '، والخامات اتخصمت.</div>' +
        '<div class="btn-row"><button class="btn primary block" data-a="fnb-print" data-id="' + attr(bp.id) + '" type="button">اطبع الفاتورة</button>' +
        '<button class="btn block" data-a="close-sheet" type="button">تم</button></div>', 'تم');
      return true;
    }
    case 'fnb-split': fnbSplitSheet(parts[0]); return true;
    case 'fnb-split-print': {
      var bs = fnbBillById(parts[0]);
      if (!bs) return true;
      var n = num(($('#fb-n') || {}).value) || num(bs.guests) || 1;
      var total = fnbBillTotal(bs), each = fnbR2(total / n);
      var html = '';
      for (var i = 1; i <= n; i++) {
        html += '<div class="receipt"><h2>' + esc((DB.settings || {}).name || D().name) + '</h2>' +
          '<div>' + esc(fnbBillLabel(bs)) + ' · فاتورة ' + arNum(bs.no) + '</div><hr>' +
          '<div>فرد ' + arNum(i) + ' من ' + arNum(n) + '</div><hr>' +
          '<div><b>النصيب: ' + money(each) + '</b></div>' +
          '<div>إجمالي الفاتورة: ' + money(total) + '</div><hr><div>شكرًا</div></div>';
      }
      closeSheet(); printHTML(html); return true;
    }
    case 'fnb-print': {
      var bp2 = fnbBillById(parts[0]);
      if (bp2) printHTML(fnbBillHTML(bp2));
      return true;
    }
    case 'fnb-waste': fnbWasteSheet(); return true;
    case 'fnb-waste-save': {
      var sel = ($('#fw-ref') || {}).value || '';
      var q = num(($('#fw-q') || {}).value);
      var why = ($('#fw-r') || {}).value || '';
      var sp = String(sel).split('|'), kind = sp[0], refId = sp[1];
      if (!refId || !q) { toast('اختار الحاجة والكمية', true); return true; }
      var mod = kind === 'raw' ? fnbRawMod() : fnbMenuMod();
      var rec2 = mod ? mrec(mod.k, refId) : null;
      if (!rec2) { toast('مش لاقي الصنف', true); return true; }
      var unitCost = kind === 'raw' ? num(rec2[fnbCostKey(mod)]) : fnbItemCost(rec2);
      var w = fnbWasteAdd({ kind: kind, refId: refId, name: fnbItemName(rec2), qty: q, unitCost: unitCost, reason: why });
      save(); closeSheet(); render(); toast('اتسجل هالك ' + money(w.cost));
      return true;
    }
    case 'fnb-bom': fnbBomSheet(parts[0]); return true;
    case 'fnb-bom-addrow': {
      var wrap = document.getElementById('fnb-bom-rows');
      var raw = fnbRawMod();
      if (!wrap || !raw) return true;
      var i2 = wrap.querySelectorAll('.fnb-bom-row').length;
      var div = document.createElement('div');
      div.innerHTML = '<div class="two fnb-bom-row"><div class="field"><label>خامة</label><select data-bom="raw" data-i="' + i2 + '">' +
        mrecs(raw.k).slice(0, 300).map(function (r) { return '<option value="' + attr(r.id) + '">' + esc(fnbItemName(r)) + '</option>'; }).join('') +
        '</select></div><div class="field"><label>كمية</label><input data-bom="qty" data-i="' + i2 + '" inputmode="decimal" value="1"></div></div>';
      wrap.appendChild(div.firstChild);
      return true;
    }
    case 'fnb-bom-save': {
      var itemId = parts[0], rows = [];
      document.querySelectorAll('[data-bom="raw"]').forEach(function (sel2) {
        var i3 = sel2.getAttribute('data-i');
        var qin = document.querySelector('[data-bom="qty"][data-i="' + i3 + '"]');
        var qv = num(qin ? qin.value : 0);
        if (sel2.value && qv > 0) rows.push({ rawId: sel2.value, qty: qv });
      });
      fnbDB().bom[itemId] = rows;
      save(); closeSheet(); UI.tab = 'fnbrec'; render(); toast('الوصفة اتحفظت — ' + arNum(rows.length) + ' خامة');
      return true;
    }
  }
  return false;
}
/* بحث المنيو */
/* نوع الطلب: توصيل يفتح بيانات العميل والعنوان والرسوم */
document.addEventListener('change', function (e) {
  var el = e.target;
  if (!el || el.getAttribute('data-a') !== 'fnb-kind') return;
  var box = document.getElementById('fb-dlv');
  if (box) box.hidden = el.value !== 'delivery';
}, true);

function fnbSearchInput(v) { FNB.q = v; if (document.querySelector('[data-a="fnb-pick"]')) fnbMenuSheet((FNB._billForMenu || '')); }


/* ===== «الجديد» — بيتعرض في صفحة التطبيق (المزيد) ===== */
function fnbAbout() {
  var f = (fnbCfg().features || []);
  if (!f.length) return '';
  return '<div class="sec"><div class="sec-head"><h2>الجديد في التحديث</h2><span class="hint">مزايا شغالة على الجهاز</span></div>' +
    '<div class="card">' + f.map(function (x) {
      return '<div class="kv"><span class="k" style="flex:1">' + esc(x) + '</span><span class="v">✓</span></div>';
    }).join('') + '</div></div>';
}

/* ===== الرئيسية: «آخر الحركة» الحقيقية + الوردية ===== */
function fnbDropSec(h, title) {
  var tag = '<h2>' + title + '</h2>';
  var i = h.indexOf(tag);
  if (i < 0) return h;
  var start = h.lastIndexOf('<div class="sec">', i);
  if (start < 0) return h;
  var j = start, depth = 0;
  while (j < h.length) {
    var o = h.indexOf('<div', j), c = h.indexOf('</div>', j);
    if (c < 0) break;
    if (o >= 0 && o < c) { depth++; j = o + 4; }
    else { depth--; j = c + 6; if (depth === 0) return h.slice(0, start) + h.slice(j); }
  }
  return h;
}
function fnbPayLabel(p) {
  var m = { cash: 'كاش', card: 'فيزا', wallet: 'محفظة', insta: 'إنستا' };
  return m[p] || 'كاش';
}
function fnbRecentHTML() {
  var list = (DB.sales || []).slice().sort(function (a, b) { return String(b.at || '').localeCompare(String(a.at || '')); }).slice(0, 6);
  var today = todayISO();
  return '<div class="sec"><div class="sec-head"><h2>آخر الحركة</h2>' +
    (list.length ? '<span class="hint">' + fmtNum(list.length) + '</span>' : '') + '</div><div class="card tight">' +
    (list.length ? list.map(function (s) {
      var t = String(s.at || '');
      var when = t.length >= 16 ? fmtTime(isoHM(t)) : '';
      var bits = [when, fnbPayLabel(s.pay)];
      if (s.table) bits.push(s.table);
      if (s.date && s.date !== today) bits.push(prettyDate(s.date));
      return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(s.recName || 'بيع') + '</div>' +
        '<div class="l-sub">' + esc(bits.filter(Boolean).join(' · ')) + '</div></div>' +
        '<span class="st done">' + money(s.total) + '</span></div>';
    }).join('') : '<div class="empty">لسه مفيش حركة</div>') + '</div></div>';
}
function fnbShiftHTML() {
  if (typeof hasShift !== 'function' || !hasShift()) return '';
  var sh = (typeof shiftOpen === 'function') ? shiftOpen() : null;
  return '<div class="sec"><div class="sec-head"><h2>الوردية</h2><span class="hint">' + (sh ? 'مفتوحة' : 'مقفولة') + '</span></div><div class="card">' +
    (sh
      ? '<div class="kv"><span class="k">بدأت</span><span class="v mono">' + esc(fmtTime(isoHM(sh.at || ''))) + '</span></div>' +
        '<div class="kv"><span class="k">نقدية البداية</span><span class="v mono">' + money(sh.opening) + '</span></div>' +
        '<div class="kv"><span class="k">كاش متوقع دلوقتي</span><span class="v mono">' + money(shiftExpected()) + '</span></div>' +
        '<div class="btn-row mt12"><button class="btn primary block" data-a="shift-close" type="button">تقفيل الوردية</button></div>'
      : '<div class="hintline">افتح وردية عشان البرنامج يحسب الكاش المتوقع ويقارنه بالمعدود وقت التقفيل.</div>' +
        '<div class="btn-row mt12"><button class="btn primary block" data-a="shift-open" type="button">فتح وردية</button></div>') +
    '</div></div>';
}
(function () {
  var _v = window.viewHome;
  if (typeof _v !== 'function') return;
  window.viewHome = function () {
    var out = _v.apply(this, arguments);
    try {
      out = fnbDropSec(out, 'آخر الحركة');
      out += fnbShiftHTML() + fnbRecentHTML();
    } catch (e) { }
    return out;
  };
})();


fnbShiftHTML = function () {
  if (typeof hasShift !== 'function' || !hasShift()) return '';
  var sh = (typeof shiftOpen === 'function') ? shiftOpen() : null;
  if (!sh) return '<div class="btn-row mt12"><button class="btn block" data-a="shift-open" type="button">الوردية مقفولة · افتح وردية</button></div>';
  return '<div class="sec"><div class="sec-head"><h2>الوردية</h2><span class="hint">مفتوحة</span></div><div class="card">' +
    '<div class="kv"><span class="k">بدأت</span><span class="v mono">' + esc(fmtTime(isoHM(sh.at || ''))) + '</span></div>' +
    '<div class="kv"><span class="k">نقدية البداية</span><span class="v mono">' + money(sh.opening) + '</span></div>' +
    '<div class="kv"><span class="k">كاش متوقع دلوقتي</span><span class="v mono">' + money(shiftExpected()) + '</span></div>' +
    '<div class="btn-row mt12"><button class="btn primary block" data-a="shift-close" type="button">تقفيل الوردية</button></div>' +
    '</div></div>';
};
