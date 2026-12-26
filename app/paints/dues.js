/* ============================================================
   dues.js — المتأخرات والتحصيل + ربط المشتريات بالمخزون
   ------------------------------------------------------------
   ١) شاشة متأخرات: كل عميل عليه باقي، مرتّب بالأقدم، وواتساب جاهز.
   ٢) فاتورة شراء بترفع المخزون فعلًا (والإلغاء/التعديل بيصلّح الرقم).
   ============================================================ */

/* ---------- المتأخرات ---------- */
function duesRows() {
  var out = [];
  recs().forEach(function (r) {
    var t = totals(r);
    if (!(t.due > 0)) return;
    var pays = paysOf(r.id);
    var last = pays.length ? String(pays[0].date).slice(0, 10) : '';
    var first = (typeof r.created === 'string' && r.created) ? String(r.created).slice(0, 10) : '';
    var ref = last || first || '';
    var days = ref ? Math.max(0, -daysTo(ref)) : 0;
    out.push({ id: r.id, name: recTitle(r), phone: String(r[subKey()] || ''), due: t.due, days: days, last: last });
  });
  return out.sort(function (a, b) { return b.days - a.days || b.due - a.due; });
}
function duesTotal() { return duesRows().reduce(function (s, x) { return s + x.due; }, 0); }
function duesMsg(x) {
  var shop = (DB.settings || {}).name || D().name;
  return 'أهلاً ' + x.name + '، عليك باقي ' + money(x.due) + ' في ' + shop +
    (x.days > 0 ? ' — متأخر ' + arNum(x.days) + ' يوم.' : '.') + ' لو دفعت النهاردة نبقى شاكرين.';
}
function duesSheet() {
  var rows = duesRows(), total = duesTotal();
  openSheet(sheetHead('المتأخرات والتحصيل') +
    '<div class="card"><div class="kv"><span class="k">إجمالي المتأخرات</span><span class="v mono">' + money(total) + '</span></div>' +
    '<div class="kv"><span class="k">عدد العملاء</span><span class="v mono">' + arNum(rows.length) + '</span></div></div>' +
    '<div class="card tight mt8">' + (rows.length ? rows.map(function (x) {
      return '<div class="list-row"><span class="mico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 7h20v10H2zM12 15a3 3 0 100-6 3 3 0 000 6M5 10h.01M19 14h.01"/></svg></span>' +
        '<div class="l-main" data-a="open-rec" data-id="' + attr(x.id) + '"><div class="l-title">' + esc(x.name) + '</div>' +
        '<div class="l-sub">' + money(x.due) + (x.days > 0 ? ' · متأخر ' + arNum(x.days) + ' يوم' : ' · لسه في الميعاد') + '</div></div>' +
        (x.phone ? '<button class="btn sm soft" data-a="dues-wa" data-id="' + attr(x.id) + '" type="button">واتساب</button>' : '') +
        '<button class="btn sm" data-a="dues-pay" data-id="' + attr(x.id) + '" type="button">تحصيل</button></div>';
    }).join('') : '<div class="empty">مفيش متأخرات — كل الحسابات مسددة</div>') + '</div>' +
    '<div class="hintline mt8">الواتساب بيفتح برسالة جاهزة — انت اللي بتدوس إرسال. مفيش إرسال تلقائي من غير إذنك.</div>', 'المتأخرات');
}
function duesWa(id) {
  var row = duesRows().filter(function (x) { return x.id === id; })[0];
  if (!row) return;
  var link = waLink(row.phone, duesMsg(row));
  if (!link) { toast('مفيش رقم موبايل للعميل ده', true); return; }
  window.open(link, '_blank');
  if (typeof logAct === 'function') logAct('تذكير متأخرات واتساب', row.name);
}

