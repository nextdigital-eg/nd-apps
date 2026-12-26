/* ===== واجهات المصنع v2 — من نفس الكود لكل مجال ===== */
function recWord(n) {
  var u = D().units || { one: 'سجل', many: 'سجلات' };
  if (n === 1) return u.one || 'سجل';
  if (n === 2) return u.two || (arNum(2) + ' ' + (u.many || 'سجلات'));
  if (n >= 3 && n <= 10) return arNum(n) + ' ' + (u.many || 'سجلات');
  return arNum(n) + ' ' + (u.one || 'سجل');
}
function val(r, f) {
  var v = r[f.k];
  if (v == null || v === '') return '—';
  if (f.money) return money(v);
  if (f.type === 'date') return fullDate(v);
  if (f.type === 'num') return arNum(v);
  return String(v);
}
function recTitle(r) { return r[titleKey()] || 'بدون اسم'; }
function badgeOf(r) {
  if (hasStock()) {
    if (qtyOf(r) <= 0) return '<span class="st noshow">خلص</span>';
    if (isExpired(r)) return '<span class="st noshow">منتهي</span>';
    if (isNearExp(r)) return '<span class="st booked">قرب ينتهي</span>';
    if (isLow(r)) return '<span class="st booked">ناقص</span>';
    return '';
  }
  var t = totals(r);
  if (t.due > 0) return '<span class="st noshow">' + money(t.due) + '</span>';
  if (hasAtt() && isHere(r.id)) return '<span class="st done">حاضر</span>';
  return '<span class="st done">منتظم</span>';
}
function subOf(r) {
  var parts = [];
  if (subKey() && r[subKey()]) parts.push(String(r[subKey()]));
  if (hasStock() && isStockMod()) parts.push('المخزون ' + arNum(qtyOf(r)) + ' · ' + money(r[st().price || 'price']));
  else { var f = feeField(); if (f && num(r[f.k]) > 0) parts.push(f.label + ' ' + money(r[f.k])); }
  return parts.join(' · ') || '—';
}

/* ---------- أيقونات التابات ---------- */
/* أيقونة كل تاب حسب نوع الموديول — مش كل التابات نفس أيقونة القائمة */
var ICON_BY_TYPE = {
  customer: 'M12 12a4 4 0 100-8 4 4 0 000 8M4 21v-1a6 6 0 016-6h4a6 6 0 016 6v1',
  appt: 'M7 3v3M17 3v3M4 8h16M5 6h14a1 1 0 011 1v12a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1',
  job: 'M14 6V5a2 2 0 00-2-2h-0a2 2 0 00-2 2v1M4 7h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1zM9 12h6',
  part: 'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8',
  group: 'M8 11a3 3 0 100-6 3 3 0 000 6M2 21v-1a5 5 0 015-5h2a5 5 0 015 5v1M17 8a3 3 0 110 6M22 21v-1a5 5 0 00-4-4.9',
  contract: 'M14 3H7a1 1 0 00-1 1v16a1 1 0 001 1h10a1 1 0 001-1V7zM14 3v4h4M9 13h6M9 17h4',
  service: 'M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z',
  staff: 'M12 12a4 4 0 100-8 4 4 0 000 8M5 21v-1a7 7 0 0114 0v1',
  record: 'M4 6h16M4 12h16M4 18h10',
  car: 'M5 17a2 2 0 104 0M15 17a2 2 0 104 0M3 17V11l2-4h10l4 4h2v6h-2M5 17H3M9 17h6',
  invoice: 'M6 3h12a1 1 0 011 1v16l-3-2-3 2-3-2-3 2V4a1 1 0 011-1zM9 8h6M9 12h6',
  stock: 'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8'
};
var ICON_BY_KEY = [
  [/car|vehicle|عربي/i, 'car'],
  [/invoice|bill|فاتور/i, 'invoice'],
  [/item|part|stock|صنف|قط/i, 'stock'],
  [/staff|teacher|employee|موظف|مدرس|فنان/i, 'staff'],
  [/group|مجموع/i, 'group'],
  [/contract|عقد|اشتراك/i, 'contract'],
  [/appt|appoint|موعد|مواعي/i, 'appt'],
  [/customer|client|عميل|طالب|مريض|عضو/i, 'customer'],
  [/job|order|أمر|امر|شغل/i, 'job']
];
function modTabIcon(m) {
  if (!m) return TAB_ICON.list;
  var f = (m.fields || []).filter(function (x) { return x.type === 'items'; })[0];
  if (f) return 'M6 3h12a1 1 0 011 1v16l-3-2-3 2-3-2-3 2V4a1 1 0 011-1zM9 8h6M9 12h6';
  if (ICON_BY_TYPE[m.t]) return ICON_BY_TYPE[m.t];
  var probe = String(m.k || '') + ' ' + String(m.label || '');
  for (var i = 0; i < ICON_BY_KEY.length; i++) if (ICON_BY_KEY[i][0].test(probe)) return ICON_BY_TYPE[ICON_BY_KEY[i][1]];
  return TAB_ICON.list;
}
var TAB_ICON = {
  home: 'M3 11l9-8 9 8M5 10v10h14V10',
  list: 'M4 6h16M4 12h16M4 18h16',
  camp: 'M4 5h16v12H8l-4 4z',
  rep: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  alert: 'M12 3l9 16H3zM12 9v5M12 17h.01',
  more: 'M4 7h16M4 12h16M4 17h16'
};
/* أرقام كروت الإحصاء: لاتينية — ١ و٠ العربي-هندي بيتقروا شرطة/نقطة في الكارت الكبير */
function statNum(v) { return groupNum(Math.round(num(v) * 100) / 100); }
function tabDefs() {
  var mods = MODS(), navs = navMods();
  var sellTab = { k: 'sell', label: 'بيع', icon: 'M6 6h15l-1.5 9h-12zM6 6L5 3H2M9 20a1 1 0 100-2 1 1 0 000 2M18 20a1 1 0 100-2 1 1 0 000 2' };
  if (D().sellTab) {
    var out2 = [{ k: 'home', label: 'الرئيسية', icon: TAB_ICON.home }, sellTab];
    navs.slice(0, 2).forEach(function (m) { out2.push({ k: 'mod:' + m.k, label: m.label, icon: modTabIcon(m) }); });
    out2.push({ k: 'more', label: 'المزيد', icon: TAB_ICON.more });
    return out2;
  }
  if (mods.length === 1) {
    return [
      { k: 'home', label: 'الرئيسية', icon: TAB_ICON.home },
      { k: 'mod:' + mods[0].k, label: mods[0].label, icon: modTabIcon(mods[0]) },
      { k: 'campaigns', label: 'الحملات', icon: TAB_ICON.camp },
      { k: 'reports', label: 'التقارير', icon: TAB_ICON.rep },
      { k: 'more', label: 'المزيد', icon: TAB_ICON.more }
    ];
  }
  var out = [{ k: 'home', label: 'الرئيسية', icon: TAB_ICON.home }];
  navs.slice(0, 3).forEach(function (m) { out.push({ k: 'mod:' + m.k, label: m.label, icon: modTabIcon(m) }); });
  if (typeof riskOn === 'function' && riskOn()) out.push({ k: 'risk', label: (D().ext.risk.label || 'في خطر'), icon: TAB_ICON.alert });
  out.push({ k: 'more', label: 'المزيد', icon: TAB_ICON.more });
  return out;
}

