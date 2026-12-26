/* ---------- صيدلية برو: الأحداث والتشغيل ---------- */
function openCust(id) { UI.customer = id; render(); }
function lockHTML() {
  return '<div class="lock"><div class="lock-card"><h2>صيدلية برو</h2><p class="hintline">اكتب الرقم السري</p>' +
    '<input id="lock-pin" type="password" inputmode="numeric" autocomplete="off">' +
    '<div class="btn-row mt12"><button class="btn primary block" data-a="lock-open" type="button">فتح</button></div>' +
    '<div id="lock-msg" class="hintline bad mt8"></div></div></div>';
}
function showLock() { UI.locked = true; var el = document.getElementById('lock'); el.innerHTML = lockHTML(); el.hidden = false; var i = document.getElementById('lock-pin'); if (i) setTimeout(function () { i.focus(); }, 120); }
function hideLock() { UI.locked = false; var el = document.getElementById('lock'); if (el) { el.hidden = true; el.innerHTML = ''; } }
function openApp() { if (!load()) seed(); migrate(); if (DB.meta && DB.meta.pin) showLock(); else startApp(); }
function startApp() { hideLock(); render(); }
function download(name, text, mime) {
  try {
    var blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    return true;
  } catch (e) { toast('التنزيل مش مسموح هنا', true); return false; }
}
function backup() { if (download('نسخة-صيدلية-برو-' + todayISO() + '.json', JSON.stringify(DB), 'application/json')) toast('النسخة نزلت'); }

function addToCart(id) {
  var it = DB.items.filter(function (x) { return x.id === id; })[0];
  if (!it) return;
  if (isExpired(it)) { toast('«' + it.name + '» منتهي الصلاحية — مش هينفع يتباع', true); return; }
  if (num(it.qty) <= 0) { toast('«' + it.name + '» خلص من المخزون', true); return; }
  var line = UI.cart.filter(function (l) { return l.itemId === id; })[0];
  var have = line ? num(line.qty) : 0;
  if (have + 1 > num(it.qty)) { toast('المخزون ' + arNum(it.qty) + ' بس من «' + it.name + '»', true); return; }
  if (line) line.qty = have + 1; else UI.cart.push({ itemId: id, qty: 1 });
  render(true);
}
function commitSale(pay, custId) {
  if (!UI.cart.length) { toast('الفاتورة فاضية', true); return; }
  for (var i = 0; i < UI.cart.length; i++) {
    var l = UI.cart[i], it = item(l.itemId);
    if (isExpired(it)) { toast('«' + it.name + '» منتهي الصلاحية', true); return; }
    if (num(it.qty) < num(l.qty)) { toast('المخزون ' + arNum(it.qty) + ' بس من «' + it.name + '»', true); return; }
  }
  var lines = UI.cart.map(function (l) {
    var it = item(l.itemId);
    return { itemId: it.id, name: it.name, qty: num(l.qty), price: num(it.price), cost: num(it.cost) };
  });
  var sale = { id: uid('sl'), at: new Date().toISOString(), date: todayISO(), pay: pay, customerId: custId || '', lines: lines, total: cartTotal() };
  DB.sales.push(sale);
  lines.forEach(function (l) {
    var it = DB.items.filter(function (x) { return x.id === l.itemId; })[0];
    if (it) it.qty = Math.round((num(it.qty) - l.qty) * 100) / 100;
  });
  UI.cart = [];
  save();
  render();
  openSheet(sheetHead('تم البيع') +
    '<div class="total-box"><span>الإجمالي</span><b class="mono">' + money(sale.total) + '</b></div>' +
    '<div class="hintline mb8">' + (pay === 'credit' ? 'اتسجلت على حساب ' + esc(cust(custId).name) : 'اتحصّلت كاش') + '</div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="receipt" data-id="' + sale.id + '" type="button">طباعة الإيصال</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">فاتورة جديدة</button></div>');
}

