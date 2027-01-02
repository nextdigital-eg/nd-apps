/* ============================================================
   billing.js — بنود + حساب فاتورة + ترقيم + طباعة
   ------------------------------------------------------------
   عام على مستوى المحرّك: أي موديول فيه حقل type:'items' بياخد البنود
   والحساب والترقيم والطباعة. الإعدادات في DB.settings.bill.
   ============================================================ */

/* ---------- الإعدادات ---------- */
function billCfg() {
  DB.settings = DB.settings || {};
  var b = DB.settings.bill || {};
  return {
    taxOn: b.taxOn === true,                     /* الضريبة مقفولة افتراضيًا */
    tax: b.tax != null && b.tax !== '' ? num(b.tax) : 14,
    discType: b.discType === 'amt' ? 'amt' : 'pct',
    discVal: b.discVal != null && b.discVal !== '' ? num(b.discVal) : 0,
    prefix: b.prefix != null ? String(b.prefix) : 'INV-',
    pad: b.pad != null && b.pad !== '' ? num(b.pad) : 4,
    start: b.start != null && b.start !== '' ? num(b.start) : 1
  };
}
function billSave(patch) {
  DB.settings = DB.settings || {};
  DB.settings.bill = Object.assign(billCfg(), DB.settings.bill || {}, patch || {});
  save();
  return billCfg();
}

/* ---------- البنود ---------- */
function itemLines(r, k) {
  var a = r && k ? r[k] : null;
  if (!Array.isArray(a)) return [];
  return a.filter(function (x) { return x && (String(x.name || '').trim() || num(x.price)); });
}
function lineTotal(it) { return Math.round(num(it.qty != null ? it.qty : 1) * num(it.price) * 100) / 100; }


/* ---------- أرقام الطباعة ----------
   على الورق، ٥ العربية-هندية بتتقري ٠ في الخطوط الصغيرة (١٥٥٠ بتتقري ١٠٠٠)،
   فالفواتير المطبوعة بتستخدم أرقام لاتينية بفاصل آلاف. الواجهة تفضل عربية-هندية. */
function pnum(v) { return latGroup(Math.round(num(v) * 100) / 100); }   /* المطبوع لاتيني */
function pmoney(v) { return pnum(v) + '\u00a0جنيه'; }
function pdate(iso) {
  if (!iso) return '';
  var d = new Date(String(iso).slice(0, 10) + 'T12:00:00');
  if (isNaN(d.getTime())) return String(iso);
  return DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
}
function pqty(v) { var n = num(v); return n === Math.round(n) ? String(Math.round(n)) : latGroup(n); }

/* ---------- الحساب ---------- */
function billTotals(lines, cfg) {
  cfg = cfg || billCfg();
  var sub = 0;
  (lines || []).forEach(function (it) { sub += lineTotal(it); });
  sub = Math.round(sub * 100) / 100;
  var disc = cfg.discType === 'amt' ? num(cfg.discVal) : Math.round(sub * num(cfg.discVal)) / 100;
  disc = Math.min(sub, Math.max(0, Math.round(disc * 100) / 100));
  var before = Math.max(0, Math.round((sub - disc) * 100) / 100);
  var rate = cfg.taxOn === false || cfg.taxOn === undefined ? 0 : num(cfg.tax);
  var tax = Math.round(before * rate) / 100;
  var total = Math.round((before + tax) * 100) / 100;
  return { sub: sub, disc: disc, before: before, tax: tax, total: total, taxPct: rate };
}
/* إجمالي أي سجل فيه بنود — لو مفيش بنود بيرجع null عشان ميتلخبطش مع الأرقام العادية */
function itemsTotal(r, k) {
  var lines = itemLines(r, k);
  if (!lines.length) return null;
  return billTotals(lines, billCfg());
}