/* ---------- الرئيسية ---------- */
/* ---------- الحضور: بلوك واحد بيتعرض في الرئيسية (موديول واحد أو أكتر) ---------- */
function attModule() {
  var mods = MODS();
  for (var i = 0; i < mods.length; i++) if (mods[i].t === 'customer') return mods[i];
  return mods[0];
}
function attCountLine(m) {
  var all = attTodayAll(), n = mrecs(m.k).length, c = { present: 0, late: 0, absent: 0 };
  all.forEach(function (a) { var k = a.s || 'present'; if (c[k] != null) c[k]++; });
  if (!all.length) return 'مفيش تسجيل النهاردة من ' + arNum(n);
  var bits = [];
  if (c.present) bits.push(fmtNum(c.present) + ' حاضر');
  if (c.late) bits.push(fmtNum(c.late) + ' متأخر');
  if (c.absent) bits.push(fmtNum(c.absent) + ' غايب');
  if (!bits.length) bits.push(fmtNum(all.length) + ' مسجل');
  return bits.join(' · ') + ' من ' + arNum(n);
}
function attBadge(id) {
  var st2 = attSt(id);
  var cls = st2 === 'absent' ? 'bad' : st2 === 'late' ? 'booked' : 'ok';
  var lbl = st2 === 'absent' ? 'غايب' : st2 === 'late' ? 'متأخر' : st2 === 'present' ? 'حاضر' : 'سجّل';
  return '<button class="btn sm ' + cls + '" data-a="att-toggle" data-id="' + attr(id) + '" type="button">' + lbl + '</button>';
}
function attSectionHTML(m) {
  if (!m || !hasAtt()) return '';
  var list = mrecs(m.k);
  return '<div class="sec"><div class="sec-head"><h2>' + esc((D().attendance || {}).label || 'حضور النهاردة') + '</h2><span class="hint">' + attCountLine(m) + '</span></div><div class="card tight">' +
    (list.length ? list.slice(0, 40).map(function (r) {
      return '<div class="list-row"><div class="l-main" data-a="open-rec" data-id="' + attr(r.id) + '" data-mod="' + attr(m.k) + '"><div class="l-title">' + esc(recTitle(r)) + '</div><div class="l-sub">' + esc(subOf(r)) + '</div></div>' + attBadge(r.id) + '</div>';
    }).join('') : '<div class="empty">لسه مفيش ' + esc(m.label) + ' — ابدأ بزرار فوق</div>') + '</div></div>';
}
function viewHome() {
  var mods = MODS();
  var h = '';
  /* تنبيهات حقيقية أول حاجة */
  var alerts = [];
  if (hasStock()) {
    var low = lowList().length, near = nearExpList().length;
    if (low) alerts.push({ t: 'نواقص', n: low, tab: 'mod:' + (mods[0] || {}).k, tone: 'booked' });
    if (near) alerts.push({ t: 'قرب ينتهي', n: near, tab: 'mod:' + (mods[0] || {}).k, tone: 'booked' });
  }
  if (typeof domainIndicators === 'function') {
    domainIndicators().forEach(function (x) { alerts.push({ t: x.t, n: x.n, tab: 'mod:' + x.mod, tone: x.tone }); });
  }
  if (hasShift() && !shiftOpen()) alerts.push({ t: 'الوردية مقفولة', n: 0, act: 'shift-open', tone: 'noshow' });
  if (alerts.length) {
    h += '<div class="alert-row">' + alerts.map(function (a) {
      var inner = '<span class="st ' + a.tone + '">' + esc(a.t) + '</span>' + (a.n ? '<b class="mono">' + arNum(a.n) + '</b>' : '');
      return a.act
        ? '<button class="alert-chip" data-a="' + attr(a.act) + '" type="button">' + inner + '</button>'
        : '<button class="alert-chip" data-a="tab" data-tab="' + attr(a.tab) + '" type="button">' + inner + '</button>';
    }).join('') + '</div>';
  }
  if (typeof maintOn === 'function' && maintOn()) {
      var ml = maintList();
      if (ml.length) {
        var mm = modOf(maintCfg().mod || (maintCfg().mods && maintCfg().mods[0] && maintCfg().mods[0].mod));
        h += '<div class="sec"><div class="sec-head"><h2>' + esc(maintCfg().label || 'صيانة مستحقة') + '</h2><span class="hint">' + fmtNum(ml.length) + '</span></div><div class="card tight">' +
          ml.slice(0, 8).map(function (r) {
            var fm = r.__field || maintCfg().field;
            var rm = (r.__mod ? modOf(r.__mod) : mm) || mm;
            var dd = daysTo(r[fm]);
            var when = dd < 0 ? ('متأخرة ' + fmtNum(Math.abs(dd)) + ' يوم') : dd === 0 ? 'النهاردة' : ('بعد ' + fmtNum(dd) + ' يوم');
            var ttl = rm && rm.k === (D().record || {}).key ? recTitle(r) : rowTitle(rm, r);
            return '<div class="list-row" data-a="open-rec" data-id="' + attr(r.id) + '" data-mod="' + attr(rm.k) + '"><div class="l-main"><div class="l-title">' + esc(ttl) + '</div><div class="l-sub">' + esc(when) + ' · ' + esc(fullDate(r[fm])) + '</div></div><span class="st ' + (dd < 0 ? 'noshow' : 'booked') + '">صيانة</span></div>';
          }).join('') + '</div></div>';
      }
    }
  if (mods.length === 1) {
    h += viewHomeSingle(mods[0]);
  } else {
    h += '<div class="stat-grid">' + mods.map(function (m) {
      var n = mrecs(m.k).length;
      var open = m.statuses.length ? mrecs(m.k).filter(function (r) { var s = statusOf(m, r); return s && s.tone !== 'done' && s.tone !== 'cancel'; }).length : 0;
      return '<button class="stat stat-btn" data-a="mod" data-id="' + attr(m.k) + '" type="button">' +
        '<div class="k">' + esc(m.label) + '</div><div class="v mono">' + statNum(n) + '</div>' +
        (m.statuses.length ? '<div class="k">' + statNum(open) + ' مفتوح</div>' : '') + '</button>';
    }).join('') + '</div>';
    h += attSectionHTML(attModule());
    var recent = [];
    mods.forEach(function (m) {
      mrecs(m.k).forEach(function (r) { recent.push({ m: m, r: r, d: String(r[m.date] || r.since || '').slice(0, 10) }); });
    });
    recent.sort(function (a, b) { return String(b.d).localeCompare(String(a.d)); });
    h += '<div class="sec"><div class="sec-head"><h2>آخر الحركة</h2></div><div class="card tight">' +
      (recent.length ? recent.slice(0, 8).map(function (x) {
        return '<div class="list-row" data-a="open-rec" data-id="' + attr(x.r.id) + '" data-mod="' + attr(x.m.k) + '"><div class="l-main"><div class="l-title">' + esc(rowTitle(x.m, x.r)) + '</div><div class="l-sub">' + esc(x.m.one) + ' · ' + esc(x.d ? prettyDate(x.d) : '') + '</div></div>' + statusBadge(x.m, x.r) + '</div>';
      }).join('') : '<div class="empty">لسه مفيش حركة</div>') + '</div></div>';
  }
  return h;
}
function viewHomeSingle(m) {
  var d = dayStats(todayISO());
  var h = '<div class="stat-grid">' +
    '<div class="stat"><div class="k">' + esc(D().record.label || m.label) + '</div><div class="v mono">' + statNum(mrecs(m.k).length) + '</div></div>' +
    (hasStock()
      ? '<div class="stat"><div class="k">مبيعات النهاردة</div><div class="v mono">' + statNum(d.sales) + " ج.م" + '</div></div>' +
        '<div class="stat"><div class="k">نواقص</div><div class="v mono">' + statNum(lowList().length) + '</div></div>' +
        '<div class="stat"><div class="k">إجمالي الآجل</div><div class="v mono">' + statNum(debtTotal() + " ج.م") + '</div></div>'
      : '<div class="stat"><div class="k">محصّل النهاردة</div><div class="v mono">' + statNum(d.collected) + " ج.م" + '</div></div>' +
        '<div class="stat"><div class="k">المستحق</div><div class="v mono">' + statNum(debtTotal() + " ج.م") + '</div></div>' +
        (hasAtt() ? '<div class="stat"><div class="k">حضور النهاردة</div><div class="v mono">' + statNum(d.att) + '</div></div>'
                  : '<div class="stat"><div class="k">دفعات الشهر</div><div class="v mono">' + statNum(monthStats(monthOf(todayISO())).payCount) + '</div></div>')) +
    '</div>';
  h += '<div class="btn-row mb8"><button class="btn primary block" data-a="new-rec" data-id="' + attr(m.k) + '" type="button">+ ' + esc(m.one || 'سجل جديد') + '</button>' +
    '<button class="btn soft block" data-a="mod" data-id="' + attr(m.k) + '" type="button">' + esc(m.label) + '</button>' +
    (hasDailyPrice() ? '<button class="btn block" data-a="day-prices" type="button">أسعار النهاردة</button>' : '') + '</div>';
  if (hasShift()) {
    var sh = shiftOpen();
    h += '<div class="sec"><div class="sec-head"><h2>الوردية</h2><span class="hint">' + (sh ? 'مفتوحة' : 'مقفولة') + '</span></div><div class="card">' +
      (sh
        ? '<div class="kv"><span class="k">بدأت</span><span class="v mono">' + esc(fmtTime(String(sh.at).slice(11, 16))) + '</span></div>' +
          '<div class="kv"><span class="k">نقدية البداية</span><span class="v mono">' + money(sh.opening) + '</span></div>' +
          '<div class="kv"><span class="k">كاش متوقع دلوقتي</span><span class="v mono">' + money(shiftExpected()) + '</span></div>' +
          '<div class="btn-row mt12"><button class="btn primary block" data-a="shift-close" type="button">تقفيل الوردية</button></div>'
        : '<div class="hintline">لما تفتح وردية، البرنامج بيحسب الكاش المتوقع ويقارنه بالمعدود وقت التقفيل — والعجز أو الزيادة بتتسجل.</div>' +
          '<div class="btn-row mt12"><button class="btn primary block" data-a="shift-open" type="button">فتح وردية</button></div>') +
      '</div></div>';
  }
  h += attSectionHTML(m);
  if (hasStock()) {
    var low2 = lowList().slice(0, 5), near2 = nearExpList().slice(0, 5);
    h += '<div class="sec"><div class="sec-head"><h2>ناقص</h2><span class="hint">' + arNum(lowList().length) + '</span></div><div class="card tight">' +
      (low2.length ? low2.map(function (r) {
        return '<div class="list-row" data-a="open-rec" data-id="' + attr(r.id) + '" data-mod="' + attr(m.k) + '"><div class="l-main"><div class="l-title">' + esc(recTitle(r)) + '</div><div class="l-sub">' + esc(subOf(r)) + '</div></div><span class="st booked">ناقص</span></div>';
      }).join('') : '<div class="empty">مفيش نواقص</div>') + '</div></div>';
    h += '<div class="sec"><div class="sec-head"><h2>قرب ينتهي</h2><span class="hint">' + arNum(nearExpList().length) + '</span></div><div class="card tight">' +
      (near2.length ? near2.map(function (r) {
        return '<div class="list-row" data-a="open-rec" data-id="' + attr(r.id) + '" data-mod="' + attr(m.k) + '"><div class="l-main"><div class="l-title">' + esc(recTitle(r)) + '</div><div class="l-sub">ينتهي ' + esc(fullDate(r[st().exp])) + '</div></div><span class="st booked">قرب ينتهي</span></div>';
      }).join('') : '<div class="empty">مفيش حاجة قرب تنتهي</div>') + '</div></div>';
  } else if (hasPay()) {
    var due = mrecs(m.k).map(function (r) { return { r: r, t: totals(r) }; }).filter(function (x) { return x.t.due > 0; })
      .sort(function (a, b) { return b.t.due - a.t.due; }).slice(0, 5);
    h += '<div class="sec"><div class="sec-head"><h2>عليهم مستحق</h2><span class="hint">' + recWord(due.length) + '</span></div><div class="card tight">' +
      (due.length ? due.map(function (x) {
        return '<div class="list-row"><div class="l-main" data-a="open-rec" data-id="' + attr(x.r.id) + '" data-mod="' + attr(m.k) + '"><div class="l-title">' + esc(recTitle(x.r)) + '</div><div class="l-sub">' + esc(subOf(x.r)) + '</div></div>' +
          '<span class="st noshow">' + money(x.t.due) + '</span><button class="btn sm" data-a="debt-wa" data-id="' + attr(x.r.id) + '" type="button">واتساب</button></div>';
      }).join('') : '<div class="empty">مفيش حد عليه مستحق</div>') + '</div></div>';
  }
  return h;
}