function onClick(e) {
  var el = e.target.closest('[data-a]');
  if (!el) return;
  var a = el.dataset.a, id = el.dataset.id || '';
  switch (a) {
    case 'week-wa': {
      var wph = (DB.settings && DB.settings.phone) || '';
      var wlink = waLink(wph, weekText());
      if (!wlink) { toast('سجّل رقم المحل من «المزيد» الأول', true); break; }
      window.open(wlink, '_blank');
      toast('اتفتح واتساب — ابعت التقرير لنفسك');
      break;
    }
    case 'tab': UI.tab = el.dataset.tab; UI.customer = null; render(); break;
    case 'back': UI.customer = null; render(); break;
    case 'add-item': addToCart(id); break;
    case 'qty-plus': addToCart(id); break;
    case 'qty-minus': {
      var l = UI.cart.filter(function (x) { return x.itemId === id; })[0];
      if (!l) break;
      l.qty = num(l.qty) - 1;
      if (l.qty <= 0) UI.cart = UI.cart.filter(function (x) { return x.itemId !== id; });
      render(true);
      break;
    }
    case 'cart-clear': UI.cart = []; render(); toast('الفاتورة اتمسحت'); break;
    case 'pay-cash': commitSale('cash', ''); break;
    case 'pay-credit': if (!UI.cart.length) { toast('الفاتورة فاضية', true); break; } creditSheet(); break;
    case 'credit-pick': commitSale('credit', id); break;
    case 'new-item': itemSheet(null); break;
    case 'edit-item': {
      var it = DB.items.filter(function (x) { return x.id === id; })[0];
      if (it) itemSheet(it);
      break;
    }
    case 'save-item': {
      if (!id && !licCanAdd()) { toast(licBlockedMsg(), true); return; }
      var nm = ($('#f-iname').value || '').trim();
      var msg = document.getElementById('item-msg');
      if (nm.length < 2) { if (msg) { msg.textContent = 'اكتب اسم الصنف'; msg.className = 'hintline bad'; } toast('اكتب اسم الصنف', true); return; }
      var pr = numField($('#f-iprice'), 'سعر البيع', { min: 0 });
      if (!pr.ok) { if (msg) { msg.textContent = pr.err; msg.className = 'hintline bad'; } toast(pr.err, true); return; }
      var cs = numField($('#f-icost'), 'سعر الشراء', { min: 0, def: 0 });
      if (!cs.ok) { if (msg) { msg.textContent = cs.err; msg.className = 'hintline bad'; } toast(cs.err, true); return; }
      var qt = numField($('#f-iqty'), 'الكمية', { min: 0, def: 0 });
      if (!qt.ok) { if (msg) { msg.textContent = qt.err; msg.className = 'hintline bad'; } toast(qt.err, true); return; }
      var mn = numField($('#f-imin'), 'الحد الأدنى', { min: 0, def: 5 });
      if (!mn.ok) { if (msg) { msg.textContent = mn.err; msg.className = 'hintline bad'; } toast(mn.err, true); return; }
      var data = { name: nm, barcode: ($('#f-ibarcode').value || '').trim(), price: pr.value, cost: cs.value, qty: qt.value, min: mn.value, exp: $('#f-iexp').value || '', supplier: ($('#f-isupplier').value || '').trim() };
      if (id) {
        var e0 = DB.items.filter(function (x) { return x.id === id; })[0];
        if (e0) { Object.keys(data).forEach(function (k) { e0[k] = data[k]; }); }
      } else {
        DB.items.push(Object.assign({ id: uid('it') }, data));
      }
      save(); closeSheet(); render(); toast(id ? 'اتعدل' : 'اتضاف للمخزون');
      break;
    }
    case 'del-item': {
      if (!confirm('هتمسح الصنف من المخزون. الفواتير القديمة هتفضل زي ما هي. نكمل؟')) return;
      DB.items = DB.items.filter(function (x) { return x.id !== id; });
      UI.cart = UI.cart.filter(function (l) { return l.itemId !== id; });
      save(); closeSheet(); render(); toast('اتمسح');
      break;
    }
    case 'filter': UI.filter = id; render(); break;
    case 'order-list': orderSheet(); break;
    case 'copy-order': {
      var ta = document.getElementById('order-txt');
      if (!ta) break;
      try { ta.select(); document.execCommand('copy'); toast('القايمة اتنسخت'); }
      catch (err) { toast('انسخها بإيدك من الخانة', true); }
      break;
    }
    case 'new-cust': custSheet(null); break;
    case 'open-cust': openCust(id); break;
    case 'save-cust': {
      var cn = ($('#f-cname').value || '').trim();
      var cmsg = document.getElementById('cust-msg');
      if (cn.length < 2) { if (cmsg) { cmsg.textContent = 'اكتب اسم العميل'; cmsg.className = 'hintline bad'; } toast('اكتب اسم العميل', true); return; }
      var ph = ($('#f-cphone').value || '').trim();
      if (id) {
        var c0 = DB.customers.filter(function (x) { return x.id === id; })[0];
        if (c0) { c0.name = cn; c0.phone = ph; }
      } else {
        DB.customers.push({ id: uid('cu'), name: cn, phone: ph, createdAt: todayISO() });
      }
      save(); closeSheet(); render(); toast('اتحفظ');
      break;
    }
    case 'add-pay': paySheet(id); break;
    case 'save-pay': {
      var t = custTotals(id);
      var am = numField($('#f-amount'), 'المبلغ', { min: 1 });
      var pmsg = document.getElementById('pay-msg');
      if (!am.ok) { if (pmsg) { pmsg.textContent = am.err; pmsg.className = 'hintline bad'; } toast(am.err, true); return; }
      if (am.value > t.due) {
        var e1 = 'المتبقي عليه ' + money(t.due) + ' بس — متسجلش أكتر من كده';
        if (pmsg) { pmsg.textContent = e1; pmsg.className = 'hintline bad'; }
        toast(e1, true); return;
      }
      DB.moves.push({ id: uid('mv'), customerId: id, amount: am.value, date: $('#f-date').value || todayISO(), note: ($('#f-note').value || '').trim() });
      save(); closeSheet(); render(); toast('الدفعة اتسجلت');
      break;
    }
    case 'debt-wa': {
      var c1 = cust(id), t1 = custTotals(id);
      var msg1 = 'أهلاً ' + c1.name + '، عليك في ' + ((DB.settings || {}).name || 'الصيدلية') + ' مبلغ ' + t1.due + ' جنيه. لو تحب نراجع الحساب أي وقت. شكرًا.';
      var link = waLink(c1.phone, msg1);
      if (!link) { toast('مفيش رقم موبايل للعميل', true); break; }
      window.open(link, '_blank');
      break;
    }
    case 'camp-appt-wa': campApptOpen(id); break;
    case 'camp-seg': UI.campSeg = el.dataset.seg || null; render(); break;
    case 'camp-show': UI.campShow = !UI.campShow; render(); break;
    case 'camp-new': campCustSheet(null); break;
    case 'camp-edit': campCustSheet(id); break;
    case 'camp-cust-save': {
      var gv = function (k) { var e2 = document.getElementById(k); return e2 ? e2.value : ''; };
      var nm = gv('cu-name'), phv = gv('cu-phone');
      if (!String(nm).trim()) { toast('اكتب الاسم', true); break; }
      campCustSave(id || null, { name: nm, phone: phv, birth: gv('cu-birth') });
      closeSheet(); render(); toast('اتحفظ');
      break;
    }
    case 'camp-visit': campVisit(id); closeSheet(); render(); toast('اتسجلت زيارة النهاردة'); break;
    case 'camp-del': {
      if (!confirm('هتمسح العميل ده وكل اللي عليه. متأكد؟')) break;
      campCustDel(id); closeSheet(); render(); toast('اتمسح');
      break;
    }
    case 'camp-wa': campWaSheet(id); break;
    case 'camp-tpl': campTplSheet(); break;
    case 'camp-tpl-save': {
      ['reminder', 'offer', 'thanks', 'birth'].forEach(function (k) {
        var t = document.getElementById('tpl-' + k);
        if (t) campTplSave(k, t.value);
      });
      closeSheet(); render(); toast('القوالب اتحفظت');
      break;
    }
    case 'camp-open': {
      var cu = campGet(id), kind = window.__campKind || 'reminder';
      var box = document.getElementById('camp-text');
      var msg = box ? box.value : campFill(kind, cu || { name: '' });
      var link = campWaLink(cu ? cu.phone : '', msg);
      if (!link) { toast('رقم غير صالح', true); break; }
      campLogAdd(id, kind);
      window.open(link, '_blank');
      closeSheet(); render();
      toast('اتفتح واتساب — ابعت الرسالة بنفسك');
      break;
    }
    case 'camp-csv': campDownload(el.dataset.seg || 'all'); break;
    case 'receipt': printHTML(receiptHTML(id)); break;
    case 'edit-shop': shopSheet(); break;
    case 'save-shop': {
      DB.settings = DB.settings || {};
      DB.settings.name = ($('#f-sname').value || '').trim() || 'صيدلية برو';
      DB.settings.phone = ($('#f-sphone').value || '').trim();
      DB.settings.address = ($('#f-saddr').value || '').trim();
      save(); closeSheet(); render(); toast('اتحفظ');
      break;
    }
    case 'month-prev': UI.month = shiftMonth(UI.month || monthOf(todayISO()), -1); render(); break;
    case 'month-next': UI.month = shiftMonth(UI.month || monthOf(todayISO()), 1); render(); break;
    case 'print-report': {
      var mm = UI.month || monthOf(todayISO()), ms = monthStats(mm);
      printHTML('<div class="receipt"><h2>' + esc((DB.settings || {}).name || 'صيدلية برو') + '</h2><div>تقرير ' + esc(monthLabel(mm)) + '</div><hr>' +
        '<div>المحصّل: ' + money(ms.total) + '</div><div>عدد الفواتير: ' + ms.count + '</div>' +
        '<div>الربح التقديري: ' + money(ms.profit) + '</div><div>إجمالي الآجل: ' + money(ms.debt) + '</div></div>');
      break;
    }
    case 'backup': backup(); break;
    case 'restore': { var rf = document.getElementById('restore-file'); if (rf) rf.click(); break; }
    case 'wipe': {
      if (!confirm('هتمسح كل البيانات وتبدأ من جديد. متأكد؟')) return;
      DB.items = []; DB.sales = []; DB.customers = []; DB.moves = [];
      DB.demo = false; UI.cart = []; save(); render(); toast('اتمسح — ابدأ تضيف أصنافك');
      break;
    }
    case 'pin-set': pinSheet(); break;
    case 'pin-save': {
      var p1 = ($('#pin1').value || '').replace(/\D/g, ''), p2 = ($('#pin2').value || '').replace(/\D/g, '');
      if (p1.length < 4) { toast('الرقم ٤ أرقام على الأقل', true); return; }
      if (p1 !== p2) { toast('الرقمين مش زي بعض', true); return; }
      var salt = randCode(8);
      hashText(p1 + '|' + salt).then(function (h) {
        DB.meta = DB.meta || {}; DB.meta.pin = { salt: salt, hash: h };
        save(); closeSheet(); render(); toast('القفل اتشغّل');
      });
      break;
    }
    case 'pin-off': {
      DB.meta.pin = null; save(); closeSheet(); render(); toast('القفل اتوقف');
      break;
    }
    case 'lock-open': {
      var v = ($('#lock-pin').value || '').replace(/\D/g, ''), pin = DB.meta.pin;
      hashText(v + '|' + pin.salt).then(function (h) {
        if (h !== pin.hash) { var m = document.getElementById('lock-msg'); if (m) m.textContent = 'الرقم غلط'; return; }
        startApp();
      });
      break;
    }
    case 'lic-open': licSheet(); break;
    case 'lic-save': {
      var licCode = ($('#lic-code').value || '').trim();
      if (!licCode) { toast('الصق الكود الأول', true); return; }
      licVerify(licCode).then(function (r) {
        var msg2 = document.getElementById('lic-msg');
        if (!r.ok) { if (msg2) { msg2.textContent = r.err; msg2.className = 'hintline bad'; } toast(r.err, true); return; }
        licServerActivate(licCode, r.payload).then(function (sv) {
          if (!sv.ok) { if (msg2) { msg2.textContent = sv.err; msg2.className = 'hintline bad'; } toast(sv.err, true); return; }
          licApply(licCode, r.payload); closeSheet(); render(); toast('اتفعّل — كود العميل ' + r.payload.c);
        });
      });
      break;
    }
    case 'close-sheet': closeSheet(); break;
    default: break;
  }
}