/* ---------- الترقيم التسلسلي ---------- */
function billNoPad(n, pad) {
  var s = String(Math.max(0, Math.floor(num(n))));
  while (s.length < Math.max(1, num(pad) || 4)) s = '0' + s;
  return s;
}
/* الموديول اللي فيه حقل رقم (no) — افتراضيًا أول واحد في التطبيق */
function billNoModule(mod) {
  if (mod) return mod;
  if (typeof MODS !== 'function') return null;
  var mods = MODS();
  for (var i = 0; i < mods.length; i++) {
    var fs2 = mods[i].fields || [];
    for (var j = 0; j < fs2.length; j++) if (fs2[j].no) return mods[i];
  }
  return null;
}
function billNoField(mod) {
  var m = billNoModule(mod);
  if (!m) return null;
  return (m.fields || []).filter(function (f) { return f.no; })[0] || null;
}
/* أعلى رقم مستخدم فعلًا في الموديول — عشان الترقيم يكمل مش يبدأ من الأول */
function billMaxUsed(mod) {
  var m = billNoModule(mod), f = billNoField(m), max = 0;
  if (!m || !f || typeof mrecs !== 'function') return 0;
  mrecs(m.k).forEach(function (r) {
    var v = String(r[f.k] || '');
    var digits = v.replace(/[^0-9]/g, '');
    if (!digits) return;
    var n = num(digits);
    if (n > max) max = n;
  });
  return max;
}
/* بادئة وبداية لكل موديول (أمر شغل WO- · فاتورة INV-) — والعداد منفصل لكل واحد */
function billModCfg(mod) {
  var c = billCfg(), m = billNoModule(mod) || {};
  return {
    prefix: m.docPrefix != null ? String(m.docPrefix) : c.prefix,
    pad: m.docPad != null ? num(m.docPad) : c.pad,
    start: m.docStart != null ? num(m.docStart) : c.start
  };
}
function billCounterKey(mod) {
  var m = billNoModule(mod) || {};
  return 'noNext:' + (m.k || 'default');
}
function billStoredNext(mod) {
  DB.meta = DB.meta || {};
  DB.meta.noNext = DB.meta.noNext || {};
  var k = billCounterKey(mod);
  return DB.meta.noNext[k] != null ? num(DB.meta.noNext[k]) : 0;
}
function billSetStoredNext(mod, n) {
  DB.meta = DB.meta || {};
  DB.meta.noNext = DB.meta.noNext || {};
  DB.meta.noNext[billCounterKey(mod)] = n;
}
function billPeekNo(mod) {
  var c = billModCfg(mod);
  var used = billMaxUsed(mod);
  var n = Math.max(used + 1, billStoredNext(mod), c.start);
  return c.prefix + billNoPad(n, c.pad);
}
/* الرقم بيتزود مرة واحدة ومش بيرجع لو اتلغى حفظ أو اتحذف سجل */
function billNextNo(mod) {
  var c = billModCfg(mod);
  var used = billMaxUsed(mod);
  var n = Math.max(used + 1, billStoredNext(mod), c.start);
  billSetStoredNext(mod, n + 1);
  if (typeof save === 'function') save({ quiet: true });
  return c.prefix + billNoPad(n, c.pad);
}

/* ---------- حالة السداد ---------- */
function billPayState(r, tot) {
  var paid = 0;
  try { paid = totals(r).paid; } catch (e) { paid = 0; }
  var t = tot ? tot.total : 0;
  if (paid <= 0) return { k: 'unpaid', label: 'غير مدفوع', cls: 'noshow' };
  if (paid + 0.009 >= t) return { k: 'paid', label: 'مدفوع', cls: 'done' };
  return { k: 'part', label: 'مدفوع جزئيًا (' + money(paid) + ' من ' + money(t) + ')', cls: 'booked' };
}