/* ---------- تاب البيع السريع ----------
   للجزار/السمك/الفراخ: البيع طول اليوم بالكيلو، مش جوه سجل الصنف. */
function viewSell() {
  var m = MODS()[0];
  var q = (UI.sellQ || '').trim().toLowerCase();
  var list = mrecs(m.k).filter(function (r) {
    if (!q) return true;
    var hay = (mtitle(m, r) + ' ' + (r.barcode || '') + ' ' + (r.barcode2 || '')).toLowerCase();
    return hay.indexOf(q) >= 0;
  });
  var h = '';
  if (scaleCfg().enabled) {
    h += '<div class="card mb8"><div class="field" style="margin:0"><label for="sell-scan">باركود الميزان</label>' +
      '<div class="two"><input id="sell-scan" inputmode="numeric" dir="ltr" placeholder="امسح الباركود">' +
      '<button class="btn primary" data-a="sell-scan" type="button">اقرأ</button></div>' +
      '<div id="sell-msg" class="hintline" role="status" aria-live="polite"></div></div></div>';
  }
  h += '<div class="searchbar"><input type="search" id="sq" placeholder="دوّر على صنف أو امسح باركود" value="' + attr(UI.sellQ || '') + '" data-a="sell-q" aria-label="بحث في الأصناف"></div>';
  h += '<div class="card tight">' + (list.length ? list.slice(0, LIST_LIMIT).map(function (r) {
    var dp = dayPriceOf(r.id), price = dp != null ? dp : num(r[m.price || st().price || 'price']);
    return '<div class="list-row" data-a="sell-pick" data-id="' + attr(r.id) + '">' +
      '<div class="l-main"><div class="l-title">' + esc(mtitle(m, r)) + '</div>' +
      '<div class="l-sub">' + money(price) + (dp != null ? ' · سعر النهاردة' : '') + ' · المتاح ' + arNum(num(r[st().qty || 'qty'])) + '</div></div>' +
      '<span class="btn sm primary" aria-hidden="true">بيع</span></div>';
  }).join('') : '<div class="empty">مفيش أصناف مطابقة</div>') + '</div>';
  h += '<div class="btn-row mt8"><button class="btn block" data-a="day-prices" type="button">أسعار النهاردة</button></div>';
  return h;
}

