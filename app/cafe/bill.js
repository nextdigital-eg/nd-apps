/* ============================================================
   bill.js — حساب الطاولة
   الطلبات المفتوحة بإجماليها، وكل طاولة بحسابها: الأصناف · الإجمالي ·
   نصيب الفرد، ويتطبع أو يتبعت على واتساب.
   ============================================================ */

function billOrders() {
  var list = (typeof mrecs === 'function' ? mrecs('orders') : []) || [];
  return list.map(function (r) {
    var tone = (typeof sxTone === 'function' ? sxTone(r.status) : '') || '';
    return {
      id: r.id, table: String(r.table || r.cname || 'طاولة'), items: String(r.items || ''),
      guests: num(r.guests) || 1, waiter: String(r.waiter || ''), phone: String(r.cphone || ''),
      total: num(r.price), status: String(r.status || ''), open: tone !== 'done'
    };
  }).filter(function (r) { return r.open; }).sort(function (a, b) { return b.total - a.total; });
}

function billText(r) {
  var s = 'حساب ' + r.table + '\n';
  if (r.items) s += r.items + '\n';
  s += 'الإجمالي: ' + money(r.total) + '\n';
  if (r.guests > 1) s += 'نصيب الفرد (' + arNum(r.guests) + '): ' + money(r.total / r.guests) + '\n';
  s += (DB.settings && DB.settings.name ? DB.settings.name : D().name);
  return s;
}

function billSheet() {
  var rows = billOrders();
  var h = sheetHead('حساب الطاولة');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش طاولات مفتوحة دلوقتي.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  /* الإجمالي من بنود الفاتورة نفسها مش من رقم مخزّن — الرقم المخزّن بيبقى قديم قبل التحديث */
  var tot = rows.reduce(function (a, b) { var f = (typeof fnbBillTotal === 'function') ? num(fnbBillTotal(b)) : 0; return a + (f > 0 ? f : num(b.total)); }, 0);
  h += '<div class="card"><div class="kv"><span class="k">طاولات مفتوحة</span><span class="v mono">' + arNum(rows.length) + '</span></div>' +
    '<div class="kv"><span class="k">إجمالي المفتوح</span><span class="v mono">' + money(tot) + '</span></div></div>';
  h += '<div class="card tight mt12">' + rows.map(function (r) {
    return '<div class="list-row" data-a="bill" data-id="' + attr(r.id) + '"><div class="l-main">' +
      '<div class="l-title">' + esc(r.table) + '</div>' +
      '<div class="l-sub">' + esc(r.items || '—') + (r.guests > 1 ? ' · ' + arNum(r.guests) + ' أفراد' : '') + '</div></div>' +
      '<span class="mono">' + money(r.total) + '</span></div>';
  }).join('') + '</div><div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function billOne(id) {
  var r = billOrders().filter(function (x) { return x.id === id; })[0];
  var h = sheetHead('حساب الطاولة');
  if (!r) { openSheet(h + '<div class="card"><div class="tiny muted">الطاولة اتقفلت أو مش موجودة.</div></div>'); return; }
  var wa = 'https://wa.me/' + (r.phone ? r.phone.replace(/[^0-9]/g, '') : '') + '?text=' + encodeURIComponent(billText(r));
  h += '<div class="card"><div class="kv"><span class="k">الطاولة</span><span class="v">' + esc(r.table) + '</span></div>' +
    '<div class="kv"><span class="k">الأصناف</span><span class="v">' + esc(r.items || '—') + '</span></div>' +
    '<div class="kv"><span class="k">عدد الأفراد</span><span class="v mono">' + arNum(r.guests) + '</span></div>' +
    '<div class="kv"><span class="k">الإجمالي</span><span class="v mono">' + money(r.total) + '</span></div>' +
    (r.guests > 1 ? '<div class="kv"><span class="k">نصيب الفرد</span><span class="v mono">' + money(r.total / r.guests) + '</span></div>' : '') +
    '<div class="kv"><span class="k">الويتر</span><span class="v">' + esc(r.waiter || '—') + '</span></div></div>';
  h += '<div class="btn-row mt12"><button class="btn primary block" data-a="bill-print" data-id="' + attr(r.id) + '" type="button">طباعة الحساب</button></div>' +
    '<div class="btn-row"><a class="btn ok block" href="' + wa + '" target="_blank" rel="noopener">ابعت الحساب على واتساب</a></div>' +
    '<div class="btn-row"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function billPrint(id) {
  var r = billOrders().filter(function (x) { return x.id === id; })[0];
  if (!r) { toast('الطاولة اتقفلت أو مش موجودة'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>حساب ' + esc(r.table) + '</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:16px;color:#111;max-width:320px;margin:auto}' +
    'h1{font-size:17px;margin:0 0 6px}.row{display:flex;justify-content:space-between;font-size:13px;padding:4px 0;border-bottom:1px dashed #ddd}' +
    '.tot{display:flex;justify-content:space-between;font-weight:700;font-size:15px;margin-top:10px}.muted{color:#666;font-size:12px}</style></head><body>' +
    '<h1>' + esc(DB.settings && DB.settings.name ? DB.settings.name : D().name) + '</h1>' +
    '<div class="muted">' + esc(r.table) + ' · ' + fullDate(todayISO()) + '</div>' +
    '<div class="row"><span>' + esc(r.items || '—') + '</span><span>' + money(r.total) + '</span></div>' +
    '<div class="tot"><span>الإجمالي</span><span>' + money(r.total) + '</span></div>' +
    (r.guests > 1 ? '<div class="muted">نصيب الفرد من ' + arNum(r.guests) + ': ' + money(r.total / r.guests) + '</div>' : '') +
    '<div class="muted" style="margin-top:10px">شكرًا لزيارتكم</div></body></html>');
  w.document.close();
  w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
