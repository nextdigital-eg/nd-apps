/* ===== شيتات المصنع v2 ===== */
function fieldInput(f, r, mod) {
  if ((f.type === 'items' || f.type === 'rows') && typeof itemsFieldHTML === 'function') return itemsFieldHTML(f, r);
  var v = r && r[f.k] != null ? r[f.k] : '';
  if (v && typeof v === 'object') {
    /* قيمة محسوبة أو قائمة (زي قطع أمر الشغل) — بتتعرض للقراءة بس */
    var n = Array.isArray(v) ? v.length : 1;
    return '<div class="field"><label>' + esc(f.label) + '</label><div class="note">' + arNum(n) + ' عنصر — بيتعدل من الأفعال فوق</div></div>';
  }
  var id = 'f-' + f.k;
  var lab = '<label for="' + attr(id) + '">' + esc(f.label) + (f.req ? ' <span class="req">*</span>' : '') + '</label>';
  /* خدمات: لو المحل عنده قايمة خدمات، الخدمة تتختار منها والسعر يتعبّى لوحده */
  if ((f.k === 'service' || f.type === 'service') && typeof svcActive === 'function' && svcActive().length) {
    var _sv = svcActive(), _tid = '';
    try { var _mf = (mfields(mod) || []).filter(function (g) { return g.money; })[0]; if (_mf) _tid = 'f-' + _mf.k; } catch (e) { }
    return '<div class="field">' + lab + '<select id="' + attr(id) + '" data-svc="' + attr(_tid) + '">' +
      '<option value="">— اختر الخدمة —</option>' +
      _sv.map(function (x) { return '<option value="' + attr(x.name) + '" data-price="' + attr(Number(x.price) || 0) + '"' + (String(v) === String(x.name) ? ' selected' : '') + '>' + esc(x.name) + ' — ' + money(Number(x.price) || 0) + '</option>'; }).join('') +
      '</select></div>';
  }
  if (f.type === 'status' || f.type === 'select') {
    var opts = f.type === 'status' ? (mod ? mod.statuses : []).map(function (s) { return s.k; }) : (f.options || []);
    var labels = f.type === 'status' ? (mod ? mod.statuses : []).map(function (s) { return s.label; }) : opts;
    return '<div class="field">' + lab + '<select id="' + attr(id) + '">' +
      opts.map(function (o, i) { return '<option value="' + attr(o) + '"' + (String(v) === String(o) ? ' selected' : '') + '>' + esc(labels[i] || o) + '</option>'; }).join('') +
      '</select></div>';
  }
  if (f.type === 'ref') {
    return '<div class="field">' + lab + '<select id="' + attr(id) + '">' + refOptions(f, v) + '</select></div>';
  }
  if (f.type === 'note') {
    return '<div class="field">' + lab + '<textarea id="' + attr(id) + '" rows="3">' + esc(v) + '</textarea></div>';
  }
  var ty = f.type === 'date' ? 'date' : (f.type === 'time' ? 'time' : (f.type === 'tel' ? 'tel' : 'text'));
  var im = (f.type === 'num' || f.money) ? ' inputmode="decimal"' : (f.type === 'tel' ? ' inputmode="numeric"' : '');
  var dir = f.type === 'tel' ? ' dir="ltr"' : '';
  return '<div class="field">' + lab + '<input id="' + attr(id) + '" type="' + ty + '"' + im + dir + ' value="' + attr(v) + '"' +
    (f.type === 'num' || f.money ? ' autocomplete="off"' : '') + '></div>';
}
function recSheet(mod, r) {
  var isNew = !r || !r.id;
  /* البنود بتتعدل في نسخة مؤقتة لحد الحفظ */
  var itf = (mfields(mod) || []).filter(function (f) { return f.type === 'items'; })[0];
  window.__ITEMS = itf ? (Array.isArray(r && r[itf.k]) ? r[itf.k].map(function (x) { return Object.assign({}, x); }) : []) : [];
  return openSheet(sheetHead(isNew ? mod.one + ' جديد' : 'تعديل ' + mod.one) +
    (typeof photoFieldHTML === 'function' ? photoFieldHTML(r) : '') +
    mfields(mod).filter(function (f) { return !f.spec || (typeof specOf === 'function' && f.spec === specOf()) || f.spec === 'all'; }).map(function (f) { return fieldInput(f, r, mod); }).join('') +
    (typeof branchFieldHTML === 'function' ? branchFieldHTML(r) : '') +
    '<div id="rec-msg" class="hintline" role="alert" aria-live="polite"></div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="save-rec" data-id="' + attr((r && r.id) || '') + '" data-mod="' + attr(mod.k) + '" type="button">حفظ</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">إلغاء</button></div>' +
    (isNew ? '' : '<button class="btn block danger mt8" data-a="del-rec" data-id="' + attr(r.id) + '" data-mod="' + attr(mod.k) + '" type="button">حذف</button>'),
    isNew ? mod.one + ' جديد' : 'تعديل');
}
function paySheet(id) {
  var r = rec(id), t = totals(r);
  return openSheet(sheetHead('تسجيل دفعة') +
    '<div class="note mb8">' + esc(recTitle(r)) + ' — المستحق ' + money(t.due) + '</div>' +
    (function () {
      var dep = (D().payments || {}).deposit || {};
      if (!dep.enabled || !(t.due > 0)) return '';
      var pct = num(dep.pct);
      var sug = pct > 0 && pct <= 100 ? Math.round(t.due * pct / 100) : num(dep.amount);
      if (!(sug > 0)) return '';
      if (sug > t.due) sug = t.due;
      return '<div class="note mb8"><b>' + esc(dep.label || 'عربون') + ': ' + money(sug) + '</b>' +
        (pct > 0 ? ' (' + arNum(pct) + '٪ من المستحق)' : '') +
        ' <button class="btn sm soft" data-a="dep-fill" data-amt="' + attr(sug) + '" type="button">استخدمه</button></div>';
    })() +
    '<div class="field"><label for="f-amount">المبلغ</label><input id="f-amount" inputmode="decimal" value=""></div>' +
    '<div class="field"><label for="f-date">التاريخ</label><input id="f-date" type="date" value="' + todayISO() + '"></div>' +
    '<div class="field"><label for="f-pm">الدفع</label><select id="f-pm"><option value="cash">كاش</option><option value="wallet">فودافون كاش</option><option value="instapay">إنستاباي</option></select></div>' +
    '<div class="field"><label for="f-note">ملاحظة (اختياري)</label><input id="f-note" value=""></div>' +
    '<div id="pay-msg" class="hintline" role="alert" aria-live="polite"></div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="save-pay" data-id="' + attr(id) + '" type="button">حفظ الدفعة</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">إلغاء</button></div>', 'تسجيل دفعة');
}
function saleSheet(id, pre) {
  var r = rec(id);
  /* اسم السجل من الموديول اللي الصف جه منه — مش من عنوان السجل الأساسي
     (عطارة/زهور/أثاث: الصف من موديول تاني وعنوانه مختلف فبيطلع «بدون اسم») */
  var _own = null;
  try {
    var _ms2 = (typeof MODS === 'function') ? (MODS() || []) : [];
    for (var _a = 0; _a < _ms2.length && !_own; _a++) {
      var _arr2 = DB.data[_ms2[_a].k] || [];
      for (var _b = 0; _b < _arr2.length; _b++) { if (_arr2[_b] && _arr2[_b].id === id) { _own = _ms2[_a]; break; } }
    }
  } catch (e0) { }
  var _tk = (_own && _own.title) || ((D().record || {}).title) || 'name';
  var _nm = r[_tk] || r.name || recTitle(r);
  pre = pre || {};
  var dp = dayPriceOf(r.id);
  /* السعر اللي الكاشير شايفه في القايمة هو المرجع — القايمة والشاشة كانوا بيقروا من مصدرين
     فالصف يفتح «بدون سعر». لو مفيش سعر من الصف، نرجع لسعر النهاردة وبعدين لسعر الصنف. */
  var basePrice = (pre.price != null && String(pre.price) !== '') ? pre.price : (dp != null ? dp : (r[st().price || 'price'] || ''));
  var scale = scaleCfg();
  return openSheet(sheetHead('بيع') +
    '<div class="note mb8">' + esc(_nm) + ' — المتاح ' + arNum(qtyOf(r)) +
    (dp != null ? ' · سعر النهاردة ' + money(dp) : '') + '</div>' +
    (scale.enabled
      ? '<div class="field"><label for="f-scan">باركود الميزان</label>' +
        '<div class="two"><input id="f-scan" inputmode="numeric" dir="ltr" placeholder="امسح الباركود أو اكتب الوزن">' +
        '<button class="btn soft" data-a="scan-read" data-id="' + attr(id) + '" type="button">اقرأ</button></div>' +
        '<div id="scan-msg" class="hintline" role="status" aria-live="polite"></div></div>'
      : '') +
    '<div class="two"><div class="field"><label for="f-qty">الكمية' + (scale.enabled ? ' (كجم)' : '') + '</label><input id="f-qty" inputmode="decimal" value="' + attr(arNum(pre.qty != null ? pre.qty : 1)) + '"></div>' +
    '<div class="field"><label for="f-price">السعر</label><input id="f-price" inputmode="decimal" value="' + attr(basePrice === '' ? '' : arNum(basePrice)) + '"></div></div>' +
    /* توصيل على البيع — بيظهر بس في التطبيقات اللي بتوصّل (ND_DELIVERY) */
    (window.ND_DELIVERY
      ? '<div class="field"><label style="display:flex;align-items:center;gap:8px"><input type="checkbox" id="f-dlv"> توصيل للعميل</label></div>' +
        '<div id="dlv-box" hidden>' +
          '<div class="field"><label for="f-cname">اسم العميل</label><input id="f-cname" value=""></div>' +
          '<div class="field"><label for="f-cphone">الموبايل</label><input id="f-cphone" type="tel" inputmode="numeric" dir="ltr" value=""></div>' +
          '<div class="field"><label for="f-caddr">العنوان</label><input id="f-caddr" value=""></div>' +
          '<div class="field"><label for="f-fee">رسوم التوصيل</label><input id="f-fee" inputmode="numeric" value="١٥"></div>' +
        '</div>'
      : '') +
    '<div id="sale-total" class="total-box"><span>الإجمالي</span><b class="mono">—</b></div>' +
    '<div class="field"><label for="f-pay">الدفع</label><select id="f-pay"><option value="cash">كاش</option><option value="wallet">فودافون كاش</option><option value="instapay">إنستاباي</option><option value="credit">على الحساب</option></select></div>' +
    '<div id="sale-msg" class="hintline" role="alert" aria-live="polite"></div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="save-sale" data-id="' + attr(id) + '" type="button">تم البيع</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">إلغاء</button></div>', 'بيع');
}
function shopSheet() {
  var s = DB.settings || {};
  return openSheet(sheetHead('بيانات ' + D().name) +
    '<div class="field"><label for="f-sname">الاسم</label><input id="f-sname" value="' + attr(s.name || '') + '"></div>' +
    '<div class="field"><label for="f-sphone">الموبايل</label><input id="f-sphone" inputmode="numeric" dir="ltr" value="' + attr(s.phone || '') + '"></div>' +
    '<div class="field"><label for="f-saddr">العنوان</label><input id="f-saddr" value="' + attr(s.address || '') + '"></div>' +
    (D().toothChart ? '<div class="field"><label for="f-spec">التخصص</label><select id="f-spec">' +
      [['dental', 'أسنان'], ['eye', 'عيون'], ['skin', 'جلدية'], ['general', 'عام']].map(function (o) {
        return '<option value="' + o[0] + '"' + ((s.specialty || 'dental') === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
      }).join('') + '</select><div class="note">بيغيّر المخطط والكلام: الأسنان ليها خريطة سنين، والعيون ليها عينين، والجلدية مناطق.</div></div>' : '') +
    /* بيانات الإيصال الإلكتروني — بتتجمع مرة واحدة هنا وبتتقرا منها كل فاتورة */
    '<div class="sec"><div class="sec-head"><h2>بيانات الإيصال الإلكتروني</h2></div>' +
    '<div class="note mb8">لو سيبتها فاضية، زرار «إيصال» مش هيظهر. بياناتك بتفضل على جهازك.</div>' +
    '<div class="field"><label for="f-eta-rin">رقم تسجيل المحل (RIN)</label><input id="f-eta-rin" inputmode="numeric" dir="ltr" value="' + attr((s.eta || {}).rin || '') + '"></div>' +
    '<div class="field"><label for="f-eta-name">الاسم التجاري في الإيصال</label><input id="f-eta-name" value="' + attr((s.eta || {}).companyTradeName || '') + '"></div>' +
    '<div class="field"><label for="f-eta-gov">المحافظة</label><input id="f-eta-gov" value="' + attr((s.eta || {}).governate || '') + '"></div>' +
    '<div class="field"><label for="f-eta-city">المدينة</label><input id="f-eta-city" value="' + attr((s.eta || {}).regionCity || '') + '"></div>' +
    '<div class="field"><label for="f-eta-street">الشارع</label><input id="f-eta-street" value="' + attr((s.eta || {}).street || '') + '"></div>' +
    '<div class="field"><label for="f-eta-bldg">رقم العقار</label><input id="f-eta-bldg" inputmode="numeric" dir="ltr" value="' + attr((s.eta || {}).buildingNumber || '') + '"></div>' +
    '<div class="field"><label for="f-eta-act">كود النشاط</label><input id="f-eta-act" inputmode="numeric" dir="ltr" value="' + attr((s.eta || {}).activityCode || '') + '"><div class="note">مثال: 5811 كافيه · 4711 سوبرماركت · 5621 مطعم. سيبه فاضي لو مش متأكد.</div></div>' +
    '</div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="save-shop" type="button">حفظ</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">إلغاء</button></div>', 'بيانات ' + D().name);
}
function pinSheet() {
  return openSheet(sheetHead('قفل الشاشة') +
    '<div class="note mb8">الرقم ده قفل شاشة بس — بيمنع اللي يفتح التطبيق من غير ما يعرف الرقم. مش تشفير للبيانات.</div>' +
    '<div class="field"><label for="pin1">الرقم السري</label><input id="pin1" type="password" inputmode="numeric" autocomplete="off"></div>' +
    '<div class="field"><label for="pin2">تأكيد الرقم</label><input id="pin2" type="password" inputmode="numeric" autocomplete="off"></div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="pin-save" type="button">تشغيل القفل</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">إلغاء</button></div>' +
    ((DB.meta || {}).pin ? '<button class="btn block mt8" data-a="pin-off" type="button">إيقاف القفل</button>' : ''), 'قفل الشاشة');
}
function statusSheet(mod, id) {
  var r = mrec(mod.k, id), cur = statusOf(mod, r);
  return openSheet(sheetHead('حالة ' + mod.one) +
    '<div class="note mb8">' + esc(rowTitle(mod, r)) + '</div>' +
    mod.statuses.map(function (s) {
      return '<button class="btn block mb8' + (cur && cur.k === s.k ? ' primary' : '') + '" data-a="status-pick" data-id="' + attr(id) + '" data-mod="' + attr(mod.k) + '" data-status="' + attr(s.k) + '" type="button">' + esc(s.label) + '</button>';
    }).join('') +
    '<button class="btn block mt8" data-a="close-sheet" type="button">إلغاء</button>', 'الحالة');
}
function receiptHTML(saleId) {
  var s = DB.sales.filter(function (x) { return x.id === saleId; })[0];
  if (!s) return '';
  var stt = DB.settings || {};
  return '<div class="receipt"><h2>' + esc(stt.name || D().name) + '</h2>' +
    '<div>' + esc(stt.address || '') + (stt.phone ? ' · ' + esc(stt.phone) : '') + '</div><hr>' +
    '<div><b>فاتورة رقم: ' + esc((typeof arNum === 'function' ? arNum(String(invSeqOf(s)).replace(/[^0-9]/g, '') || invSeqOf(s)) : invSeqOf(s))) + '</b></div><div>التاريخ: ' + esc(fullDate(s.date)) + '</div>' +
    '<div>' + esc(s.recName) + '</div><hr>' +
    '<div>' + arNum(s.qty) + ' × ' + money(s.price) + '</div><hr><div><b>الإجمالي: ' + money(s.total) + '</b></div>' +
    '<div>' + payLabel(s.pay) + '</div><hr><div>شكرًا لتعاملكم معانا</div></div>';
}
function toothSheet(patientId, tooth) {
  var m = toothMod();
  if (!m) { toast('مفيش موديول جلسات', true); return; }
  var list = toothJobs(patientId, tooth);
  var unit = (typeof specUnit === 'function') ? specUnit() : 'سن';
  var tname = (typeof specOf === 'function' && specOf() === 'eye') ? (String(tooth) === 'L' ? 'العين الشمال' : 'العين اليمين') : (typeof specOf === 'function' && specOf() === 'skin' ? ({ face: 'الوجه', chest: 'الصدر', back: 'الظهر', arms: 'الذراعين', legs: 'الساقين', scalp: 'فروة الرأس' }[String(tooth)] || String(tooth)) : String(tooth));
  var refF = mfields(m).filter(function (f) { return f.type === 'ref'; })[0];
  openSheet(sheetHead(unit + ' ' + tname) +
    (list.length
      ? '<div class="card tight mb8">' + list.map(function (x) {
        return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(mtitle(m, x)) + '</div>' +
          '<div class="l-sub">' + esc(x[m.date] || '') + (x[m.price] ? ' · ' + money(x[m.price]) : '') + '</div></div>' + statusBadge(m, x) + '</div>';
      }).join('') + '</div>'
      : '<div class="note mb8">' + 'مفيش علاج مسجل على ' + (unit === 'عين' ? 'العين دي' : (unit === 'منطقة' ? 'المنطقة دي' : 'السن ده')) + '</div>') +
    '<div class="btn-row"><button class="btn primary block" data-a="tooth-add" data-tooth="' + attr(tooth) + '" data-id="' + attr(patientId) + '" type="button">+ بند علاج لـ' + esc(unit) + ' ' + esc(tname) + '</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">إغلاق</button></div>', unit + ' ' + tname);
}

function dayPricesSheet() {
  var m = MODS()[0];
  var list = mrecs(m.k).slice(0, 60);
  openSheet(sheetHead('أسعار النهاردة') +
    '<div class="note mb8">اكتب سعر النهاردة لكل صنف. السعر ده هو اللي شاشة البيع هتستخدمه، ومايغيّرش سعر الصنف الأصلي.</div>' +
    (list.length ? list.map(function (r) {
      var dp = dayPriceOf(r.id);
      return '<div class="two"><div class="field"><label for="dp-' + attr(r.id) + '">' + esc(mtitle(m, r)) + '</label>' +
        '<input id="dp-' + attr(r.id) + '" inputmode="decimal" value="' + attr(dp != null ? dp : '') + '" placeholder="' + attr(num(r[m.price || 'price']) || '') + '"></div></div>';
    }).join('') : '<div class="empty">مفيش أصناف</div>') +
    '<div class="btn-row"><button class="btn primary block" data-a="day-prices-save" type="button">حفظ أسعار النهاردة</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">إلغاء</button></div>', 'أسعار النهاردة');
}

function shiftOpenSheet() {
  return openSheet(sheetHead('فتح وردية') +
    '<div class="note mb8">اكتب النقدية اللي في الدرج دلوقتي قبل أول عملية.</div>' +
    '<div class="field"><label for="f-open">نقدية البداية</label><input id="f-open" inputmode="decimal" value="0"></div>' +
    '<div id="shift-msg" class="hintline" role="alert" aria-live="polite"></div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="shift-do-open" type="button">افتح الوردية</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">إلغاء</button></div>', 'فتح وردية');
}
function shiftCloseSheet() {
  var exp = shiftExpected();
  return openSheet(sheetHead('تقفيل الوردية') +
    '<div class="kv"><span class="k">المتوقع في الدرج</span><span class="v mono">' + money(exp) + '</span></div>' +
    '<div class="card tight mt12"><div class="kv"><span class="k">كاش في الدرج (متوقع)</span><span class="v mono">' + money(exp) + '</span></div>' +
    '<div class="kv"><span class="k">محفظة (فودافون كاش)</span><span class="v mono">' + money(shiftMethodTotal('wallet')) + '</span></div>' +
    '<div class="kv"><span class="k">إنستاباي</span><span class="v mono">' + money(shiftMethodTotal('instapay')) + '</span></div></div>' +
    '<div class="field mt12"><label for="f-count">عدّ الدرج واكتب المبلغ</label><input id="f-count" inputmode="decimal" value=""></div>' +
    '<div id="shift-diff" class="hintline"></div>' +
    '<div id="shift-msg" class="hintline" role="alert" aria-live="polite"></div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="shift-do-close" type="button">قفل الوردية</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">إلغاء</button></div>', 'تقفيل الوردية');
}

function themeSheet() {
  var t = themeCfg();
  var presets = ['#0f766e', '#1d4ed8', '#7c3aed', '#be123c', '#b45309', '#0f172a', '#15803d', '#0e7490'];
  return openSheet(sheetHead('شكل التطبيق') +
    '<div class="note mb8">اللون والشعار بيظهروا في كل الشاشات وفي الطباعة.</div>' +
    '<div class="field"><label>لون المحل</label><div class="swatches">' +
      presets.map(function (c) {
        return '<button class="swatch' + (t.c === c ? ' on' : '') + '" style="background:' + c + '" data-a="theme-color" data-c="' + attr(c) + '" type="button" aria-label="' + attr(c) + '"></button>';
      }).join('') + '</div></div>' +
    '<div class="field"><label>الشعار</label>' +
      (t.logo ? '<img src="' + attr(t.logo) + '" alt="شعار المحل" style="width:64px;height:64px;border-radius:14px;object-fit:cover;border:1px solid var(--line)">' : '<div class="hintline">مفيش شعار</div>') +
      '<div class="btn-row mt8"><label class="btn block" for="f-logo" style="cursor:pointer;text-align:center">' + (t.logo ? 'تغيير الشعار' : 'ارفع شعار') + '</label>' +
      '<input id="f-logo" type="file" accept="image/*" data-a="logo-pick" hidden>' +
      (t.logo ? '<button class="btn block" data-a="logo-clear" type="button">شيل الشعار</button>' : '') + '</div></div>' +
    '<div class="field"><label>الوضع</label><div class="btn-row">' +
      '<button class="btn block' + (t.dark ? '' : ' primary') + '" data-a="theme-dark" data-v="0" type="button">نهاري</button>' +
      '<button class="btn block' + (t.dark ? ' primary' : '') + '" data-a="theme-dark" data-v="1" type="button">ليلي</button></div></div>' +
    '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تم</button></div>', 'شكل التطبيق');
}

function expSheet() {
  return openSheet(sheetHead('سجّل مصروف') +
    '<div class="field"><label for="ex-l">البيان</label><input id="ex-l" placeholder="إيجار · كهربا · بضاعة…"></div>' +
    '<div class="field"><label for="ex-a">المبلغ</label><input id="ex-a" inputmode="decimal" dir="ltr" placeholder="0"></div>' +
    '<div class="field"><label for="ex-d">التاريخ</label><input id="ex-d" type="date" value="' + attr(todayISO()) + '"></div>' +
    (typeof branchesOn === 'function' && branchesOn() && branchesList().length
      ? '<div class="field"><label for="ex-br">الفرع</label><select id="ex-br"><option value="">كل الفروع (مصروف عام)</option>' +
        branchesList().map(function (b) { return '<option value="' + attr(b.id) + '">' + esc(b.name) + '</option>'; }).join('') + '</select></div>'
      : '') +
    '<div class="btn-row"><button class="btn primary block" data-a="exp-save" type="button">حفظ</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">إلغاء</button></div>', 'مصروف');
}

function langSheet() {
  return openSheet(sheetHead('اللغة') +
    '<div class="note mb8">الواجهة بالكامل بالعربي أو بالإنجليزي. أي نص مش مترجم بيفضل عربي.</div>' +
    '<div class="btn-row"><button class="btn block' + (langNow() === 'ar' ? ' primary' : '') + '" data-a="lang-set" data-v="ar" type="button">عربي</button>' +
    '<button class="btn block' + (langNow() === 'en' ? ' primary' : '') + '" data-a="lang-set" data-v="en" type="button">English</button></div>' +
    '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">إغلاق</button></div>', 'اللغة');
}

/* ===== صورة الصنف: صاحب المحل يرفعها بنفسه من لوحته =====
   بتتصغّر لـ900px وبتتحفظ جوه التطبيق (dataURL) — مفيش سيرفر ومفيش حساب. */
function photoFieldHTML(r) {
  if (!r || !r.id) return '';
  var img = r.img || '';
  return '<div class="field"><label>صورة الصنف</label><div class="it-photo">' +
    (img ? '<img src="' + attr(img) + '" alt="" class="it-photo-img">' : '<span class="it-photo-ph">مفيش صورة</span>') +
    '<input id="it-photo-file" type="file" accept="image/*" class="sr">' +
    '<button class="btn sm" data-a="photo-pick" type="button">' + (img ? 'غيّر الصورة' : 'اختار صورة') + '</button>' +
    (img ? '<button class="btn sm danger" data-a="photo-clear" type="button">امسح الصورة</button>' : '') +
    '</div><div class="hintline">صورة واحدة للصنف — بتتصغّر لوحدها وبتتحفظ مع بيانات المحل.</div></div>';
}
(function () {
  function imgBudgetUsed() {
    var tot = 0;
    try {
      if (typeof MODS !== 'function') return 0;
      MODS().forEach(function (m) {
        (typeof mrecs === 'function' ? mrecs(m.k) : []).forEach(function (r) {
          if (r && typeof r.img === 'string' && r.img.indexOf('data:') === 0) tot += r.img.length;
        });
      });
    } catch (e) { }
    return tot;
  }
  function sheetRec() {
    var sv = document.querySelector('[data-a="save-rec"]');
    if (!sv) return null;
    var id = sv.getAttribute('data-id') || '', mk = sv.getAttribute('data-mod') || '';
    if (!id || !mk) return null;
    try { return { id: id, mk: mk, r: mrec(mk, id) }; } catch (e) { return null; }
  }
  function repaint(sv) {
    var f = document.getElementById('it-photo-file');
    if (!f) return;
    var box = f.closest ? f.closest('.field') : null;
    if (!box) return;
    var tmp = document.createElement('div');
    tmp.innerHTML = photoFieldHTML(sv.r);
    var nw = tmp.firstChild;
    if (nw) box.parentNode.replaceChild(nw, box);
  }
  function shrink(file, cb) {
    var fr = new FileReader();
    fr.onload = function () {
      var im = new Image();
      im.onload = function () {
        var w = im.width, h = im.height, mx = 800;
        if (w > mx || h > mx) { var k = Math.min(mx / w, mx / h); w = Math.round(w * k); h = Math.round(h * k); }
        var c = document.createElement('canvas'); c.width = w; c.height = h;
        c.getContext('2d').drawImage(im, 0, 0, w, h);
        /* حدّ صارم: ٩٠ ألف حرف للصورة الواحدة — بننزّل الجودة لحد ما تدخل،
           وبعدها نصغّر المقاس. صورة واحدة كبيرة مش هتاكل مساحة المحل كله. */
        var out = '', qs = [0.82, 0.7, 0.6, 0.5, 0.42];
        for (var qi = 0; qi < qs.length; qi++) {
          try { out = c.toDataURL('image/jpeg', qs[qi]); } catch (e) { out = ''; }
          if (!out) break;
          if (out.length <= 90000) break;
        }
        if (out && out.length > 90000) {
          var k2 = 0.7, w2 = Math.max(240, Math.round(w * k2)), h2 = Math.max(240, Math.round(h * k2));
          var c2 = document.createElement('canvas'); c2.width = w2; c2.height = h2;
          c2.getContext('2d').drawImage(im, 0, 0, w2, h2);
          try { out = c2.toDataURL('image/jpeg', 0.6); } catch (e) { }
        }
        cb(out);
      };
      im.onerror = function () { cb(''); };
      im.src = String(fr.result || '');
    };
    fr.onerror = function () { cb(''); };
    fr.readAsDataURL(file);
  }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-a="photo-pick"],[data-a="photo-clear"]') : null;
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var hit = sheetRec(); if (!hit || !hit.r) { if (typeof toast === 'function') toast('احفظ السجل الأول وبعدها ضيف الصورة', true); return; }
    var a = b.getAttribute('data-a');
    if (a === 'photo-clear') { delete hit.r.img; if (typeof save === 'function') save(); if (typeof render === 'function') render(); repaint(hit); if (typeof toast === 'function') toast('الصورة اتشالت'); return; }
    var fi = document.getElementById('it-photo-file');
    if (fi) fi.click();
  }, true);
  document.addEventListener('change', function (e) {
    var el = e.target;
    if (!el || el.id !== 'it-photo-file' || !el.files || !el.files[0]) return;
    var hit = sheetRec(); if (!hit || !hit.r) return;
    shrink(el.files[0], function (data) {
      if (!data) { if (typeof toast === 'function') toast('الصورة مش مقروءة — جرّب صورة تانية', true); return; }
      /* ميزانية صور المحل: ٢.٢ مليون حرف تقريبًا — بعدها بنرفض بدل ما نملّي مساحة المتصفح
         (المساحة مليانة معناها آخر حفظ ممكن يفشل، وده أخطر من صورة ناقصة). */
      var used = imgBudgetUsed() - (hit.r.img ? String(hit.r.img).length : 0);
      if (used + data.length > 2200000) {
        if (typeof toast === 'function') toast('مساحة الصور قربت تخلص — امسح صور أصناف مش مستخدمة الأول', true);
        return;
      }
      hit.r.img = data;
      if (typeof save === 'function') save();
      if (typeof render === 'function') render();
      repaint(hit);
      if (typeof toast === 'function') toast('الصورة اتحفظت');
    });
  }, true);
})();

