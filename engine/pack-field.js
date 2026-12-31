/* ===== باك «خدمات ميدانية» — شغل النهاردة · متأخر · متوسط الطلب ===== */
(function () {
  function main() { return (D().record || {}); }
  function dateKey(m) { return m.date || (m.fields || []).filter(function (f) { return f.type === 'date'; }).map(function (f) { return f.k; })[0] || 'date'; }
  function tone(m, r) { try { var s = (typeof statusOf === 'function') ? statusOf(m, r) : null; return s ? (s.tone || '') : ''; } catch (e) { return ''; } }
  function openRec(m, r) { var t = tone(m, r); return t !== 'done' && t !== 'cancel'; }
  function priceOf(m, r) {
    var f = (m.fields || []).filter(function (x) { return x.money || /price|total|amount|fee/.test(x.k); })[0];
    return f ? num(r[f.k]) : num(r.price || r.total || r.amount || r.fee);
  }
  function rows() { var m = main(); return m.key ? mrecs(m.key).map(function (r) { return { m: m, r: r }; }) : []; }

  function todayJobs() {
    var out = [];
    rows().forEach(function (x) {
      var dk = dateKey(x.m);
      if (String(x.r[dk] || '').slice(0, 10) !== todayISO()) return;
      if (!openRec(x.m, x.r)) return;
      out.push(x);
    });
    return out;
  }
  function lateJobsList() {
    var out = [];
    rows().forEach(function (x) {
      var dk = dateKey(x.m);
      var d = String(x.r[dk] || '').slice(0, 10);
      if (!d || d >= todayISO()) return;
      if (!openRec(x.m, x.r)) return;
      out.push({ x: x, days: Math.abs(daysTo(d)) });
    });
    return out.sort(function (a, b) { return b.days - a.days; });
  }
  function avgTicket() {
    var v = rows().filter(function (x) { return priceOf(x.m, x.r) > 0; });
    if (!v.length) return null;
    return Math.round(v.reduce(function (a, x) { return a + priceOf(x.m, x.r); }, 0) / v.length);
  }

  function domainIndicatorsExtra() {
    var out = [];
    var t = todayJobs().length, l = lateJobsList().length;
    if (t) out.push({ t: 'شغل النهاردة', n: t, mod: main().key, tone: 'active' });
    if (l) out.push({ t: 'شغل متأخر', n: l, mod: main().key, tone: 'noshow' });
    var a = avgTicket();
    if (a) out.push({ t: 'متوسط الطلب', n: money(a), mod: main().key, tone: 'booked' });
    return out;
  }

  function domainRecExtra(m, r) {
    if (!m || m.k !== main().key) return '';
    var dk = dateKey(m), d = String(r[dk] || '').slice(0, 10);
    if (!d) return '';
    var dd = daysTo(d), bits = [], tone2 = 'active';
    if (!openRec(m, r)) { bits.push('خلص'); tone2 = 'active'; }
    else if (dd < 0) { bits.push('متأخر ' + arNum(Math.abs(dd)) + ' يوم'); tone2 = 'noshow'; }
    else if (dd === 0) { bits.push('النهاردة'); tone2 = 'booked'; }
    else { bits.push('بعد ' + arNum(dd) + ' يوم'); }
    var a = avgTicket(), p = priceOf(m, r);
    if (p > 0 && a) bits.push(p >= a ? ('أعلى من المتوسط بـ ' + money(p - a)) : ('أقل من المتوسط بـ ' + money(a - p)));
    return '<div class="sec"><div class="sec-head"><h2>حساب الطلب</h2></div><div class="card tight">' +
      '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(bits.join(' · ')) + '</div>' +
      '<div class="l-sub">' + esc(fullDate(d)) + '</div></div><span class="st ' + tone2 + '">' + (dd < 0 && openRec(m, r) ? 'متأخر' : 'في الموعد') + '</span></div></div></div>';
  }

  if (typeof window !== 'undefined') {
    window.fieldToday = todayJobs;
    window.fieldLate = lateJobsList;
    window.ND_PACKS = window.ND_PACKS || [];
    window.ND_PACKS.push({ indicators: domainIndicatorsExtra, rec: domainRecExtra });
  }
})();
