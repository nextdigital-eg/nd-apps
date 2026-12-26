/* ===== بيانات نسخة ٢: مخزن محلي + بذرة تجريبية على TST09 =====
   كل حاجة بتتخزن في المتصفح (أوفلاين زي باقي التطبيق)،
   والمسار بين الطالب والأستاذة بيتمسك من نفس المخزن على نفس الجهاز،
   ولو اتحط رابط API في window.TILAWA_API بيتبعت/بيتجاب من السيرفر.
*/
window.TIL = (function () {
  var KEY = "tilaawa.v2";
  var SLUG = window.centerSlug();
  var C = window.CENTERS[SLUG];
  var PLAN = [114,113,112,111,110,109,108,107,106,105,104,103,102,101,100,99,98,97,96,95];
  var GRADES = ["ممتاز", "جيد جدًا", "جيد", "يحتاج مراجعة"];
  var STAGES = [
    { id: "st1", name: "المرحلة الأولى", need: 5,  label: "حفظ ٥ سور" },
    { id: "st2", name: "المرحلة الثانية", need: 10, label: "حفظ ١٠ سور" },
    { id: "st3", name: "المرحلة الثالثة", need: 20, label: "إتمام خطة الحفظ (٢٠ سورة)" }
  ];

  function pad(n, w) { n = String(n); while (n.length < (w || 2)) n = "0" + n; return n; }
  function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function today() { return iso(new Date()); }
  function ago(n) { var d = new Date(); d.setDate(d.getDate() - n); return iso(d); }
  function nowISO() { return new Date().toISOString(); }
  function ar(v) { return String(v == null ? "" : v).replace(/\d/g, function (c) { return "٠١٢٣٤٥٦٧٨٩".charAt(+c); }); }
  function dmy(s) { if (!s) return "—"; var p = String(s).slice(0, 10).split("-"); return p[2] ? ar(p[2] + "/" + p[1] + "/" + p[0]) : "—"; }
  function dayName(s) {
    var D = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
    var d = new Date(s + "T12:00:00"); return D[d.getDay()] || "";
  }
  function rnd(seed) { var s = seed; return function () { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; }; }

  function surahName(n) { var q = window.QURAN[String(n)]; return q ? q.name : ("سورة " + ar(n)); }
  function ayahCount(n) { var q = window.QURAN[String(n)]; return q ? q.ayas.length : 0; }
  function ayahText(n, a) { var q = window.QURAN[String(n)]; return q && q.ayas[a - 1] ? q.ayas[a - 1] : ""; }

  /* ---------- البذرة ---------- */
  var DEFS = [
    { code:"TST09", name:"مريم أحمد",       g:"g1", mem:12, rev:8,  parent:"أم مريم",  phone:"201001234567" },
    { code:"TST04", name:"يوسف سامي",        g:"g1", mem:9,  rev:5,  parent:"أم يوسف",  phone:"201001234568" },
    { code:"TST11", name:"جنى محمود",        g:"g1", mem:6,  rev:3,  parent:"أم جنى",   phone:"201001234569" },
    { code:"TST02", name:"عبد الرحمن طارق",  g:"g1", mem:14, rev:9,  parent:"أم عبد الرحمن", phone:"201001234570" },
    { code:"TST07", name:"ملك هشام",         g:"g1", mem:4,  rev:2,  parent:"أم ملك",   phone:"201001234571" },
    { code:"TST14", name:"أنس خالد",         g:"g1", mem:11, rev:6,  parent:"أم أنس",   phone:"201001234572" },
    { code:"TST03", name:"فاطمة عادل",       g:"g2", mem:8,  rev:4,  parent:"أم فاطمة", phone:"201001234573" },
    { code:"TST05", name:"محمد إبراهيم",     g:"g2", mem:12, rev:7,  parent:"أم محمد",  phone:"201001234574" },
    { code:"TST08", name:"سلمى رضا",         g:"g2", mem:5,  rev:2,  parent:"أم سلمى",  phone:"201001234575" },
    { code:"TST12", name:"زياد مصطفى",       g:"g2", mem:10, rev:5,  parent:"أم زياد",  phone:"201001234576" },
    { code:"TST15", name:"حبيبة أشرف",       g:"g2", mem:3,  rev:1,  parent:"أم حبيبة", phone:"201001234577" },
    { code:"TST06", name:"عمر ياسر",         g:"g3", mem:7,  rev:3,  parent:"أم عمر",   phone:"201001234578" },
    { code:"TST10", name:"نور الدين",        g:"g3", mem:13, rev:8,  parent:"أم نور",   phone:"201001234579" },
    { code:"TST13", name:"آلاء حسن",         g:"g3", mem:2,  rev:1,  parent:"أم آلاء",  phone:"201001234580" },
    { code:"TST16", name:"كريم فؤاد",        g:"g3", mem:9,  rev:4,  parent:"أم كريم",  phone:"201001234581" }
  ];

  function seed() {
    var R = rnd(20261226);
    var db = {
      v: 2, slug: SLUG, center: C,
      teachers: [
        { id: "t1", name: "أستاذة سوزان" },
        { id: "t2", name: "أستاذة دعاء" },
        { id: "t3", name: "أستاذة إيمان" }
      ],
      groups: [
        { id: "g1", name: "حلقة النور",    teacherId: "t1", days: [6, 2], from: "17:30", to: "19:30" },
        { id: "g2", name: "حلقة الفرقان", teacherId: "t2", days: [0, 3], from: "17:30", to: "19:30" },
        { id: "g3", name: "حلقة البيان",  teacherId: "t3", days: [1, 4], from: "17:30", to: "19:30" }
      ],
      students: [], mem: [], att: [], recs: [], certs: [], quizzes: [], seq: 152
    };
    DEFS.forEach(function (d, i) {
      var s = { id: "s" + (i + 1), code: d.code, name: d.name, groupId: d.g, parent: d.parent, phone: d.phone, plan: PLAN.slice(), joined: ago(90 + i) };
      db.students.push(s);
      /* الحفظ: سورة لكل أسبوع من أول الخطة */
      for (var k = 0; k < d.mem; k++) {
        var surah = PLAN[k], ac = ayahCount(surah) || 4;
        var to = ac > 4 && R() > .5 ? Math.ceil(ac / 2) : ac;
        db.mem.push({
          id: "m" + db.mem.length, studentId: s.id, surah: surah, from: 1, to: to,
          grade: GRADES[Math.floor(R() * 3)], type: "new", date: ago(Math.max(0, Math.round((d.mem - 1 - k) * 4.5 + R() * 2))),
          by: (db.groups.filter(function (g) { return g.id === d.g; })[0] || {}).teacherId || "t1"
        });
      }
      /* مراجعة في آخر أسبوعين */
      var revs = Math.min(3, Math.max(1, Math.round(d.rev / 3)));
      for (var j = 0; j < revs; j++) {
        var rs = PLAN[Math.max(0, d.mem - 1 - j)];
        db.mem.push({
          id: "m" + db.mem.length, studentId: s.id, surah: rs, from: 1, to: ayahCount(rs),
          grade: GRADES[Math.floor(R() * 3)], type: "rev", date: ago(1 + j * 3), by: "t1"
        });
      }
    });

    /* الحضور: آخر ٥ حصص لكل حلقة، والنهاردة في حلقة النور لسه فيه طلاب مش متسجلين */
    var GD = { g1: [0, 3, 6, 10, 13], g2: [3, 6, 10, 13, 17], g3: [2, 5, 9, 12, 16] };
    Object.keys(GD).forEach(function (gid) {
      GD[gid].forEach(function (back, idx) {
        db.students.filter(function (s) { return s.groupId === gid; }).forEach(function (s, si) {
          if (idx === 0 && gid === "g1" && si > 1) return; /* النهاردة: متسجل ٢ بس */
          var r = R(), st = r < .74 ? "present" : (r < .9 ? "late" : "absent");
          if (idx === 0 && gid === "g1" && si === 1) st = "absent";
          db.att.push({ id: "a" + db.att.length, studentId: s.id, date: ago(back), status: st });
        });
      });
    });

    /* تسجيلات تسميع */
    db.recs.push({
      id: "r1", studentId: "s2", surah: 113, from: 1, to: 5, ts: nowISO(), dur: 47,
      by: "student", status: "new", note: ""
    });
    db.recs.push({
      id: "r2", studentId: "s9", surah: 112, from: 1, to: 4, ts: new Date(Date.now() - 3 * 3600e3).toISOString(), dur: 33,
      by: "student", status: "new", note: ""
    });
    db.recs.push({
      id: "r3", studentId: "s1", surah: 103, from: 1, to: 3, ts: new Date(Date.now() - 26 * 3600e3).toISOString(), dur: 41,
      by: "student", status: "reviewed",
      review: {
        grade: "جيد جدًا", at: new Date(Date.now() - 20 * 3600e3).toISOString(), by: "t1",
        note: "ركّزي في المدود وآخر الآية، والباقي ممتاز ما شاء الله.",
        mistakes: [{ ayah: 2, word: 3, note: "مد الصلة" }, { ayah: 3, word: 1, note: "إدغام" }],
        voice: { dur: 8, url: "demo-note.mp3" }
      }
    });
    db.recs.push({
      id: "r4", studentId: "s6", surah: 108, from: 1, to: 3, ts: new Date(Date.now() - 50 * 3600e3).toISOString(), dur: 29,
      by: "student", status: "reviewed",
      review: { grade: "ممتاز", at: new Date(Date.now() - 46 * 3600e3).toISOString(), by: "t1", note: "ما شاء الله، تسميع متقن.", mistakes: [], voice: null }
    });

    /* شهادات */
    db.students.forEach(function (s) {
      var n = db.mem.filter(function (m) { return m.studentId === s.id && m.type === "new"; }).length;
      STAGES.forEach(function (st) {
        if (n >= st.need) issue(db, s, st, ago(30 - st.need));
      });
    });

    /* اختبارات */
    db.quizzes.push({ id: "q1", studentId: "s1", ts: new Date(Date.now() - 27 * 3600e3).toISOString(), score: 4, total: 5, items: [] });
    db.quizzes.push({ id: "q2", studentId: "s2", ts: new Date(Date.now() - 28 * 3600e3).toISOString(), score: 3, total: 5, items: [] });
    return db;
  }

  function issue(d, s, stage, at) {
    var id = "DT-" + (at || today()).slice(0, 4) + "-" + pad(d.seq++, 4);
    var g = d.groups.filter(function (x) { return x.id === s.groupId; })[0];
    var t = g ? d.teachers.filter(function (x) { return x.id === g.teacherId; })[0] : null;
    var cert = { id: id, studentId: s.id, stage: stage.id, stageName: stage.name, need: stage.need, surahs: (s.plan || PLAN).slice(0, stage.need), issuedAt: at || today(), teacher: t ? t.name : "", design: window.CERT_DEFAULT };
    d.certs.push(cert);
    return cert;
  }

  /* ---------- تحميل/حفظ ---------- */
  var cache = null;
  function load() {
    if (cache) return cache;
    try {
      var raw = localStorage.getItem(KEY + "." + SLUG);
      if (raw) { var d = JSON.parse(raw); if (d && d.v === 2) { cache = d; return cache; } }
    } catch (e) {}
    cache = seed();
    persist();
    return cache;
  }
  function persist() { try { localStorage.setItem(KEY + "." + SLUG, JSON.stringify(cache)); } catch (e) {} }
  function save() { persist(); if (window.TILAWA_API) pushSoon(); }
  function reset() { cache = null; try { localStorage.removeItem(KEY + "." + SLUG); } catch (e) {} load(); }

  /* ---------- استعلامات ---------- */
  function db() { return load(); }
  function students() { return db().students; }
  function groups() { return db().groups; }
  function teachers() { return db().teachers; }
  function byCode(code) { code = String(code || "").toUpperCase(); return db().students.filter(function (s) { return s.code === code; })[0] || null; }
  function byId(id) { return db().students.filter(function (s) { return s.id === id; })[0] || null; }
  function group(id) { return db().groups.filter(function (g) { return g.id === id; })[0] || null; }
  function teacherName(d, s) { var g = group(s.groupId); var t = g ? d.teachers.filter(function (x) { return x.id === g.teacherId; })[0] : null; return t ? t.name : ""; }
  function groupStudents(gid) { return db().students.filter(function (s) { return !gid || s.groupId === gid; }); }
  function memOf(id) { return db().mem.filter(function (m) { return m.studentId === id; }); }
  function attOf(id) { return db().att.filter(function (a) { return a.studentId === id; }); }
  function recsOf(id) { return db().recs.filter(function (r) { return r.studentId === id; }).sort(function (a, b) { return a.ts < b.ts ? 1 : -1; }); }
  function recsAll() { return db().recs.slice().sort(function (a, b) { return a.ts < b.ts ? 1 : -1; }); }
  function certsOf(id) { return db().certs.filter(function (c) { return c.studentId === id; }); }
  function certById(cid) { return db().certs.filter(function (c) { return c.id === cid; })[0] || null; }
  function quizzesOf(id) { return db().quizzes.filter(function (q) { return q.studentId === id; }).sort(function (a, b) { return a.ts < b.ts ? 1 : -1; }); }

  function progress(s) {
    var done = memOf(s.id).filter(function (m) { return m.type === "new"; }).length;
    var total = (s.plan || PLAN).length;
    return { done: done, total: total, pct: Math.min(100, Math.round(done / total * 100)) };
  }
  function memNext(s) {
    var done = memOf(s.id).filter(function (m) { return m.type === "new"; }).length;
    return (s.plan || PLAN)[done] || null;
  }
  function attStats(s, days) {
    var since = ago(days || 30);
    var list = attOf(s.id).filter(function (a) { return a.date >= since; });
    var p = list.filter(function (a) { return a.status === "present"; }).length;
    var l = list.filter(function (a) { return a.status === "late"; }).length;
    var ab = list.filter(function (a) { return a.status === "absent"; }).length;
    return { present: p, late: l, absent: ab, total: list.length, pct: list.length ? Math.round((p + l) / list.length * 100) : 0 };
  }
  function weekOf(s, days) {
    var since = ago(days || 7);
    var mem = memOf(s.id).filter(function (m) { return m.date >= since; });
    var att = attOf(s.id).filter(function (a) { return a.date >= since; });
    var recs = recsOf(s.id).filter(function (r) { return String(r.ts).slice(0, 10) >= since; });
    var quizes = quizzesOf(s.id).filter(function (q) { return String(q.ts).slice(0, 10) >= since; });
    return { mem: mem, att: att, recs: recs, quizzes: quizes };
  }
  function lastAtt(s) { var l = attOf(s.id).sort(function (a, b) { return a.date < b.date ? 1 : -1; }); return l.length ? l[0] : null; }
  function lastGrade(s) { var l = memOf(s.id).sort(function (a, b) { return a.date < b.date ? 1 : -1; }); return l.length ? l[0].grade : "—"; }
  function nextStage(s) {
    var done = memOf(s.id).filter(function (m) { return m.type === "new"; }).length;
    var earned = certsOf(s.id).map(function (c) { return c.stage; });
    for (var i = 0; i < STAGES.length; i++) {
      if (earned.indexOf(STAGES[i].id) < 0) return { stage: STAGES[i], done: done, ready: done >= STAGES[i].need };
    }
    return null;
  }

  /* ---------- تعديلات ---------- */
  function setAtt(studentId, status, date) {
    var d = db(), date2 = date || today();
    var ex = d.att.filter(function (a) { return a.studentId === studentId && a.date === date2; })[0];
    if (ex) ex.status = status;
    else d.att.push({ id: "a" + Date.now() + Math.floor(Math.random() * 99), studentId: studentId, date: date2, status: status });
    save(); return status;
  }
  function addMem(studentId, o) {
    var d = db();
    d.mem.push({ id: "m" + Date.now(), studentId: studentId, surah: +o.surah, from: +o.from || 1, to: +o.to || ayahCount(o.surah), grade: o.grade || "جيد", type: o.type || "new", date: o.date || today(), by: o.by || "t1" });
    save();
  }
  function addRec(o) {
    var d = db();
    var r = { id: "r" + Date.now(), studentId: o.studentId, surah: +o.surah, from: +o.from || 1, to: +o.to || ayahCount(o.surah), ts: nowISO(), dur: Math.round(o.dur || 0), by: o.by || "student", status: "new", note: o.note || "" };
    d.recs.push(r);
    if (o.audio) putAudio(r.id, o.audio);
    save(); return r;
  }
  function reviewRec(id, rv) {
    var r = db().recs.filter(function (x) { return x.id === id; })[0];
    if (!r) return null;
    r.status = "reviewed";
    r.review = { grade: rv.grade, note: rv.note || "", mistakes: rv.mistakes || [], voice: rv.voice || null, at: nowISO(), by: rv.by || "t1" };
    if (rv.voiceAudio) putAudio(id + ".voice", rv.voiceAudio);
    save(); return r;
  }
  function addQuiz(o) {
    var d = db();
    var q = { id: "q" + Date.now(), studentId: o.studentId, ts: nowISO(), score: o.score, total: o.total, items: o.items || [] };
    d.quizzes.push(q); save(); return q;
  }
  function issueCert(studentId) {
    var s = byId(studentId), ns = nextStage(s);
    if (!ns || !ns.ready) return null;
    var c = issue(db(), s, ns.stage, today());
    save(); return c;
  }
  function setParentPhone(studentId, phone) { var s = byId(studentId); if (s) { s.phone = phone; save(); } }

  function mergeRec(o) {
    var d = db();
    if (d.recs.some(function (r) { return r.id === o.id; })) return false;
    d.recs.push({ id: o.id, studentId: o.studentId, surah: +o.surah, from: +o.from, to: +o.to, ts: o.ts, dur: +o.dur, by: "student", status: "new", remoteUrl: o.remoteUrl || "" });
    save(); return true;
  }
  function mergeFeedback(o) {
    var d = db();
    var r = d.recs.filter(function (x) { return x.id === o.rec; })[0];
    if (!r || r.status === "reviewed") return false;
    r.status = "reviewed";
    r.review = { grade: o.grade, note: o.note || "", mistakes: o.marks || [], voice: null, at: o.at || nowISO(), by: "t1" };
    save(); return true;
  }
  /* ---------- صوت التسجيلات (مخزن مشترك بين صفحات نفس المتصفح) ---------- */
  var AKEY = "tilaawa.audio.";
  function putAudio(id, dataUrl) {
    try { localStorage.setItem(AKEY + id, dataUrl); } catch (e) { pruneAudio(); try { localStorage.setItem(AKEY + id, dataUrl); } catch (e2) {} }
  }
  function audio(id) { try { return localStorage.getItem(AKEY + id); } catch (e) { return null; } }
  function pruneAudio() {
    try {
      var keys = [];
      for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k.indexOf(AKEY) === 0) keys.push(k); }
      keys.slice(0, Math.max(0, keys.length - 2)).forEach(function (k) { localStorage.removeItem(k); });
    } catch (e) {}
  }

  /* ---------- كارت ولي الأمر ---------- */
  function weekCard(s) {
    var w = weekOf(s, 7), st = attStats(s, 7);
    var grades = w.mem.map(function (m) { return m.grade; });
    var rank = { "ممتاز": 4, "جيد جدًا": 3, "جيد": 2, "يحتاج مراجعة": 1 };
    var worst = grades.sort(function (a, b) { return (rank[a] || 0) - (rank[b] || 0); })[0] || lastGrade(s);
    var rec = w.recs.filter(function (r) { return r.status === "reviewed"; })[0] || null;
    var note = rec && rec.review ? rec.review.note : "";
    return { att: st, mem: w.mem, recs: w.recs, quizzes: w.quizzes, grade: worst, note: note, teacher: teacherName(db(), s) };
  }
  function cardText(s) {
    var c = weekCard(s), p = progress(s);
    var lines = [];
    lines.push("متابعة أسبوعية — " + C.name);
    lines.push("الطالب: " + s.name + " · " + (group(s.groupId) || {}).name);
    lines.push("");
    lines.push("الحضور: " + ar(c.att.present + c.att.late) + " من " + ar(c.att.total) + (c.att.absent ? " (غياب " + ar(c.att.absent) + ")" : ""));
    if (c.mem.length) {
      lines.push("الحفظ والمراجعة:");
      c.mem.forEach(function (m) {
        lines.push("• " + surahName(m.surah) + " " + ar(m.from) + "-" + ar(m.to) + (m.type === "new" ? " (جديد)" : " (مراجعة)") + " — " + m.grade);
      });
    } else lines.push("الحفظ: لسه مفيش تسجيل حفظ الأسبوع ده");
    if (c.recs.length) lines.push("تسميع مسجّل: " + ar(c.recs.length) + " (اتصحح " + ar(c.recs.filter(function (r) { return r.status === "reviewed"; }).length) + ")");
    lines.push("التقدير العام: " + c.grade);
    if (c.note) lines.push("ملاحظة " + c.teacher + ": " + c.note);
    lines.push("");
    lines.push("الحفظ: " + ar(p.done) + " من " + ar(p.total) + " سورة (" + ar(p.pct) + "٪)");
    lines.push("للتفاصيل: " + (C.phone ? "اتصل بالمركز " + C.phone : "المركز"));
    return lines.join("\n");
  }

  /* ---------- مزامنة اختيارية ---------- */
  var t = null;
  function pushSoon() {
    if (!window.TILAWA_API) return;
    clearTimeout(t);
    t = setTimeout(function () {
      fetch(window.TILAWA_API.replace(/\/$/, "") + "/state", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ center: SLUG, at: nowISO(), students: db().students, mem: db().mem, att: db().att, recs: db().recs.map(function (r) { return Object.assign({}, r); }), certs: db().certs })
      }).catch(function () {});
    }, 800);
  }

  return {
    C: C, SLUG: SLUG, PLAN: PLAN, GRADES: GRADES, STAGES: STAGES,
    ar: ar, dmy: dmy, dayName: dayName, today: today, ago: ago, iso: iso,
    surahName: surahName, ayahCount: ayahCount, ayahText: ayahText,
    db: db, save: save, reset: reset,
    students: students, groups: groups, teachers: teachers, byCode: byCode, byId: byId, group: group,
    groupStudents: groupStudents, teacherName: teacherName,
    memOf: memOf, attOf: attOf, recsOf: recsOf, recsAll: recsAll, certsOf: certsOf, certById: certById, quizzesOf: quizzesOf,
    progress: progress, memNext: memNext, attStats: attStats, weekOf: weekOf, lastAtt: lastAtt, lastGrade: lastGrade, nextStage: nextStage,
    setAtt: setAtt, addMem: addMem, addRec: addRec, reviewRec: reviewRec, addQuiz: addQuiz, issueCert: issueCert, setParentPhone: setParentPhone,
    audio: audio, putAudio: putAudio, mergeRec: mergeRec, mergeFeedback: mergeFeedback, weekCard: weekCard, cardText: cardText
  };
})();
