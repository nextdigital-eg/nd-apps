/* ================== وردية وخزينة + تقرير اليوم ==================
   الوردية بتتفتح بنقدية البداية، وكل عملية بتتسجل عليها. وقت التقفيل بنقارن
   المتوقع بالمعدود، والفرق بيتسجل زي ما هو (عجز أو زيادة) — مفيش تصليح صامت. */
function shifts() { if (!Array.isArray(DB.shifts)) DB.shifts = []; return DB.shifts; }
function shiftOpen() {
  var l = shifts();
  for (var i = l.length - 1; i >= 0; i--) if (!l[i].closed) return l[i];
  return null;
}
function shiftStart(opening) {
  if (shiftOpen()) return { ok: false, err: 'فيه وردية مفتوحة بالفعل' };
  var sh = { id: uid('sh'), at: new Date().toISOString(), date: todayISO(), opening: Math.round(num(opening) * 100) / 100, closed: false };
  shifts().push(sh);
  save();
  return { ok: true, shift: sh };
}
function shiftSalesBy(sh, m) {
  return sum(DB.sales.filter(function (s) { return s.shift === sh.id && s.pay === m; }), function (s) { return s.total; });
}
function shiftPaysBy(sh, m) {
  return sum(DB.payments.filter(function (p) { return p.shift === sh.id && p.pay === m; }), function (p) { return p.amount; });
}
function shiftMethodTotal(m) {
  var sh = shiftOpen();
  if (!sh) return 0;
  return Math.round((shiftSalesBy(sh, m) + shiftPaysBy(sh, m)) * 100) / 100;
}
function payLabel(p) {
  if (p === 'credit') return 'على الحساب';
  if (p === 'wallet') return 'مدفوع فودافون كاش';
  if (p === 'instapay') return 'مدفوع إنستاباي';
  return 'مدفوع كاش';
}
/* ---------- ترقيم الفواتير التسلسلي ----------
   الرقم بيتحفظ في DB.meta.noNext فمش بيرجع لأول رقم بعد إعادة التحميل،
   وبيتحسب من آخر رقم مستخدم في المبيعات كمان (لو البيانات اتسترجعت). */
function invSeqNext() {
  var c = (typeof billCfg === 'function') ? billCfg() : { prefix: 'INV-', pad: 4, start: 1 };
  DB.meta = DB.meta || {};
  DB.meta.noNext = DB.meta.noNext || {};
  var key = '__invseq';
  var stored = DB.meta.noNext[key] != null ? num(DB.meta.noNext[key]) : 0;
  var max = 0;
  (DB.sales || []).forEach(function (s) {
    var d = String(s.no || '').replace(/[^0-9]/g, '');
    if (d) max = Math.max(max, num(d));
  });
  /* رقم الفاتورة مينزلش أبدًا: بنحفظ أعلى رقم على الجهاز نفسه (بره البيانات)
     عشان الاستعادة أو المسح ما يخلّوش رقم قديم يتكرر على فاتورة جديدة */
  var devKey = 'nd.seq.' + ((typeof D === 'function' && D().slug) || 'app');
  var devMax = 0;
  try { devMax = num(localStorage.getItem(devKey)) || 0; } catch (e9) { devMax = 0; }
  var n = Math.max(stored, max + 1, devMax + 1, num(c.start) || 1);
  try { localStorage.setItem(devKey, String(n)); } catch (e8) { }
  DB.meta.noNext[key] = n + 1;
  var pad = num(c.pad) || 4, s2 = String(n);
  while (s2.length < pad) s2 = '0' + s2;
  return (c.prefix || 'INV-') + s2;
}
function invSeqOf(s) {
  return (s && s.no) ? String(s.no) : '—';
}
function shiftCashSales(sh) {
  return sum(DB.sales.filter(function (s) { return s.shift === sh.id && s.pay === 'cash'; }), function (s) { return s.total; });
}
function shiftPayments(sh) {
  /* الدرج بياخد الكاش بس — المحفظة والإنستاباي بيتحسبوا في خاناتهم */
  return sum(DB.payments.filter(function (p) { return p.shift === sh.id && p.pay !== 'wallet' && p.pay !== 'instapay'; }), function (p) { return p.amount; });
}
function shiftExpected(sh) {
  sh = sh || shiftOpen();
  if (!sh) return 0;
  return Math.round((num(sh.opening) + shiftCashSales(sh) + shiftPayments(sh)) * 100) / 100;
}
function shiftClose(counted) {
  var sh = shiftOpen();
  if (!sh) return { ok: false, err: 'مفيش وردية مفتوحة' };
  var exp = shiftExpected(sh), c = Math.round(num(counted) * 100) / 100;
  sh.closed = true;
  sh.closedAt = new Date().toISOString();
  sh.expected = exp;
  sh.counted = c;
  sh.diff = Math.round((c - exp) * 100) / 100;
  sh.salesCount = DB.sales.filter(function (s) { return s.shift === sh.id; }).length;
  sh.cashSales = Math.round(shiftCashSales(sh) * 100) / 100;
  sh.payments = Math.round(shiftPayments(sh) * 100) / 100;
  sh.walletSales = Math.round(shiftSalesBy(sh, 'wallet') * 100) / 100;
  sh.instapaySales = Math.round(shiftSalesBy(sh, 'instapay') * 100) / 100;
  sh.walletPays = Math.round(shiftPaysBy(sh, 'wallet') * 100) / 100;
  sh.instapayPays = Math.round(shiftPaysBy(sh, 'instapay') * 100) / 100;
  save();
  return { ok: true, shift: sh };
}
function shiftText(sh) {
  var s = DB.settings || {};
  var lines = [];
  lines.push('تقفيل وردية — ' + (s.name || D().name));
  lines.push('التاريخ: ' + fullDate(sh.date));
  lines.push('نقدية البداية: ' + money(sh.opening));
  lines.push('كاش مبيعات: ' + money(sh.cashSales || 0) + ' (' + arNum(sh.salesCount || 0) + ' فاتورة)');
  lines.push('تحصيل كاش: ' + money(sh.payments || 0));
  lines.push('محفظة (فودافون كاش): ' + money(sh.walletSales || 0) + ' مبيعات + ' + money(sh.walletPays || 0) + ' تحصيل');
  lines.push('إنستاباي: ' + money(sh.instapaySales || 0) + ' مبيعات + ' + money(sh.instapayPays || 0) + ' تحصيل');
  lines.push('المتوقع: ' + money(sh.expected));
  lines.push('المعدود: ' + money(sh.counted));
  lines.push('الفرق: ' + (num(sh.diff) === 0 ? 'مطابق' : money(sh.diff)));
  return lines.join('\n');
}

