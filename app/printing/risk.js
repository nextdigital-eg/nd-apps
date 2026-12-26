/* ============================================================
   risk.js — «في خطر»: درجة خطر لكل عميل + السبب بالنص + تذكير واتساب
   ------------------------------------------------------------
   موديول اختياري: بيتفعّل لما الـdomain يحط
     ext: { risk: { mod: 'students', label: 'الطلبة' } }
   بيقرا الحضور من DB.att (نفس مصدر كارت الحضور) والفلوس من totals().
   ============================================================ */
var RISK_W = {
  abs: 10,       /* كل غياب في آخر ٣٠ يوم — أقوى إشارة */
  late: 3,       /* كل تأخير */
  dueFull: 10,   /* عليه شهر كامل أو أكتر */
  duePart: 6,    /* عليه أي مبلغ */
  silent: 15,    /* آخر حضور من ١٤ يوم أو أكتر */
  silentDays: 14,
  none30: 18,    /* مفيش حضور خالص في ٣٠ يوم */
  newAbs: 6,     /* عميل جديد (أقل من ١٤ يوم) غاب مرة */
  high: 40,      /* ٤٠+ عالي · ٢٠–٣٩ متوسط · أقل من ٢٠ منخفض */
  mid: 20
};

function riskCfg() { var e = D().ext || {}; return e.risk || null; }
function riskOn() { return !!riskCfg(); }
function riskMod() {
  var c = riskCfg() || {};
  var m = c.mod ? modOf(c.mod) : null;
  return m || (typeof attModule === 'function' ? attModule() : MODS()[0]);
}
function riskDays(a, b) {
  var d1 = new Date(String(a).slice(0, 10) + 'T12:00:00');
  var d2 = new Date(String(b).slice(0, 10) + 'T12:00:00');
  return Math.round((d2 - d1) / 86400000);
}
function riskPhone(r) {
  var fs2 = riskMod().fields || [];
  for (var i = 0; i < fs2.length; i++) if (fs2[i].type === 'tel' && r[fs2[i].k]) return r[fs2[i].k];
  return r.phone || '';
}
function riskOf(r) {
  var m = riskMod(), t = todayISO();
  var rows = (index().attBy[r.id] || []).filter(function (a) { return a.date && a.date <= t; });
  var from = shiftISO(t, -30);
  var in30 = rows.filter(function (a) { return a.date >= from; });
  var abs = in30.filter(function (a) { return a.s === 'absent'; }).length;
  var late = in30.filter(function (a) { return a.s === 'late'; }).length;
  var last = rows.length ? rows.map(function (a) { return a.date; }).sort().pop() : '';
  var since = String(r[m.date] || r.since || '').slice(0, 10);
  var age = since ? riskDays(since, t) : 999;
  var due = 0;
  try { due = totals(r).due; } catch (e) { due = 0; }
  var fee = num(r[m.price || 'fee']);
  var score = 0, why = [];
  if (abs) { score += RISK_W.abs * abs; why.push(fmtNum(abs) + ' غياب في ٣٠ يوم'); }
  if (late) { score += RISK_W.late * late; why.push(fmtNum(late) + ' تأخير'); }
  if (due > 0) {
    if (fee > 0 && due >= fee) { score += RISK_W.dueFull; why.push('عليه شهر كامل'); }
    else { score += RISK_W.duePart; why.push('عليه ' + money(due)); }
  }
  if (last && riskDays(last, t) >= RISK_W.silentDays) { score += RISK_W.silent; why.push('غايب من ' + fmtNum(riskDays(last, t)) + ' يوم'); }
  if (!last && age >= 14) { score += RISK_W.none30; why.push('مفيش حضور مسجل'); }
  if (age < 14 && abs) { score += RISK_W.newAbs; why.push('جديد وغاب'); }
  if (score > 100) score = 100;
  var band = score >= RISK_W.high ? 'high' : score >= RISK_W.mid ? 'mid' : 'low';
  return { r: r, score: score, band: band, reasons: why, due: due, last: last, abs: abs, late: late };
}
function riskList() {
  var m = riskMod();
  return mrecs(m.k).filter(function (r) { var st3 = statusOf(m, r); return !st3 || st3.tone !== 'done'; })
    .map(riskOf).sort(function (a, b) { return b.score - a.score; });
}
function riskTone(b) { return b === 'high' ? 'noshow' : b === 'mid' ? 'booked' : 'done'; }
function riskWord(b) { return b === 'high' ? 'خطر عالي' : b === 'mid' ? 'متوسط' : 'منخفض'; }
function viewRisk() {
  var list = riskList(), m = riskMod();
  var hi = list.filter(function (x) { return x.band === 'high'; }).length;
  var mid = list.filter(function (x) { return x.band === 'mid'; }).length;
  var h = '<div class="sec"><div class="sec-head"><h2>' + esc((riskCfg() || {}).label || 'في خطر') + '</h2><span class="hint">' + fmtNum(hi) + ' عالي · ' + fmtNum(mid) + ' متوسط</span></div>' +
    '<div class="card tight">' +
    (list.length ? list.map(function (x) {
      return '<div class="list-row"><div class="l-main" data-a="open-rec" data-id="' + attr(x.r.id) + '" data-mod="' + attr(m.k) + '">' +
        '<div class="l-title">' + esc(recTitle(x.r)) + '</div>' +
        '<div class="l-sub wrap">' + (x.reasons.length ? esc(x.reasons.join(' · ')) : 'مفيش إشارات') + '</div></div>' +
        '<span class="st ' + riskTone(x.band) + '">' + fmtNum(x.score) + ' · ' + riskWord(x.band) + '</span>' +
        (riskPhone(x.r) ? '<button class="btn sm" data-a="risk-wa" data-id="' + attr(x.r.id) + '" type="button">واتساب</button>' : '') +
        '</div>';
    }).join('') : '<div class="empty">مفيش حد في خطر دلوقتي</div>') +
    '</div></div>' +
    '<div class="hintline mt8">الحساب كله على جهازك من غير نت. الغياب والفلوس والانقطاع بيرفعوا الدرجة لحد ١٠٠.</div>';
  return h;
}