function onChange(e) {
  var el = e.target.closest('[data-a]');
  if (!el) return;
  if (el.dataset.a === 'restore-file') {
    var f = el.files && el.files[0];
    if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var db = JSON.parse(String(r.result));
        if (!db || !Array.isArray(db.items)) throw new Error('bad');
        if (!confirm('هيتم استرجاع النسخة دي مكان البيانات الحالية. نكمل؟')) return;
        DB = db;
        DB.items = DB.items || []; DB.sales = DB.sales || []; DB.customers = DB.customers || []; DB.moves = DB.moves || [];
        DB.meta = DB.meta || {}; migrate(); save(); UI.cart = []; startApp(); toast('النسخة اترجعت');
      } catch (err) { toast('الملف مش نسخة صحيحة', true); }
    };
    r.readAsText(f, 'utf-8'); el.value = '';
  }
}

function onInput(e) {
  var el = e.target.closest('[data-a]');
  if (!el) return;
  var a = el.dataset.a;
  if (a === 'sell-q' || a === 'stock-q') {
    if (a === 'sell-q') UI.q = el.value; else UI.sq = el.value;
    render(true);
    var box = document.getElementById(a === 'sell-q' ? 'sq' : 'stq');
    if (box) { box.focus(); box.setSelectionRange(box.value.length, box.value.length); }
  }
}

function boot() {
  openApp();
  document.addEventListener('click', onClick, false);
  document.addEventListener('change', onChange, false);
  document.addEventListener('input', onInput, false);
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) { reg.update(); }).catch(function () {});
    var reloaded = false, hadCtrl = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (reloaded) return;
      if (!hadCtrl) { hadCtrl = true; return; }
      var sh = document.getElementById('sheet');
      if (sh && !sh.hidden) return;
      reloaded = true; location.reload();
    });
  }
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