/* ---------- تقرير اليوم (للاستلام الآمن) ---------- */
function dayText(date) {
  var d = String(date || todayISO()).slice(0, 10);
  var sl = salesOn(d), pays = DB.payments.filter(function (p) { return p.date === d; });
  var cash = sum(sl.filter(function (s) { return s.pay === 'cash'; }), function (s) { return s.total; });
  var credit = sum(sl.filter(function (s) { return s.pay === 'credit'; }), function (s) { return s.total; });
  var s = DB.settings || {};
  var lines = [];
  lines.push('تقرير يوم ' + fullDate(d) + ' — ' + (s.name || D().name));
  if (hasSales()) {
    lines.push('• المبيعات: ' + money(cash + credit) + ' في ' + arNum(sl.length) + ' فاتورة');
    lines.push('• كاش: ' + money(cash) + ' · آجل: ' + money(credit));
  }
  if (hasPay()) lines.push('• التحصيل: ' + money(sum(pays, function (p) { return p.amount; })) + ' في ' + arNum(pays.length) + ' دفعة');
  if (hasAtt()) lines.push('• الحضور: ' + arNum(DB.att.filter(function (a) { return a.date === d; }).length));
  lines.push('• إجمالي المستحق على العملاء: ' + money(debtTotal()));
  var sh = shifts().filter(function (x) { return x.date === d && x.closed; })[0];
  if (sh) lines.push('• الوردية: متوقع ' + money(sh.expected) + ' · معدود ' + money(sh.counted) + ' · فرق ' + (num(sh.diff) === 0 ? 'مطابق' : money(sh.diff)));
  lines.push('— ' + D().name + ' · البيانات على جهازك');
  return lines.join('\n');
}

/* ---------- فاتورة من سجل خدمة (رسوم/إجمالي) ---------- */
function invRecLines(m, r) {
  var out = [];
  (m.fields || []).forEach(function (f) {
    if ((f.money || /^(fee|total|price|amount|cost)$/i.test(f.k)) && num(r[f.k]) > 0) out.push({ name: f.label, qty: 1, price: num(r[f.k]) });
  });
  return out;
}
function invFromRec(m, id) {
  var r = mrec(m.k, id);
  if (!r || !r.id) return { ok: false, err: 'السجل مش موجود' };
  if (r.inv && r.inv.no) return { ok: true, no: r.inv.no, again: true };
  var lines = invRecLines(m, r);
  if (!lines.length) return { ok: false, err: 'مفيش مبلغ مسجل في السجل' };
  var total = lines.reduce(function (s, l) { return s + l.price * l.qty; }, 0);
  r.inv = { no: invSeqNext(), total: Math.round(total * 100) / 100, at: new Date().toISOString(), lines: lines };
  save();
  return { ok: true, no: r.inv.no, total: r.inv.total };
}
function invRecHTML(m, r) {
  var s = DB.settings || {};
  var inv = (r && r.inv) ? r.inv : { no: '—', total: 0, lines: [], at: new Date().toISOString() };
  var lines = inv.lines || [];
  return '<div class="receipt"><h2>' + esc(s.name || D().name) + '</h2>' +
    '<div>' + esc(s.address || '') + (s.phone ? ' · ' + esc(s.phone) : '') + '</div><hr>' +
    '<div><b>فاتورة رقم: ' + esc(inv.no) + '</b></div>' +
    '<div>التاريخ: ' + esc(fullDate(String(inv.at || todayISO()).slice(0, 10))) + '</div>' +
    '<div>' + esc(mtitle(m, r)) + '</div><hr>' +
    lines.map(function (l) { return '<div>' + esc(l.name) + ' — ' + money(l.price * l.qty) + '</div>'; }).join('') +
    '<hr><div><b>الإجمالي: ' + money(inv.total) + '</b></div>' +
    '<hr><div>شكرًا لتعاملكم معانا</div></div>';
}
function invRecPrint(m, id) {
  var r = mrec(m.k, id);
  if (!r || !r.inv) { toast('مفيش فاتورة للسجل ده', true); return; }
  printHTML(invRecHTML(m, r));
}