/* ---------- شيت الإعدادات ---------- */
function billSettingsSheet() {
  var c = billCfg();
  return openSheet(sheetHead('إعدادات الفاتورة') +
    '<div class="field"><label for="b-taxon">ضريبة القيمة المضافة</label><select id="b-taxon">' +
    '<option value="0"' + (c.taxOn ? '' : ' selected') + '>مقفولة — مفيش ضريبة في الفاتورة</option>' +
    '<option value="1"' + (c.taxOn ? ' selected' : '') + '>شغالة</option></select></div>' +
    (c.taxOn ? '<div class="field"><label for="b-tax">نسبة الضريبة (٪)</label><input id="b-tax" inputmode="decimal" value="' + attr(c.tax) + '"></div>' : '') +
    '<div class="two"><div class="field"><label for="b-dtype">الخصم</label><select id="b-dtype">' +
    '<option value="pct"' + (c.discType === 'pct' ? ' selected' : '') + '>نسبة ٪</option>' +
    '<option value="amt"' + (c.discType === 'amt' ? ' selected' : '') + '>مبلغ ثابت</option></select></div>' +
    '<div class="field"><label for="b-dval">قيمة الخصم</label><input id="b-dval" inputmode="decimal" value="' + attr(c.discVal) + '"></div></div>' +
    '<div class="two"><div class="field"><label for="b-prefix">بادئة الرقم</label><input id="b-prefix" value="' + attr(c.prefix) + '" dir="ltr"></div>' +
    '<div class="field"><label for="b-start">يبدأ من</label><input id="b-start" inputmode="numeric" value="' + attr(c.start) + '"></div></div>' +
    '<div class="field"><label for="b-pad">عدد أرقام الرقم</label><input id="b-pad" inputmode="numeric" value="' + attr(c.pad) + '"></div>' +
    '<div class="hintline mb8">الرقم الجاي: <b class="mono">' + esc(billPeekNo()) + '</b> — بيزيد لوحده مع كل فاتورة، ومش بيرجع لو اتحذفت فاتورة.</div>' +
    '<div id="b-msg" class="hintline" role="alert" aria-live="polite"></div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="bill-save" type="button">حفظ الإعدادات</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">إلغاء</button></div>', 'إعدادات الفاتورة');
}

/* ---------- جدول البنود جوه شيت السجل ---------- */
function itemsFieldHTML(f, r) {
  var lines = Array.isArray(window.__ITEMS) ? window.__ITEMS : itemLines(r, f.k);
  return '<div class="field items-field" data-items-for="' + attr(f.k) + '"><label>' + esc(f.label || 'البنود') + '</label>' +
    '<div class="items-wrap"><table class="items-tbl"><thead><tr><th>الصنف</th><th>كمية</th><th>سعر</th><th>إجمالي</th><th></th></tr></thead><tbody id="items-body">' +
    itemsRowsHTML(lines) + '</tbody></table></div>' +
    '<button class="btn soft block mt8" data-a="item-add" data-field="' + attr(f.k) + '" type="button">+ ضيف بند</button>' +
    '<div id="items-total" class="total-box mt8">' + itemsTotalsHTML(lines) + '</div></div>';
}
function itemsRowsHTML(lines) {
  lines = lines || [];
  if (!lines.length) return '<tr class="items-empty"><td colspan="5">مفيش بنود — اضغط «ضيف بند»</td></tr>';
  return lines.map(function (it, i) {
    return '<tr>' +
      '<td><input class="it-name" data-i="' + i + '" value="' + attr(it.name || '') + '" aria-label="اسم الصنف ' + (i + 1) + '"></td>' +
      '<td><input class="it-qty" data-i="' + i + '" inputmode="decimal" value="' + attr(it.qty != null ? it.qty : 1) + '" aria-label="كمية ' + (i + 1) + '"></td>' +
      '<td><input class="it-price" data-i="' + i + '" inputmode="decimal" value="' + attr(it.price != null ? it.price : '') + '" aria-label="سعر ' + (i + 1) + '"></td>' +
      '<td class="it-sum mono" data-i="' + i + '">' + money(lineTotal(it)) + '</td>' +
      '<td><button class="btn sm danger" data-a="item-del" data-i="' + i + '" type="button" aria-label="امسح بند ' + (i + 1) + '">×</button></td>' +
      '</tr>';
  }).join('');
}
function itemsTotalsHTML(lines) {
  var t = billTotals(lines, billCfg());
  return '<span>' + (t.taxPct > 0 ? 'الإجمالي قبل الضريبة' : 'الإجمالي') + '</span><b class="mono">' + money(t.sub) + '</b>' +
    (t.disc ? '<span>الخصم</span><b class="mono">' + money(t.disc) + '</b>' : '') +
    (t.taxPct > 0 ? '<span>الضريبة ' + fmtNum(t.taxPct) + '٪</span><b class="mono">' + money(t.tax) + '</b>' : '') +
    '<span>الإجمالي النهائي</span><b class="mono">' + money(t.total) + '</b>';
}
function itemsReadSheet() {
  var rows = document.querySelectorAll('#items-body tr');
  var out = [];
  for (var i = 0; i < rows.length; i++) {
    var tr = rows[i];
    var n = tr.querySelector('.it-name'), q = tr.querySelector('.it-qty'), p = tr.querySelector('.it-price');
    if (!n) continue;
    var rec = { name: String(n.value || '').trim(), qty: num(q ? q.value : 1), price: num(p ? p.value : 0) };
    if (rec.name || rec.price) out.push(rec);
  }
  return out;
}
function itemsRefreshSheet() {
  var body = document.getElementById('items-body');
  if (!body) return;
  body.innerHTML = itemsRowsHTML(window.__ITEMS || []);
  var tot = document.getElementById('items-total');
  if (tot) tot.innerHTML = itemsTotalsHTML(window.__ITEMS || []);
}