/* ---------- التقارير ---------- */
function viewWeek() {
  var w = weekStats();
  var h = '<div class="sec"><div class="sec-head"><h2>تقرير الأسبوع</h2><span class="hint">' + esc(fullDate(w.start)) + ' → ' + esc(fullDate(w.end)) + '</span></div>';
  h += '<div class="stat-grid">' +
    (hasSales() ? '<div class="stat"><div class="k">مبيعات الأسبوع</div><div class="v mono">' + arNum(w.sales) + " ج.م" + '</div></div>' : '') +
    (hasPay() ? '<div class="stat"><div class="k">محصّل الأسبوع</div><div class="v mono">' + arNum(w.collected) + " ج.م" + '</div></div>' : '') +
    '<div class="stat"><div class="k">عدد العمليات</div><div class="v mono">' + arNum(w.ops) + '<span class="unit">عملية</span></div></div>' +
    '<div class="stat"><div class="k">إجمالي المستحق</div><div class="v mono">' + arNum(w.debt) + " ج.م" + '</div></div>' +
    '<div class="stat"><div class="k">جداد الأسبوع</div><div class="v mono">' + arNum(w.newCount) + ' <span class="unit">' + esc(D().record.one || 'سجل') + '</span></div></div>' +
    '</div>';
  if (w.top.length) {
    h += '<div class="card tight mt8">' + w.top.map(function (x) {
      return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(x.name) + '</div></div><span class="mono">' + arNum(x.qty) + '</span></div>';
    }).join('') + '</div>';
  }
  h += '<div class="btn-row mt12"><button class="btn primary block" data-a="week-wa" type="button">تقرير الأسبوع على واتساب</button>' +
    '<button class="btn block" data-a="day-wa" type="button">تقرير النهاردة على واتساب</button></div>';
  h += '<div class="hintline mt8">التقرير بيتحسب على جهازك من غير نت. الواتساب بس هو اللي محتاج نت عشان يفتح.</div></div>';
  return h;
}
function viewReports() {
  var m = UI.month || monthOf(todayISO()), s = monthStats(m);
  var h = '<div class="sec"><div class="sec-head"><h2>التقارير</h2><span class="hint">' + esc(monthLabel(m)) + '</span></div>' +
    '<div class="btn-row"><button class="btn sm" data-a="month-prev" type="button">الشهر السابق</button>' +
    '<button class="btn sm" data-a="month-next" type="button">الشهر التالي</button>' +
    '<button class="btn sm soft" data-a="print-report" type="button">طباعة</button></div>' +
    '<div class="btn-row mt8"><button class="btn sm soft" data-a="export-xlsx" type="button">تصدير Excel</button>' +
    '<button class="btn sm soft" data-a="export-pdf" type="button">تصدير PDF</button></div></div>';
  h += viewWeek();
  h += '<div class="stat-grid">' +
    (hasSales()
      ? '<div class="stat"><div class="k">المبيعات</div><div class="v mono">' + arNum(s.sales) + " ج.م" + '</div></div>' +
        '<div class="stat"><div class="k">عدد الفواتير</div><div class="v mono">' + arNum(s.salesCount) + '</div></div>' +
        '<div class="stat"><div class="k">الربح التقديري</div><div class="v mono">' + arNum(s.profit) + " ج.م" + '</div></div>'
      : '<div class="stat"><div class="k">المحصّل</div><div class="v mono">' + arNum(s.collected) + " ج.م" + '</div></div>' +
        '<div class="stat"><div class="k">عدد الدفعات</div><div class="v mono">' + arNum(s.payCount) + '</div></div>') +
    '<div class="stat"><div class="k">إجمالي المستحق</div><div class="v mono">' + arNum(s.debt) + " ج.م" + '</div></div></div>';
  if (s.top.length) {
    h += '<div class="sec"><div class="sec-head"><h2>أكتر مبيعات</h2></div><div class="card tight">' + s.top.map(function (x) {
      return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(x.name) + '</div></div><span class="mono">' + arNum(x.qty) + '</span></div>';
    }).join('') + '</div></div>';
  }
  if (s.topPay.length) {
    h += '<div class="sec"><div class="sec-head"><h2>أكبر دفعات</h2></div><div class="card tight">' + s.topPay.map(function (x) {
      return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(x.name) + '</div></div><span class="mono">' + money(x.amount) + '</span></div>';
    }).join('') + '</div></div>';
  }
  h += '<div class="sec"><div class="sec-head"><h2>نظرة عامة</h2></div><div class="card">' +
    '<div class="kv"><span class="k">' + esc(D().record.label) + '</span><span class="v mono">' + arNum(mrecs(D().record.key).length) + '</span></div>' +
    (hasStock() ? '<div class="kv"><span class="k">قيمة المخزون (شراء)</span><span class="v mono">' + money(stockValue()) + '</span></div>' +
      '<div class="kv"><span class="k">أصناف ناقصة</span><span class="v mono">' + arNum(lowList().length) + '</span></div>' +
      '<div class="kv"><span class="k">قرب تنتهي</span><span class="v mono">' + arNum(nearExpList().length) + '</span></div>' : '') +
    '<div class="kv"><span class="k">إجمالي المستحق</span><span class="v mono">' + money(debtTotal()) + '</span></div></div></div>';
  return h;
}

