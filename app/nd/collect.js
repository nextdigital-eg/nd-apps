/* ===== التحصيل: كشف حساب شركات الشحن =====
   بيقرا نفس شحنات النظام (موديول shipments) — مفيش إدخال تاني.
   لكل شركة: مسلّم/مرتجع، COD مسلّم، رسوم تحصيل %، مصاريف شحن، تحويلات وصلت،
   الباقي عند الشركة، والربح. + كشف A4 و CSV وفلتر فترة. */
var COL = { range: 'month' };

function colMod() {
  var all = MODS();
  for (var i = 0; i < all.length; i++) if (all[i].k === 'shipments') return all[i];
  return null;
}
function colCfg() {
  var s = D().shipping || {};
  return {
    fee: Object.assign({ 'بوسطة': 1.5, 'أرامكس': 1.8, 'ميرسك': 1.5, 'مندوب خاص': 0 }, s.fee || {}),
    currency: 'جنيه'
  };
}
function colDB() {
  if (!DB.collect || typeof DB.collect !== 'object') DB.collect = {};
  if (!Array.isArray(DB.collect.payouts)) DB.collect.payouts = [];
  return DB.collect;
}
function colRange(kind) {
  var d = new Date();
  function iso(x) { return x.getFullYear() + '-' + pad(x.getMonth() + 1) + '-' + pad(x.getDate()); }
  if (kind === 'month') return [iso(new Date(d.getFullYear(), d.getMonth(), 1)), iso(new Date(d.getFullYear(), d.getMonth() + 1, 0))];
  if (kind === 'last') return [iso(new Date(d.getFullYear(), d.getMonth() - 1, 1)), iso(new Date(d.getFullYear(), d.getMonth(), 0))];
  return ['', ''];
}
function colIn(d, from, to) { if (!d) return true; if (from && d < from) return false; if (to && d > to) return false; return true; }
function colFeePct(courier) { var f = colCfg().fee; return num(f[courier] != null ? f[courier] : 1.5); }
function colShipCost(r, m) {
  var c = num(r.shipCost);
  if (/مرتجع/.test(String(r[m.statusField || 'status'] || ''))) c = c * 2;   /* المرتجع بيتحسب مرتين */
  return c;
}
function colStats(kind) {
  var m = colMod();
  var out = {};
  if (!m) return { rows: [], totals: { balance: 0, paid: 0, cod: 0, fee: 0, ship: 0, profit: 0, delivered: 0, returned: 0, pending: 0, rate: 0 } };
  var rng = colRange(kind || COL.range), from = rng[0], to = rng[1];
  var rows = mrecs(m.k);
  rows.forEach(function (r) {
    if (!colIn(String(r[m.date || 'date'] || '').slice(0, 10), from, to)) return;
    var k = String(r.courier || 'من غير شركة');
    if (!out[k]) out[k] = { courier: k, count: 0, delivered: 0, returned: 0, pending: 0, cod: 0, fee: 0, ship: 0, paid: 0, net: 0, balance: 0, profit: 0, rate: 0 };
    var s = out[k], stt = String(r[m.statusField || 'status'] || '');
    s.count++;
    if (/اتسلّم/.test(stt)) {
      var cod = num(r.cod);
      s.delivered++; s.cod += cod;
      s.fee += cod * colFeePct(k) / 100;
      s.ship += num(r.shipCost);
      s.profit += cod - num(r.shipCost) - cod * colFeePct(k) / 100;
    } else if (/مرتجع/.test(stt)) {
      s.returned++; s.ship += colShipCost(r, m);
      s.profit -= colShipCost(r, m);
    } else s.pending++;
  });
  colDB().payouts.forEach(function (p) {
    if (!colIn(String(p.date || '').slice(0, 10), from, to)) return;
    var k = p.courier || 'من غير شركة';
    if (!out[k]) out[k] = { courier: k, count: 0, delivered: 0, returned: 0, pending: 0, cod: 0, fee: 0, ship: 0, paid: 0, net: 0, balance: 0, profit: 0, rate: 0 };
    out[k].paid += num(p.amount);
  });
  var list = Object.keys(out).map(function (k) {
    var s = out[k];
    s.net = Math.round((s.cod - s.fee - s.ship) * 100) / 100;
    s.balance = Math.round((s.net - s.paid) * 100) / 100;
    var dec = s.delivered + s.returned;
    s.rate = dec ? Math.round(s.returned * 10000 / dec) / 100 : 0;
    return s;
  }).sort(function (a, b) { return b.balance - a.balance; });
  var t = { balance: 0, paid: 0, cod: 0, fee: 0, ship: 0, profit: 0, delivered: 0, returned: 0, pending: 0, rate: 0 };
  list.forEach(function (s) {
    t.balance += s.balance; t.paid += s.paid; t.cod += s.cod; t.fee += s.fee; t.ship += s.ship;
    t.profit += s.profit; t.delivered += s.delivered; t.returned += s.returned; t.pending += s.pending;
  });
  var dec2 = t.delivered + t.returned;
  t.rate = dec2 ? Math.round(t.returned * 10000 / dec2) / 100 : 0;
  return { rows: list, totals: t };
}
function colLabel(k) { return k === 'month' ? 'الشهر ده' : k === 'last' ? 'الشهر اللي فات' : 'الكل'; }
function colView() {
  var st = colStats(COL.range), t = st.totals;
  var h = '<div class="sec"><div class="sec-head"><h2>كشف حساب شركات الشحن</h2><span class="hint">' + arNum(st.rows.length) + ' شركة</span></div>' +
    '<div class="btn-row mb8">' + ['month', 'last', 'all'].map(function (k) {
      return '<button class="btn sm' + (COL.range === k ? ' primary' : '') + '" data-a="col-range" data-id="' + attr(k) + '" type="button">' + esc(colLabel(k)) + '</button>';
    }).join('') + '</div>' +
    '<div class="stat-grid">' +
    '<div class="stat"><div class="k">الباقي عند الشركات</div><div class="v mono">' + money(t.balance) + '</div></div>' +
    '<div class="stat"><div class="k">وصل فعلًا</div><div class="v mono">' + money(t.paid) + '</div></div>' +
    '<div class="stat"><div class="k">COD مسلّم</div><div class="v mono">' + money(t.cod) + '</div></div>' +
    '<div class="stat"><div class="k">نسبة المرتجع</div><div class="v mono">' + arNum(t.rate) + '%</div></div>' +
    '</div></div>';
  h += '<div class="sec"><div class="sec-head"><h2>كل شركة</h2><span class="hint">' + arNum(st.rows.length) + '</span></div>' +
    (st.rows.length ? '<div class="card tight">' + st.rows.map(function (s) {
      return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(s.courier) + ' · ' + money(Math.abs(s.balance)) + '</div>' +
        '<div class="l-sub">' + arNum(s.delivered) + ' مسلّم · ' + arNum(s.returned) + ' مرتجع · رسوم ' + money(s.fee) + ' · شحن ' + money(s.ship) + ' · وصل ' + money(s.paid) + '</div></div>' +
        '<button class="btn sm' + (s.balance > 0 ? ' primary' : '') + '" data-a="col-pay" data-id="' + attr(s.courier) + '" type="button">تحويل</button>' +
        '<button class="btn sm soft" data-a="col-stmt" data-id="' + attr(s.courier) + '" type="button">كشف</button></div>';
    }).join('') + '</div>' : '<div class="empty">مفيش شحنات في الفترة دي</div>') +
    '<div class="hintline mt8">الباقي عند الشركة = COD مسلّم − رسوم التحصيل − مصاريف الشحن − التحويلات اللي وصلت. رسوم التحصيل بتتظبط من إعدادات الشحن.</div></div>';
  var pays = colDB().payouts.slice(-8).reverse();
  if (pays.length) {
    h += '<div class="sec"><div class="sec-head"><h2>آخر التحويلات</h2></div><div class="card tight">' + pays.map(function (p) {
      return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(p.courier) + ' · ' + money(p.amount) + '</div>' +
        '<div class="l-sub">' + esc(fullDate(p.date)) + (p.note ? ' · ' + esc(p.note) : '') + '</div></div></div>';
    }).join('') + '</div></div>';
  }
  h += '<div class="btn-row mt8"><button class="btn block" data-a="col-shipments" type="button">تعديل الشحنات (' + arNum(mrecs(colMod().k).length) + ')</button></div>' +
    '<div class="btn-row mt8"><button class="btn block" data-a="col-csv" type="button">تصدير CSV</button>' +
    '<button class="btn block" data-a="col-print" type="button">كشف A4 للطباعة</button></div>';
  return h;
}
function colPaySheet(courier) {
  var st = colStats(COL.range);
  var row = st.rows.filter(function (s) { return s.courier === courier; })[0];
  openSheet(sheetHead('سجّل تحويل من ' + courier) +
    '<div class="card"><div class="kv"><span class="k">الباقي عندهم دلوقتي</span><span class="v mono">' + money(row ? row.balance : 0) + '</span></div></div>' +
    '<div class="field"><label for="cp-a">المبلغ اللي وصل</label><input id="cp-a" inputmode="decimal" value="' + attr(row && row.balance > 0 ? row.balance : '') + '"></div>' +
    '<div class="field"><label for="cp-d">التاريخ</label><input id="cp-d" type="date" value="' + todayISO() + '"></div>' +
    '<div class="field"><label for="cp-n">ملاحظة</label><input id="cp-n" placeholder="تحويل بنكي / كاش…"></div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="col-pay-do" data-id="' + attr(courier) + '" type="button">سجّل التحويل</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">إلغاء</button></div>', 'تحويل');
}
function colPayDo(courier) {
  var amt = num(($('#cp-a') || {}).value);
  if (!amt) { toast('اكتب المبلغ', true); return; }
  colDB().payouts.push({
    id: uid('po'), courier: courier, amount: amt,
    date: ($('#cp-d') || {}).value || todayISO(), note: (($('#cp-n') || {}).value || '').trim()
  });
  save(); closeSheet(); render(); toast('اتسجل تحويل ' + money(amt));
}
function colStmtHTML(courier) {
  var st = colStats(COL.range);
  var s = st.rows.filter(function (x) { return x.courier === courier; })[0] || { courier: courier, count: 0, delivered: 0, returned: 0, cod: 0, fee: 0, ship: 0, paid: 0, net: 0, balance: 0 };
  var shop = (DB.settings || {}).name || D().name;
  return '<div class="receipt"><h2>' + esc(shop) + '</h2>' +
    '<div>كشف حساب شركة الشحن: ' + esc(courier) + '</div>' +
    '<div>الفترة: ' + esc(colLabel(COL.range)) + ' · ' + esc(fullDate(todayISO())) + '</div><hr>' +
    '<div>عدد الشحنات: ' + arNum(s.count) + '</div>' +
    '<div>مسلّم: ' + arNum(s.delivered) + ' · مرتجع: ' + arNum(s.returned) + '</div>' +
    '<div>COD مسلّم: ' + money(s.cod) + '</div>' +
    '<div>رسوم تحصيل: ' + money(s.fee) + '</div>' +
    '<div>مصاريف شحن: ' + money(s.ship) + '</div>' +
    '<div>تحويلات وصلت: ' + money(s.paid) + '</div><hr>' +
    '<div><b>الباقي عند الشركة: ' + money(s.balance) + '</b></div></div>';
}
function colCSV() {
  var st = colStats(COL.range);
  var lines = [['شركة الشحن', 'عدد', 'مسلّم', 'مرتجع', 'COD مسلّم', 'رسوم', 'شحن', 'وصل', 'الباقي']];
  st.rows.forEach(function (s) {
    lines.push([s.courier, s.count, s.delivered, s.returned, s.cod, s.fee, s.ship, s.paid, s.balance]);
  });
  var csv = '\ufeff' + lines.map(function (r) { return r.join(','); }).join('\n');
  try {
    var blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'كشف-شركات-الشحن-' + todayISO() + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
    toast('اتنزل ملف CSV');
  } catch (e) { toast('التنزيل مش متاح هنا', true); }
}
/* أكشنز التحصيل — بنلفّ حول fnbAct عشان مانلمسش المحرك */
(function () {
  var prev = (typeof window.fnbAct === 'function') ? window.fnbAct : null;
  window.fnbAct = function (a, id, mk, el) {
    if (a && a.indexOf('col-') === 0) {
      if (a === 'col-range') { COL.range = id; render(); return true; }
      if (a === 'col-pay') { colPaySheet(id); return true; }
      if (a === 'col-pay-do') { colPayDo(id); return true; }
      if (a === 'col-stmt') { printHTML(colStmtHTML(id)); return true; }
      if (a === 'col-csv') { colCSV(); return true; }
      if (a === 'col-shipments') {
        var m = colMod();
        openSheet(sheetHead('الشحنات') + '<div class="card tight">' + mrecs(m.k).map(function (r) {
          return '<div class="list-row" data-a="open-rec" data-id="' + attr(r.id) + '" data-mod="shipments">' +
            '<div class="l-main"><div class="l-title">' + esc(String(r.customer || '')) + ' · ' + money(r.cod) + '</div>' +
            '<div class="l-sub">' + esc(String(r.courier || '')) + ' · ' + esc(String(r[m.statusField || 'status'] || '')) + '</div></div></div>';
        }).join('') + '</div><div class="btn-row mt8"><button class="btn primary block" data-a="new-rec" data-id="shipments" type="button">+ شحنة</button>' +
          '<button class="btn block" data-a="close-sheet" type="button">قفل</button></div>', 'الشحنات');
        return true;
      }
      if (a === 'col-print') {
        var st = colStats(COL.range), shop = (DB.settings || {}).name || D().name;
        var h = '<div class="receipt"><h2>' + esc(shop) + '</h2><div>كشف حساب شركات الشحن · ' + esc(colLabel(COL.range)) + '</div><hr>';
        st.rows.forEach(function (s) {
          h += '<div>' + esc(s.courier) + ' — COD ' + money(s.cod) + ' · رسوم ' + money(s.fee) + ' · شحن ' + money(s.ship) + ' · وصل ' + money(s.paid) + ' · <b>الباقي ' + money(s.balance) + '</b></div>';
        });
        h += '<hr><div><b>إجمالي الباقي: ' + money(st.totals.balance) + '</b></div></div>';
        printHTML(h); return true;
      }
      return true;
    }
    return prev ? prev(a, id, mk, el) : false;
  };
})();

