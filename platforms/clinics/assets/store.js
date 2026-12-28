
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
  var C = window.CLINIC;
  var KEY = "clinicos:" + C.slug + ":v1";

  function uid(p) { return (p || "id") + "-" + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-3); }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function todayISO() { return iso(new Date()); }
  function addDays(isoStr, n) {
    var p = isoStr.split("-").map(Number);
    var d = new Date(p[0], p[1] - 1, p[2]);
    d.setDate(d.getDate() + n);
    return iso(d);
  }
  function dayDiff(a, b) {
    var pa = a.split("-").map(Number), pb = b.split("-").map(Number);
    return Math.round((new Date(pb[0], pb[1] - 1, pb[2]) - new Date(pa[0], pa[1] - 1, pa[2])) / 86400000);
  }
  function fmtDate(isoStr) {
    var lang = window.STATE ? window.STATE.lang : "ar";
    var p = isoStr.split("-").map(Number);
    var d = new Date(p[0], p[1] - 1, p[2]);
    var diff = dayDiff(todayISO(), isoStr);
    var rel = diff === 0 ? window.t("common_today") : diff === 1 ? window.t("common_tomorrow") : diff === -1 ? window.t("common_yesterday") : null;
    var s = d.toLocaleDateString(lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { weekday: "long", day: "numeric", month: "long" });
    return rel ? rel + " · " + s : s;
  }
  function shortDay(isoStr) {
    var lang = window.STATE ? window.STATE.lang : "ar";
    var p = isoStr.split("-").map(Number);
    var d = new Date(p[0], p[1] - 1, p[2]);
    return {
      day: d.toLocaleDateString(lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { weekday: "short" }),
      num: d.getDate(),
      mon: d.toLocaleDateString(lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { month: "short" })
    };
  }
  function timeLabel(hhmm) {
    var lang = window.STATE ? window.STATE.lang : "ar";
    var p = hhmm.split(":").map(Number);
    var d = new Date(2000, 0, 1, p[0], p[1]);
    return d.toLocaleTimeString(lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { hour: "numeric", minute: "2-digit" });
  }
  function minutes(hhmm) { var p = hhmm.split(":").map(Number); return p[0] * 60 + p[1]; }
  function hhmm(m) { return pad(Math.floor(m / 60) % 24) + ":" + pad(m % 60); }

  function seed() {
    var names = [
      ["منى عبد الرحمن", "01001234567", "female", 34],
      ["أحمد سمير", "01112345678", "male", 41],
      ["سلمى ماهر", "01223456789", "female", 27],
      ["يوسف إبراهيم", "01034567890", "male", 8],
      ["هند مصطفى", "01145678901", "female", 52],
      ["خالد فؤاد", "01256789012", "male", 63],
      ["نور الهدى", "01067890123", "female", 19],
      ["مروان علي", "01178901234", "male", 31],
      ["فاطمة الزهراء", "01289012345", "female", 45],
      ["عمر حسن", "01090123456", "male", 5],
      ["دعاء سعيد", "01101234567", "female", 38],
      ["مصطفى كامل", "01212345678", "male", 57],
      ["آية محمود", "01023456789", "female", 23],
      ["زياد رمضان", "01134567890", "male", 12]
    ];
    var patients = names.map(function (n, i) {
      return { id: "p" + (i + 1), name: n[0], phone: n[1], gender: n[2], age: n[3], notes: "", createdAt: todayISO() };
    });
    var t = todayISO(), y = addDays(t, -1), tm = addDays(t, 1);
    var h = C.hours;
    var docs = C.doctors.map(function (d) { return d.id; });
    var svcs = C.services.map(function (s) { return s.id; });
    var appts = [];
    function add(date, time, pi, di, si, status, extra) {
      var a = {
        id: uid("a"), patientId: patients[pi].id, doctorId: docs[di % docs.length], serviceId: svcs[si % svcs.length],
        date: date, time: time, status: status, notes: "", diagnosis: "", rx: "", reminderSent: false,
        createdAt: date + "T" + time + ":00"
      };
      if (extra) Object.keys(extra).forEach(function (k) { a[k] = extra[k]; });
      appts.push(a);
    }
    var start = minutes(h.start);
    var step = h.slot;
    var slots = [];
    for (var m = start; m + step <= minutes(h.end); m += step) slots.push(hhmm(m));

    add(y, slots[0], 0, 0, 0, "done", { diagnosis: "التهاب في الحلق", rx: "أوجمنتين 1 جم — قرص كل 12 ساعة\nبنادول — عند اللزوم", notes: "متابعة بعد أسبوع" });
    add(y, slots[1], 1, 1, 1, "done", { diagnosis: "ضغط مرتفع 150/95", rx: "كونكور 5 مجم — قرص صباحاً", notes: "قياس الضغط كل يوم" });
    add(y, slots[2], 4, 0, 2, "done", { diagnosis: "حساسية جلدية", rx: "زيرتك — قرص مساءً" });
    add(y, slots[4], 6, 2, 0, "done", { diagnosis: "نزلة برد", rx: "راحة وسوائل دافئة" });
    add(y, slots[5], 7, 1, 3, "no_show");

    add(t, slots[0], 2, 0, 0, "done", { diagnosis: "صداع توتري", rx: "مسكن عند اللزوم" });
    add(t, slots[1], 3, 1, 3, "done", { diagnosis: "التهاب أذن وسطى", rx: "أوجمنتين شراب 5 مل كل 8 ساعات" });
    add(t, slots[2], 5, 0, 2, "in_progress");
    add(t, slots[3], 8, 2, 0, "arrived");
    add(t, slots[4], 9, 1, 1, "arrived");
    add(t, slots[5], 10, 0, 0, "booked");
    add(t, slots[6], 11, 2, 2, "booked");
    add(t, slots[7], 12, 1, 0, "booked");
    add(t, slots[8], 13, 0, 1, "booked");

    add(tm, slots[1], 0, 0, 0, "booked");
    add(tm, slots[2], 3, 1, 1, "booked");
    add(tm, slots[3], 6, 2, 2, "booked");
    add(tm, slots[5], 9, 0, 3, "booked");
    add(tm, slots[6], 12, 1, 0, "booked");

    return {
      version: 1,
      clinic: {
        name: C.nameAr, nameEn: C.nameEn, tag: C.tagAr, tagEn: C.tagEn,
        phone: C.phone || "01041665487", address: C.addressAr, addressEn: C.addressEn,
        start: C.hours.start, end: C.hours.end, slot: C.hours.slot,
        template: ""
      },
      doctors: C.doctors.map(function (d) { return { id: d.id, name: d.nameAr, nameEn: d.nameEn, spec: d.specAr, specEn: d.specEn }; }),
      services: C.services.map(function (s) { return { id: s.id, name: s.nameAr, nameEn: s.nameEn, price: s.price, min: s.min }; }),
      patients: patients,
      appointments: appts,
      lang: "ar"
    };
  }

  var Store = {
    key: KEY,
    data: null,
    load: function () {
      try {
        var raw = localStorage.getItem(KEY);
        if (raw) {
          var d = JSON.parse(raw);
          if (d && d.patients && d.appointments) return d;
        }
      } catch (e) { }
      var s = seed();
      try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { }
      return s;
    },
    save: function () {
      try { localStorage.setItem(KEY, JSON.stringify(this.data)); return true; }
      catch (e) { return false; }
    },
    reset: function () { this.data = seed(); this.save(); },
    exportJSON: function () { return JSON.stringify(this.data, null, 2); },
    importJSON: function (txt) {
      var d = JSON.parse(txt);
      if (!d || !d.patients || !d.appointments) throw new Error("bad");
      this.data = d; this.save();
    },
    // helpers
    patient: function (id) { return this.data.patients.find(function (p) { return p.id === id; }); },
    doctor: function (id) { return this.data.doctors.find(function (d) { return d.id === id; }); },
    service: function (id) { return this.data.services.find(function (s) { return s.id === id; }); },
    apptsOn: function (date) {
      return this.data.appointments.filter(function (a) { return a.date === date; })
        .sort(function (a, b) { return a.time < b.time ? -1 : 1; });
    },
    slotsFor: function (doctorId, date) {
      var c = this.data.clinic, step = Number(c.slot) || 20;
      var out = [];
      for (var m = minutes(c.start); m + step <= minutes(c.end); m += step) {
        var t = hhmm(m);
        var taken = this.data.appointments.some(function (a) {
          return a.date === date && a.time === t && a.doctorId === doctorId && a.status !== "cancelled";
        });
        out.push({ time: t, free: !taken });
      }
      return out;
    },
    addPatient: function (p) { p.id = uid("p"); p.createdAt = todayISO(); this.data.patients.push(p); this.save(); return p; },
    addAppt: function (a) {
      a.id = uid("a"); a.status = "booked"; a.diagnosis = ""; a.rx = ""; a.reminderSent = false;
      a.createdAt = new Date().toISOString();
      this.data.appointments.push(a); this.save(); return a;
    },
    delPatient: function (id) {
      this.data.patients = this.data.patients.filter(function (p) { return p.id !== id; });
      this.data.appointments = this.data.appointments.filter(function (a) { return a.patientId !== id; });
      this.save();
    },
    wa: function (phone, text) {
      var p = String(phone || "").replace(/[^0-9]/g, "");
      if (p.indexOf("0") === 0) p = "2" + p;
      return "https://wa.me/" + p + "?text=" + encodeURIComponent(text);
    },
    fmtDate: fmtDate, shortDay: shortDay, timeLabel: timeLabel, todayISO: todayISO, addDays: addDays, uid: uid, dayDiff: dayDiff
  };
  window.Store = Store;
})();