/* حالة التوصيل على البيع: في متغير مش في الـDOM — الشيت بيتعاد رسمه وبيضيع القيم */
window.ND_DLV = window.ND_DLV || { on: false, cust: '', phone: '', addr: '', fee: 15 };
document.addEventListener('change', function (e) {
  if (!e.target || e.target.id !== 'f-dlv') return;
  window.ND_DLV.on = !!e.target.checked;
  var b = document.getElementById('dlv-box');
  if (b) b.hidden = !e.target.checked;
  try { if (typeof updSaleTotal === 'function') updSaleTotal(); } catch (e0) { }
}, true);
/* الإجمالي المعروض في شاشة البيع بيتحدّث مع الكمية أو السعر —
   كان بيقف على قيمة أول رسم (كمية ١) لأن مستمع التطبيق بيخرج قبل ما يوصل للسطر ده */
/* أي رقم بيتكتب في خانات الفلوس/الكمية بيتعرض عربي زي باقي الشاشة — والقارئ بيتعامل مع العربي عادي */
function arNumInput(el) {
  if (!el) return;
  if (typeof enNow === 'function' && enNow()) return;
  var v = String(el.value == null ? '' : el.value), out = '', changed = false;
  for (var i = 0; i < v.length; i++) {
    var c = v.charAt(i);
    if (c >= '0' && c <= '9') { out += '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'.charAt(+c); changed = true; }
    else out += c;
  }
  if (!changed) return;
  var atEnd = (el.selectionStart == null) || (el.selectionEnd === v.length);
  el.value = out;
  try { if (atEnd) el.setSelectionRange(out.length, out.length); } catch (e1) { }
}
document.addEventListener('input', function (e) {
  var t = e.target; if (!t || !t.id) return;
  if (t.id === 'f-qty' || t.id === 'f-price' || t.id === 'f-amount' || t.id === 'f-fee') arNumInput(t);
  if (t.id === 'f-qty' || t.id === 'f-price') { try { if (typeof updSaleTotal === 'function') updSaleTotal(); } catch (e0) { } }
}, true);
document.addEventListener('change', function (e) {
  var t = e.target; if (!t || !t.id) return;
  if (t.id === 'f-qty' || t.id === 'f-price') { try { if (typeof updSaleTotal === 'function') updSaleTotal(); } catch (e0) { } }
}, true);
document.addEventListener('input', function (e) {
  var t = e.target; if (!t) return;
  if (t.id === 'f-cname') window.ND_DLV.cust = t.value;
  else if (t.id === 'f-cphone') window.ND_DLV.phone = String(t.value || '').replace(/[^\d+]/g, '');
  else if (t.id === 'f-caddr') window.ND_DLV.addr = t.value;
  else if (t.id === 'f-fee') { window.ND_DLV.fee = (typeof num === 'function' ? num(t.value) : Number(t.value)) || 0; try { if (typeof updSaleTotal === 'function') updSaleTotal(); } catch (e0) { } }
}, true);


/* العربون: زرار «استخدمه» بيحط المبلغ المقترح في خانة الدفعة — الترشيح بيتحسب من المستحق */
(function () {
  if (window.__ndDepFill) return;
  window.__ndDepFill = 1;
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-a="dep-fill"]') : null;
    if (!el) return;
    e.preventDefault();
    var inp = document.getElementById('f-amount');
    if (inp) {
      inp.value = el.getAttribute('data-amt') || '';
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      inp.focus();
    }
  }, true);
})();

/* اختيار خدمة → السعر يتعبّى في خانة القيمة، وصاحب المحل يقدر يعدّله */
document.addEventListener('change', function (e) {
  var s = e.target;
  if (!s || !s.getAttribute || !s.getAttribute('data-svc')) return;
  var tid = s.getAttribute('data-svc'); if (!tid) return;
  var tf = document.getElementById(tid); if (!tf) return;
  var op = s.options[s.selectedIndex]; var pr = op ? op.getAttribute('data-price') : '';
  if (pr !== null && pr !== '') { tf.value = pr; try { tf.dispatchEvent(new Event('input', { bubbles: true })); } catch (e2) { } }
});
