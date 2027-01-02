/* ===== أحداث وتشغيل المصنع v2 ===== */
function lockHTML() {
  return '<div class="lock"><div class="lock-card"><h2>' + esc(D().name) + '</h2><p class="hintline">اكتب الرقم السري</p>' +
    '<input id="lock-pin" type="password" inputmode="numeric" autocomplete="off" aria-label="الرقم السري">' +
    '<div class="btn-row mt12"><button class="btn primary block" data-a="lock-open" type="button">فتح</button></div>' +
    '<div id="lock-msg" class="hintline bad mt8" role="alert" aria-live="polite"></div></div></div>';
}
function showLock() { UI.locked = true; var el = document.getElementById('lock'); el.innerHTML = lockHTML(); el.hidden = false; var i = document.getElementById('lock-pin'); if (i) setTimeout(function () { i.focus(); }, 120); }
function hideLock() { UI.locked = false; var el = document.getElementById('lock'); if (el) { el.hidden = true; el.innerHTML = ''; } }
function openApp() {
  var res = load();
  if (res.ok && res.db) {
    DB = res.db;
    if (res.from === 'snap') {
      sysbar(res.corrupt ? 'البيانات الأصلية مش مقروءة — رجّعنا آخر نسخة احتياطية. راجع بياناتك.' : 'رجّعنا آخر نسخة احتياطية محفوظة.', 'warn', { a: 'backup', label: 'نزّل نسخة' }, true);
    }
  } else if (res.from === 'blocked') {
    DB = blank(); migrate();
    sysbar(res.err || 'المتصفح مش بيسمح بالحفظ.', 'bad', null, true);
  } else if (res.from === 'corrupt') {
    DB = blank(); migrate();
    sysbar('البيانات المحفوظة اتلفت ومفيش نسخة احتياطية. ابدأ من جديد أو استرجع نسخة من ملف.', 'bad', null, true);
  } else if (DEMO) {
    /* بيانات العرض بتتزرع في مسار الديمو بس — عميل جديد بيبدأ فاضي تمامًا */
    /* حارس: أي خطأ في الزرع ما يقفلش الشاشة على صفحة بيضا — رسالة مفهومة + الشغل يكمّل */
    try {
      seed();
    } catch (eSeed) {
      try { if (window.console && console.error) console.error('seed failed', eSeed); } catch (e0) { }
      try { seedFailed(eSeed); } catch (e1) { }
    }
    if (typeof memDemoFix === 'function') memDemoFix();
    /* ديمو المطبخ يتزرع من أول فتح — مش لما حد يفتح الصالة */
    try { if (typeof fnbSeedDemo === 'function') fnbSeedDemo(); } catch (eFnb) { }
  } else {
    DB = blank(); migrate();
  }
  migrate();
  if (typeof applyTheme === 'function') applyTheme();
  if (typeof applyLang === 'function') applyLang();
  snapshot(false);
  if (DB.meta && DB.meta.pin) showLock(); else startApp();
}
function startApp() {
  hideLock();
  if (typeof usersOn === 'function' && usersOn() && !currentUser()) { userPickSheet(); return; }
  if (!UI._opened) { UI._opened = 1; UI.tab = 'store'; }
  render();
}
function readFields(mod) {
  var out = {}, err = '';
  var brEl = document.getElementById('f-branch');
  if (brEl && typeof branchesOn === 'function' && branchesOn()) out.branch = brEl.value || '';
  mfields(mod).forEach(function (f) {
    if (f.type === 'items' || f.type === 'rows') {
      out[f.k] = (typeof itemsReadSheet === 'function') ? itemsReadSheet() : [];
      return;
    }
    var el = document.getElementById('f-' + f.k);
    if (!el) return;                 /* حقل مش معروض (زي القطع) — قيمته بتفضل زي ما هي */
    var raw = String(el.value || '').trim();
    if (f.req && !raw) { err = err || ('اكتب ' + f.label); return; }
    if (f.type === 'num' || f.money) {
      if (raw === '') { out[f.k] = 0; return; }
      var n = numField(el, f.label, { min: 0 });
      if (!n.ok) { err = err || n.err; return; }
      out[f.k] = n.value;
    } else if (f.type === 'status') {
      out[f.k] = raw || (mod.statuses[0] || {}).k || '';
    } else out[f.k] = raw;
  });
  return { ok: !err, err: err, data: out };
}
function showErr(id, msg) {
  var el = document.getElementById(id);
  if (el) { el.textContent = msg; el.className = 'hintline bad'; return; }
  toast(msg, true);
}
function curMod() { return UI.mod ? modOf(UI.mod) : MODS()[0]; }

