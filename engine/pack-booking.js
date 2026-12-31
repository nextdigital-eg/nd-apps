/* ===== باك «مواعيد وحجز» — ميزات محسوبة لأي تطبيق فيه موديول مواعيد ===== */
(function () {
  function apptMods() {
    if (typeof MODS !== 'function') return [];
    return MODS().filter(function (m) { return m.t === 'appt' || m.t === 'sched'; });
  }
  function dkey(m) { return m.date || 'date'; }
  function tkey(m) { return m.time ? m.time : 'time'; }
  function stTone(m, r) {
    try {
      var s = (typeof statusOf === 'function') ? statusOf(m, r) : null;
      return s ? (s.tone || '') : '';
    } catch (e) { return ''; }
  }
  function isDead(m, r) { var t = stTone(m, r); return t === 'noshow' || t === 'cancel'; }

  /* تعارض: نفس اليوم ونفس الوقت وأكتر من ميعاد شغال */
  function apptConflicts() {
    var out = [];
    apptMods().forEach(function (m) {
      var dk = dkey(m), tk = tkey(m), map = {};
      mrecs(m.k).forEach(function (r) {
        if (isDead(m, r)) return;
        var d = String(r[dk] || '').slice(0, 10), t = String(r[tk] || '').slice(0, 5);
        if (!d || !t) return;
        var k = d + ' ' + t;
        (map[k] = map[k] || { date: d, time: t, mod: m.k, items: [] }).items.push(r);
      });
      Object.keys(map).forEach(function (k) { if (map[k].items.length > 1) out.push(map[k]); });
    });
    return out.sort(function (a, b) { return (a.date + a.time).localeCompare(b.date + b.time); });
  }

  /* نسبة اللي مبيجيش في آخر N يوم */
  function noShowRate(days) {
    var cut = shiftISO(todayISO(), -(days || 30));
    var total = 0, missed = 0;
    apptMods().forEach(function (m) {
      var dk = dkey(m);
      mrecs(m.k).forEach(function (r) {
        var d = String(r[dk] || '').slice(0, 10);
        if (!d || d < cut || d > todayISO()) return;
        total++;
        if (isDead(m, r)) missed++;
      });
    });
    return { total: total, missed: missed, pct: total ? Math.round((missed / total) * 100) : 0 };
  }

  /* أقرب فتحة النهاردة: المواعيد الشغالة من دلوقتي لآخر اليوم */
  function todayLeft() {
    var t = new Date();
    var hm = ('0' + t.getHours()).slice(-2) + ':' + ('0' + t.getMinutes()).slice(-2);
    var n = 0;
    apptMods().forEach(function (m) {
      var dk = dkey(m), tk = tkey(m);
      mrecs(m.k).forEach(function (r) {
        if (String(r[dk] || '').slice(0, 10) !== todayISO()) return;
        if (isDead(m, r)) return;
        if (String(r[tk] || '').slice(0, 5) >= hm) n++;
      });
    });
    return n;
  }

/* اشتراكات بتنتهي: لأي تطبيق عنده تاريخ انتهاء في السجل الرئيسي (جيم مثلاً) */
  function subsEnding() {
    var m = (typeof D === 'function') ? (D().record || {}) : {};
    var f = (m.fields || []).filter(function (x) { return /^(end|expiry|renewal|until|endDate|expiryDate)$/.test(x.k); })[0];
    if (!f || !m.key) return null;
    var soon = 0, done = 0;
    mrecs(m.key).forEach(function (r) {
      var d = daysTo(r[f.k]);
      if (d === null) return;
      if (d < 0) done++; else if (d <= 7) soon++;
    });
    return { soon: soon, done: done, key: m.key };
  }

  function domainIndicatorsExtra() {
    var out = [];
    var c = apptConflicts();
    if (c.length) out.push({ t: 'مواعيد متعارضة', n: c.length, mod: c[0].mod, tone: 'noshow' });
    var ns = noShowRate(30);
    if (ns.total >= 5 && ns.pct >= 15) out.push({ t: 'نسبة اللي مبيجيش (٣٠ يوم)', n: ns.pct + '%', mod: (apptMods()[0] || {}).k, tone: 'booked' });
    var se = subsEnding();
    if (se && se.soon) out.push({ t: 'اشتراكات بتنتهي (٧ أيام)', n: se.soon, mod: se.key, tone: 'booked' });
    if (se && se.done) out.push({ t: 'اشتراكات خلصت', n: se.done, mod: se.key, tone: 'noshow' });
    var left = todayLeft();
    if (left) out.push({ t: 'مواعيد فاضلة النهاردة', n: left, mod: (apptMods()[0] || {}).k, tone: 'active' });
    return out;
  }

  function domainRecExtra(m, r) {
    if (!m || (m.t !== 'appt' && m.t !== 'sched')) return '';
    var dk = dkey(m), tk = tkey(m);
    var d = String(r[dk] || '').slice(0, 10), t = String(r[tk] || '').slice(0, 5);
    if (!d || !t) return '';
    var others = mrecs(m.k).filter(function (x) {
      return x.id !== r.id && String(x[dk] || '').slice(0, 10) === d && String(x[tk] || '').slice(0, 5) === t && !isDead(m, x);
    });
    if (!others.length) return '';
    return '<div class="sec"><div class="sec-head"><h2>تعارض في الميعاد</h2><span class="hint">' + arNum(others.length) + '</span></div>' +
      '<div class="card tight">' + others.map(function (x) {
        return '<div class="list-row" data-a="open-rec" data-id="' + attr(x.id) + '" data-mod="' + attr(m.k) + '">' +
          '<div class="l-main"><div class="l-title">' + esc(typeof rowTitle === 'function' ? rowTitle(m, x) : (x[m.title] || '')) + '</div>' +
          '<div class="l-sub">نفس الميعاد ' + esc(t) + ' · ' + esc(d) + '</div></div><span class="st noshow">تعارض</span></div>';
      }).join('') + '</div></div>';
  }

  if (typeof window !== 'undefined') {
    window.apptConflicts = apptConflicts;
    window.noShowRate = noShowRate;
    window.ND_PACKS = window.ND_PACKS || [];
    window.ND_PACKS.push({ indicators: domainIndicatorsExtra, rec: domainRecExtra });
  }
})();
