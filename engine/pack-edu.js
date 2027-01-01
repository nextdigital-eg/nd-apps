/* ===== باك «تعليم» — حضور · متأخرات · متابعة الطالب ===== */
(function () {
  function stuMod() {
    var main = (typeof D === 'function') ? (D().record || {}) : {};
    var mods = (typeof MODS === 'function') ? MODS() : [];
    var c = mods.filter(function (m) { return m.t === 'customer'; })[0];
    if (c) return c;
    var qk = (st() || {}).qty || 'qty';
    if (main.key && (main.fields || []).some(function (f) { return f.k === qk; })) return null;
    if (main.key) return { k: main.key, t: main.t || 'customer', label: main.label, one: main.one, title: main.title || 'name', fields: main.fields || [] };
    return null;
  }
  function monthStart() { return todayISO().slice(0, 7) + '-01'; }

  /* الحضور في الشهر الحالي */
  function attStats(id) {
    var from = monthStart(), to = todayISO();
    var mine = (DB.att || []).filter(function (a) { return a.recId === id && a.date >= from && a.date <= to; });
    var days = {}; mine.forEach(function (a) { days[a.date] = 1; });
    var total = Object.keys(days).length;
    /* أيام فتح فيها التطبيق حضور لطلبة تانيين = أيام الدراسة المتاحة */
    var all = {}; (DB.att || []).forEach(function (a) { if (a.date >= from && a.date <= to) all[a.date] = 1; });
    var schoolDays = Object.keys(all).length;
    return { present: total, schoolDays: schoolDays, pct: schoolDays ? Math.round((total / schoolDays) * 100) : null };
  }

  /* متأخرات: الرسوم المطلوبة − المدفوع */
  function feesOf(m, r) {
    var f = (m.fields || []).filter(function (x) { return x.money || /fee|price|total|amount/.test(x.k); })[0];
    if (!f) return 0;
    return num(r[f.k]);
  }
  function paidOf(id) { return (DB.payments || []).filter(function (p) { return p.recId === id; }).reduce(function (s, p) { return s + num(p.amount); }, 0); }
  function dueOf(m, r) { return Math.max(0, Math.round((feesOf(m, r) - paidOf(r.id)) * 100) / 100); }

  function debtors() {
    var m = stuMod();
    if (!m) return [];
    return mrecs(m.k).map(function (r) { return { rec: r, due: dueOf(m, r) }; }).filter(function (x) { return x.due > 0; })
      .sort(function (a, b) { return b.due - a.due; });
  }
  function attRateAll() {
    var m = stuMod();
    if (!m) return null;
    var from = monthStart(), to = todayISO();
    var all = {}; (DB.att || []).forEach(function (a) { if (a.date >= from && a.date <= to) all[a.date] = 1; });
    var schoolDays = Object.keys(all).length;
    if (!schoolDays) return null;
    var mine = (DB.att || []).filter(function (a) { return a.date >= from && a.date <= to; });
    /* الغياب مش حضور: الصفوف اللي عليها s=absent متتحسبش */
    var totalPresent = mine.filter(function (a) { return !a.s || a.s === 'present'; }).length;
    /* النسبة على الطلبة اللي ليهم حضور مسجّل — مش كل سجل في التطبيق */
    var who = {}; mine.forEach(function (a) { who[a.recId] = 1; });
    var students = Object.keys(who).length || 1;
    return Math.round((totalPresent / (schoolDays * students)) * 100);
  }

  function domainIndicatorsExtra() {
    var out = [];
    var d = debtors();
    if (d.length) out.push({ t: 'طلبة عليهم متأخرات', n: d.length, mod: (stuMod() || {}).k, tone: 'noshow' });
    var r = attRateAll();
    if (r !== null) out.push({ t: 'حضور الشهر', n: r + '%', mod: (stuMod() || {}).k, tone: r >= 75 ? 'active' : 'booked' });
    return out;
  }

  function domainRecExtra(m, r) {
    var sm = stuMod();
    if (!sm || m.k !== sm.k) return '';
    var a = attStats(r.id), due = dueOf(m, r), paid = paidOf(r.id);
    var bits = [];
    bits.push('حضر ' + arNum(a.present) + ' يوم الشهر ده' + (a.pct !== null ? ' (' + arNum(a.pct) + '%)' : ''));
    if (due > 0) bits.push('متأخر ' + money(due));
    else if (paid > 0) bits.push('مفيش متأخرات · دفع ' + money(paid));
    return '<div class="sec"><div class="sec-head"><h2>متابعة الطالب</h2></div><div class="card tight">' +
      '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(bits.join(' · ')) + '</div>' +
      '<div class="l-sub">أيام الدراسة الشهر ده ' + arNum(a.schoolDays) + ' يوم · المدفوع ' + money(paid) + '</div></div>' +
      '<span class="st ' + (due > 0 ? 'noshow' : 'active') + '">' + (due > 0 ? 'متأخر' : 'منتظم') + '</span></div></div></div>';
  }

  if (typeof window !== 'undefined') {
    window.attStats = attStats;
    window.debtors = debtors;
    window.attRateAll = attRateAll;
    window.ND_PACKS = window.ND_PACKS || [];
    window.ND_PACKS.push({ indicators: domainIndicatorsExtra, rec: domainRecExtra });
  }
})();