/* ---------- عرض البنود في شاشة السجل ---------- */
function itemsBlockHTML(r, mod) {
  var f = (mod.fields || []).filter(function (x) { return x.type === 'items'; })[0];
  if (!f) return '';
  var lines = itemLines(r, f.k);
  if (!lines.length) return '';
  var t = billTotals(lines, billCfg());
  var pay = billPayState(r, t);
  var headLab = String(f.label || 'البنود').replace(/\s*\([^)]*\)\s*/g, '').trim() || 'البنود';
  var h = '<div class="sec"><div class="sec-head"><h2>' + esc(headLab) + '</h2><span class="st ' + pay.cls + '">' + esc(pay.k === 'unpaid' ? 'غير مدفوع' : pay.label) + '</span></div><div class="card tight">' +
    '<table class="items-tbl view"><thead><tr><th>الصنف</th><th>كمية</th><th>سعر</th><th>إجمالي</th></tr></thead><tbody>' +
    lines.map(function (it) {
      return '<tr><td>' + esc(it.name || '') + '</td><td class="mono">' + fmtNum(it.qty != null ? it.qty : 1) + '</td><td class="mono">' + money(it.price) + '</td><td class="mono">' + money(lineTotal(it)) + '</td></tr>';
    }).join('') + '</tbody></table>' +
    '<div class="kv mt8"><span class="k">قبل الضريبة</span><span class="v mono">' + money(t.sub) + '</span></div>' +
    (t.disc ? '<div class="kv"><span class="k">الخصم</span><span class="v mono">− ' + money(t.disc) + '</span></div>' : '') +
    (t.taxPct > 0 ? '<div class="kv"><span class="k">الضريبة ' + fmtNum(t.taxPct) + '٪</span><span class="v mono">' + money(t.tax) + '</span></div>' : '') +
    '<div class="kv"><span class="k"><b>الإجمالي</b></span><span class="v mono"><b>' + money(t.total) + '</b></span></div>' +
    '</div></div>' +
    '<div class="btn-row mt8"><button class="btn primary block" data-a="invoice-print" data-id="' + attr(r.id) + '" data-mod="' + attr(mod.k) + '" type="button">طباعة الفاتورة</button></div>';
  return h;
}


/* ---------- طرف المستند (العميل) ----------
   لو السجل فيه مرجع لموديول عملاء، بنطبع اسم السجل المرتبط مش عنوان المستند.
   سلوك عام: فاتورة · عرض سعر · أمر شغل. */