/* ===== المرتجع لما يتقفل: الكمية ترجع للمخزون ===== */
function afterStatusChange(mod, rec, newStatus, prevRec) {
  if (!mod || mod.k !== 'returns') return;
  var stt = String(newStatus || '');
  if (!/اتقفل/.test(stt)) return;
  if (prevRec && /اتقفل/.test(String(prevRec[mod.statusField || 'status'] || ''))) return;  /* مش بيتكرر */
  var menu = (typeof fnbMenuMod === 'function') ? fnbMenuMod() : null;
  if (!menu) return;
  var want = String(rec.item || rec.name || '').replace(/\s+/g, ' ').trim();
  var qty = num(rec.qty);
  if (!want || !qty) return;
  var found = null;
  mrecs(menu.k).forEach(function (r) {
    if (found) return;
    if (String(r[menu.title] || '').replace(/\s+/g, ' ').trim() === want) found = r;
  });
  if (!found) { if (typeof toast === 'function') toast('مفيش صنف بالاسم ده في المخزون — الكمية ما رجعتش', true); return; }
  var qk = st().qty || 'qty';
  found[qk] = Math.round((num(found[qk]) + qty) * 100) / 100;
  if (typeof logAct === 'function') logAct('مرتجع رجع للمخزون', want + ' +' + qty);
  if (typeof toast === 'function') toast('رجع ' + qty + ' ' + (menu.one || '') + ' للمخزون');
}
