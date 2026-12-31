/* ===== باك «مكتب» — تحصيل · مستحقات · أعلى عميل مدين ===== */
(function () {
  function mo() { return todayISO().slice(0, 7); }
  function salesMonth() { return (DB.sales || []).filter(function (s) { return String(s.date || '').slice(0, 7) === mo(); }); }
  function paysMonth() { return (DB.payments || []).filter(function (p) { return String(p.date || '').slice(0, 7) === mo(); }); }
  function sum(arr, f) { return arr.reduce(function (a, x) { return a + num(f(x)); }, 0); }

  function collectedMonth() { return Math.round(sum(paysMonth(), function (p) { return p.amount; })); }
  function salesMonthTotal() {
    var v = Math.round(sum(salesMonth(), function (s) { return s.total; }));
    if (v > 0) return v;
    var m = D().record || {};
    if (!m.key) return 0;
    return Math.round(mrecs(m.key).reduce(function (a, r) { return a + feeOf(r); }, 0));
  }

  /* لو التطبيق مابيسجلش مبيعات (محاسب/فواتير)، بنحسب من قيمة السجل − المدفوع */
  function feeOf(r) {
    var m = D().record || {};
    var f = (m.fields || []).filter(function (x) { return x.money || /fee|price|total|amount|value/.test(x.k); })[0];
    if (f) return num(r[f.k]);
    return num(r.fee || r.total || r.price || r.amount || r.value);
  }
  function debtsFromFees() {
    var m = D().record || {};
    if (!m.key) return [];
    var paid = {};
    (DB.payments || []).forEach(function (p) { if (p.recId) paid[p.recId] = (paid[p.recId] || 0) + num(p.amount); });
    return mrecs(m.key).map(function (r) { return { id: r.id, due: Math.round(feeOf(r) - (paid[r.id] || 0)) }; })
      .filter(function (x) { return x.due > 0; }).sort(function (a, b) { return b.due - a.due; });
  }
  function debts() {
    var out = {};
    (DB.sales || []).forEach(function (s) {
      if (s.pay !== 'credit' || !s.recId) return;
      out[s.recId] = (out[s.recId] || 0) + num(s.total);
    });
    (DB.payments || []).forEach(function (p) {
      if (!p.recId) return;
      out[p.recId] = (out[p.recId] || 0) - num(p.amount);
    });
    var list = Object.keys(out).map(function (k) { return { id: k, due: Math.round(out[k]) }; }).filter(function (x) { return x.due > 0; });
    list.sort(function (a, b) { return b.due - a.due; });
    if (!list.length) return debtsFromFees();
    return list;
  }
  function nameOf(id) {
    var main = (D().record || {});
    var r = (typeof mrec === 'function' && main.key) ? mrec(main.key, id) : null;
    return (r && (r.name || r.title)) || '';
  }

  function domainIndicatorsExtra() {
    var out = [];
    var d = debts();
    if (d.length) out.push({ t: 'مستحق على العملاء', n: money(sum(d, function (x) { return x.due; })), mod: (D().record || {}).key, tone: 'noshow' });
    var c = collectedMonth();
    var d2 = debts().reduce(function (a, x) { return a + x.due; }, 0);
    var base = c + d2;
    if (base > 0) {
      var pct = Math.min(100, Math.round((c / base) * 100));
      out.push({ t: 'تحصيل الشهر', n: pct + '%', mod: (D().record || {}).key, tone: pct >= 70 ? 'active' : 'booked' });
    }
    return out;
  }

  function domainRecExtra(m, r) {
    if (!m || m.k !== (D().record || {}).key) return '';
    var d = debts().filter(function (x) { return x.id === r.id; })[0];
    var paid = (DB.payments || []).filter(function (p) { return p.recId === r.id; }).reduce(function (a, p) { return a + num(p.amount); }, 0);
    if (!d && !paid) return '';
    var lbl = d ? ('عليه ' + money(d.due)) : ('مفيش مستحق · دفع ' + money(Math.round(paid)));
    return '<div class="sec"><div class="sec-head"><h2>الحساب</h2></div><div class="card tight">' +
      '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(lbl) + '</div>' +
      '<div class="l-sub">إجمالي المدفوع ' + money(Math.round(paid)) + '</div></div>' +
      '<span class="st ' + (d ? 'noshow' : 'active') + '">' + (d ? 'مدين' : 'مسدد') + '</span></div></div></div>';
  }

  if (typeof window !== 'undefined') {
    window.officeDebts = debts;
    window.collectedMonth = collectedMonth;
    window.ND_PACKS = window.ND_PACKS || [];
    window.ND_PACKS.push({ indicators: domainIndicatorsExtra, rec: domainRecExtra });
  }
})();
