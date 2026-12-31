/* ===== باك «أوامر شغل وورش» — ميزات محسوبة لأي تطبيق فيه أوامر شغل ===== */
(function () {
  function jobMods() {
    var out = [];
    var main = (typeof D === 'function') ? (D().record || {}) : {};
    var mods = (typeof MODS === 'function') ? MODS() : [];
    /* موديول MODS هو اللي فيه الحقول والستاتسات — بنقدّمه على السجل الرئيسي */
    mods.forEach(function (m) { if (m.t === 'job') out.push(m); });
    if (main.key && main.t === 'job' && !out.some(function (m) { return m.k === main.key; })) out.push(main);
    return out;
  }
  function dueKey(m) {
    var fs = m.fields || [];
    var f = fs.filter(function (x) { return /^(promised|due|deliverBy|dueDate|deliveryDate)$/.test(x.k); })[0];
    return f ? f.k : (m.promised ? 'promised' : 'due');
  }
  function inKey(m) {
    var fs = m.fields || [];
    var f = fs.filter(function (x) { return /^(dateIn|received|intake|date)$/.test(x.k); })[0];
    return f ? f.k : (m.date || 'dateIn');
  }
  function tone(m, r) {
    try { var s = (typeof statusOf === 'function') ? statusOf(m, r) : null; return s ? (s.tone || '') : ''; } catch (e) { return ''; }
  }
  function openJob(m, r) { var t = tone(m, r); return t !== 'done' && t !== 'cancel'; }

  function lateJobs() {
    var out = [];
    jobMods().forEach(function (m) {
      var dk = dueKey(m);
      mrecs(m.k).forEach(function (r) {
        if (!openJob(m, r)) return;
        var d = (typeof daysTo === 'function') ? daysTo(r[dk]) : null;
        if (d !== null && d < 0) out.push({ mod: m.k, rec: r, days: Math.abs(d), due: String(r[dk]).slice(0, 10) });
      });
    });
    return out.sort(function (a, b) { return b.days - a.days; });
  }

  function waitingParts() {
    var out = [];
    jobMods().forEach(function (m) {
      var ik = inKey(m);
      mrecs(m.k).forEach(function (r) {
        if (!openJob(m, r)) return;
        var t = tone(m, r);
        var label = '';
        try { var s = statusOf(m, r); label = s ? (s.label || '') : ''; } catch (e) { }
        if (t !== 'hold' && !/قطع/.test(label)) return;
        var d = (typeof daysTo === 'function') ? daysTo(r[ik]) : null;
        out.push({ mod: m.k, rec: r, days: d === null ? null : Math.abs(d), status: label });
      });
    });
    return out.sort(function (a, b) { return (b.days || 0) - (a.days || 0); });
  }

  /* متوسط زمن التسليم: من تاريخ الاستلام لتاريخ البيع/التسليم لآخر ٣٠ يوم */
  function avgCycleDays() {
    var cut = shiftISO(todayISO(), -30);
    var sum = 0, n = 0;
    jobMods().forEach(function (m) {
      var ik = inKey(m);
      mrecs(m.k).forEach(function (r) {
        if (tone(m, r) !== 'done') return;
        var start = String(r[ik] || '').slice(0, 10);
        if (!start || start < cut) return;
        var done = String(r.deliveredAt || r.delivered || r.closedAt || '').slice(0, 10);
        if (!done) {
          var sale = (DB.sales || []).filter(function (s) { return s.recId === r.id; })[0];
          done = sale ? String(sale.date || '').slice(0, 10) : '';
        }
        if (!done) return;
        var d = (new Date(done + 'T00:00:00') - new Date(start + 'T00:00:00')) / 86400000;
        if (d >= 0 && d < 120) { sum += d; n++; }
      });
    });
    return n ? Math.round(sum / n) : null;
  }

  function domainIndicatorsExtra() {
    var out = [];
    var late = lateJobs();
    if (late.length) out.push({ t: 'أوامر متأخرة عن التسليم', n: late.length, mod: late[0].mod, tone: 'noshow' });
    var wp = waitingParts();
    if (wp.length) out.push({ t: 'أوامر مستنية قطع', n: wp.length, mod: wp[0].mod, tone: 'booked' });
    var avg = avgCycleDays();
    if (avg !== null && avg > 0) out.push({ t: 'متوسط التسليم (يوم)', n: avg, mod: (jobMods()[0] || {}).k, tone: 'active' });
    return out;
  }

  function domainRecExtra(m, r) {
    if (!m || m.t !== 'job') return '';
    var dk = dueKey(m), ik = inKey(m);
    var d = (typeof daysTo === 'function') ? daysTo(r[dk]) : null;
    var bits = [], tone2 = 'active';
    if (d !== null && openJob(m, r)) {
      if (d < 0) { bits.push('متأخر ' + arNum(Math.abs(d)) + ' يوم عن موعد التسليم'); tone2 = 'noshow'; }
      else if (d === 0) { bits.push('التسليم النهاردة'); tone2 = 'booked'; }
      else { bits.push('باقي ' + arNum(d) + ' يوم للتسليم'); tone2 = 'active'; }
    }
    var price = num(r[m.price] || r.price);
    var partsCost = 0;
    var arr = Array.isArray(r.parts) ? r.parts : (Array.isArray(r.items) ? r.items : []);
    if (arr.length) partsCost = arr.reduce(function (s, x) { return s + num(x.price) * num(x.qty); }, 0);
    if (partsCost > 0 && price > 0) bits.push('القطع ' + money(partsCost) + ' من ' + money(price) + ' (' + arNum(Math.round((partsCost / price) * 100)) + '%)');
    if (!bits.length) return '';
    return '<div class="sec"><div class="sec-head"><h2>حساب الأمر</h2></div><div class="card tight">' +
      '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(bits.join(' · ')) + '</div>' +
      '<div class="l-sub">استلام ' + esc(fullDate(String(r[ik] || '').slice(0, 10))) + ' · تسليم ' + esc(fullDate(String(r[dk] || '').slice(0, 10))) + '</div></div>' +
      '<span class="st ' + tone2 + '">' + (d !== null && d < 0 && openJob(m, r) ? 'متأخر' : 'في الموعد') + '</span></div></div></div>';
  }

  if (typeof window !== 'undefined') {
    window.lateJobs = lateJobs;
    window.waitingParts = waitingParts;
    window.avgCycleDays = avgCycleDays;
    window.ND_PACKS = window.ND_PACKS || [];
    window.ND_PACKS.push({ indicators: domainIndicatorsExtra, rec: domainRecExtra });
  }
})();
