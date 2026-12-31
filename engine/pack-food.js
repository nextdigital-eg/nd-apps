/* ===== باك «طعام» — متوسط الفاتورة · أقوى يوم · وقت الذروة ===== */
(function () {
  function sales() { return (DB.sales || []).filter(function (s) { return num(s.total) > 0; }); }
  var DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

  function avgTicket() {
    var v = sales();
    if (!v.length) return null;
    return Math.round(v.reduce(function (a, s) { return a + num(s.total); }, 0) / v.length);
  }
  function bestWeekday() {
    var v = sales();
    if (v.length < 5) return null;
    var sum = {}, cnt = {};
    v.forEach(function (s) {
      var d = new Date(String(s.date || s.at || '').slice(0, 10) + 'T00:00:00');
      if (isNaN(d.getTime())) return;
      var k = d.getDay();
      sum[k] = (sum[k] || 0) + num(s.total); cnt[k] = (cnt[k] || 0) + 1;
    });
    var best = null, bestAvg = 0;
    Object.keys(sum).forEach(function (k) {
      var a = sum[k] / cnt[k];
      if (a > bestAvg) { bestAvg = a; best = Number(k); }
    });
    return best === null ? null : { day: DAYS[best], avg: Math.round(bestAvg) };
  }
  function peakHour() {
    var v = sales(), h = {};
    v.forEach(function (s) {
      var t = String(s.at || '');
      var m = t.match(/T(\d{2}):/);
      if (m) h[m[1]] = (h[m[1]] || 0) + 1;
    });
    var best = null, n = 0;
    Object.keys(h).forEach(function (k) { if (h[k] > n) { n = h[k]; best = k; } });
    return best === null ? null : { hour: Number(best), n: n };
  }
  function fmtHour(h) {
    var hh = h % 12; if (hh === 0) hh = 12;
    return arNum(hh) + (h < 12 ? ' ص' : ' م');
  }

  function domainIndicatorsExtra() {
    var out = [];
    var a = avgTicket();
    if (a) out.push({ t: 'متوسط الفاتورة', n: money(a), mod: (D().record || {}).key, tone: 'active' });
    var b = bestWeekday();
    if (b) out.push({ t: 'أقوى يوم: ' + b.day, n: money(b.avg), mod: (D().record || {}).key, tone: 'booked' });
    var p = peakHour();
    if (p) out.push({ t: 'وقت الذروة ' + fmtHour(p.hour), n: p.n + ' طلب', mod: (D().record || {}).key, tone: 'active' });
    return out;
  }

  function domainRecExtra(m, r) {
    if (!m || m.k !== (D().record || {}).key) return '';
    var price = num(r[m.price] || r.price || r.total);
    var a = avgTicket();
    if (!price || !a) return '';
    var diff = price - a;
    var lbl = diff === 0 ? 'زي متوسط الفاتورة' : (diff > 0 ? 'أعلى من المتوسط بـ ' + money(diff) : 'أقل من المتوسط بـ ' + money(Math.abs(diff)));
    return '<div class="sec"><div class="sec-head"><h2>مقارنة بالمتوسط</h2></div><div class="card tight">' +
      '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(money(price)) + ' · ' + esc(lbl) + '</div>' +
      '<div class="l-sub">متوسط الفاتورة في المحل ' + money(a) + '</div></div>' +
      '<span class="st ' + (diff >= 0 ? 'active' : 'booked') + '">' + (diff >= 0 ? 'أعلى' : 'أقل') + '</span></div></div></div>';
  }

  if (typeof window !== 'undefined') {
    window.avgTicket = avgTicket;
    window.bestWeekday = bestWeekday;
    window.peakHour = peakHour;
    window.ND_PACKS = window.ND_PACKS || [];
    window.ND_PACKS.push({ indicators: domainIndicatorsExtra, rec: domainRecExtra });
  }
})();
