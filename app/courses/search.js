/* رقم جاي من money() لاتيني سايبه لاتيني — التحويل للعربي للعدادات بس */
function numText(v){ var t = String(v == null ? '' : v); return /[0-9]/.test(t) ? t : arNum(t); }
/* ============================================================
   search.js — بحث شامل أوفلاين
   ------------------------------------------------------------
   خانة واحدة بتدوّر في كل موديولات التطبيق (عملاء، فواتير، مواعيد،
   خدمات…) وبتوديك على السجل على طول. كل حاجة من البيانات المحلية.
   ============================================================ */
function searchFields(m) {
  return (m.fields || []).filter(function (f) {
    return f.type !== 'items' && f.type !== 'note' && f.type !== 'status';
  });
}
function searchText(m, r) {
  var bits = [];
  searchFields(m).forEach(function (f) {
    var v = r[f.k];
    if (v == null || v === '') return;
    if (f.type === 'ref') { var lb = refLabel(f, v); if (lb) bits.push(lb); return; }
    bits.push(String(v));
  });
  return bits.join(' ').toLowerCase();
}
function searchAll(q, limit) {
  var s = String(q || '').trim().toLowerCase();
  if (s.length < 2) return [];
  var out = [], lim = limit || 40;
  MODS().forEach(function (m) {
    if (!m.fields) return;
    mrecs(m.k).forEach(function (r) {
      if (out.length >= lim) return;
      var hay = searchText(m, r);
      if (hay.indexOf(s) < 0) return;
      out.push({
        mod: m.k, id: r.id, label: m.label,
        title: (m.k === (D().record || {}).key) ? recTitle(r) : rowTitle(m, r),
        sub: (m.k === (D().record || {}).key) ? subOf(r) : rowSub(m, r)
      });
    });
  });
  return out;
}
function searchResultsHTML(q) {
  var res = searchAll(q);
  if (String(q || '').trim().length < 2) return '<div class="hintline">اكتب حرفين على الأقل.</div>';
  if (!res.length) return '<div class="hintline">مفيش نتايج لـ«' + esc(q) + '».</div>';
  return '<div class="card tight">' + res.map(function (x) {
    return '<div class="list-row" data-a="search-open-rec" data-id="' + attr(x.id) + '" data-mod="' + attr(x.mod) + '">' +
      '<div class="l-main"><div class="l-title">' + esc(x.title || '—') + '</div><div class="l-sub">' + esc(x.sub || '') + '</div></div>' +
      '<span class="st tone-cancel">' + esc(x.label) + '</span></div>';
  }).join('') + '</div>' +
    '<div class="hintline center mt8">' + arNum(res.length) + ' نتيجة</div>';
}
function searchSheet() {
  var sh = openSheet(sheetHead('بحث في كل حاجة') +
    '<div class="searchbar"><input type="search" id="gs" placeholder="اسم · موبايل · رقم · خدمة" autocomplete="off" aria-label="بحث شامل"></div>' +
    '<div id="gs-res"><div class="hintline">اكتب حرفين على الأقل.</div></div>' +
    '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">إغلاق</button></div>', 'بحث');
  setTimeout(function () {
    var inp = document.getElementById('gs');
    if (!inp) return;
    inp.focus();
    var tmr = null;
    inp.addEventListener('input', function () {
      clearTimeout(tmr);
      tmr = setTimeout(function () {
        var box2 = document.getElementById('gs-res');
        if (box2) box2.innerHTML = searchResultsHTML(inp.value);
      }, 120);
    });
  }, 60);
  return sh;
}

/* ============================================================
   جرس التنبيهات — عدّاد فوق + شاشة فيها التنبيهات
   ============================================================ */
function bellItems() {
  var out = [], t = todayISO(), mods = MODS();
  /* مواعيد النهاردة */
  var appt = mods.filter(function (m) { return m.t === 'appt'; })[0];
  if (appt) {
    var today = mrecs(appt.k).filter(function (r) {
      if (String(r[appt.date] || '').slice(0, 10) !== t) return false;
      var st = statusOf(appt, r);
      return !st || (st.tone !== 'done' && st.tone !== 'cancel');
    });
    if (today.length) out.push({ t: 'مواعيد النهاردة', n: today.length, tab: 'mod:' + appt.k, tone: 'booked' });
  }
  /* فواتير/أوامر غير مدفوعة */
  var rec = modOf((D().record || {}).key);
  if (rec && hasSales()) {
    var unpaid = mrecs(rec.k).filter(function (r) { return String(r.paid || '') === 'false'; });
    if (unpaid.length) out.push({ t: 'غير مدفوع', n: unpaid.length, tab: 'mod:' + rec.k, tone: 'noshow' });
  }
  /* مخزون تحت الحد */
  if (hasStock()) {
    var low = lowList().length;
    if (low) out.push({ t: 'نواقص مخزون', n: low, tab: 'mod:' + ((mods.filter(function (m) { return m.t === 'part'; })[0] || mods[0]).k), tone: 'booked' });
  }
  /* عربون مستني تأكيد */
  if (typeof bookOn === 'function' && bookOn() && bookMod()) {
    var bm = bookMod();
    var pend = mrecs(bm.k).filter(function (r) { return r.book && r.book.dep && !r.book.paid; });
    if (pend.length) out.push({ t: 'عربون مستني تأكيد', n: pend.length, tab: 'mod:' + bm.k, tone: 'booked' });
  }
  /* نسخة احتياطية متأخرة */
  if (typeof backupInfo === 'function') {
    var bi = backupInfo();
    if (bi.need) out.push({ t: 'اعمل نسخة احتياطية', n: 1, tab: 'more', tone: 'noshow' });
  }
  /* صيانة مستحقة */
  if (typeof maintOn === 'function' && maintOn()) {
    var ml = maintList();
    if (ml.length) out.push({ t: 'صيانة مستحقة', n: ml.length, tab: 'home', tone: 'booked' });
  }
  return out;
}
function bellCount() { return bellItems().reduce(function (s, x) { return s + (x.n || 1); }, 0); }
function bellHTML() {
  var n = bellCount();
  return '<button class="back bell" data-a="bell-open" type="button" aria-label="تنبيهات">' + SVG_ICON.bell +
    (n ? '<span class="bell-n mono">' + arNum(n > 99 ? '99+' : n) + '</span>' : '') + '</button>';
}
function bellSheet() {
  var items = bellItems();
  return openSheet(sheetHead('التنبيهات') +
    (items.length
      ? '<div class="card tight">' + items.map(function (x) {
          return '<div class="list-row" data-a="tab" data-tab="' + attr(x.tab) + '"><div class="l-main"><div class="l-title">' + esc(x.t) + '</div></div>' +
            '<span class="st ' + attr(x.tone) + '">' + numText(x.n) + '</span></div>';
        }).join('') + '</div>'
      : '<div class="hintline center">مفيش تنبيهات دلوقتي — كل حاجة تحت السيطرة.</div>') +
    '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تم</button></div>', 'التنبيهات');
}