function partyRef(mod) {
  var fs2 = (mod && mod.fields) || [];
  for (var i = 0; i < fs2.length; i++) {
    var f = fs2[i];
    if (f.type !== 'ref' || !f.mod) continue;
    var tm = (typeof modOf === 'function') ? modOf(f.mod) : null;
    if (tm && tm.t === 'customer') return f;
  }
  return null;
}
function partyName(r, mod) {
  var f = partyRef(mod);
  if (f && r && r[f.k] && typeof mrec === 'function') {
    var tm = modOf(f.mod), cr = mrec(f.mod, r[f.k]);
    var nm = cr && (cr[tm.title || 'name'] || cr.name || '');
    if (nm) return String(nm);
  }
  return (typeof recTitle === 'function') ? recTitle(r) : '';
}
function partyLabel(mod) {
  var f = partyRef(mod);
  if (f && f.label) return f.label;      /* اسم الحقل زي ما هو مكتوب في الـdomain */
  return 'العميل';
}

/* ---------- قالب الطباعة ---------- */
function docTitle(mod) { return (mod && mod.docTitle) || 'فاتورة'; }
function docExtraRows(r, mod) {
  var rows = [], fs2 = (mod && mod.fields) || [];
  (mod && mod.docRows || []).forEach(function (k) {
    var f = fs2.filter(function (x) { return x.k === k; })[0];
    if (!f || !r[k]) return;
    var val = f.type === 'ref' ? (refLabel(f, r[k]) || '') : (f.type === 'date' ? pdate(r[k]) : String(r[k]));
    if (val) rows.push({ k: f.label, v: val });
  });
  return rows;
}
function invoiceHTML(r, mod) {
  var f = (mod.fields || []).filter(function (x) { return x.type === 'items'; })[0] || {};
  var lines = itemLines(r, f.k), t = billTotals(lines, billCfg()), pay = billPayState(r, t);
  var s = DB.settings || {};
  var titleK = mod.title || 'name';
  var noK = (mod.fields || []).filter(function (x) { return x.type === 'text' && /(^no$|number|رقم)/i.test(x.k + x.label); })[0];
  var no = noK && r[noK.k] ? r[noK.k] : '';
  var dateK = mod.date || 'date';
  var rows = lines.map(function (it, i) {
    var q = it.qty != null ? it.qty : 1;
    return '<tr><td class="c">' + pnum(i + 1) + '</td><td>' + esc(it.name || '') + '</td>' +
      '<td class="c qty"><b>' + pqty(q) + '</b><span class="x">×</span></td>' +
      '<td class="c">' + pmoney(it.price) + '</td>' +
      '<td class="c tot">' + pmoney(lineTotal(it)) + '</td></tr>';
  }).join('');
  return '<div class="inv-sheet" dir="rtl">' +
    '<div class="inv-head"><div><div class="inv-shop">' + esc(s.name || D().name || '') + '</div>' +
    (s.phone ? '<div class="inv-meta">' + esc(s.phone) + '</div>' : '') +
    (s.address ? '<div class="inv-meta">' + esc(s.address) + '</div>' : '') + '</div>' +
    '<div class="inv-title"><h1>' + esc(docTitle(mod)) + '</h1>' +
    (no ? '<div class="inv-no">' + esc(no) + '</div>' : '') +
    '<div class="inv-meta">' + esc(pdate(r[dateK] || todayISO())) + '</div></div></div>' +
    '<div class="inv-cust"><span class="k">' + esc(partyLabel(mod)) + '</span><span class="v">' + esc(partyName(r, mod) || '—') + '</span></div>' +
    docExtraRows(r, mod).map(function (x) {
      return '<div class="inv-cust" style="background:var(--bg)"><span class="k">' + esc(x.k) + '</span><span class="v">' + esc(x.v) + '</span></div>';
    }).join('') +
    '<table class="inv-tbl"><thead><tr><th class="c">#</th><th>الصنف</th><th class="c">كمية</th><th class="c">سعر</th><th class="c">إجمالي</th></tr></thead><tbody>' +
    (rows || '<tr><td colspan="5" class="c">مفيش بنود</td></tr>') + '</tbody></table>' +
    '<div class="inv-tot">' +
    '<div class="r"><span>' + (t.taxPct > 0 ? 'الإجمالي قبل الضريبة' : 'الإجمالي') + '</span><b>' + pmoney(t.sub) + '</b></div>' +
    (t.disc ? '<div class="r"><span>الخصم</span><b>− ' + pmoney(t.disc) + '</b></div>' : '') +
    (t.taxPct > 0 ? '<div class="r"><span>الضريبة ' + pnum(t.taxPct) + '٪</span><b>' + pmoney(t.tax) + '</b></div>' : '') +
    '<div class="r grand"><span>الإجمالي</span><b>' + pmoney(t.total) + '</b></div>' +
    '<div class="r"><span>حالة السداد</span><b class="st ' + pay.cls + '">' + esc(pay.label) + '</b></div>' +
    '</div>' +
    '<div class="inv-foot">شكرًا لتعاملكم معنا — ' + esc(s.name || D().name || '') + '</div>' +
    '</div>';
}
function invoicePrint(r, mod) {
  var box = document.getElementById('print-sheet');
  if (!box) { box = document.createElement('div'); box.id = 'print-sheet'; document.body.appendChild(box); }
  box.innerHTML = invoiceHTML(r, mod);
  document.body.classList.add('printing');
  setTimeout(function () { try { window.print(); } catch (e) { } }, 120);
}