/* ---------- المزيد ---------- */
function viewMore() {
  var s = DB.settings || {};
  var h = licCard();
  h += '<div class="sec"><div class="sec-head"><h2>بيانات ' + esc(D().name) + '</h2></div><div class="card">' +
    '<div class="kv"><span class="k">الاسم</span><span class="v">' + esc(s.name || D().name) + '</span></div>' +
    '<div class="kv"><span class="k">الموبايل</span><span class="v mono">' + esc(s.phone || '—') + '</span></div>' +
    '<div class="kv"><span class="k">العنوان</span><span class="v">' + esc(s.address || '—') + '</span></div>' +
    '<div class="btn-row mt12"><button class="btn block" data-a="edit-shop" type="button">تعديل البيانات</button></div></div></div>';
  if (MODS().length > 1) {
    h += '<div class="sec"><div class="sec-head"><h2>أقسام الشغل</h2></div><div class="card tight">' + MODS().map(function (m) {
      return '<div class="list-row" data-a="mod" data-id="' + attr(m.k) + '"><div class="l-main"><div class="l-title">' + esc(m.label) + '</div><div class="l-sub">' + arNum(mrecs(m.k).length) + ' ' + esc(m.one) + '</div></div><span class="mono">›</span></div>';
    }).join('') + '</div></div>';
    h += '<div class="sec"><div class="btn-row"><button class="btn block" data-a="tab" data-tab="reports" type="button">التقارير والتصدير</button></div>' +
      '<div class="btn-row"><button class="btn block" data-a="tab" data-tab="campaigns" type="button">الحملات والواتساب</button></div></div>';
  }
  if (hasShift()) {
    var hist = (DB.shifts || []).slice(-5).reverse();
    h += '<div class="sec"><div class="sec-head"><h2>الورديات والخزينة</h2><span class="hint">' + arNum((DB.shifts || []).length) + '</span></div><div class="card">' +
      (shiftOpen()
        ? '<div class="kv"><span class="k">الوردية الحالية</span><span class="v mono">' + money(shiftExpected()) + '</span></div><div class="btn-row mt12"><button class="btn primary block" data-a="shift-close" type="button">تقفيل الوردية</button></div>'
        : '<div class="btn-row"><button class="btn primary block" data-a="shift-open" type="button">فتح وردية</button></div>') +
      (hist.length ? '<div class="card tight mt12">' + hist.map(function (x) {
        var diff = num(x.counted) - num(x.expected);
        return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(fullDate(x.date)) + '</div><div class="l-sub">متوقع ' + money(x.expected) + ' · معدود ' + money(x.counted) + '</div></div>' +
          '<span class="st ' + (diff === 0 ? 'done' : 'noshow') + '">' + (diff === 0 ? 'مطابق' : money(diff)) + '</span></div>';
      }).join('') + '</div>' : '') +
      '<div class="hintline mt8">المتوقع = نقدية البداية + الكاش اللي اتقبض في الوردية. الفرق بيتسجل، ومش بيتصلح لوحده.</div></div></div>';
  }
  h += '<div class="sec"><div class="sec-head"><h2>الحماية والنسخ</h2></div><div class="card">' +
    '<div class="kv"><span class="k">قفل الشاشة</span><span class="v">' + ((DB.meta || {}).pin ? 'شغال' : 'متوقف') + '</span></div>' +
    '<div class="kv"><span class="k">آخر حفظ</span><span class="v mono">' + esc(lastSavedText()) + '</span></div>' +
    '<div class="kv"><span class="k">عن التطبيق</span><span class="v mono" style="font-size:11.5px;direction:ltr">' + esc(appVersionLine()) + '</span></div>' +
    (typeof bookOn === 'function' && bookOn() ? '<div class="btn-row mt12"><button class="btn primary block" data-a="book-open" type="button">حجز أونلاين + كود QR</button></div>' : '') +
    '<div class="btn-row mt12"><button class="btn block" data-a="theme-open" type="button">شكل التطبيق (لون وشعار ووضع ليلي)</button></div>' +
    '<div class="btn-row mt8"><button class="btn block" data-a="bill-settings" type="button">إعدادات الفاتورة (ضريبة وخصم وترقيم)</button></div>' +
    '<div class="btn-row mt8"><button class="btn block" data-a="pin-set" type="button">' + ((DB.meta || {}).pin ? 'تغيير الرقم السري' : 'تشغيل قفل الشاشة') + '</button></div>' +
    '<div class="btn-row"><button class="btn block" data-a="backup" type="button">تنزيل نسخة احتياطية</button>' +
    '<button class="btn block" data-a="restore" type="button">استرجاع نسخة</button></div>' +
    '<div class="hintline mt8">النسخة ملف على جهازك — خزّنها في مكان آمن. مفيش مزامنة بين الأجهزة.</div></div></div>';
  h += '<div class="sec"><div class="sec-head"><h2>تصدير</h2></div><div class="card">' +
    '<div class="btn-row"><button class="btn block" data-a="export-xlsx" type="button">كل البيانات Excel</button>' +
    '<button class="btn block" data-a="export-pdf" type="button">تقرير PDF</button></div>' +
    '<div class="btn-row"><button class="btn block" data-a="export-csv" type="button">CSV للعملاء</button></div>' +
    '<div class="hintline mt8">Excel بيفتح في إكسل وGoogle Sheets. PDF تقرير جاهز للطباعة أو الإرسال.</div></div></div>';
  h += '<div class="sec"><div class="sec-head"><h2>البيانات</h2></div><div class="card">' +
    '<div class="kv"><span class="k">' + esc(D().record.label) + '</span><span class="v mono">' + arNum(recs().length) + '</span></div>' +
    '<div class="kv"><span class="k">دفعات</span><span class="v mono">' + arNum(DB.payments.length) + '</span></div>' +
    (hasSales() ? '<div class="kv"><span class="k">مبيعات</span><span class="v mono">' + arNum(DB.sales.length) + '</span></div>' : '') +
    '<div class="btn-row mt12"><button class="btn block danger" data-a="wipe" type="button">ابدأ من الأول (مسح كل البيانات)</button></div></div></div>';
  h += '<div class="hintline center">' + esc(D().name) + ' · نسخة ' + arNum(APP_VER) + (BUILD_ID ? ' · بناء ' + esc(BUILD_ID) : '') + ' · البيانات على جهازك</div>';
  return h;
}
function lastSavedText() {
  var at = (DB.meta || {}).savedAt;
  if (!at) return '—';
  var d = new Date(at);
  if (isNaN(d.getTime())) return '—';
  return fmtTime(pad(d.getHours()) + ':' + pad(d.getMinutes())) + ' · ' + prettyDate(todayISO(d));
}

