/* ===== باك «بيع بمخزون» — ميزات محسوبة تشتغل في أي تطبيق فيه أصناف =====
   بتحتاج بس: qty · min · cost · price · exp (اختياري) في موديول المخزون.
   مفيش أي بيانات جديدة بتتطلب من العميل. */
(function () {
  function packStockMod() {
    /* اختيار موديول المخزون وقت التشغيل: أكتر موديول فيه سجلات عندها كمية فعلية.
       السجل الرئيسي (الأصناف) بيتحسب كمان لأنه مش جوه MODS. */
    var qk = (st() || {}).qty || 'qty';
    var cands = [];
    var main = (typeof D === 'function') ? (D().record || {}) : {};
    if (main.key) cands.push({ k: main.key, t: main.t || '', label: main.label || '', one: main.one || '', title: main.title || 'name', fields: main.fields || [] });
    if (typeof MODS === 'function') MODS().forEach(function (m) { if (!main.key || m.k !== main.key) cands.push(m); });
    var best = null, bestScore = 0;
    cands.forEach(function (m) {
      var list = mrecs(m.k);
      var score = 0;
      for (var i = 0; i < list.length && i < 200; i++) {
        var v = list[i][qk];
        if (v !== undefined && v !== null && String(v).trim() !== '' && !isNaN(Number(v))) score++;
      }
      if (score > bestScore) { bestScore = score; best = m; }
    });
    return best;
  }
  function packQty(r) { var k = (st() || {}).qty || 'qty'; return num(r[k]); }
  function packCost(r) { var k = (st() || {}).cost || 'cost'; return num(r[k]); }
  function packPrice(r) { var k = (st() || {}).price || 'price'; return num(r[k]); }
  function packMin(r) { var k = (st() || {}).min || 'min'; return num(r[k]); }

  /* ملخص المخزون: قيمة بالتكلفة · مخزون زايد · خسارة صلاحية متوقعة · متوسط الهامش */
  function stockPackStats() {
    var m = packStockMod();
    var list = m ? mrecs(m.k) : [];
    var value = 0, overCount = 0, overValue = 0, expLoss = 0, margSum = 0, margN = 0;
    list.forEach(function (r) {
      var q = packQty(r), c = packCost(r), p = packPrice(r), mn = packMin(r);
      value += q * c;
      if (mn > 0 && q > mn * 3) { overCount++; overValue += (q - mn) * c; }
      var d = (typeof expOf === 'function') ? expOf(r) : null;
      if (d !== null && d >= 0 && d <= 60) expLoss += q * c;
      if (p > 0 && c > 0) { margSum += (p - c) / p; margN++; }
    });
    return {
      count: list.length,
      value: Math.round(value),
      overCount: overCount,
      overValue: Math.round(overValue),
      expLoss: Math.round(expLoss),
      avgMargin: margN ? Math.round((margSum / margN) * 100) : 0
    };
  }

  /* كارت الصنف: هامش الربح + مخزون زايد + خسارة الصلاحية */
  function stockPackCard(r) {
    var c = packCost(r), p = packPrice(r), q = packQty(r), mn = packMin(r);
    if (!(p > 0) && !(c > 0) && !(q > 0)) return '';
    var marg = (p > 0 && c > 0) ? Math.round(((p - c) / p) * 100) : null;
    var bits = [];
    if (marg !== null) bits.push('هامش الربح ' + (typeof arNum === 'function' ? arNum(marg) : marg) + '%');
    if (c > 0 && q > 0) bits.push('رأس المال ' + money(q * c));
    var d = (typeof expOf === 'function') ? expOf(r) : null;
    if (d !== null && d >= 0 && d <= 60 && q > 0) bits.push('خسارة متوقعة ' + money(q * c));
    if (!bits.length) return '';
    var warn = '';
    if (mn > 0 && q > mn * 3) warn = 'المخزون ' + arNum(q) + ' والحد الأدنى ' + arNum(mn) + ' — فلوس واقفة في الصنف ده';
    else if (d !== null && d < 0 && q > 0) warn = 'الصنف منتهي ومعاه ' + arNum(q) + ' في المخزن — اشطبه';
    return '<div class="sec"><div class="sec-head"><h2>حساب الصنف</h2></div><div class="card tight">' +
      '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(bits.join(' · ')) + '</div>' +
      (warn ? '<div class="l-sub">' + esc(warn) + '</div>' : '') + '</div></div></div></div>';
  }

  /* مؤشرات على الرئيسية */
  function domainIndicatorsExtra() {
    var s = stockPackStats();
    var out = [];
    /* الفلوس مش العدد: الكارت عنوانه فلوس فلازم رقم فلوس، والعدد بيتكتب في الوصف */
    if (s.overCount) out.push({ t: 'فلوس واقفة في المخزون (' + arNum(s.overCount) + ' صنف)', n: money(Math.round(s.overValue || 0)), mod: (packStockMod() || {}).k, tone: 'booked' });
    /* الصياغة بيع مش محاسبة: «قربت تنتهي — راجعها» بدل «خسارة متوقعة» */
    if (s.expLoss > 0) out.push({ t: 'بضاعة قربت تنتهي — راجعها', n: money(Math.round(s.expLoss)), mod: (packStockMod() || {}).k, tone: 'booked' });
    return out;
  }

  /* كارت في شاشة الصنف */
  function domainRecExtra(m, r) {
    var pm = packStockMod();
    if (!pm || m.k !== pm.k) return '';
    return stockPackCard(r);
  }

  if (typeof window !== 'undefined') {
    window.stockPackStats = stockPackStats;
    window.stockPackCard = stockPackCard;
    window.ND_PACKS = window.ND_PACKS || [];
    window.ND_PACKS.push({ indicators: domainIndicatorsExtra, rec: domainRecExtra });
  }
})();
