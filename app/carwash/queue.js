/* ============================================================
   queue.js — طابور الغسيل
   العربيات اللي في المغسلة دلوقتي، كل واحدة عند مين ووصلت
   فين، وواتساب «عربيتك جاهزة»، وكشف يتطبع.
   ============================================================ */

var CW_DONE = ['اتسلّم', 'تم التسليم', 'مستلم', 'ملغي', 'اتلغى'];

function cwOrders() {
  var list = (typeof mrecs === 'function' ? mrecs('orders') : []) || [];
  var by = {};
  list.forEach(function (o, i) { by[i] = o; });
  return by;
}

function cwRows() {
  var list = (typeof mrecs === 'function' ? mrecs('tickets') : []) || [];
  var orders = cwOrders();
  var out = [];
  list.forEach(function (t) {
    var s = String(t.status || '');
    var done = false, i;
    for (i = 0; i < CW_DONE.length; i++) if (s.indexOf(CW_DONE[i]) === 0) done = true;
    if (done) return;
    var o = orders[t.r] || {};
    var row = {
      id: t.id, oid: String(o.id || ''), plate: String(t.plate || '—'), model: String(t.model || ''),
      pkg: String(t.package || ''), worker: String(t.worker || 'من غير عامل'),
      status: s, price: num(t.price),
      name: String(o.name || t.name || ''), phone: String(o.phone || t.phone || ''),
      washing: /بتتغسل|شغال|جاري/.test(s), ready: /جاهز|خلص|تم/.test(s),
      waited: cwWaitMin(t), since: String(t.since || '').slice(0, 10)
    };
    row.late = !row.ready && row.waited !== null && row.waited >= 90;
    row.paid = row.oid ? cwPaidOf(row.oid) : 0;
    row.left = Math.max(0, row.price - row.paid);
    out.push(row);
  });
  out.sort(function (a, b) { return (b.ready ? 1 : 0) - (a.ready ? 1 : 0); });
  return out;
}


/* دقايق الانتظار من وقت فتح التذكرة — بس لما يكون فيه وقت حقيقي مسجّل.
   التذاكر القديمة (داتا تجريبية) من غير وقت مبنخترعش ليها وقت. */
function cwWaitMin(t) {
  var iso = String((t && (t.createdAt || t.openedAt)) || '');
  if (!iso) return null;
  var d = new Date(iso);
  if (isNaN(d.getTime())) return null;
  var m = Math.round((Date.now() - d.getTime()) / 60000);
  return m > 0 ? m : 0;
}

function cwWaitLabel(min) {
  if (min === null || min === undefined) return '';
  return Math.round(num(min)) < 1 ? 'فاتحة دلوقتي' : 'واقفة من ' + cwWaitedText(min);
}

function cwWaitedText(min) {
  min = Math.max(0, Math.round(num(min)));
  if (min < 1) return 'أقل من دقيقة';
  var h = Math.floor(min / 60), m = min % 60;
  if (h <= 0) return arNum(m) + ' د';
  return arNum(h) + ' س' + (m ? ' ' + arNum(m) + ' د' : '');
}

/* إنتاجية الفريق: كل عامل عمل كام عربية وجاب كام، وكام لسه في إيده */
function cwStaff() {
  var rows = cwRows(), by = {};
  rows.forEach(function (r) {
    var k = r.worker || 'من غير عامل';
    if (!by[k]) by[k] = { worker: k, cars: 0, done: 0, open: 0, cash: 0, ready: 0 };
    by[k].cars++;
    by[k].cash += r.price;
    if (r.ready) { by[k].ready++; by[k].done++; } else by[k].open++;
  });
  return Object.keys(by).map(function (k) { return by[k]; })
    .sort(function (a, b) { return b.cash - a.cash; });
}