/* نسخ احتياطي — بعض المتصفحات بتمنع clipboard بدون HTTPS أو من غير إيماءة */
function licCopyFallback(txt, done) {
  var ta = document.createElement('textarea');
  ta.value = txt; ta.setAttribute('readonly', '');
  ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
  document.body.appendChild(ta);
  try { ta.select(); document.execCommand('copy'); done(); }
  catch (e) { toast('انسخ الكود بإيدك: ' + txt, true); }
  ta.remove();
}
function onClick(e) {
  var el = e.target.closest('[data-a]');
  if (!el) return;
  var a = el.dataset.a, id = el.dataset.id || '', mk = el.dataset.mod || '';
  if (typeof licGate === 'function' && !licGate(a)) return;
  if (a === 'inv-rec-make') {
    var _im = modOf(mk || UI.mod), _ir = invFromRec(_im, id);
    if (!_ir.ok) { toast(_ir.err, true); return true; }
    render(); invRecPrint(_im, id); toast('فاتورة ' + _ir.no + ' اتصدرت');
    return true;
  }
  if (a === 'inv-rec-print') { invRecPrint(modOf(mk || UI.mod), id); return true; }
  if (a === 'day-close') { dayCloseSheet(); return true; }
  if (a === 'day-close-save') {
    var _dc = dayCloseSave();
    closeSheet(); render();
    toast('اتقفل يوم ' + fullDate(_dc.date) + ' — ' + money(_dc.total));
    return true;
  }
  if (a === 'sx-tab') { UI.tab = 'sx'; UI.rec = null; UI.mod = ''; render(); return true; }
  if (a === 'sx-refresh') { render(); return true; }
  if (typeof fnbAct === 'function' && fnbAct(a, id, mk, el)) return;
  /* حارس التصدير: قبل التفعيل مفيش تصدير بالجملة — الطباعة الفردية والمسح والاستعادة مسموحين */
  if (typeof exAllowed === 'function' && !exAllowed() && ['export-csv', 'export-xlsx', 'export-pdf', 'export-sheets', 'list-csv', 'list-print', 'camp-csv', 'print-a4', 'print-report'].indexOf(a) > -1) { exBlocked(); return; }
  switch (a) {
    case 'tab': {
      UI.tab = el.dataset.tab; UI.rec = null; UI.mod = ''; UI.q = ''; UI.filter = 'all';
      if (UI.tab.indexOf('mod:') === 0) UI.mod = UI.tab.slice(4);
      render(); break;
    }
    case 'mod': UI.tab = 'mod:' + id; UI.mod = id; UI.rec = null; UI.q = ''; UI.filter = 'all'; render(); break;
    case 'back': UI.rec = null; render(); break;
    case 'open-rec': {
      UI.rec = id; UI.mod = mk || UI.mod || MODS()[0].k;
      if (typeof migrateRows === 'function') {
        var om = modOf(UI.mod), orr = mrec(om.k, id);
        if (migrateRows(om, orr)) save({ quiet: true });
      }
      render();
      break;
    }
    case 'more-rows': LIST_LIMIT += 60; render(true); break;
    case 'new-rec': recSheet(modOf(id || UI.mod || MODS()[0].k), null); break;
    case 'edit-rec': { var em = modOf(mk || UI.mod || MODS()[0].k); recSheet(em, mrec(em.k, id)); break; }
    case 'save-rec': {
      var sm = modOf(mk || UI.mod || MODS()[0].k);
      if (!licCanWrite()) { toast(licBlockedMsg(), true); return; }
      var got = readFields(sm);
      if (!got.ok) { showErr('rec-msg', got.err); return; }
      var prevRec = id ? JSON.parse(JSON.stringify(mrec(sm.k, id))) : null;
      if (typeof rowsApplyTotal === 'function') rowsApplyTotal(sm, got.data);
      if (typeof stockApplyPurchase === 'function') stockApplyPurchase(sm, got.data, prevRec);
      /* سجل فيه بنود: الإجمالي بيتحسب لوحده وبيتكتب في حقل الفلوس — المستخدم مش بيكتبه بإيده */
      var itf2 = mfields(sm).filter(function (f) { return f.type === 'items'; })[0];
      if (itf2 && typeof billTotals === 'function') {
        var lt = itemLines({ items: got.data[itf2.k] }, 'items');
        var bt = billTotals(got.data[itf2.k] || [], billCfg());
        /* الفلوس: الصافي في حقل القيمة · الضريبة في حقلها · الإجمالي في حقله (لو موجودين) */
        var moneyFs = mfields(sm).filter(function (f) { return f.money; });
        var cleanLab = function (f) { return String(f.label || '').replace(/\s*\([^)]*\)\s*/g, '').trim(); };
        var taxF = moneyFs.filter(function (f) { return f.k === 'tax' || /^الضريبة$/.test(cleanLab(f)); })[0];
        var totF = moneyFs.filter(function (f) { return f.k === 'total' || /^(الإجمالي|اجمالي|الاجمالي)$/.test(cleanLab(f)); })[0];
        var netF = moneyFs.filter(function (f) { return f !== taxF && f !== totF; })[0];
        if (netF) got.data[netF.k] = bt.before;
        if (taxF) got.data[taxF.k] = bt.tax;
        if (totF) got.data[totF.k] = bt.total;
      }
      if (sm.t === 'appt') {
        var cand = Object.assign({}, id ? mrec(sm.k, id) : {}, got.data);
        var clash = apptConflict(sm, cand, id);
        if (clash) { showErr('rec-msg', 'فيه موعد تاني في نفس الميعاد (' + clash + '). غيّر الوقت أو الفنّان.'); return; }
      }
      if (id) {
        var r0 = mrec(sm.k, id);
        Object.keys(got.data).forEach(function (k) { r0[k] = got.data[k]; });
      } else {
        got.data.id = uid('rc');
        got.data.since = todayISO();
        got.data.createdAt = new Date().toISOString();
        if (sm.statuses.length && !got.data[sm.statusField || 'status']) got.data[sm.statusField || 'status'] = sm.statuses[0].k;
        /* فاتورة: رقم تسلسلي بيتولد مرة واحدة ومش بيتكرر */
        var noF = mfields(sm).filter(function (f) { return f.type === 'text' && f.no; })[0];
        if (noF && !got.data[noF.k] && typeof billNextNo === 'function') got.data[noF.k] = billNextNo(sm);
        mrecs(sm.k).push(got.data);
        if (typeof stockApplyPurchase === 'function') stockApplyPurchase(sm, got.data, prevRec);
        UI.rec = got.data.id; UI.mod = sm.k;
      }
      save(); closeSheet(); render(); toast(id ? 'اتعدل' : 'اتضاف');
      break;
    }
    case 'del-rec': {
      var _r2 = (typeof refsTo === 'function') ? recordsLinkingTo(mk || UI.mod || (MODS()[0] || {}).k, id) : [];
      if (_r2.length) { toast('مش هينفع يتمسح — مرتبط بيه: ' + _r2.map(function (x) { return arNum(x.count) + ' ' + x.label; }).join(' و '), true); break; }
      if (typeof can === 'function' && !can('delete')) { toast('الدور الحالي مش مسموح له بالحذف', true); break; }
      var dm = modOf(mk || UI.mod || MODS()[0].k);
      if (!confirm('هتمسح السجل ده. متأكد؟')) return;
      var gone = mrecs(dm.k).filter(function (x) { return x.id === id; })[0];
      if (gone && typeof stockUndoPurchase === 'function') stockUndoPurchase(dm, gone);
      DB.data[dm.k] = mrecs(dm.k).filter(function (x) { return x.id !== id; });
      if (dm.k === (D().record || {}).key) {
        DB.payments = DB.payments.filter(function (p) { return p.recId !== id; });
        DB.sales = DB.sales.filter(function (s) { return s.recId !== id; });
        DB.att = DB.att.filter(function (x) { return x.recId !== id; });
      }
      UI.rec = null; save(); closeSheet(); render(); toast('اتمسح');
      break;
    }
    case 'status-next': {
      var nm = modOf(mk || UI.mod || MODS()[0].k), nr = mrec(nm.k, id), nx = nextStatus(nm, nr);
      if (!nx) break;
      nr[nm.statusField || 'status'] = nx.k;
      nr.statusAt = new Date().toISOString();
      var sold = maybeRecordSale(nm, nr, nx);
      save(); render(); toast('اتنقل لـ' + nx.label + (sold ? ' — واتسجل في المبيعات' : ''));
      break;
    }
    case 'status-set': statusSheet(modOf(mk || UI.mod || MODS()[0].k), id); break;
    case 'status-pick': {
      var pm = modOf(mk || UI.mod || MODS()[0].k), pr = mrec(pm.k, id);
      var prevStatusRec = JSON.parse(JSON.stringify(pr));
      pr[pm.statusField || 'status'] = el.dataset.status;
      pr.statusAt = new Date().toISOString();
      var pickS = pm.statuses.filter(function (z) { return z.k === el.dataset.status; })[0];
      var sold2 = maybeRecordSale(pm, pr, pickS);
      carryMaintenance(pm, pr);
      var tookPkg = (typeof pkgAutoDeduct === 'function') ? pkgAutoDeduct(pm, pr, null) : false;
      var stocked = (typeof applyStock === 'function') ? applyStock(pm, pr, prevStatusRec) : 0;
      save(); closeSheet(); render(); toast('اتغيرت الحالة' + (sold2 ? ' — واتسجل في المبيعات' : '') + (tookPkg ? ' — اتخصمت جلسة من الباقة' : '') + (stocked ? ' — اتزوّد المخزون' : ''));
      break;
    }
    /* ---------- أفعال المجال ---------- */
    case 'deliver': {
      var dm2 = modOf(mk || MODS()[0].k), dr = deliverJob(dm2, id);
      if (!dr.ok) { toast(dr.err, true); break; }
      render();
      toast('اتسجل التسليم' + (dr.until ? ' — الضمان لحد ' + fullDate(dr.until) : ''));
      break;
    }
    case 'contract-visit': {
      var cm2 = modOf(mk || MODS()[0].k), cv = contractVisit(cm2, id);
      if (!cv.ok) { toast(cv.err, true); break; }
      render();
      toast('اتسجلت الزيارة' + (cv.next ? ' — الجاية ' + fullDate(cv.next) : ''));
      break;
    }
    case 'issue-part': issuePartSheet(modOf(mk || MODS()[0].k), id); break;
    case 'issue-part-save': {
      var im2 = modOf(mk || MODS()[0].k);
      var pid = ($('#ip-part') || {}).value || '';
      var q = numField($('#ip-qty'), 'الكمية', { min: 1 });
      if (!q.ok) { showErr('ip-msg', q.err); return; }
      var ip = issuePart(im2, id, pid, q.value);
      if (!ip.ok) { showErr('ip-msg', ip.err); return; }
      closeSheet(); render(); toast('اتصرفت — الباقي في المخزن ' + arNum(ip.left));
      break;
    }
    case 'invoice-print': {
      var im2 = modOf(mk || MODS()[0].k);
      printHTML(invoicePrintHTML(rec(id), im2));
      break;
    }
    case 'print-job': printHTML(jobPrintHTML(modOf(mk || MODS()[0].k), id)); break;
    case 'tooth': toothSheet(id, el.dataset.tooth || ''); break;
    case 'tooth-add': {
      var tm = toothMod();
      if (!tm) { toast('مفيش موديول جلسات', true); break; }
      var refF2 = mfields(tm).filter(function (f) { return f.type === 'ref'; })[0];
      var pre = { tooth: el.dataset.tooth || '', date: todayISO() };
      if (refF2) pre[refF2.k] = id;
      pre[tm.title] = 'علاج ' + ((typeof specUnit === 'function' ? specUnit() : 'سن')) + ' ' + (el.dataset.tooth || '');
      recSheet(tm, pre);
      break;
    }
    case 'rec-wa': {
      var wm = modOf(mk || UI.mod || MODS()[0].k), wr = mrec(wm.k, id);
      var tf = mfields(wm).filter(function (f) { return f.type === 'tel'; })[0];
      var link = tf ? waLink(wr[tf.k], 'أهلاً ' + rowTitle(wm, wr) + '، من ' + ((DB.settings || {}).name || D().name)) : '';
      if (!link) { toast('مفيش رقم موبايل', true); break; }
      window.open(link, '_blank');
      break;
    }
    case 'add-pay': paySheet(id); break;
    case 'save-pay': {
      if (!licCanWrite()) { toast(licBlockedMsg(), true); return; }
      var t = totals(rec(id));
      var am = numField($('#f-amount'), 'المبلغ', { min: 1 });
      if (!am.ok) { showErr('pay-msg', am.err); return; }
      if (am.value > t.due) { showErr('pay-msg', 'المستحق ' + money(t.due) + ' بس'); return; }
      var sh = shiftOpen();
      DB.payments.push({ id: uid('py'), recId: id, amount: am.value, date: $('#f-date').value || todayISO(), note: ($('#f-note').value || '').trim(), pay: ($('#f-pm') ? $('#f-pm').value : 'cash'), shift: sh ? sh.id : '' });
      save(); closeSheet(); render(); toast('الدفعة اتسجلت');
      break;
    }
    case 'sell': saleSheet(id); setTimeout(updSaleTotal, 0); break;
    case 'sell-pick': saleSheet(id, { price: el.getAttribute('data-price') }); setTimeout(updSaleTotal, 0); break;
    case 'sell-scan': {
      var rawS = ($('#sell-scan') || {}).value || '';
      var psS = parseScaleBarcode(rawS);
      var msgS = document.getElementById('sell-msg');
      var mS = MODS()[0], target = null;
      if (psS && psS.itemCode) {
        target = mrecs(mS.k).filter(function (r) { return String(r.barcode || '') === String(psS.itemCode); })[0] || null;
      }
      if (!target && rawS) {
        target = mrecs(mS.k).filter(function (r) { return String(r.barcode || '') === String(normDigits(rawS)); })[0] || null;
      }
      if (!target && psS && !psS.itemCode) target = mrecs(mS.k)[0] || null;   /* وزن مكتوب بإيد → أول صنف */
      if (!target) { if (msgS) { msgS.textContent = 'مش لاقي صنف بالباركود ده'; msgS.className = 'hintline bad'; } break; }
      saleSheet(target.id, psS && psS.weight != null ? { qty: psS.weight } : null);
      break;
    }
    case 'scan-read': {
      var raw = ($('#f-scan') || {}).value || '';
      var ps = parseScaleBarcode(raw);
      var sm2 = document.getElementById('scan-msg');
      if (!ps) { if (sm2) { sm2.textContent = 'الباركود مش مفهوم — امسحه تاني أو اكتب الوزن (مثال 1.250)'; sm2.className = 'hintline bad'; } break; }
      var rr2 = rec(id), up = dayPriceOf(rr2.id);
      if (up == null) up = num(rr2[st().price || 'price']);
      if (ps.weight != null) {
        $('#f-qty').value = String(ps.weight);
        $('#f-price').value = String(up);
        if (sm2) { sm2.textContent = 'الوزن ' + arNum(ps.weight) + ' كجم × ' + money(up) + ' = ' + money(ps.weight * up); sm2.className = 'hintline'; }
      } else {
        $('#f-price').value = String(ps.price);
        if (sm2) { sm2.textContent = 'السعر من الباركود: ' + money(ps.price); sm2.className = 'hintline'; }
      }
      updSaleTotal();
      break;
    }
    case 'day-prices': dayPricesSheet(); break;
    case 'day-prices-save': {
      mrecs((D().record || {}).key).forEach(function (r) {
        var el = document.getElementById('dp-' + r.id);
        if (el) dayPriceSet(r.id, el.value.trim());
      });
      closeSheet(); render(); toast('أسعار النهاردة اتحفظت');
      break;
    }
    case 'save-sale': {
      if (!licCanWrite()) { toast(licBlockedMsg(), true); return; }
      var r = rec(id);
      var q = numField($('#f-qty'), 'الكمية', { min: 1 });
      if (!q.ok) { showErr('sale-msg', q.err); return; }
      var pr = numField($('#f-price'), 'السعر', { min: 0 });
      if (!pr.ok) { showErr('sale-msg', pr.err); return; }
      /* الخدمة/المصنعية مالهاش رصيد — البيع مايتقفلش عليها. الفحص للصنف اللي ليه كمية فعلاً */
      var _qk = (typeof st === 'function' && st().qty) ? st().qty : 'qty';
      var _hasQty = r[_qk] !== undefined && r[_qk] !== null && r[_qk] !== '';
      if (_hasQty && q.value > qtyOf(r)) { showErr('sale-msg', 'المتاح ' + arNum(qtyOf(r)) + ' بس'); return; }
      var pay = $('#f-pay').value, sh2 = shiftOpen();
      var sale = { id: uid('sl'), at: new Date().toISOString(), date: todayISO(), recId: r.id, recName: recTitle(r), qty: q.value, price: pr.value, cost: num(r[st().cost || 'cost']), total: Math.round((q.value * pr.value + ((($('#f-dlv') || {}).checked || (window.ND_DLV && window.ND_DLV.on)) ? (num(($('#f-fee') || {}).value) || (window.ND_DLV && window.ND_DLV.fee) || 0) : 0)) * 100) / 100, pay: pay, shift: sh2 ? sh2.id : '', no: invSeqNext(),
        kind: ((($('#f-dlv') || {}).checked || (window.ND_DLV && window.ND_DLV.on)) ? 'delivery' : 'counter'),
        customer: ((($('#f-cname') || {}).value || (window.ND_DLV && window.ND_DLV.cust) || '')).trim(),
        phone: String((($('#f-cphone') || {}).value || (window.ND_DLV && window.ND_DLV.phone) || '')).replace(/[^\d+]/g, ''),
        address: ((($('#f-caddr') || {}).value || (window.ND_DLV && window.ND_DLV.addr) || '')).trim(),
        fee: ((($('#f-dlv') || {}).checked || (window.ND_DLV && window.ND_DLV.on)) ? (num(($('#f-fee') || {}).value) || (window.ND_DLV && window.ND_DLV.fee) || 0) : 0) };
      DB.sales.push(sale);
      if (_hasQty) r[st().qty || 'qty'] = Math.round((qtyOf(r) - q.value) * 100) / 100;
      save(); closeSheet(); render();
      openSheet(sheetHead('تم البيع') + '<div class="total-box"><span>الإجمالي</span><b class="mono">' + money(sale.total) + '</b></div>' +
        '<div class="btn-row"><button class="btn primary block" data-a="receipt" data-id="' + attr(sale.id) + '" type="button">طباعة الإيصال</button>' +
        '<button class="btn block" data-a="close-sheet" type="button">تم</button></div>', 'تم البيع');
      break;
    }
    case 'att-toggle': {
      if (!licCanWrite()) { toast(licBlockedMsg(), true); return; }
      var cur2 = attRec(id), who = '';
      try { who = recTitle(rec(id)); } catch (e) { who = ''; }
      openSheet(sheetHead('حضور ' + who) +
        '<div class="btn-row"><button class="btn ok block" data-a="att-set" data-id="' + attr(id) + '" data-st="present" type="button">حاضر</button>' +
        '<button class="btn block" data-a="att-set" data-id="' + attr(id) + '" data-st="late" type="button">متأخر</button>' +
        '<button class="btn bad block" data-a="att-set" data-id="' + attr(id) + '" data-st="absent" type="button">غايب</button>' +
        (cur2 ? '<button class="btn block" data-a="att-set" data-id="' + attr(id) + '" data-st="" type="button">امسح تسجيل النهاردة</button>' : '') +
        '</div><div class="hintline mt8">الغياب والتأخير بيتسجلوا — منهم بيطلع تقرير «في خطر».</div>', 'حضور');
      break;
    }
    case 'att-set': {
      if (!licCanWrite()) { toast(licBlockedMsg(), true); return; }
      var st2 = el.dataset.st || '';
      DB.att = DB.att.filter(function (x) { return !(x.recId === id && x.date === todayISO()); });
      if (st2) DB.att.push({ id: uid('at'), recId: id, date: todayISO(), s: st2 });
      save(); closeSheet(); render();
      toast(st2 === '' ? 'اتمسح تسجيل النهاردة' : st2 === 'absent' ? 'اتسجل غايب' : st2 === 'late' ? 'اتسجل متأخر' : 'اتسجل حاضر', st2 === 'absent');
      break;
    }
    case 'status-link': {
      var slr = rec(id), slm = curMod();
      var url = statusUrl(slr, slm);
      window.__slUrl = url;
      var ph = '';
      var cust = slm.fields.filter(function (f) { return f.type === 'ref' && f.mod === 'customers'; })[0];
      if (cust && slr[cust.k]) {
        var cm2 = modOf(cust.mod), cr2 = mrec(cust.mod, slr[cust.k]);
        var tel2 = (cm2.fields || []).filter(function (f) { return f.type === 'tel'; })[0];
        if (tel2) ph = cr2[tel2.k] || '';
      }
      openSheet(sheetHead('لينك الحالة') +
        '<div class="note mb8">اللينك بيفتح صفحة عربي فيها حالة الأمر والإجمالي — من غير بيانات شخصية. ابعته للعميل على واتساب.</div>' +
        '<div class="kv"><span class="k">اللينك</span><span class="v mono" style="word-break:break-all;font-size:11px" dir="ltr">' + esc(url) + '</span></div>' +
        '<div class="btn-row mt12"><button class="btn primary block" data-a="status-open" type="button">افتح اللينك</button>' +
        '<button class="btn block" data-a="status-copy" type="button">انسخ اللينك</button>' +
        (ph ? '<button class="btn block" data-a="status-wa" type="button">ابعته على واتساب</button>' : '') +
        '</div>', 'لينك الحالة');
      break;
    }
    case 'status-open': {
      if (window.__slUrl) window.open(window.__slUrl, '_blank');
      break;
    }
    case 'status-copy': {
      var u2 = window.__slUrl || '';
      if (!u2) break;
      var okc = function () { toast('اتنسخ لينك الحالة'); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u2).then(okc).catch(function () { licCopyFallback(u2, okc); });
      else licCopyFallback(u2, okc);
      break;
    }
    case 'status-wa': {
      var u3 = window.__slUrl || '';
      var slr2 = rec(id), slm2 = curMod();
      var cust2 = slm2.fields.filter(function (f) { return f.type === 'ref' && f.mod === 'customers'; })[0];
      var ph2 = '';
      if (cust2 && slr2[cust2.k]) {
        var cm3 = modOf(cust2.mod), cr3 = mrec(cust2.mod, slr2[cust2.k]);
        var tel3 = (cm3.fields || []).filter(function (f) { return f.type === 'tel'; })[0];
        if (tel3) ph2 = cr3[tel3.k] || '';
      }
      var wl = waLink(ph2, 'حالة أمر الشغل: ' + u3);
      if (!wl) { toast('مفيش رقم للعميل', true); break; }
      window.open(wl, '_blank'); toast('اتفتح واتساب — ابعت الرسالة بنفسك');
      break;
    }
    case 'lic-copy': {
      var dv = (typeof licDevice === 'function') ? licDevice() : '';
      if (!dv) break;
      var done = function () { toast('اتنسخ كود الجهاز: ' + dv); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(dv).then(done).catch(function () { licCopyFallback(dv, done); });
      } else licCopyFallback(dv, done);
      break;
    }
    case 'risk-wa': {
      var rr = rec(id), rk = (typeof riskOf === 'function') ? riskOf(rr) : null;
      var shopName = ((DB.settings || {}).name || D().name || '');
      var msgR = 'أهلاً ' + recTitle(rr) + '، وحشتنا في ' + shopName + '.' +
        (rk && rk.abs ? ' لاحظنا غياب ' + rk.abs + ' حصة.' : '') +
        (rk && rk.due > 0 ? ' وفاضل ' + rk.due + ' جنيه.' : '') +
        ' تحب نظبط موعد قريب؟';
      var linkR = waLink(riskPhone(rr), msgR);
      if (!linkR) { toast('مفيش رقم موبايل متسجل', true); break; }
      window.open(linkR, '_blank'); toast('اتفتح واتساب — ابعت الرسالة بنفسك');
      break;
    }
    case 'item-add': {
      window.__ITEMS = window.__ITEMS || [];
      window.__ITEMS.push({ name: '', qty: 1, price: '' });
      itemsRefreshSheet();
      break;
    }
    case 'item-del': {
      var di = Number(el.dataset.i);
      window.__ITEMS = (window.__ITEMS || []).filter(function (x, i) { return i !== di; });
      itemsRefreshSheet();
      break;
    }
    case 'invoice-print': {
      var pm = modOf(mk || UI.mod || MODS()[0].k);
      invoicePrint(rec(id), pm);
      break;
    }
    case 'bill-settings': billSettingsSheet(); break;
    case 'bill-save': {
      var bv = function (id2) { var e2 = document.getElementById(id2); return e2 ? String(e2.value || '').trim() : ''; };
      billSave({ taxOn: bv('b-taxon') === '1', tax: bv('b-tax'), discType: bv('b-dtype'), discVal: bv('b-dval'), prefix: bv('b-prefix'), start: bv('b-start'), pad: bv('b-pad') });
      closeSheet(); render(); toast('اتحفظت إعدادات الفاتورة');
      break;
    }
    case 'make-invoice': {
      if (!licCanWrite()) { toast(licBlockedMsg(), true); return; }
      var im = modOf(mk || UI.mod || MODS()[0].k);
      var ir = makeInvoice(rec(id), im, el.dataset.pay || 'credit');
      if (!ir.ok) { toast(ir.err, true); break; }
      render();
      toast('اتصدرت فاتورة ' + ir.no + ' — ' + money(ir.total));
      if (typeof logAct === 'function') logAct('فاتورة ' + ir.no, money(ir.total));
      break;
    }
    case 'book-open': bookSheet(); break;
    case 'book-print': bookPrint(); break;
    case 'book-copy': {
      var bl = bookLink(), okb = function () { toast('اتنسخ لينك الحجز'); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(bl).then(okb).catch(function () { licCopyFallback(bl, okb); });
      else licCopyFallback(bl, okb);
      break;
    }
    case 'book-paste': bookPasteSheet(); break;
    case 'book-scan': bookScanSheet(); break;
    case 'book-save': {
      var elb = document.getElementById('bkg-code');
      var rb = bookApply(elb ? elb.value : '');
      if (!rb.ok) { showErr('bkg-msg', rb.err); break; }
      closeSheet(); render();
      toast('اتسجل الحجز' + (rb.dep ? ' — عربون ' + money(rb.dep) + ' بانتظار التأكيد' : ''));
      break;
    }
    case 'approve-open': approveSheet(rec(id), modOf(mk || UI.mod || MODS()[0].k)); break;
    case 'approve-wa': {
      var am = modOf(mk || UI.mod || MODS()[0].k), ar2 = rec(id);
      var lnk = approveLink(ar2, am);
      var cf2 = (am.fields || []).filter(function (f) { return f.type === 'ref' && f.mod && modOf(f.mod).t === 'customer'; })[0];
      var ph3 = '';
      if (cf2 && ar2[cf2.k]) {
        var cm4 = modOf(cf2.mod), cr4 = mrec(cf2.mod, ar2[cf2.k]);
        var t4 = (cm4.fields || []).filter(function (f) { return f.type === 'tel'; })[0];
        if (t4) ph3 = cr4[t4.k] || '';
      }
      var noF2 = (am.fields || []).filter(function (f) { return f.no; })[0];
      var docNo = noF2 && ar2[noF2.k] ? ar2[noF2.k] : '';
      var msg2 = 'أهلاً ' + (partyName(ar2, am) || '') + '، ده أمر شغل' + (docNo ? ' رقم ' + docNo : '') + ' من ' + (statusShopName ? statusShopName() : (DB.settings || {}).name || '') +
        '. افتح اللينك تشوف البنود والإجمالي وتوافق:\n' + lnk;
      var wl2 = waLink(ph3, msg2);
      if (!wl2) { toast('مفيش رقم للعميل', true); break; }
      window.open(wl2, '_blank'); toast('اتفتح واتساب — ابعت اللينك بنفسك');
      break;
    }
    case 'approve-copy': {
      var u4 = approveLink(rec(id), modOf(mk || UI.mod || MODS()[0].k));
      var ok4 = function () { toast('اتنسخ لينك الموافقة'); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u4).then(ok4).catch(function () { licCopyFallback(u4, ok4); });
      else licCopyFallback(u4, ok4);
      break;
    }
    case 'approve-paste': approvePasteSheet(rec(id), modOf(mk || UI.mod || MODS()[0].k)); break;
    case 'approve-save': {
      var am2 = modOf(mk || UI.mod || MODS()[0].k), ar3 = rec(id);
      var el5 = document.getElementById('apv-code');
      var res2 = approveApply(ar3, el5 ? el5.value : '');
      if (!res2.ok) { showErr('apv-msg', res2.err); break; }
      closeSheet(); render();
      toast(res2.approval.ok ? 'العميل وافق' : 'العميل رفض', !res2.approval.ok);
      break;
    }
    case 'debt-wa': {
      var r2 = rec(id), t2 = totals(r2);
      var phone = fields().filter(function (f) { return f.type === 'tel'; })[0];
      var num2 = phone ? r2[phone.k] : '';
      var msg2 = 'أهلاً ' + recTitle(r2) + '، عليك في ' + ((DB.settings || {}).name || D().name) + ' مبلغ ' + t2.due + ' جنيه. لو تحب نراجع الحساب أي وقت. شكرًا.';
      var link2 = waLink(num2, msg2);
      if (!link2) { toast('مفيش رقم موبايل', true); break; }
      window.open(link2, '_blank');
      break;
    }
    /* ---------- الوردية ---------- */
    case 'shift-open': shiftOpenSheet(); break;
    case 'shift-do-open': {
      if (!licCanWrite()) { toast(licBlockedMsg(), true); return; }
      var op = numField($('#f-open'), 'نقدية البداية', { min: 0 });
      if (!op.ok) { showErr('shift-msg', op.err); return; }
      var sr = shiftStart(op.value);
      if (!sr.ok) { showErr('shift-msg', sr.err); return; }
      closeSheet(); render(); toast('الوردية فتحت');
      break;
    }
    case 'shift-close': shiftCloseSheet(); break;
    case 'shift-do-close': {
      var cnt = numField($('#f-count'), 'المبلغ المعدود', { min: 0 });
      if (!cnt.ok) { showErr('shift-msg', cnt.err); return; }
      var cr = shiftClose(cnt.value);
      if (!cr.ok) { showErr('shift-msg', cr.err); return; }
      var sh3 = cr.shift;
      closeSheet(); render();
      openSheet(sheetHead('تقفيل الوردية') +
        '<div class="kv"><span class="k">المتوقع</span><span class="v mono">' + money(sh3.expected) + '</span></div>' +
        '<div class="kv"><span class="k">المعدود</span><span class="v mono">' + money(sh3.counted) + '</span></div>' +
        '<div class="kv"><span class="k">الفرق</span><span class="v mono">' + (num(sh3.diff) === 0 ? 'مطابق' : money(sh3.diff)) + '</span></div>' +
        '<div class="btn-row mt12"><button class="btn primary block" data-a="shift-wa" data-id="' + attr(sh3.id) + '" type="button">ابعت التقفيل على واتساب</button>' +
        '<button class="btn block" data-a="close-sheet" type="button">تم</button></div>', 'تقفيل الوردية');
      break;
    }
    case 'shift-wa': {
      var shp = (DB.shifts || []).filter(function (x) { return x.id === id; })[0];
      if (!shp) break;
      var ph2 = normDigits((DB.settings || {}).phone || '').replace(/\D/g, '');
      if (!ph2) { toast('سجّل رقم المحل من «المزيد» الأول', true); break; }
      var l3 = waLink(ph2, shiftText(shp));
      if (!l3) { toast('رقم المحل غير صالح', true); break; }
      window.open(l3, '_blank');
      break;
    }
    /* ---------- الحملات ---------- */
    case 'camp-seg': UI.campSeg = el.dataset.seg || null; render(); break;
    case 'camp-show': UI.campShow = !UI.campShow; render(); break;
    case 'camp-new': campCustSheet(null); break;
    case 'camp-edit': campCustSheet(id); break;
    case 'camp-cust-save': {
      var g = function (k) { var e2 = document.getElementById(k); return e2 ? e2.value : ''; };
      var nm2 = g('cu-name'), phv = g('cu-phone');
      if (!String(nm2).trim()) { toast('اكتب الاسم', true); break; }
      campCustSave(id || null, { name: nm2, phone: phv, birth: g('cu-birth'), last: g('cu-last'), due: g('cu-due') });
      if (String(phv).trim() && !campPhone(phv)) toast('الرقم ده شكله مش مظبوط — هنقبله بس واتساب هيرفضه', true);
      closeSheet(); render(); toast('اتحفظ');
      break;
    }
    case 'camp-visit': campVisit(id); closeSheet(); render(); toast('اتسجلت زيارة النهاردة'); break;
    case 'camp-del': {
      if (!confirm('هتمسح العميل ده من سجل الحملات. متأكد؟')) break;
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
    /* ---------- تصدير وطباعة ---------- */
    case 'receipt': printHTML(receiptHTML(id)); break;
    case 'export-xlsx': exportXLSX(); break;
    case 'export-pdf': exportPDF(); break;
    case 'export-csv': exportCSV(); break;
    case 'edit-shop': shopSheet(); break;
    case 'search-open': searchSheet(); break;
    case 'users-open': usersSheet(); break;
    case 'gate-open': gateSheet(); break;
    case 'gate-code': gateCodeSubmit(); break;
    case 'gate-cards': memCardsSheet(); break;
    case 'gate-card': memCardOne(el.dataset.id); break;
    case 'gate-print': memCardsPrint(); break;
    case 'gate-print-one': memCardsPrint([mrec(memMemberMod().k, el.dataset.id)]); break;
    case 'gate-verdict': {
      var gv = gateApply(memCardPayload(el.dataset.id));
      openSheet(sheetHead('اختبار البوابة') + gateVerdictHTML(gv) + '<div class="btn-row mt12"><button class="btn soft block" data-a="close-sheet" type="button">إغلاق</button></div>', 'اختبار البوابة');
      break;
    }
    case 'freeze-open': memFreezeSheet(el.dataset.id); break;
    case 'freeze-do': memFreezeSubmit(el.dataset.id); break;
    case 'freeze-quick': { var fd = document.getElementById('fz-days'); if (fd) fd.value = el.dataset.days || '7'; break; }
    case 'freeze-off': {
      var ext = memUnfreezeDo(el.dataset.id);
      closeSheet(); toast('اتفك التجميد واتأجل ' + arNum(ext || 0) + ' يوم'); render();
      break;
    }
    case 'store-open': if (window.STORE) STORE.open(); break;
    case 'store-copy': if (window.STORE) STORE.copy(); break;
    case 'store-sheet': if (window.STORE) STORE.sheet(); break;
    case 'remind-open': remindSheet(); break;
    case 'remind-wa': remindWa(el.dataset.kind, el.dataset.i); break;
    case 'pkg-open': pkgSheet(); break;
    case 'pkg-take': {
      var lft = pkgDeduct(el.dataset.id, 1);
      if (lft !== false) { toast('اتخصمت جلسة — باقي ' + arNum(lft)); closeSheet(); render(); }
      break;
    }
    case 'app-row-act': {
      var am = modOf(mk || UI.mod || MODS()[0].k), ar2 = mrec(am.k, id);
      var aa = (typeof window !== 'undefined' && typeof window.appRowAction === 'function') ? window.appRowAction(am, ar2) : null;
      if (aa && typeof aa.run === 'function') aa.run();
      break;
    }
    case 'app-sheet': {
      var sh2 = (typeof window !== 'undefined' && window.appSheets) ? window.appSheets[el.dataset.sheet] : null;
      if (!sh2) { toast('الشاشة دي مش متاحة', true); break; }
      openSheet(sheetHead(sh2.label) + sh2.html() + '<div class="btn-row mt12"><button class="btn soft block" data-a="close-sheet" type="button">إغلاق</button></div>', sh2.label);
      break;
    }
    case 'dues-open': duesSheet(); break;
    case 'dues-wa': duesWa(el.dataset.id); break;
    case 'dues-pay': paySheet(el.dataset.id); break;
    case 'settle-open': settleSheet(); break;
    case 'settle-do': settleDo(el.dataset.month || SETTLE_MONTH || todayISO().slice(0, 7)); break;
    case 'lang-open': langSheet(); break;
    case 'lang-set': langSet(el.dataset.v); closeSheet(); toast(el.dataset.v === 'en' ? 'Language: English' : 'اللغة: عربي'); break;
    case 'branches-open': branchesSheet(); break;
    case 'branch-add': { var bn = (document.getElementById('br-name') || {}).value || ''; if (!String(bn).trim()) { toast('اكتب اسم الفرع', true); break; } branchAdd(bn); branchesSheet(); toast('اتضاف الفرع'); break; }
    case 'branch-del': branchDel(id); branchesSheet(); break;
    case 'branch-toggle': { DB.settings.branchesOn = String(el.dataset.v) === '1'; if (!DB.settings.branchesOn) UI.branch = 'all'; save(); closeSheet(); render(); toast(DB.settings.branchesOn ? 'الفروع اتشغّلت' : 'الفروع اتوقفت'); break; }
    case 'branch-pick': UI.branch = id || 'all'; render(); break;
    case 'log-open': logSheet(); break;
    case 'users-toggle': {
      DB.settings.usersOn = String(el.dataset.v) === '1';
      if (!DB.settings.usersOn) { DB.meta = DB.meta || {}; DB.meta.activeUser = ''; }
      save(); closeSheet(); render(); toast(DB.settings.usersOn ? 'المستخدمين اتشغّلوا' : 'المستخدمين اتوقفوا');
      break;
    }
    case 'user-add': {
      var un = (document.getElementById('u-name') || {}).value || '';
      var up = (document.getElementById('u-npin') || {}).value || '';
      if (!String(un).trim()) { toast('اكتب اسم المستخدم', true); break; }
      userAdd(un, 'staff', up);
      usersSheet(); toast('اتضاف المستخدم');
      break;
    }
    case 'user-del': userRemove(id); usersSheet(); toast('اتشال'); break;
    case 'user-pick': { var uu = usersList().filter(function (x) { return x.id === id; })[0]; if (uu && !uu.pin) { userSetActive(id); closeSheet(); startApp(); } else userPinSheet(id); break; }
    case 'user-enter': {
      var pv = (document.getElementById('u-pin') || {}).value || '';
      userCheckPin(id, pv, function (good) {
        if (!good) { var m2 = document.getElementById('u-msg'); if (m2) { m2.textContent = 'الرقم غلط'; m2.className = 'hintline bad'; } return; }
        userSetActive(id); closeSheet(); startApp();
      });
      break;
    }
    case 'wa-tpl-open': { var wm = modOf(mk || UI.mod || MODS()[0].k); waTplSheet(wm, id); break; }
    case 'wa-tpl': { var wm2 = modOf(mk || UI.mod || MODS()[0].k); var wr = waTplSend(el.dataset.k, wm2, id); if (!wr.ok) toast(wr.err, true); break; }
    case 'rep-kind': UI.rKind = el.dataset.k || 'month'; render(); break;
    case 'exp-add': expSheet(); break;
    case 'exp-save': {
      var el2 = document.getElementById('ex-l'), ea = document.getElementById('ex-a'), ed = document.getElementById('ex-d');
      var lbl = (el2 && el2.value || '').trim(), amt = num(ea && ea.value);
      if (!amt) { toast('اكتب المبلغ', true); break; }
      var ebr = document.getElementById('ex-br');
      expenseAdd(lbl || 'مصروف', amt, (ed && ed.value) || todayISO(), ebr ? ebr.value : '');
      closeSheet(); render(); toast('اتسجل المصروف');
      break;
    }
    case 'exp-del': expenseDel(id); render(); toast('اتشال المصروف'); break;
    case 'print-a4': printHTML(reportA4HTML(UI.rKind || 'month')); break;
    case 'list-csv': {
      var lm = modOf(mk || UI.mod || MODS()[0].k);
      exportListCSV(lm, window.__lastList || null);
      break;
    }
    case 'list-print': {
      var lm2 = modOf(mk || UI.mod || MODS()[0].k);
      printHTML(printListHTML(lm2, window.__lastList || null));
      break;
    }
    case 'bell-open': bellSheet(); break;
    case 'search-open-rec': closeSheet(); UI.mod = mk || UI.mod; UI.rec = id; UI.tab = 'mod:' + (mk || UI.mod); render(); break;
    case 'theme-open': themeSheet(); break;
    case 'theme-color': themeSave({ c: String(b.dataset.c || '') }); themeSheet(); break;
    case 'theme-dark': themeSave({ dark: String(b.dataset.v) === '1' }); themeSheet(); break;
    case 'logo-clear': themeSave({ logo: '' }); themeSheet(); break;
    case 'logo-pick': {
      var fi = document.getElementById('f-logo');
      var f2 = fi && fi.files && fi.files[0];
      if (!f2) break;
      var rd = new FileReader();
      rd.onload = function () {
        var im = new Image();
        im.onload = function () {
          var cv = document.createElement('canvas'), sz = 120;
          cv.width = sz; cv.height = sz;
          var cx = cv.getContext('2d');
          var k = Math.max(sz / im.width, sz / im.height);
          cx.drawImage(im, (sz - im.width * k) / 2, (sz - im.height * k) / 2, im.width * k, im.height * k);
          themeSave({ logo: cv.toDataURL('image/png') });
          themeSheet(); render();
          toast('اتحفظ الشعار');
        };
        im.onerror = function () { toast('الصورة مش مقروءة', true); };
        im.src = String(rd.result);
      };
      rd.readAsDataURL(f2);
      break;
    }
    case 'save-shop': {
      DB.settings.name = ($('#f-sname').value || '').trim() || D().name;
      DB.settings.phone = ($('#f-sphone').value || '').trim();
      DB.settings.address = ($('#f-saddr').value || '').trim();
      if (D().toothChart && $('#f-spec')) DB.settings.specialty = ($('#f-spec').value || 'dental');
      /* بيانات الإيصال الإلكتروني: بتتحفظ لو الخانات موجودة في الشاشة */
      try {
        var _g = function (id) { var el = $(id); return el ? String(el.value || '').trim() : ''; };
        if ($('#f-eta-rin')) {
          DB.settings.eta = {
            rin: _g('#f-eta-rin'), companyTradeName: _g('#f-eta-name'),
            governate: _g('#f-eta-gov'), regionCity: _g('#f-eta-city'),
            street: _g('#f-eta-street'), buildingNumber: _g('#f-eta-bldg'),
            activityCode: _g('#f-eta-act'),
            branchCode: ((DB.settings.eta || {}).branchCode || '001'),
            deviceSerialNumber: ((DB.settings.eta || {}).deviceSerialNumber || 'POS-0001')
          };
        }
      } catch (eEta) { }
      save(); closeSheet(); render(); toast('اتحفظ');
      break;
    }
    case 'filter': UI.filter = id; render(); break;
    case 'month-prev': UI.month = shiftMonth(UI.month || monthOf(todayISO()), -1); render(); break;
    case 'month-next': UI.month = shiftMonth(UI.month || monthOf(todayISO()), 1); render(); break;
    case 'week-wa': {
      var sh = DB.settings || {};
      var ph = normDigits(sh.phone || '').replace(/\D/g, '');
      if (!ph) { toast('سجّل رقم المحل من «المزيد» الأول', true); break; }
      var link = waLink(ph, weekText(weekStats()));
      if (!link) { toast('رقم المحل غير صالح', true); break; }
      window.open(link, '_blank');
      toast('اتفتح واتساب — ابعت التقرير لنفسك');
      break;
    }
    case 'day-wa': {
      var sh4 = DB.settings || {};
      var ph3 = normDigits(sh4.phone || '').replace(/\D/g, '');
      if (!ph3) { toast('سجّل رقم المحل من «المزيد» الأول', true); break; }
      var l4 = waLink(ph3, dayText());
      if (!l4) { toast('رقم المحل غير صالح', true); break; }
      window.open(l4, '_blank');
      break;
    }
    case 'print-report': {
      var mm = UI.month || monthOf(todayISO()), ms = monthStats(mm);
      printHTML('<div class="receipt"><h2>' + esc((DB.settings || {}).name || D().name) + '</h2><div>تقرير ' + esc(monthLabel(mm)) + '</div><hr>' +
        (hasSales() ? '<div>المبيعات: ' + money(ms.sales) + '</div><div>الربح التقديري: ' + money(ms.profit) + '</div>' : '<div>المحصّل: ' + money(ms.collected) + '</div>') +
        '<div>إجمالي المستحق: ' + money(ms.debt) + '</div></div>');
      break;
    }
    case 'backup': {
      var name = 'نسخة-' + D().slug + '-' + todayISO() + '.json';
      var payload = JSON.stringify({ app: D().slug, ver: APP_REL, at: new Date().toISOString(), db: DB });
      if (download(name, payload, 'application/json')) {
        DB.meta.lastBackup = new Date().toISOString();
        save({ quiet: true });
        render();
        toast('النسخة نزلت — احتفظ بالملف برة الموبايل');
      }
      break;
    }
    case 'restore': { var rf = document.getElementById('restore-file'); if (rf) rf.click(); break; }
    case 'wipe': {
      if (typeof can === 'function' && !can('wipe')) { toast('مسح البيانات للمالك بس', true); break; }
      if (!confirm('هتمسح كل البيانات وتبدأ من جديد. متأكد؟')) return;
      snapshot(true);
      DB.data = {}; DB.payments = []; DB.sales = []; DB.att = []; DB.customers = []; DB.shifts = []; DB.demo = false;
      MODS().forEach(function (m) { DB.data[m.k] = []; });
      UI.rec = null; save(); render(); toast('اتمسح — ابدأ بشغلك');
      break;
    }
    case 'pin-set': pinSheet(); break;
    case 'pin-save': {
      var p1 = ($('#pin1').value || '').replace(/\D/g, ''), p2 = ($('#pin2').value || '').replace(/\D/g, '');
      if (p1.length < 4) { toast('الرقم ٤ أرقام على الأقل', true); return; }
      if (p1 !== p2) { toast('الرقمين مش زي بعض', true); return; }
      var salt = randCode(8);
      hashText(p1 + '|' + salt).then(function (h) { DB.meta.pin = { salt: salt, hash: h }; save(); closeSheet(); render(); toast('القفل اتشغّل'); });
      break;
    }
    case 'pin-off': DB.meta.pin = null; save(); closeSheet(); render(); toast('القفل اتوقف'); break;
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
      var code = ($('#lic-code').value || '').trim();
      if (!code) { toast('الصق الكود الأول', true); return; }
      licVerify(code).then(function (r3) {
        if (!r3.ok) { showErr('lic-msg', r3.err); return; }
        licServerActivate(code, r3.payload).then(function (sv) {
          if (!sv.ok) { showErr('lic-msg', sv.err); return; }
          licApply(code, r3.payload);
          /* مش بنثق في رد السيرفر لوحده: بنتأكد إن التوكن بتاع نفس الكود والجهاز */
          licCheckToken().then(function (tokOk) {
            if (!tokOk) {
              DB.meta.lic = null; save();
              showErr('lic-msg', 'التفعيل مش مطابق للكود أو الجهاز. جرّب تاني أو كلّمنا ' + LIC_WA + '.');
              return;
            }
            closeSheet(); render(); toast('اتفعّل — كود العميل ' + r3.payload.c);
          });
        });
      });
      break;
    }
    case 'update-reload': location.reload(); break;
    case 'close-sheet': closeSheet(); break;
    default: break;
  }
}
function updSaleTotal() {
  var q = num(($('#f-qty') || {}).value), p = num(($('#f-price') || {}).value);
  var fee = ((($('#f-dlv') || {}).checked || (window.ND_DLV && window.ND_DLV.on))
    ? (num(($('#f-fee') || {}).value) || (window.ND_DLV && window.ND_DLV.fee) || 0) : 0);
  var box = document.getElementById('sale-total');
  if (box) box.innerHTML = '<span>الإجمالي' + (fee ? ' (شامل توصيل ' + money(fee) + ')' : '') + '</span><b class="mono">' + money(q * p + fee) + '</b>';
}
function onChange(e) {
  var el = e.target.closest('[data-a]');
  if (!el) return;
  if (el.dataset.a === 'restore-file') {
    var f = el.files && el.files[0];
    if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      var db = null, raw = null;
      try { raw = JSON.parse(String(rd.result)); } catch (err) { raw = null; }
      var pack = raw && raw.db ? raw.db : raw;
      var fileApp = String((raw && (raw.app || raw.slug)) || (pack && pack.meta && pack.meta.app) || '');
      var myApp = (typeof D === 'function' && D().slug) || '';
      /* نسخة تطبيق تاني مش بتترجع هنا — ولو الملف مش مبصوم باسم التطبيق بنفحص المخطط */
      if (fileApp && myApp && fileApp !== myApp) {
        toast('النسخة دي بتاعة تطبيق تاني (' + fileApp + ') — اترفضت', true); el.value = ''; return;
      }
      try { db = normalizeDB(pack); } catch (err) { db = null; }
      if (!db) { toast('الملف مش نسخة صحيحة', true); el.value = ''; return; }
      var keys = Object.keys(db.data || {});
      if (!keys.length) { toast('النسخة دي فاضية', true); el.value = ''; return; }
      if (!fileApp) {
        var known = {};
        (typeof MODS === 'function' ? MODS() : []).forEach(function (m) { known[m.k] = 1; });
        var badK = keys.filter(function (k) { return !known[k]; });
        if (badK.length) { toast('النسخة دي مش متوافقة مع التطبيق ده — اترفضت', true); el.value = ''; return; }
      }
      if (!confirm('هيتم استرجاع النسخة دي مكان البيانات الحالية. هنحفظ نسخة من بياناتك الحالية الأول. نكمل؟')) { el.value = ''; return; }
      /* التفعيل والمستخدمين/PIN بتوع الجهاز ده مابيتغيّروش باسترجاع ملف */
      var keepPin = (DB && DB.meta) ? DB.meta.pin : null;
      var keepUsers = (DB && DB.users) ? DB.users : null;
      snapshot(true);
      DB = db; migrate();
      DB.meta = DB.meta || {};
      DB.meta.pin = keepPin;
      if (keepUsers) DB.users = keepUsers;
      save({ quiet: true });
      UI.rec = null; UI.mod = ''; startApp();
      toast('النسخة اترجعت');
    };
    rd.readAsText(f, 'utf-8'); el.value = '';
  }
  if (el.dataset.a === 'settle-month') {
    SETTLE_MONTH = String(el.value || '').slice(0, 7);
    settleSheet();
  }
  if (el.dataset.a === 'shift-count-input') {
    var exp = shiftExpected(), c = num(el.value);
    var d = document.getElementById('shift-diff');
    if (d) d.innerHTML = 'الفرق: <b>' + (el.value === '' ? '—' : (Math.round((c - exp) * 100) / 100 === 0 ? 'مطابق' : money(c - exp))) + '</b>';
  }
}
var _searchRender = debounce(function () { render(true); }, 140);
var _sellRender = debounce(function () {
  render(true);
  var box = document.getElementById('sq');
  if (box) { box.focus(); try { box.setSelectionRange(box.value.length, box.value.length); } catch (e) { } }
}, 140);
function onInput(e) {
  var it = e.target.closest && e.target.closest('#items-body input');
  if (it) {
    var ri = Number(it.dataset.i), cls = it.className || '';
    window.__ITEMS = window.__ITEMS || [];
    var row = window.__ITEMS[ri] || (window.__ITEMS[ri] = { name: '', qty: 1, price: '' });
    if (cls.indexOf('it-name') >= 0) row.name = it.value;
    else if (cls.indexOf('it-qty') >= 0) row.qty = num(it.value);
    else if (cls.indexOf('it-price') >= 0) row.price = num(it.value);
    var cell = document.querySelector('.it-sum[data-i="' + ri + '"]');
    if (cell) cell.textContent = money(lineTotal(row));
    var tot = document.getElementById('items-total');
    if (tot) tot.innerHTML = itemsTotalsHTML(window.__ITEMS);
    return;
  }
  var el = e.target.closest('[data-a]');
  if (!el) return;
  if (el.dataset.a === 'scan-read' || (el.id === 'f-qty' || el.id === 'f-price')) updSaleTotal();
  if (el.dataset.a === 'rec-q') {
    UI.q = el.value;
    _searchRender();
  }
  if (el.dataset.a === 'fnb-q') {
    var fq = String(el.value || '').toLowerCase();
    document.querySelectorAll('#sheet [data-a="fnb-pick"]').forEach(function (row) {
      row.style.display = (!fq || row.textContent.toLowerCase().indexOf(fq) >= 0) ? '' : 'none';
    });
  }
  if (el.dataset.a === 'sell-q') {
    UI.sellQ = el.value;
    _sellRender();
  }
}
/* ---------- الأوفلاين والتحديث ---------- */
function netState() {
  if (navigator.onLine === false) sysbar('مفيش نت — التطبيق شغال عادي. الواتساب بس هو اللي محتاج نت.', 'warn');
  else sysbar('', '');
}
function registerSW() {
  if (!('serviceWorker' in navigator)) return;
  var hadCtrl = !!navigator.serviceWorker.controller, reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', function () {
    if (reloaded || !hadCtrl) { hadCtrl = true; return; }
    var sh = document.getElementById('sheet');
    if (sh && !sh.hidden) { sysbar('فيه نسخة جديدة — اقفل الشاشة المفتوحة الأول', 'warn', { a: 'update-reload', label: 'تحديث' }); return; }
    reloaded = true;
    sysbar('اتحدث نسخة جديدة — بجدد الصفحة', 'warn');
    setTimeout(function () { location.reload(); }, 600);
  });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' })
    .then(function (reg) { try { reg.update(); } catch (e) { } })
    .catch(function () { });
}
function boot() {
  openApp();
  document.addEventListener('click', onClick, false);
  document.addEventListener('change', onChange, false);
  document.addEventListener('input', onInput, false);
  window.addEventListener('online', netState);
  window.addEventListener('offline', netState);
  netState();
  try { var tb = (typeof licTrialBanner === 'function') ? licTrialBanner() : ''; if (tb) sysbar(tb, 'warn', { a: 'lic-open', label: 'كود التفعيل' }, true); } catch (e) { }
  var rf = document.getElementById('restore-file');
  if (rf) rf.setAttribute('aria-label', 'استرجاع نسخة احتياطية من ملف');
  /* أي حقل في الصفحة من غير label (زي حقل استيراد CSV في نسخة قديمة) بياخد اسم مقروء */
  setTimeout(function () {
    $$('input:not([type=hidden]),select,textarea').forEach(function (el) {
      if (el.getAttribute('aria-label') || (el.id && document.querySelector('label[for="' + el.id + '"]'))) return;
      el.setAttribute('aria-label', el.getAttribute('placeholder') || el.getAttribute('title') || 'حقل إدخال');
    });
  }, 300);
  registerSW();
  /* نطلب تخزين دائم عشان المتصفح ميمسحش البيانات لما المساحة تزنق */
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { }
  /* حفظ احتياطي عند الخروج */
  window.addEventListener('pagehide', function () { try { if (DB) save({ quiet: true }); } catch (e) { } });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') { try { if (DB) save({ quiet: true }); } catch (e) { } } });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();

/* ============================================================
   Center Pro — إضافات ٢٨ ديسمبر ٢٠٢٦
   ١) السعر: ٧٥٠ مرة واحدة أو ٤٠٠/شهر (الباقة اللي هيام وافقت عليها)
   ٢) منصة المدرس: موديول المدرسين + صفحة باسم المدرس (teacher.html)
   ٣) صندوق الرسايل: كل رسايل النهاردة في شاشة واحدة، ضغطة لكل رسالة
   الملف ده بيتلزق في آخر boot.js — بيشتغل بعد كل تعريفات المحرّك وقبل boot().
   ============================================================ */
(function () {
  var D0 = window.DOMAIN;
  if (!D0 || D0.slug !== 'center') return;

  /* ---------- أدوات ---------- */
  function waUrl(phone, text) {
    var p = String(phone || '').replace(/[^\d]/g, '');
    if (!p) return '';
    if (p.indexOf('00') === 0) p = p.slice(2);
    if (p.charAt(0) === '0') p = '20' + p.slice(1);
    if (p.length < 10) return '';
    return 'https://wa.me/' + p + '?text=' + encodeURIComponent(text || '');
  }
  function todayLong() {
    try { return fullDate(todayISO()); } catch (e) { return todayISO(); }
  }
  function centerName() { return (DB.settings || {}).name || D0.name; }
  function b64u(s) {
    return btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function payloadOf(code) {
    try {
      var s = String(code || '').trim().split('.')[0] || '';
      var b = s.replace(/-/g, '+').replace(/_/g, '/');
      while (b.length % 4) b += '=';
      var bin = atob(b), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch (e) { return null; }
  }

  /* ============================================================
     ١) السعر: من prices.js وبس — ١٩٩ مرة واحدة، مفيش اشتراك شهري.
     (الباقة ٤٠٠/شهر دي منصة السنتر، منتج تاني — مش التطبيق ده)
     ============================================================ */
  try {
    PRICE.once = (typeof ND_price === 'function') ? ND_price('center') : 199;
    PRICE.currency = 'جنيه';
    PRICE.note = 'مرة واحدة';
  } catch (e) { }

  window.priceLine = function () {
    return money(PRICE.once) + ' مرة واحدة — مفيش اشتراك شهري';
  };

  /* تاريخ انتهاء الاشتراك الشهري: مقروء من الكود الموقّع نفسه */
  window.licExp = function () {
    var l = (typeof licStore === 'function') ? licStore() : null;
    if (!l || !l.code) return '';
    if (l.exp) return String(l.exp).slice(0, 10);
    var p = payloadOf(l.code);
    if (p && p.e) {
      l.exp = String(p.e).slice(0, 10);
      try { save({ quiet: true }); } catch (e) { }
      return l.exp;
    }
    return '';
  };
  window.licSubDays = function () {
    var e = window.licExp();
    if (!e) return null;
    var d = Math.round((Date.parse(e) - Date.parse(todayISO())) / 86400000);
    return isFinite(d) ? Math.max(0, d) : null;
  };

  /* التفعيل: الكود سليم + الاشتراك الشهري (لو فيه تاريخ) لسه ما خلصش */
  var _licActive = window.licActive;
  window.licActive = function () {
    if (typeof _licActive === 'function' && !_licActive()) return false;
    var e = window.licExp();
    if (e && e < todayISO()) return false;
    return true;
  };

  window.licBlockedMsg = function () {
    if (typeof licTampered === 'function' && licTampered()) {
      return 'التجربة اتقفلت لأن تاريخ الجهاز اتغيّر. بياناتك زي ما هي وتقدر تنزّلها. كود التفعيل ' + LIC_WA + '.';
    }
    var e = window.licExp();
    if (e && e < todayISO()) {
      return 'الاشتراك الشهري خلص يوم ' + e + '. بياناتك كلها بتتفتح وتتصدّر زي ما هي — اللي واقف هو الحفظ الجديد. جدد من ' + LIC_WA + '.';
    }
    return 'التجربة خلصت (' + licAr(LIC_TRIAL_DAYS) + ' أيام). بياناتك زي ما هي وتقدر تشوفها وتنزّلها، بس مفيش حفظ جديد. كود التفعيل ' + LIC_WA + '.';
  };

  window.licTrialBanner = function () {
    if (window.licActive()) {
      var d = window.licSubDays();
      if (d !== null && d <= 5) return 'الاشتراك الشهري باقي فيه ' + arNum(d) + ' يوم. جدد من ' + LIC_WA + '.';
      return '';
    }
    if ((typeof licTampered === 'function' && licTampered()) || licDaysLeft() <= 0) return window.licBlockedMsg();
    if (licDaysLeft() <= 2) return 'فاضل ' + arNum(licDaysLeft()) + ' يوم في التجربة. كود التفعيل ' + LIC_WA + '.';
    return '';
  };

  window.licCard = function () {
    var l = (typeof licStore === 'function') ? licStore() : null;
    var active = window.licActive();
    var d = window.licSubDays();
    var state = active ? (d !== null ? 'اشتراك شهري — باقي ' + arNum(d) + ' يوم' : 'مفعّل بالكامل') : 'تجربة';
    var h = '<div class="sec"><div class="sec-head"><h2>التفعيل</h2></div><div class="card">' +
      '<div class="kv"><span class="k">الحالة</span><span class="v">' + state + '</span></div>' +
      (active && l && l.c ? '<div class="kv"><span class="k">كود العميل</span><span class="v mono">' + esc(l.c) + '</span></div>' : '') +
      (active && l && l.n ? '<div class="kv"><span class="k">الاسم</span><span class="v">' + esc(l.n) + '</span></div>' : '') +
      (active ? (d !== null ? '<div class="kv"><span class="k">ينتهي</span><span class="v mono">' + esc(window.licExp()) + '</span></div>' : '')
        : '<div class="kv"><span class="k">باقي من التجربة</span><span class="v mono">' + arNum(licDaysLeft()) + ' من ' + arNum(LIC_TRIAL_DAYS) + ' أيام</span></div>' +
          '<div class="hintline">التجربة ' + arNum(LIC_TRIAL_DAYS) + ' أيام من أول فتح للتطبيق. كود التفعيل بيوصلك بعد الدفع ' + LIC_WA + '.</div>') +
      '<div class="kv"><span class="k">السعر</span><span class="v mono">' + window.priceLine() + '</span></div>' +
      '<div class="btn-row mt12"><button class="btn primary block" data-a="lic-open" type="button">' + (active ? 'تغيير كود التفعيل' : 'إدخال كود التفعيل') + '</button></div>' +
      '<div class="btn-row mt8">' + licWaBtn('اطلب كود التفعيل على واتساب ') + '</div></div></div>';
    return h;
  };

  /* ============================================================
     ٢) منصة المدرس — موديول المدرسين + صفحة باسم المدرس
     ============================================================ */
  function modByK(k) { return (D0.modules || []).filter(function (m) { return m.k === k; })[0]; }

  if (!modByK('teachers')) {
    D0.modules.push({
      k: 'teachers', t: 'staff', label: 'المدرسين', one: 'مدرس', title: 'name', nav: false,
      fields: [
        { k: 'name', label: 'اسم المدرس', type: 'text', req: true },
        { k: 'subject', label: 'المادة', type: 'text' },
        { k: 'phone', label: 'موبايل المدرس', type: 'tel' },
        { k: 'share', label: 'نسبة المدرس %', type: 'num' },
        { k: 'color', label: 'لون الصفحة (مثال #0f766e)', type: 'text' },
        { k: 'title', label: 'عنوان الصفحة (اختياري)', type: 'text' },
        { k: 'notes', label: 'ملاحظات', type: 'note' }
      ]
    });
    var gm = modByK('groups');
    if (gm) {
      gm.fields = (gm.fields || []).filter(function (f) { return f.k !== 'teacherId'; });
      gm.fields.push({ k: 'teacherId', label: 'المدرس', type: 'ref', mod: 'teachers' });
    }
    D0.seed = D0.seed || {};
    D0.seed.mods = D0.seed.mods || {};
    D0.seed.mods.teachers = [
      { name: 'أ. محمد سيد', subject: 'رياضيات', phone: '01012345678', share: 30, color: '#0f766e' },
      { name: 'أ. سارة فؤاد', subject: 'إنجليزي', phone: '01112345678', share: 25, color: '#1d4ed8' }
    ];
  }

  function teacherGroups(tid) {
    return mrecs('groups').filter(function (g) { return String(g.teacherId) === String(tid); });
  }
  var DAY_NAMES = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  function dayNamesOf(g) {
    var src = String((g && (g.dayList || g.days)) || '');
    if (!/[0-9\u0660-\u0669]/.test(src)) return src;
    var out = [];
    src.replace(/[\u0660-\u0669]/g, function (c) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(c)); })
      .split(/[^0-9]+/).forEach(function (x) {
        if (x === '') return;
        var n = Number(x);
        if (n >= 0 && n <= 6 && out.indexOf(DAY_NAMES[n]) < 0) out.push(DAY_NAMES[n]);
      });
    return out.length ? out.join('، ') : src;
  }
  function teacherPayload(t) {
    var gs = teacherGroups(t.id);
    return {
      t: t.name || '', s: t.subject || '', p: t.phone || '',
      c: (String(t.color || '').charAt(0) === '#' ? t.color : '#0f766e'),
      h: t.title || '',
      ctr: centerName(), cp: (DB.settings || {}).phone || '',
      g: gs.map(function (g) {
        var n = mrecs('students').filter(function (s) { return String(s.groupId) === String(g.id); }).length;
        var hall = '';
        try {
          var hh = mrecs('halls').filter(function (x) { return String(x.id) === String(g.hallId); })[0];
          if (hh) hall = hh.name || '';
        } catch (e) { }
        return { n: g.name || '', d: dayNamesOf(g), w: g.time || (g.from || ''), f: num(g.fee) || 0, c: n, hl: hall };
      })
    };
  }
  window.teacherLink = function (tid) {
    var t = mrec('teachers', tid);
    if (!t) return '';
    var base = (typeof appBase === 'function' ? appBase() : location.href.replace(/[^/]*$/, ''));
    return base.replace(/\/?$/, '/') + 'teacher.html#d=' + b64u(JSON.stringify(teacherPayload(t)));
  };

  window.proTeacherSheet = function (tid) {
    var t = mrec('teachers', tid);
    if (!t) { toast('المدرس مش موجود', true); return; }
    var link = window.teacherLink(tid);
    var gs = teacherGroups(tid);
    var h = sheetHead('صفحة المدرس') +
      '<div class="note mb8">صفحة باسم المدرس، بلونه، فيها مجموعاته ومواعيدها وشهريتها. اللينك بيتفتح على أي موبايل من غير تسجيل، وبيتحدّث لما تبعت اللينك تاني.</div>' +
      '<div class="kv"><span class="k">المدرس</span><span class="v">' + esc(t.name || '') + '</span></div>' +
      (t.subject ? '<div class="kv"><span class="k">المادة</span><span class="v">' + esc(t.subject) + '</span></div>' : '') +
      '<div class="kv"><span class="k">المجموعات</span><span class="v mono">' + arNum(gs.length) + '</span></div>' +
      (gs.length ? '<div class="card tight mt8">' + gs.map(function (g) {
        var n = mrecs('students').filter(function (s) { return String(s.groupId) === String(g.id); }).length;
        return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(g.name || '') + '</div><div class="l-sub">' +
          esc(g.days || g.dayList || '') + (g.time || g.from ? ' · ' + esc(g.time || g.from) : '') + ' · ' + arNum(n) + ' طالب</div></div></div>';
      }).join('') + '</div>' : '<div class="hintline">لسه مفيش مجموعات متسندة للمدرس ده. افتح المجموعة واختار المدرس.</div>') +
      '<div class="field"><label for="tl">لينك صفحة المدرس</label><textarea id="tl" dir="ltr" style="min-height:70px;font-size:11.5px">' + esc(link) + '</textarea></div>' +
      '<div class="btn-row"><button class="btn primary block" data-a="pro-teacher-open" data-id="' + attr(tid) + '" type="button">افتح الصفحة</button>' +
      '<button class="btn block" data-a="pro-teacher-copy" data-id="' + attr(tid) + '" type="button">انسخ اللينك</button></div>' +
      '<div class="btn-row mt8"><button class="btn block" data-a="pro-teacher-wa" data-id="' + attr(tid) + '" type="button">ابعت اللينك للمدرس على واتساب</button></div>' +
      '<div class="btn-row mt8"><button class="btn soft block" data-a="close-sheet" type="button">إغلاق</button></div>';
    openSheet(h, 'صفحة المدرس');
  };

  /* ============================================================
     ٣) صندوق الرسايل — كل رسايل النهاردة، ضغطة لكل واحدة
     ============================================================ */
  function outStore() { DB.meta = DB.meta || {}; DB.meta.out = DB.meta.out || {}; return DB.meta.out; }
  function outToday() { var s = outStore(); var k = todayISO(); s[k] = s[k] || {}; return s[k]; }
  function outMark(key) { var t = outToday(); t[key] = 1; try { save({ quiet: true }); } catch (e) { } }

  window.outItems = function () {
    var out = [];
    mrecs('students').forEach(function (s) {
      var a = (DB.att || []).filter(function (x) {
        return String(x.recId) === String(s.id) && String(x.date || '').slice(0, 10) === todayISO();
      })[0];
      if (!a || a.s !== 'absent') return;
      out.push({
        k: 'abs:' + s.id, kind: 'غياب النهاردة', name: s.name || '', phone: s.phone || '',
        txt: 'حضرتك، ' + (s.name || '') + ' مسجل غياب النهاردة ' + todayLong() + ' في ' + centerName() +
          '. لو ده مش مظبوط كلمنا. — ' + centerName()
      });
    });
    var dues = [];
    try { dues = (typeof duesRows === 'function') ? duesRows() : []; } catch (e) { dues = []; }
    dues.forEach(function (d) {
      var stmt = '';
      try { if (window.CENTER_EXT && CENTER_EXT.stmtLink) stmt = CENTER_EXT.stmtLink(d.id, monthOf(todayISO())); } catch (e) { }
      out.push({
        k: 'due:' + d.id, kind: 'متأخرات', name: d.name || '', phone: d.phone || '',
        txt: 'حضرتك، على ' + (d.name || '') + ' متأخرات ' + money(d.due) + ' في ' + centerName() +
          '. تقدر تدفع في السنتر أو تحوّل، ولو حصل دفع قبل كده ابعتلنا.' + (stmt ? '\nكشف الحساب: ' + stmt : '')
      });
    });
    return out;
  };

  window.outboxSheet = function () {
    var items = window.outItems(), sent = outToday();
    var done = items.filter(function (x) { return sent[x.k]; }).length;
    var left = items.length - done;
    var h = sheetHead('صندوق رسايل النهاردة') +
      '<div class="stat-grid mb8">' +
      '<div class="stat"><div class="k">رسايل النهاردة</div><div class="v">' + arNum(items.length) + '</div></div>' +
      '<div class="stat ok"><div class="k">اتبعت</div><div class="v">' + arNum(done) + '</div></div>' +
      '<div class="stat brand"><div class="k">فاضل</div><div class="v">' + arNum(left) + '</div></div>' +
      '<div class="stat"><div class="k">التاريخ</div><div class="v" style="font-size:14px">' + esc(todayLong()) + '</div></div>' +
      '</div>';
    if (!items.length) {
      h += '<div class="empty">مفيش رسايل مطلوبة النهاردة: مفيش غياب مسجل، ومفيش متأخرات مفتوحة.</div>';
    } else {
      h += '<div class="btn-row mb8"><button class="btn primary block" data-a="pro-out-next" type="button">' + (left ? 'ابعت اللي بعده (' + arNum(left) + ' فاضل)' : 'كل الرسايل اتبعتت') + '</button></div>';
      h += '<div class="card tight">' + items.map(function (x) {
        var on = !!sent[x.k];
        return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(x.name) + '</div>' +
          '<div class="l-sub">' + esc(x.kind) + (x.phone ? ' · ' + esc(x.phone) : ' · مفيش رقم') + '</div></div>' +
          (on ? '<span class="st done">اتبعت</span>'
            : '<button class="btn sm soft" data-a="pro-out-send" data-k="' + attr(x.k) + '" type="button"' + (x.phone ? '' : ' disabled') + '>ابعت</button>') +
          '</div>';
      }).join('') + '</div>';
    }
    h += '<div class="hintline mt8">الإرسال بيتم من واتسابك إنت: التطبيق بيفتح المحادثة بالرسالة جاهزة وإنت بتدوس إرسال. مفيش رسالة بتتبعت لوحدها من غير رقم واتساب رسمي مدفوع.</div>' +
      '<div class="btn-row mt8"><button class="btn soft block" data-a="close-sheet" type="button">إغلاق</button></div>';
    openSheet(h, 'صندوق رسايل النهاردة');
  };

  window.proOutSend = function (key) {
    var items = window.outItems();
    var it = items.filter(function (x) { return x.k === key; })[0];
    if (!it) { toast('الرسالة دي مش موجودة', true); return; }
    var u = waUrl(it.phone, it.txt);
    if (!u) { toast('مفيش رقم صحيح للطالب ده', true); return; }
    outMark(key);
    window.open(u, '_blank');
    window.outboxSheet();
    toast('اتفتح واتساب — دوس إرسال');
  };
  window.proOutNext = function () {
    var items = window.outItems(), sent = outToday();
    var next = items.filter(function (x) { return !sent[x.k] && x.phone; })[0];
    if (!next) { toast('كل الرسايل اتبعتت النهاردة'); return; }
    window.proOutSend(next.k);
  };

  /* ============================================================
     الأزرار والأكشنز
     ============================================================ */
  var _more = window.appMoreButtons;
  window.appMoreButtons = function () {
    var h = '';
    try { h = (typeof _more === 'function') ? _more() : ''; } catch (e) { h = ''; }
    var n = 0;
    try { var it = window.outItems(), sn = outToday(); n = it.filter(function (x) { return !sn[x.k] && x.phone; }).length; } catch (e) { n = 0; }
    h += '<div class="btn-row mt8"><button class="btn primary block" data-a="pro-outbox" type="button">صندوق رسايل النهاردة' + (n ? ' (' + arNum(n) + ')' : '') + '</button></div>';
    h += '<div class="btn-row mt8"><button class="btn block" data-a="mod" data-id="teachers" type="button">المدرسين وصفحة المدرس</button></div>';
    return h;
  };

  var _row = window.appRowAction;
  window.appRowAction = function (m, r) {
    if (m && m.k === 'teachers') {
      return { label: 'صفحة المدرس', title: 'صفحة المدرس', run: function () { window.proTeacherSheet(r.id); } };
    }
    try { return (typeof _row === 'function') ? _row(m, r) : null; } catch (e) { return null; }
  };

  var _fnb = window.fnbAct;
  window.fnbAct = function (a, id, mk, el) {
    switch (a) {
      case 'pro-outbox': window.outboxSheet(); return true;
      case 'pro-out-send': window.proOutSend(el.dataset.k || ''); return true;
      case 'pro-out-next': window.proOutNext(); return true;
      case 'pro-teacher-open': { var l1 = window.teacherLink(id); if (l1) window.open(l1, '_blank'); return true; }
      case 'pro-teacher-copy': { var l2 = window.teacherLink(id); if (l2 && typeof copyText === 'function') { copyText(l2); toast('اللينك اتنسخ'); } return true; }
      case 'pro-teacher-wa': {
        var t = mrec('teachers', id); if (!t) return true;
        var l3 = window.teacherLink(id);
        var u = waUrl(t.phone, 'صفحتك باسمك على ' + centerName() + ':\n' + l3);
        if (!u) { toast('مفيش رقم للمدرس', true); return true; }
        window.open(u, '_blank');
        return true;
      }
    }
    try { return (typeof _fnb === 'function') ? _fnb(a, id, mk, el) : false; } catch (e) { return false; }
  };
})();

/* التطبيق ده بيوصّل — بيفتح خيار التوصيل في شاشة البيع */
window.ND_DELIVERY = true;