/* ---------- الرسم ---------- */
var _lastScroll = 0;
function render(keep) {
  if (UI.locked) return;
  var s = DB.settings || {};
  if (!keep) _lastScroll = window.scrollY;
  if (UI.rec) {
    var cm = UI.mod ? modOf(UI.mod) : MODS()[0];
    var rr = mrec(cm.k, UI.rec);
    $('#topbar').innerHTML = '<div class="row-between"><div><h1>' + esc(rowTitle(cm, rr)) + '</h1><div class="sub">' + esc(rowSub(cm, rr)) + '</div></div>' +
      '<div class="row-gap"><button class="back" data-a="search-open" type="button" aria-label="بحث">' + SVG_ICON.search + '</button>' +
      (typeof bellHTML === 'function' ? bellHTML() : '') +
      '<button class="back" data-a="back" type="button" aria-label="رجوع">‹</button></div></div>';
  } else {
    var d = new Date();
    var _lg = (typeof themeCfg === 'function' ? themeCfg().logo : '');
    $('#topbar').innerHTML = '<div class="row-between"><div>' + (_lg ? '<img class="brand-logo" src="' + attr(_lg) + '" alt="">' : '') + '<h1>' + esc(s.name || D().name) + '</h1>' +
      '<div class="sub">' + esc(s.address || D().sub || '') + '</div></div><div class="row-gap"><button class="back" data-a="search-open" type="button" aria-label="بحث">' + SVG_ICON.search + '</button>' + (typeof bellHTML === 'function' ? bellHTML() : '') + '<div class="pill">' + esc(DAYS[d.getDay()]) + ' ' + arNum(d.getDate()) + ' ' + MONTHS[d.getMonth()] + '</div></div>';
  }
  /* التاب بار بيتبني من الموديولات */
  var tabs = tabDefs(), cur = UI.rec ? '' : (UI.tab.indexOf('mod:') === 0 ? UI.tab : UI.tab);
  var tb = $('#tabbar');
  if (tb) {
    tb.innerHTML = tabs.map(function (t) {
      var on = !UI.rec && t.k === cur;
      return '<button class="tab' + (on ? ' on' : '') + '" data-a="tab" data-tab="' + attr(t.k) + '" type="button"' + (on ? ' aria-current="page"' : '') + '>' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + t.icon + '"/></svg><span>' + esc(t.label) + '</span></button>';
    }).join('') + '<a class="nd-credit" href="' + attr(creditHref()) + '" target="_blank" rel="noopener">من نكست ديجيتال</a>';
  }
  var v = $('#view');
  if (UI.rec) { v.innerHTML = viewModRec(cm, UI.rec); return; }
  if (UI.tab === 'home') v.innerHTML = viewHome();
  else if (UI.tab === 'sell') v.innerHTML = viewSell();
  else if (UI.tab.indexOf('mod:') === 0) v.innerHTML = viewModList(modOf(UI.tab.slice(4)));
  else if (UI.tab === 'risk' && typeof viewRisk === 'function') v.innerHTML = viewRisk();
  else if (UI.tab === 'campaigns') v.innerHTML = viewCampaigns();
  else if (UI.tab === 'reports') v.innerHTML = viewReports();
  else v.innerHTML = viewMore();
  if (!keep) window.scrollTo(0, 0);
}

/* سطر الإصدار — للمطور والدعم بس، مش على وش التطبيق */
function appVersionLine() {
  var b = (typeof window !== 'undefined' && window.ND_BUILD) ? String(window.ND_BUILD) : '';
  var v = (typeof APP_VER !== 'undefined') ? APP_VER : '';
  return 'الإصدار ' + (typeof APP_REL !== 'undefined' ? APP_REL : '3.6') + (v ? ' · محرّك ' + v : '') + (b ? ' · بناء ' + b : '');
}