/* ---------- ربط المشتريات بالمخزون ---------- */
function stockMod() {
  var mods = MODS(), i;
  for (i = 0; i < mods.length; i++) if (mods[i].t === 'stock') return mods[i];
  /* في تطبيقات كتير «السجل الأساسي» نفسه هو المخزون (أصناف) ومش موديول */
  var rec = D().record;
  if (rec && rec.key) {
    var rf = rec.fields || [];
    var rq = rf.some(function (f) { return /qty|كمية|عدد/i.test(String(f.k) + ' ' + String(f.label)); });
    var rp = rf.some(function (f) { return f.money; });
    if (rq && rp) return { k: rec.key, t: 'stock', label: rec.label || 'المخزون', one: rec.one || 'صنف', title: rec.title || 'name', fields: rf };
  }
  for (i = 0; i < mods.length; i++) if (/^(items|parts|products|stock)$/.test(mods[i].k)) return mods[i];
  /* احتياطي: موديول فيه كمية وسعر — مع استبعاد الجرد والقصاصات والتالف */
  var notStock = /stocktake|cut|waste|return|جرد|قصاص|تالف|مرتجع/i;
  for (i = 0; i < mods.length; i++) {
    var m = mods[i];
    if (notStock.test(m.k) || notStock.test(String(m.label || ''))) continue;
    var hasQty = (m.fields || []).some(function (f) { return /qty|كمية|عدد/i.test(String(f.k) + ' ' + String(f.label)); });
    var hasPrice = (m.fields || []).some(function (f) { return f.money; });
    if (hasQty && hasPrice) return m;
  }
  return null;
}
function isPurchaseMod(m) {
  if (!m) return false;
  return /purchas|torid|supply/i.test(m.k) || /توريد|مشتريات|شراء/.test(String(m.label || ''));
}
function purchaseFields(m, sm) {
  var ref = (m.fields || []).filter(function (f) { return f.type === 'ref' && f.mod === sm.k; })[0];
  var qty = (m.fields || []).filter(function (f) { return (f.type === 'num' || !f.type) && /qty|كمية|عدد/.test(String(f.k) + ' ' + String(f.label)) && !f.money; })[0];
  return { ref: ref, qty: qty };
}
/* بترجّع true لو عدّلت المخزون */
function stockApplyPurchase(m, rec, prev) {
  var sm = stockMod();
  if (!sm || !isPurchaseMod(m)) return false;
  /* فاتورة ببنود: الصنف بيتطابق بالاسم وبيتزوّد أو بيتعمل جديد */
  if (!prev && stockApplyItems(m, rec, 1)) return true;
  var pf = purchaseFields(m, sm);
  if (!pf.ref || !pf.qty) return false;
  var itemId = rec[pf.ref.k];
  if (!itemId) return false;
  var item = mrec(sm.k, itemId);
  if (!item || !item.id) return false;
  var qk = st().qty || 'qty';
  var now = num(rec[pf.qty.k]);
  var was = prev ? num(prev[pf.qty.k]) : 0;
  var delta = now - was;
  if (!delta) return false;
  item[qk] = Math.round((num(item[qk]) + delta) * 100) / 100;
  if (typeof logAct === 'function') logAct('مخزون من فاتورة شراء', (recTitle(item) || '') + ' · ' + (delta > 0 ? '+' : '') + fmtNum(delta));
  return true;
}

/* فاتورة شراء ببنود (items): كل بند بيزوّد صنف في المخزون بالاسم، ولو مش موجود بيتعمل */
function stockItemByName(name) {
  var sm = stockMod();
  if (!sm) return null;
  var want = String(name || '').replace(/\s+/g, ' ').trim();
  if (!want) return null;
  var found = null;
  mrecs(sm.k).forEach(function (r) {
    if (found) return;
    if (String(r[sm.title] || '').replace(/\s+/g, ' ').trim() === want) found = r;
  });
  return found;
}
function stockApplyItems(m, rec, sign) {
  var sm = stockMod();
  if (!sm || !isPurchaseMod(m)) return 0;
  var itf = (m.fields || []).filter(function (f) { return f.type === 'items'; })[0];
  if (!itf) return 0;
  var lines = rec[itf.k];
  if (!Array.isArray(lines)) return 0;
  var qk = st().qty || 'qty', n = 0;
  lines.forEach(function (ln) {
    var name = ln && (ln.name || ln.title || '');
    var qty = num(ln && ln.qty);
    if (!name || !qty) return;
    var item = stockItemByName(name);
    if (!item) {
      if (sign < 0) return;   /* الإلغاء مايعملش أصناف جديدة */
      item = { id: uid('it') };
      item[sm.title] = String(name).trim();
      item[qk] = 0;
      if (st().price) item[st().price] = num(ln.price);
      if (st().cost) item[st().cost] = num(ln.price);
      mrecs(sm.k).push(item);
    }
    item[qk] = Math.round((num(item[qk]) + sign * qty) * 100) / 100;
    n++;
  });
  if (n && typeof logAct === 'function') logAct(sign > 0 ? 'مخزون من فاتورة شراء' : 'مرتجع فاتورة شراء', arNum(n) + ' صنف');
  return n;
}

/* إلغاء فاتورة شراء بيرجّع الكمية */
function stockUndoPurchase(m, rec) {
  var sm = stockMod();
  if (!sm || !isPurchaseMod(m)) return;
  stockApplyItems(m, rec, -1);
  var pf = purchaseFields(m, sm);
  if (!pf.ref || !pf.qty || !rec[pf.ref.k]) return;
  var item = mrec(sm.k, rec[pf.ref.k]);
  if (!item || !item.id) return;
  var qk = st().qty || 'qty';
  item[qk] = Math.round((num(item[qk]) - num(rec[pf.qty.k])) * 100) / 100;
}
function stockLinkLine(m) {
  var sm = stockMod();
  if (!sm || !isPurchaseMod(m)) return '';
  var pf = purchaseFields(m, sm);
  if (!pf.ref || !pf.qty) return '<div class="hintline mt8">الفاكتورة دي مش مربوطة بالمخزون: محتاجة حقل «الصنف» وحقل «الكمية» عشان المخزون يتزوّد لوحده.</div>';
  return '<div class="hintline mt8">الكمية بتتزوّد في مخزون «' + esc(sm.label) + '» أول ما تحفظ الفاتورة، وبترجع لو مسحت الفاتورة.</div>';
}