function cwStaffSheet() {
  var list = cwStaff(), st = cwStats();
  var h = sheetHead('إنتاجية الفريق');
  if (!list.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش عربيات في المغسلة دلوقتي — الإنتاجية بتتحسب من طابور الغسيل.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">عربيات في المغسلة</span><span class="v mono">' + arNum(st.cars) + '</span></div>' +
    '<div class="kv"><span class="k">قيمة الشغل</span><span class="v mono">' + money(st.cash) + '</span></div>' +
    '<div class="kv"><span class="k">متوسط العربية</span><span class="v mono">' + money(st.cars ? st.cash / st.cars : 0) + '</span></div></div>';
  h += '<div class="card tight mt12">' + list.map(function (w) {
    return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(w.worker) + '</div>' +
      '<div class="l-sub">' + arNum(w.cars) + ' عربية · ' + arNum(w.ready) + ' جاهزة · ' + arNum(w.open) + ' لسه شغال عليها</div></div>' +
      '<span class="v mono">' + money(w.cash) + '</span></div>';
  }).join('') + '</div>';
  h += '<div class="btn-row mt12"><button class="btn block" data-a="cw-staff-print" type="button">طباعة إنتاجية الفريق</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function cwStaffPrint() {
  var list = cwStaff();
  if (!list.length) { toast('مفيش عربيات'); return; }
  var nm = (DB.settings && DB.settings.name) ? DB.settings.name : (D().name || 'المغسلة');
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>إنتاجية الفريق</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' +
    '<h1>' + esc(nm) + ' — إنتاجية الفريق</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>' +
    '<table><tr><th>العامل</th><th>عربيات</th><th>جاهزة</th><th>لسه شغال</th><th>قيمة الشغل</th></tr>' +
    list.map(function (w2) {
      return '<tr><td>' + esc(w2.worker) + '</td><td>' + arNum(w2.cars) + '</td><td>' + arNum(w2.ready) + '</td><td>' + arNum(w2.open) + '</td><td>' + arNum(w2.cash) + '</td></tr>';
    }).join('') + '</table></body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}


/* أرقام النهاردة: عربيات دخلت، اتسلّمت، الإيراد، المتوسط، وأكثر خدمة */
function cwTodayRows() {
  var today = (typeof todayISO === 'function' ? todayISO() : new Date().toISOString().slice(0, 10));
  var list = (typeof mrecs === 'function' ? mrecs('tickets') : []) || [];
  return list.filter(function (t) {
    var iso = String(t.createdAt || '');
    if (iso) return iso.slice(0, 10) === today;
    if (t.since) return String(t.since).slice(0, 10) === today;
    return num(t.daysAgo) === 0;
  });
}

function cwDay() {
  var list = cwTodayRows(), done = [], byPkg = {};
  list.forEach(function (t) {
    var s = String(t.status || ''), isDone = false, i;
    for (i = 0; i < CW_DONE.length; i++) if (s.indexOf(CW_DONE[i]) === 0) isDone = true;
    var pkg = String(t.package || '—');
    byPkg[pkg] = (byPkg[pkg] || 0) + 1;
    if (isDone) done.push(t);
  });
  var rev = done.reduce(function (a, t) { return a + num(t.price); }, 0);
  var openRev = list.reduce(function (a, t) {
    var s2 = String(t.status || ''), d2 = false, i2;
    for (i2 = 0; i2 < CW_DONE.length; i2++) if (s2.indexOf(CW_DONE[i2]) === 0) d2 = true;
    return a + (d2 ? 0 : num(t.price));
  }, 0);
  var top = '', topN = 0;
  Object.keys(byPkg).forEach(function (k) { if (byPkg[k] > topN) { topN = byPkg[k]; top = k; } });
  return {
    cars: list.length, done: done.length, open: list.length - done.length,
    rev: rev, openRev: openRev, avg: done.length ? rev / done.length : 0, top: top, topN: topN
  };
}


/* ---------- العربون: دفعة مقدّمة على العربية بتتسجل في الخزينة زي أي تحصيل ---------- */
function cwPaidOf(oid) {
  if (!oid) return 0;
  return (DB.payments || []).filter(function (p) { return p.recId === oid; })
    .reduce(function (a, p) { return a + num(p.amount); }, 0);
}

function cwDepPct() {
  var pay = D().payments || {};
  var dep = pay.deposit || {};
  var pct = num(dep.pct);
  return pct > 0 && pct <= 100 ? pct : 30;
}

function cwDepSheet(oid) {
  var o = (typeof rec === 'function') ? rec(oid) : {};
  var price = num(o.total) || num(o.price);
  var paid = cwPaidOf(oid);
  var left = Math.max(0, price - paid);
  var sug = Math.round(left * cwDepPct() / 100);
  if (sug <= 0) sug = left;
  var h = sheetHead('تحصيل عربون');
  h += '<div class="note mb8">' + esc(String(o.name || o.plate || 'العربية')) + ' — الإجمالي ' + money(price) + ' · مدفوع ' + money(paid) + ' · الباقي ' + money(left) + '</div>';
  if (left <= 0) {
    h += '<div class="card"><div class="tiny muted">العربية مدفوعة بالكامل — مفيش باقي.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
    openSheet(h); return;
  }
  h += '<div class="field"><label for="dep-amt">مبلغ العربون</label><input id="dep-amt" inputmode="decimal" value="' + attr(sug) + '">' +
    '<div class="note">المقترح ' + arNum(cwDepPct()) + '٪ من الباقي — تقدر تغيّره.</div></div>' +
    '<div class="field"><label for="dep-pm">طريقة الدفع</label><select id="dep-pm">' +
    '<option value="cash">كاش</option><option value="wallet">فودافون كاش</option><option value="instapay">إنستاباي</option></select></div>' +
    '<div class="field"><label for="dep-note">ملاحظة (اختياري)</label><input id="dep-note" value="عربون"></div>' +
    '<div id="dep-msg" class="hintline" role="alert" aria-live="polite"></div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="cw-dep-save" data-id="' + attr(oid) + '" type="button">سجّل العربون</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">إلغاء</button></div>';
  openSheet(h, 'تحصيل عربون');
}

function cwDepSave(oid) {
  var o = (typeof rec === 'function') ? rec(oid) : {};
  var price = num(o.total) || num(o.price);
  var paid = cwPaidOf(oid);
  var left = Math.max(0, price - paid);
  var el = document.getElementById('dep-amt');
  var amt = num(el ? el.value : 0);
  var msg = document.getElementById('dep-msg');
  if (!(amt > 0)) { if (msg) { msg.textContent = 'اكتب مبلغ أكبر من صفر'; msg.className = 'hintline bad'; } return; }
  if (amt > left) { if (msg) { msg.textContent = 'الباقي على العربية ' + money(left) + ' بس'; msg.className = 'hintline bad'; } return; }
  var sh = (typeof shiftOpen === 'function') ? shiftOpen() : null;
  DB.payments = DB.payments || [];
  DB.payments.push({
    id: (typeof uid === 'function' ? uid('py') : 'py' + Date.now()),
    recId: oid, amount: amt,
    date: (typeof todayISO === 'function' ? todayISO() : new Date().toISOString().slice(0, 10)),
    note: (document.getElementById('dep-note') || {}).value || 'عربون',
    pay: (document.getElementById('dep-pm') || {}).value || 'cash',
    shift: sh ? sh.id : ''
  });
  if (typeof save === 'function') save({ quiet: true });
  if (typeof toast === 'function') toast('العربون اتسجل: ' + money(amt));
  if (typeof render === 'function') render();
  cwSheet();
}

function cwStats() {
  var rows = cwRows();
  return {
    cars: rows.length,
    washing: rows.filter(function (r) { return r.washing; }).length,
    ready: rows.filter(function (r) { return r.ready; }).length,
    late: rows.filter(function (r) { return r.late; }).length,
    oldest: rows.reduce(function (s, r) { return Math.max(s, r.waited === null ? 0 : r.waited); }, 0),
    cash: rows.reduce(function (s, r) { return s + r.price; }, 0)
  };
}

function cwText(r) {
  var nm = (DB.settings && DB.settings.name) ? DB.settings.name : (D().name || 'المغسلة');
  if (r.ready) return 'أهلاً ' + (r.name || '') + '،\nعربيتك ' + r.plate + ' جاهزة في ' + nm + '.\nتقدر تيجي تستلمها.';
  if (r.washing) return 'أهلاً ' + (r.name || '') + '،\nبدأنا غسيل عربيتك ' + r.plate + ' في ' + nm + '.\nهكلمك أول ما تخلص.';
  return 'أهلاً ' + (r.name || '') + '،\nعربيتك ' + r.plate + ' في الدور عند ' + nm + '.\nهبدأ فيها على طول.';
}

function cwWaLabel(r) {
  if (r.ready) return 'ابعتله: عربيتك جاهزة';
  if (r.washing) return 'ابعتله: بدأنا الغسيل';
  return 'ابعتله: العربية في الدور';
}

function cwSheet() {
  var rows = cwRows(), st = cwStats();
  var h = sheetHead('طابور الغسيل');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش عربيات في المغسلة دلوقتي.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">عربيات في المغسلة</span><span class="v mono">' + arNum(st.cars) + '</span></div>' +
    '<div class="kv"><span class="k">بتتغسل دلوقتي</span><span class="v mono">' + arNum(st.washing) + '</span></div>' +
    '<div class="kv"><span class="k">جاهزة للتسليم</span><span class="v mono">' + arNum(st.ready) + '</span></div>' +
    '<div class="kv"><span class="k">قيمة الشغل</span><span class="v mono">' + money(st.cash) + '</span></div>' +
    (st.late ? '<div class="kv"><span class="k">واقفة أكتر من ساعة ونص</span><span class="v mono">' + arNum(st.late) + '</span></div>' : '') + '</div>';
  rows.forEach(function (r) {
    h += '<div class="card mt6"><div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.plate) + (r.model ? ' · ' + esc(r.model) : '') + '</div>' +
      '<div class="l-sub">' + esc(r.pkg || '—') + ' · ' + esc(r.worker) + ' · ' + money(r.price) + (r.waited !== null ? ' · ' + cwWaitLabel(r.waited) : '') + '</div>' +
      (r.name ? '<div class="l-sub">' + esc(r.name) + '</div>' : '') + '</div>' +
      '<span class="st ' + (r.ready ? 'done' : (r.late ? 'noshow' : 'new')) + '">' + esc(r.late ? 'متأخرة' : (r.status || '—')) + '</span></div>' +
      (r.paid ? '<div class="l-sub">مدفوع ' + money(r.paid) + ' · الباقي ' + money(r.left) + '</div>' : '') +
      (r.oid ? '<div class="btn-row mt6"><button class="btn soft block" data-a="cw-dep" data-id="' + attr(r.oid) + '" type="button">تحصيل عربون</button></div>' : '') +
      (r.phone ? '<div class="btn-row mt6"><a class="btn ok block" href="https://wa.me/2' + esc(r.phone.replace(/^0/, '')) + '?text=' + encodeURIComponent(cwText(r)) + '" target="_blank" rel="noopener">' + esc(cwWaLabel(r)) + '</a></div>' : '') +
      '</div>';
  });
  h += '<div class="btn-row mt12"><button class="btn block" data-a="cw-staff" type="button">إنتاجية الفريق</button>' +
    '<button class="btn block" data-a="cw-print" type="button">طباعة طابور الغسيل</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function cwPrint() {
  var rows = cwRows();
  if (!rows.length) { toast('مفيش عربيات'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>طابور الغسيل</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' +
    '<h1>طابور الغسيل</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>' +
    '<table><tr><th>النمرة</th><th>العربية</th><th>الباكدج</th><th>العامل</th><th>الحالة</th><th>الحساب</th></tr>' +
    rows.map(function (r) {
      return '<tr><td>' + esc(r.plate) + '</td><td>' + esc(r.model || '—') + '</td><td>' + esc(r.pkg || '—') + '</td><td>' + esc(r.worker) + '</td><td>' + esc(r.status || '—') + '</td><td>' + arNum(r.price) + '</td></tr>';
    }).join('') + '</table></body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