/* ============================================================
   فاتورة من بنود سجل (أمر شغل/خدمة) — منفصلة تمامًا عن المخزون
   بتاخد بنود السجل + الضريبة، بتطلع رقم INV- من عدّاد الفواتير،
   وبتسجل مبيعات في التقارير.
   ============================================================ */
function invCfg() {
  var c = billCfg();
  return { prefix: c.prefix, pad: c.pad, start: c.start };
}
function invMaxUsed() {
  var max = 0;
  (DB.sales || []).forEach(function (x) {
    var d = String(x.no || '').replace(/[^0-9]/g, '');
    if (d) max = Math.max(max, num(d));
  });
  if (typeof mrecs === 'function' && typeof MODS === 'function') {
    MODS().forEach(function (m) {
      if ((m.fields || []).some(function (f) { return f.no; }) && m.docPrefix) return;
      mrecs(m.k).forEach(function (r) {
        if (!r || !r.inv || !r.inv.no) return;
        var d2 = String(r.inv.no).replace(/[^0-9]/g, '');
        if (d2) max = Math.max(max, num(d2));
      });
    });
  }
  return max;
}
function invNextNo() {
  var c = invCfg();
  DB.meta = DB.meta || {};
  DB.meta.noNext = DB.meta.noNext || {};
  var stored = DB.meta.noNext['noNext:__inv'] != null ? num(DB.meta.noNext['noNext:__inv']) : 0;
  var n = Math.max(invMaxUsed() + 1, stored, c.start);
  DB.meta.noNext['noNext:__inv'] = n + 1;
  return c.prefix + billNoPad(n, c.pad);
}

