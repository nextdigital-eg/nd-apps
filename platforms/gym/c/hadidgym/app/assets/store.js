
  function arPlural(n, one, two, few, many) {
    n = Number(n) || 0;
    if (n === 1) return one;
    if (n === 2) return two;
    if (n >= 3 && n <= 10) return few;
    return many;
  }
  function cnt(n, key) {
    var ar = { group_students: ["طالب","طالبين","طلبة","طالب"],
               nav_groups: ["مجموعة","مجموعتين","مجموعات","مجموعة"],
               common_tables: ["طاولة","طاولتين","طاولات","طاولة"],
               stat_active: ["عضو نشط","عضوين نشطين","أعضاء نشطين","عضو نشط"],
               payments: ["دفعة","دفعتين","دفعات","دفعة"] };
    var f = ar[key];
    if (!f || (window.STATE && window.STATE.lang === "en")) return window.t(key);
    return arPlural(n, f[0], f[1], f[2], f[3]);
  }
(function () {
  var KEY = "gymly_";
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function todayISO() { return iso(new Date()); }
  function addDays(s, n) { var p = s.split("-").map(Number), d = new Date(p[0], p[1] - 1, p[2]); d.setDate(d.getDate() + n); return iso(d); }
  function addMonths(s, n) { var p = s.split("-").map(Number), d = new Date(p[0], p[1] - 1, p[2]); d.setMonth(d.getMonth() + n); return iso(d); }
  function monthKey(s) { return (s || todayISO()).slice(0, 7); }
  function uid(p) { return p + Math.random().toString(36).slice(2, 8); }

  var AR_MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  var EN_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var AR_DAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  var EN_DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  function lang() { return (window.STATE && window.STATE.lang) || "ar"; }
  function arNum(x) { return String(x).replace(/[0-9]/g, function (c) { return c; }); }
  function fmtDate(s) {
    if (!s) return "";
    var p = s.split("-").map(Number), d = new Date(p[0], p[1] - 1, p[2]);
    var l = lang();
    return (l === "ar" ? AR_DAYS[d.getDay()] : EN_DAYS[d.getDay()]) + "، " + (l === "ar" ? arNum(d.getDate()) : d.getDate()) + " " + (l === "ar" ? AR_MONTHS[d.getMonth()] : EN_MONTHS[d.getMonth()]);
  }
  function monthLabel(m) {
    var p = m.split("-").map(Number), l = lang();
    return (l === "ar" ? AR_MONTHS[p[1] - 1] : EN_MONTHS[p[1] - 1]) + " " + (l === "ar" ? arNum(p[0]) : p[0]);
  }

  function seed(G) {
    var names = [["يوسف أحمد", "01001234567"], ["مريم سامي", "01112345678"], ["عمر خالد", "01223456789"], ["سلمى محمود", "01034567890"],
      ["كريم فتحي", "01145678901"], ["حبيبة مصطفى", "01256789012"], ["زياد رمضان", "01067890123"], ["ملك عادل", "01178901234"],
      ["آدم شريف", "01289012345"], ["جنى طارق", "01090123456"], ["مصطفى نبيل", "01101234567"], ["رقية إبراهيم", "01212345678"],
      ["طه عثمان", "01023456789"], ["نور هشام", "01134567890"], ["سيف الدين", "01245678901"], ["لمار أشرف", "01056789012"],
      ["حازم فؤاد", "01167890123"], ["ريم وليد", "01278901234"]];
    var t = todayISO();
    var members = names.map(function (n, i) {
      var plan = G.plans[i % G.plans.length];
      var start = addDays(t, -(10 + (i * 7) % 120));
      return { id: "m" + (i + 1), name: n[0], phone: n[1], planId: plan.id, start: start, coachId: G.coaches[i % G.coaches.length].id, notes: "" };
    });
    var attendance = [];
    for (var d = 0; d < 21; d++) {
      var day = addDays(t, -d);
      members.forEach(function (m, i) {
        if ((i + d) % 3 === 0) attendance.push({ id: uid("at"), memberId: m.id, date: day });
      });
    }
    var payments = [];
    members.forEach(function (m, i) {
      var plan = G.plans.filter(function (p) { return p.id === m.planId; })[0] || G.plans[0];
      if (i % 4 !== 3) payments.push({ id: uid("pm"), memberId: m.id, amount: plan.price, date: addDays(t, -(i % 20)), month: monthKey(t) });
      if (i % 5 === 0) payments.push({ id: uid("pm"), memberId: m.id, amount: plan.price, date: addDays(addMonths(t, -1), -(i % 12)), month: monthKey(addMonths(t, -1)) });
    });
    return {
      version: 1,
      gym: { name: G.nameAr, nameEn: G.nameEn, tag: G.tagAr, tagEn: G.tagEn, address: G.address, phone: G.phone || "01041665487", template: "" },
      plans: G.plans.map(function (p) { return { id: p.id, name: p.nameAr, nameEn: p.nameEn, months: p.months, price: p.price }; }),
      coaches: G.coaches.map(function (c) { return { id: c.id, name: c.nameAr, nameEn: c.nameEn, spec: c.specAr, specEn: c.specEn }; }),
      members: members, attendance: attendance, payments: payments, lang: "ar"
    };
  }

  var S = {
    data: null, slug: null,
    init: function (G) {
      S.slug = G.slug;
      var raw = null;
      try { raw = localStorage.getItem(KEY + G.slug); } catch (e) { raw = null; }
      S.data = raw ? JSON.parse(raw) : seed(G);
      if (!S.data.gym.phone) S.data.gym.phone = "01041665487";
      return S.data;
    },
    save: function () { try { localStorage.setItem(KEY + S.slug, JSON.stringify(S.data)); } catch (e) {} },
    reset: function (G) { try { localStorage.removeItem(KEY + G.slug); } catch (e) {} S.init(G); },
    plan: function (id) { return S.data.plans.filter(function (p) { return p.id === id; })[0]; },
    coach: function (id) { return S.data.coaches.filter(function (c) { return c.id === id; })[0]; },
    member: function (id) { return S.data.members.filter(function (m) { return m.id === id; })[0]; },
    end: function (m) { var p = S.plan(m.planId); return addMonths(m.start, p ? p.months : 1); },
    daysLeft: function (m) {
      var e = S.end(m), t = todayISO();
      var a = new Date(e.split("-").map(Number).join("/")), b = new Date(t.split("-").map(Number).join("/"));
      return Math.round((a - b) / 86400000);
    },
    status: function (m) { var d = S.daysLeft(m); return d < 0 ? "expired" : d <= 7 ? "soon" : "active"; },
    active: function () { return S.data.members.filter(function (m) { return S.status(m) !== "expired"; }); },
    soon: function () { return S.data.members.filter(function (m) { return S.status(m) === "soon"; }); },
    expired: function () { return S.data.members.filter(function (m) { return S.status(m) === "expired"; }); },
    attToday: function (date) { var d = date || todayISO(); return S.data.attendance.filter(function (a) { return a.date === d; }); },
    attMember: function (id, month) {
      return S.data.attendance.filter(function (a) { return a.memberId === id && (!month || a.date.slice(0, 7) === month); }).length;
    },
    checkin: function (id) {
      var t = todayISO();
      var has = S.data.attendance.filter(function (a) { return a.memberId === id && a.date === t; })[0];
      if (has) { S.data.attendance = S.data.attendance.filter(function (a) { return a !== has; }); }
      else { S.data.attendance.push({ id: uid("at"), memberId: id, date: t }); }
      S.save();
      return !has;
    },
    pay: function (memberId, amount, date, months) {
      var m = S.member(memberId);
      var d = date || todayISO();
      S.data.payments.push({ id: uid("pm"), memberId: memberId, amount: Number(amount) || 0, date: d, month: monthKey(d) });
      if (months) { m.start = addMonths(d, 0); m.start = d; }
      S.save();
    },
    renew: function (memberId, planId, amount) {
      var m = S.member(memberId), t = todayISO();
      m.planId = planId;
      m.start = t;
      S.data.payments.push({ id: uid("pm"), memberId: memberId, amount: Number(amount) || 0, date: t, month: monthKey(t) });
      S.save();
    },
    monthTotal: function (month) {
      var list = S.data.payments.filter(function (p) { return p.month === month; });
      return { count: list.length, total: list.reduce(function (s, p) { return s + p.amount; }, 0) };
    },
    monthPayments: function (month) { return S.data.payments.filter(function (p) { return p.month === month; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; }); },
    expected: function () { return S.active().reduce(function (s, m) { var p = S.plan(m.planId); return s + (p ? p.price : 0); }, 0); },
    ig: function () { return "https://wa.me/201041665487?text=%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%E2%80%94%20%D9%88%D8%B5%D9%84%D8%AA%20%D9%85%D9%86%20%D8%A7%D9%84%D9%85%D9%88%D9%82%D8%B9"; },
    todayISO: todayISO, addDays: addDays, addMonths: addMonths, fmtDate: fmtDate, monthLabel: monthLabel, monthKey: monthKey, uid: uid
  };
  window.Store = S;
})();
