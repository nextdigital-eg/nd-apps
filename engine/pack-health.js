/* ===== باك «عافية» — متابعة المريض: زيارات · آخر زيارة · ما رجعش ===== */
(function () {
  function custMod() {
    var main = (typeof D === 'function') ? (D().record || {}) : {};
    var mods = (typeof MODS === 'function') ? MODS() : [];
    var c = mods.filter(function (m) { return m.t === 'customer'; })[0];
    if (c) return c;
    /* في تطبيقات العافية السجل الرئيسي نفسه هو المرضى (مش جوه MODS).
       السجل الرئيسي بيستخدم key مش k — لازم نطبّعه وإلا mrecs بترجع فاضي. */
    /* لو السجل الرئيسي فيه كمية/مخزون يبقى ده مش تطبيق مرضى — الباك مالوش لازمة */
    var qk = (st() || {}).qty || 'qty';
    if (main.key && (main.fields || []).some(function (f) { return f.k === qk; })) return null;
    if (main.key) return { k: main.key, t: main.t || 'customer', label: main.label, one: main.one, title: main.title || 'name', fields: main.fields || [] };
    return null;
  }
  function nameKey(m) { return m.title || 'name'; }

  /* الزيارات: مبيعات + دفعات + مواعيد/جلسات مربوطة بالمريض (أي مصدر متاح) */
  function refFieldsTo(cm) {
    var out = [];
    var mods = (typeof MODS === 'function') ? MODS() : [];
    mods.forEach(function (m) {
      (m.fields || []).forEach(function (f) {
        if (f.type === 'ref' && f.mod === cm.k) out.push({ m: m, f: f });
      });
    });
    return out;
  }
  function visitsOf(id) {
    var cm = custMod();
    var out = [];
    (DB.sales || []).forEach(function (s) {
      if (s.recId === id) out.push({ date: String(s.date || '').slice(0, 10), total: num(s.total), src: 'sale' });
    });
    (DB.payments || []).forEach(function (p) {
      if (p.recId === id) out.push({ date: String(p.date || '').slice(0, 10), total: num(p.amount), src: 'pay' });
    });
    if (cm) {
      refFieldsTo(cm).forEach(function (rf) {
        mrecs(rf.m.k).forEach(function (r) {
          if (String(r[rf.f.k] || '') !== String(id)) return;
          var d = String(r[rf.m.date || 'date'] || r.date || r.since || '').slice(0, 10);
          if (d) out.push({ date: d, total: 0, src: rf.m.k });
        });
      });
    }
    return out.filter(function (x) { return x.date; });
  }
  function lastVisit(id) {
    var v = visitsOf(id);
    if (!v.length) return null;
    var dates = v.map(function (s) { return s.date; }).filter(Boolean).sort();
    return dates[dates.length - 1] || null;
  }
  function patientStats(id) {
    var v = visitsOf(id);
    var total = v.reduce(function (a, s) { return a + num(s.total); }, 0);
    var dates = {}; v.forEach(function (x) { dates[x.date] = 1; });
    var last = lastVisit(id);
    return { n: Object.keys(dates).length, total: total, last: last, days: last ? Math.abs(daysTo(last)) : null };
  }

  /* مرضى ما رجعوش: عندهم زيارة واحدة أو أكتر، وآخر زيارة أقدم من N يوم */
  function lapsedPatients(days) {
    var m = custMod();
    if (!m) return [];
    var cut = days || 60;
    return mrecs(m.k).filter(function (r) {
      var st2 = patientStats(r.id);
      return st2.n > 0 && st2.days !== null && st2.days >= cut;
    }).map(function (r) { return { mod: m.k, rec: r, stats: patientStats(r.id) }; })
      .sort(function (a, b) { return b.stats.days - a.stats.days; });
  }

  /* متوسط قيمة الزيارة على مستوى التطبيق */
  function avgVisit() {
    var v = DB.sales || [];
    if (!v.length) return null;
    var t = v.reduce(function (a, s) { return a + num(s.total); }, 0);
    return Math.round(t / v.length);
  }

  function domainIndicatorsExtra() {
    var out = [];
    var lp = lapsedPatients(60);
    if (lp.length) out.push({ t: 'مرضى ما رجعوش ٦٠ يوم', n: lp.length, mod: lp[0].mod, tone: 'booked' });
    var av = avgVisit();
    if (av) out.push({ t: 'متوسط الزيارة', n: money(av), mod: (custMod() || {}).k, tone: 'active' });
    return out;
  }

  function domainRecExtra(m, r) {
    var cm = custMod();
    if (!cm || m.k !== cm.k) return '';
    var st2 = patientStats(r.id);
    if (!st2.n) return '<div class="sec"><div class="sec-head"><h2>متابعة المريض</h2></div><div class="card tight"><div class="list-row"><div class="l-main"><div class="l-title">لسه مفيش زيارات مسجلة</div><div class="l-sub">أول زيارة تتسجل هتبان هنا بالتاريخ والإجمالي</div></div></div></div></div>';
    var tone = st2.days >= 60 ? 'booked' : 'active';
    var lbl = st2.days >= 60 ? ('ما رجعش ' + arNum(st2.days) + ' يوم') : ('آخر زيارة ' + arNum(st2.days) + ' يوم');
    return '<div class="sec"><div class="sec-head"><h2>متابعة المريض</h2><span class="hint">' + arNum(st2.n) + ' زيارة · ' + money(st2.total) + '</span></div>' +
      '<div class="card tight"><div class="list-row"><div class="l-main"><div class="l-title">' + esc(lbl) + '</div>' +
      '<div class="l-sub">آخر زيارة ' + esc(fullDate(st2.last)) + ' · متوسط الزيارة ' + money(Math.round(st2.total / st2.n)) + '</div></div>' +
      '<span class="st ' + tone + '">' + (st2.days >= 60 ? 'متابعة' : 'منتظم') + '</span></div></div></div>';
  }

  if (typeof window !== 'undefined') {
    window.patientStats = patientStats;
    window.lapsedPatients = lapsedPatients;
    window.avgVisit = avgVisit;
    window.ND_PACKS = window.ND_PACKS || [];
    window.ND_PACKS.push({ indicators: domainIndicatorsExtra, rec: domainRecExtra });
  }
})();