/* المدفوع على سجل معيّن — بتُستخدم في حالة الفاتورة وفي التقفيل */
function paidFor(recId) {
  try {
    return (DB.payments || []).filter(function (p) { return String(p.recId || p.patientId || '') === String(recId); })
      .reduce(function (a, p) { return a + num(p.amount); }, 0);
  } catch (e) { return 0; }
}
function makeInvoice(r, mod, payMode) {
  var f = (mod.fields || []).filter(function (x) { return x.type === 'items'; })[0];
  var lines = itemLines(r, f ? f.k : 'items');
  /* مفيش بنود في الموديول؟ الفاتورة بتتبني من سعر السجل نفسه (خدمة/جلسة/أتعاب) */
  if (!lines.length) {
    /* اسم حقل السعر بيختلف: price · fee (أتعاب) · amount · total */
    var pk = mod.price || (r.fee != null ? 'fee' : (r.amount != null ? 'amount' : (r.total != null ? 'total' : 'price')));
    var amt = num(r[pk]);
    if (amt > 0) {
      lines = [{ name: (typeof mtitle === 'function' ? mtitle(mod, r) : (mod.one || 'خدمة')), qty: 1, price: amt }];
    }
  }
  if (!lines.length) return { ok: false, err: 'مفيش بنود ولا سعر في السجل — اكتب المبلغ أو ضيف بنود الأول' };
  if (r.inv && r.inv.no) return { ok: false, err: 'السجل ده اتفوتر خلاص (' + r.inv.no + ')' };
  var t = billTotals(lines, billCfg());
  var no = invNextNo();
  r.inv = { no: no, net: t.before, tax: t.tax, total: t.total, at: new Date().toISOString() };
  DB.sales = DB.sales || [];
  /* الفاتورة بتتسجل على الوردية المفتوحة — من غير كده تقفيل اليوم بيقول صفر */
  var sh0 = (typeof shiftOpen === 'function') ? shiftOpen() : null;
  var paid0 = paidFor(r.id);
  var pay0 = (payMode === 'cash' || payMode === 'wallet' || payMode === 'instapay') ? payMode : (payMode === 'credit' ? 'credit' : (paid0 > 0 ? 'cash' : 'credit'));
  DB.sales.push({
    id: uid('sl'), at: new Date().toISOString(), date: todayISO(), recId: r.id,
    recName: (typeof recTitle === 'function' ? recTitle(r) : ''), qty: 1,
    price: t.before, cost: 0, total: t.before, tax: t.tax, no: no,
    pay: pay0, shift: sh0 ? sh0.id : ''
  });
  /* اختار طريقة دفع وهو بيصدر؟ تتحصّل في نفس اللحظة وتدخل الدرج/المحفظة على طول */
  if (pay0 !== 'credit') {
    DB.payments = DB.payments || [];
    DB.payments.push({
      id: uid('py'), recId: r.id, amount: t.total, date: todayISO(),
      pay: pay0, method: pay0, no: 'R' + (1000 + DB.payments.length + 1),
      shift: sh0 ? sh0.id : '', note: 'تحصيل مع الفاتورة ' + no
    });
  }
  save();
  return { ok: true, no: no, total: t.total, net: t.before, tax: t.tax };
}
function invoiceDoneHTML(r, mod) {
  if (!r || !r.inv || !r.inv.no) return '';
  return '<div class="sec"><div class="sec-head"><h2>الفاتورة</h2><span class="st done">' + esc(r.inv.no) + '</span></div><div class="card">' +
    '<div class="kv"><span class="k">قبل الضريبة</span><span class="v mono">' + money(r.inv.net) + '</span></div>' +
    (num(r.inv.tax) > 0 ? '<div class="kv"><span class="k">الضريبة</span><span class="v mono">' + money(r.inv.tax) + '</span></div>' : '') +
    '<div class="kv"><span class="k"><b>الإجمالي</b></span><span class="v mono"><b>' + money(r.inv.total) + '</b></span></div>' +
    '<div class="kv"><span class="k">اتصدرت</span><span class="v">' + esc(arDateTime(r.inv.at)) + '</span></div>' +
    (function () {
      var paid = paidFor(r.id), due = num(r.inv.total) - paid;
      var st = paid <= 0 ? 'غير مدفوع — آجل' : (due > 0.5 ? 'مدفوع جزء · الباقي ' + money(due) : 'مدفوع بالكامل');
      var tone = paid <= 0 ? 'booked' : (due > 0.5 ? 'booked' : 'done');
      return '<div class="kv"><span class="k">حالة الدفع</span><span class="v"><span class="st ' + tone + '">' + esc(st) + '</span></span></div>' +
        (due > 0.5 ? '<div class="btn-row mt8"><button class="btn primary block" data-a="add-pay" data-id="' + attr(r.id) + '" type="button">تحصيل ' + esc(money(due)) + '</button></div>' : '');
    })() +
    '</div></div>';
}