/* ---------- تقفيل اليوم (للتطبيقات اللي ملهاش وردية) ----------
   بيجمع تحصيل النهاردة مقسوم كاش · محفظة · إنستاباي، وبيتحفظ كسجل بتاريخه. */
function dayCloseTotals(date) {
  var d = String(date || todayISO()).slice(0, 10);
  var out = { cash: 0, wallet: 0, instapay: 0, count: 0, total: 0 };
  function add(m, v) { out[m] += num(v); out.count++; out.total += num(v); }
  (DB.payments || []).forEach(function (p) {
    if (String(p.date || '').slice(0, 10) !== d) return;
    add(p.pay === 'wallet' ? 'wallet' : (p.pay === 'instapay' ? 'instapay' : 'cash'), p.amount);
  });
  (DB.sales || []).forEach(function (s) {
    if (String(s.date || '').slice(0, 10) !== d) return;
    if (s.pay === 'credit') return;
    add(s.pay === 'wallet' ? 'wallet' : (s.pay === 'instapay' ? 'instapay' : 'cash'), s.total);
  });
  out.cash = Math.round(out.cash * 100) / 100;
  out.wallet = Math.round(out.wallet * 100) / 100;
  out.instapay = Math.round(out.instapay * 100) / 100;
  out.total = Math.round(out.total * 100) / 100;
  return out;
}
function dayCloses() { if (!Array.isArray(DB.dayCloses)) DB.dayCloses = []; return DB.dayCloses; }
function dayCloseOf(d) { return dayCloses().filter(function (x) { return x.date === String(d).slice(0, 10); })[0] || null; }
function dayCloseSave() {
  var d = todayISO(), t = dayCloseTotals(d), rec = dayCloseOf(d);
  if (!rec) { rec = { id: uid('dc'), date: d }; dayCloses().push(rec); }
  rec.cash = t.cash; rec.wallet = t.wallet; rec.instapay = t.instapay;
  rec.count = t.count; rec.total = t.total; rec.at = new Date().toISOString();
  save();
  return rec;
}
function dayCloseSheet() {
  var d = todayISO(), t = dayCloseTotals(d), prev = dayCloseOf(d);
  var hist = dayCloses().slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); }).slice(0, 6);
  openSheet(sheetHead('تقفيل اليوم') +
    '<div class="note mb8">تحصيل النهاردة مقسوم بطريقة الدفع. لما تقفل، بيتحفظ كسجل بتاريخه.</div>' +
    '<div class="card"><div class="kv"><span class="k">كاش</span><span class="v mono">' + money(t.cash) + '</span></div>' +
    '<div class="kv"><span class="k">فودافون كاش</span><span class="v mono">' + money(t.wallet) + '</span></div>' +
    '<div class="kv"><span class="k">إنستاباي</span><span class="v mono">' + money(t.instapay) + '</span></div>' +
    '<div class="kv"><span class="k">عدد العمليات</span><span class="v mono">' + arNum(t.count) + '</span></div>' +
    '<div class="kv"><span class="k"><b>الإجمالي</b></span><span class="v mono"><b>' + money(t.total) + '</b></span></div></div>' +
    (prev ? '<div class="hintline mt8">اتقفل النهاردة قبل كده — الحفظ هيحدّث نفس السجل.</div>' : '') +
    (hist.length ? '<div class="sec"><div class="sec-head"><h2>آخر التقفيلات</h2></div><div class="card tight">' +
      hist.map(function (x) {
        return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(fullDate(x.date)) + '</div>' +
          '<div class="l-sub">كاش ' + money(x.cash) + ' · محفظة ' + money(x.wallet) + ' · إنستاباي ' + money(x.instapay) + '</div></div>' +
          '<span class="mono">' + money(x.total) + '</span></div>';
      }).join('') + '</div></div>' : '') +
    '<div class="btn-row"><button class="btn primary block" data-a="day-close-save" type="button">اقفل يومي</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">إغلاق</button></div>', 'تقفيل اليوم');
}
