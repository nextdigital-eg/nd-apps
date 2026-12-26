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
function shiftCashSales(sh) {
  return sum(DB.sales.filter(function (s) { return s.shift === sh.id && s.pay === 'cash'; }), function (s) { return s.total; });
}
function shiftPayments(sh) {
  return sum(DB.payments.filter(function (p) { return p.shift === sh.id; }), function (p) { return p.amount; });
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
  lines.push('تحصيل: ' + money(sh.payments || 0));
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