/* طباعة فاتورة من سجل (أمر شغل/خدمة) — أرقام لاتينية على الورق */
function invoicePrintHTML(r, mod) {
  var f = (mod.fields || []).filter(function (x) { return x.type === 'items'; })[0];
  var lines = itemLines(r, f ? f.k : 'items');
  var cfg = billCfg(), t = billTotals(lines, cfg), s2 = DB.settings || {};
  var inv = r.inv || {};
  var rows = lines.map(function (it, i) {
    return '<tr><td>' + (i + 1) + '</td><td>' + esc(String(it.name || '')) + '</td>' +
      '<td class="n">' + pqty(it.qty != null ? it.qty : 1) + '</td>' +
      '<td class="n">' + pmoney(it.price) + '</td><td class="n">' + pmoney(lineTotal(it)) + '</td></tr>';
  }).join('');
  return '<div class="receipt"><h2>' + esc(s2.name || D().name) + '</h2>' +
    '<div>' + esc(s2.address || '') + (s2.phone ? ' · ' + esc(s2.phone) : '') + '</div><hr>' +
    '<div><b>فاتورة</b> ' + esc(inv.no || '') + ' · ' + esc(pdate(inv.at || todayISO())) + '</div>' +
    '<div>' + esc(mtitle(mod, r)) + '</div><hr>' +
    '<table class="tbl"><thead><tr><th>#</th><th>البند</th><th class="n">كمية</th><th class="n">سعر</th><th class="n">إجمالي</th></tr></thead><tbody>' + rows + '</tbody></table><hr>' +
    (function () {
      var paid = paidFor(r.id), due = num(t.total) - paid;
      var st = paid <= 0 ? 'غير مدفوع (آجل)' : (due > 0.5 ? 'مدفوع جزئي · الباقي ' + pmoney(due) : 'مدفوع');
      return '<div class="kv"><span class="k">حالة الدفع</span><span class="v"><b>' + st + '</b></span></div>';
    })() +
    '<div class="kv"><span class="k">قبل الضريبة</span><span class="v">' + pmoney(t.before) + '</span></div>' +
    (t.disc ? '<div class="kv"><span class="k">خصم</span><span class="v">' + pmoney(t.disc) + '</span></div>' : '') +
    '<div class="kv"><span class="k">ضريبة ' + pnum(t.taxPct) + '%</span><span class="v">' + pmoney(t.tax) + '</span></div>' +
    '<div class="kv"><span class="k"><b>الإجمالي</b></span><span class="v"><b>' + pmoney(t.total) + '</b></span></div>' +
    '<hr><div>شكرًا لتعاملكم معانا</div></div>';
}

/* ============================================================
   تعبئة الحقول المحسوبة بنفس دوال المحرّك
   ------------------------------------------------------------
   أي سجل فيه بنود: رقم المستند من مولّد الأرقام، وقيمة الشغل/الضريبة/الإجمالي
   من نفس دالة الحساب اللي الشاشة والطباعة بتستعملها. الـseed بيمر من هنا،
   وأي شاشة بتلاقي حقل فاضي وبنود موجودة بتحسبه بدل ما تعرض «—».
   ============================================================ */
function fillComputedRec(r, mod, opts) {
  opts = opts || {};
  if (!r || !mod || !mod.fields) return false;
  var changed = false;
  var itemsF = mod.fields.filter(function (f) { return f.type === 'items'; })[0];
  var lines = itemLines(r, itemsF ? itemsF.k : 'items');
  var nf = mod.fields.filter(function (f) { return f.no; })[0];
  if (nf && !r[nf.k] && lines.length && !opts.noNumber) { r[nf.k] = billNextNo(mod); changed = true; }
  if (!lines.length) return changed;
  var t = billTotals(lines, billCfg()), s2 = st();
  [[s2.price || 'price', t.before], [s2.tax || 'tax', t.tax], [s2.total || 'total', t.total]].forEach(function (pair) {
    if (!mod.fields.some(function (f) { return f.k === pair[0]; })) return;
    if (r[pair[0]] == null || r[pair[0]] === '') { r[pair[0]] = pair[1]; changed = true; }
  });
  return changed;
}
function fillComputed() {
  if (typeof MODS !== 'function') return;
  MODS().forEach(function (m) {
    if (!m.fields || !m.fields.some(function (f) { return f.type === 'items'; })) return;
    mrecs(m.k).forEach(function (r) { fillComputedRec(r, m); });
  });
}
