/* ============================================================
   partssale.js — بيع قطعة على الطاير
   البيّاع يبيع فلتر/ريموت/تيل من غير أوردر صيانة كامل:
   بيخصم من مخزون القطعة، ويسجّل البيع في الخزينة وتقفيل اليوم.
   ============================================================ */

function psAvail(r) { return num(r && (r.qty != null ? r.qty : r.stock)); }

function psSheet(m, r) {
  var price = num(r.price) || num(r.sell) || 0;
  var avail = psAvail(r);
  var h = sheetHead('بيع قطعة');
  h += '<div class="note mb8">' + esc(String(r.name || '—')) + ' — المتاح ' + arNum(avail) + (price ? ' · السعر ' + money(price) : '') + '</div>';
  if (avail <= 0) {
    h += '<div class="card"><div class="tiny muted">مفيش رصيد من القطعة دي — سلّم من المورد الأول.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
    openSheet(h, 'بيع قطعة'); return;
  }
  h += '<div class="field"><label for="ps-qty">الكمية</label><input id="ps-qty" inputmode="decimal" value="1"></div>' +
    '<div class="field"><label for="ps-price">السعر للقطعة</label><input id="ps-price" inputmode="decimal" value="' + attr(price) + '"></div>' +
    '<div class="field"><label for="ps-name">اسم العميل (اختياري)</label><input id="ps-name" value=""></div>' +
    '<div class="field"><label for="ps-phone">الموبايل (اختياري)</label><input id="ps-phone" inputmode="numeric" dir="ltr" value=""></div>' +
    '<div class="field"><label for="ps-pay">طريقة الدفع</label><select id="ps-pay">' +
    '<option value="cash">كاش</option><option value="wallet">فودافون كاش</option><option value="instapay">إنستاباي</option></select></div>' +
    '<div id="ps-msg" class="hintline" role="alert" aria-live="polite"></div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="ps-save" data-mod="' + attr(m.k) + '" data-id="' + attr(r.id) + '" type="button">تم البيع</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">إلغاء</button></div>';
  openSheet(h, 'بيع قطعة');
}

function psSave(mk, id) {
  var m = modOf(mk || 'parts'), r = mrec(m.k, id);
  if (!r || !r.id) { toast('القطعة مش موجودة', true); return; }
  var avail = psAvail(r);
  var qty = num((document.getElementById('ps-qty') || {}).value);
  var price = num((document.getElementById('ps-price') || {}).value);
  var msg = document.getElementById('ps-msg');
  if (!(qty > 0)) { if (msg) { msg.textContent = 'اكتب كمية أكبر من صفر'; msg.className = 'hintline bad'; } return; }
  if (qty > avail) { if (msg) { msg.textContent = 'المتاح ' + arNum(avail) + ' بس'; msg.className = 'hintline bad'; } return; }
  if (!(price >= 0)) price = 0;
  var total = Math.round(qty * price * 100) / 100;
  var sh = (typeof shiftOpen === 'function') ? shiftOpen() : null;
  var name = String((document.getElementById('ps-name') || {}).value || '').trim();
  var phone = String((document.getElementById('ps-phone') || {}).value || '').trim();
  var pay = (document.getElementById('ps-pay') || {}).value || 'cash';

  /* ١) خصم من المخزون */
  var qk = (typeof st === 'function' && st().qty) || 'qty';
  r[qk] = Math.max(0, num(r[qk]) - qty);

  /* ٢) تسجيل البيع — بيظهر في الخزينة وتقفيل اليوم */
  DB.sales = DB.sales || [];
  DB.sales.push({
    id: (typeof uid === 'function' ? uid('sl') : 'sl' + Date.now()),
    at: new Date().toISOString(),
    date: (typeof todayISO === 'function' ? todayISO() : new Date().toISOString().slice(0, 10)),
    recId: r.id, recName: String(r.name || ''), qty: qty, price: price,
    cost: num(r.cost), total: total, pay: pay,
    note: 'بيع قطعة' + (name ? ' — ' + name : ''), shift: sh ? sh.id : '',
    customer: name, phone: phone
  });

  if (typeof save === 'function') save({ quiet: true });
  if (typeof closeSheet === 'function') closeSheet();
  if (typeof render === 'function') render();
  if (typeof toast === 'function') toast('اتسجل بيع ' + arNum(qty) + ' × ' + money(price) + ' = ' + money(total));
}

/* زر «بيع قطعة» في صف القطعة — من غير ما نلمس boot.js */
(function () {
  var prev = (typeof window.appRowAction === 'function') ? window.appRowAction : null;
  window.appRowAction = function (m, r) {
    if (m && m.k === 'parts' && r && r.id) {
      return { label: 'بيع قطعة', run: function () { psSheet(m, r); } };
    }
    return prev ? prev(m, r) : null;
  };
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-a="ps-save"]') : null;
    if (!el) return;
    e.preventDefault();
    psSave(el.getAttribute('data-mod'), el.getAttribute('data-id'));
  }, true);
})();
