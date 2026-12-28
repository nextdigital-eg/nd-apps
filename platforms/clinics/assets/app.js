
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
  var S = window.Store, C = window.CLINIC;
  var view = document.getElementById("view");
  var tabbar = document.getElementById("tabbar");
  var modal = document.getElementById("modal");
  var toastEl = document.getElementById("toast");

  window.STATE = {
    lang: "ar", view: "today", mode: "reception",
    date: S.todayISO(), docFilter: "all", doctorSel: (C.doctors[0] || {}).id,
    patientId: null, search: "", remTab: "today",
    book: { step: 1, serviceId: "", doctorId: "", date: S.todayISO(), time: "", mode: "new", name: "", phone: "", notes: "", existingId: "", q: "", done: false, lastId: null }
  };
  var ST = window.STATE;

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function L(obj, base) { return ST.lang === "ar" ? obj[base] : (obj[base + "En"] || obj[base]); }
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(toastEl._t); toastEl._t = setTimeout(function () { toastEl.classList.remove("show"); }, 1900);
  }
  function closeSheet() { modal.hidden = true; modal.innerHTML = ""; if (window.render) window.render(); else if (typeof render === "function") render(); }
  function openSheet(html) { modal.innerHTML = '<div class="sheet">' + html + "</div>"; modal.hidden = false; }
  modal.addEventListener("click", function (e) { if (e.target === modal) closeSheet(); });

  function statusPill(st) { return '<span class="pill ' + st + '">' + window.t("st_" + st) + "</span>"; }
  function apptWaText(a, kind) {
    var p = S.patient(a.patientId), d = S.doctor(a.doctorId);
    var vars = {
      name: p ? p.name : "", clinic: ST.lang === "ar" ? S.data.clinic.name : (S.data.clinic.nameEn || S.data.clinic.name),
      doctor: d ? (ST.lang === "ar" ? d.name : (d.nameEn || d.name)) : "",
      date: S.fmtDate(a.date), time: S.timeLabel(a.time), price: (function () { var s = S.service(a.serviceId); return s ? s.price : ""; })()
    };
    var tpl = kind === "reminder" ? (S.data.clinic.template || window.t("wa_reminder")) : window.t("wa_confirm");
    return tpl.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
  }
  function waHref(a, kind) {
    var p = S.patient(a.patientId);
    var target = kind === "confirm" ? (S.data.clinic.phone || "01041665487") : (p && p.phone);
    return S.wa(target, apptWaText(a, kind));
  }
  function stats(list) {
    var c = { booked: 0, arrived: 0, in_progress: 0, done: 0 };
    list.forEach(function (a) { if (c[a.status] != null) c[a.status]++; });
    return c;
  }
  function emptyState(txt) { return '<div class="empty"><span class="big">🗓️</span>' + esc(txt) + "</div>"; }
  function apptCard(a, opts) {
    opts = opts || {};
    var p = S.patient(a.patientId), d = S.doctor(a.doctorId), sv = S.service(a.serviceId);
    var acts = [];
    if (!opts.noActions) {
      if (a.status === "booked") acts.push('<button class="btn sm primary" data-act="status" data-id="' + a.id + '" data-st="arrived">' + window.t("act_checkin") + "</button>");
      if (a.status === "arrived") acts.push('<button class="btn sm primary" data-act="status" data-id="' + a.id + '" data-st="in_progress">' + window.t("act_start") + "</button>");
      if (a.status === "in_progress") acts.push('<button class="btn sm primary" data-act="status" data-id="' + a.id + '" data-st="done">' + window.t("act_finish") + "</button>");
      if (a.status === "booked" || a.status === "arrived") acts.push('<button class="btn sm" data-act="status" data-id="' + a.id + '" data-st="no_show">' + window.t("act_noshow") + "</button>");
      acts.push('<button class="btn sm" data-act="file" data-id="' + a.patientId + '">' + window.t("act_file") + "</button>");
      acts.push('<a class="btn sm wa" href="' + waHref(a, "reminder") + '" target="_blank" rel="noopener">' + window.t("act_wa") + "</a>");
    }
    return '<div class="appt"><div class="time">' + S.timeLabel(a.time) + "<small>" + (sv ? esc(L(sv, "name")) : "") + "</small></div>" +
      '<div class="body"><div class="name">' + esc(p ? p.name : "—") + statusPill(a.status) + "</div>" +
      '<div class="meta">' + esc(d ? L(d, "name") : "") + (p && p.phone ? " · " + esc(p.phone) : "") + "</div>" +
      (a.diagnosis ? '<div class="meta">🩺 ' + esc(a.diagnosis) + "</div>" : "") +
      (acts.length ? '<div class="actions">' + acts.join("") + "</div>" : "") +
      "</div></div>";
  }

  function modeSeg() {
    return '<div class="seg"><button data-act="mode" data-v="reception" class="' + (ST.mode === "reception" ? "active" : "") + '">' + window.t("mode_reception") + '</button>' +
      '<button data-act="mode" data-v="doctor" class="' + (ST.mode === "doctor" ? "active" : "") + '">' + window.t("mode_doctor") + "</button></div>";
  }
  function dateStrip() {
    var days = [];
    for (var i = -1; i <= 5; i++) days.push(S.addDays(S.todayISO(), i));
    return '<div class="datestrip">' + days.map(function (d) {
      var sd = S.shortDay(d);
      return '<button class="dchip ' + (d === ST.date ? "active" : "") + '" data-act="date" data-d="' + d + '"><span>' + sd.day + "</span><b>" + sd.num + "</b><span>" + sd.mon + "</span></button>";
    }).join("") + "</div>";
  }

  function viewToday() {
    var list = S.apptsOn(ST.date).filter(function (a) { return ST.docFilter === "all" || a.doctorId === ST.docFilter; });
    var c = stats(list);
    var seg = modeSeg();
    var strip = dateStrip();
    var chips = '<div class="chips"><button class="chip ' + (ST.docFilter === "all" ? "active" : "") + '" data-act="docfilter" data-d="all">' + window.t("all_doctors") + "</button>" +
      S.data.doctors.map(function (d) {
        return '<button class="chip ' + (ST.docFilter === d.id ? "active" : "") + '" data-act="docfilter" data-d="' + d.id + '">' + esc(L(d, "name")) + "</button>";
      }).join("") + "</div>";
    var stat = '<div class="stats">' +
      '<div class="stat"><b>' + c.booked + "</b><span>" + window.t("s_booked") + "</span></div>" +
      '<div class="stat"><b>' + c.arrived + "</b><span>" + window.t("s_arrived") + "</span></div>" +
      '<div class="stat"><b>' + c.in_progress + "</b><span>" + window.t("s_in") + "</span></div>" +
      '<div class="stat"><b>' + c.done + "</b><span>" + window.t("s_done") + "</span></div></div>";
    var body = list.length ? list.map(function (a) { return apptCard(a); }).join("") : emptyState(window.t("today_empty"));
    return seg + strip + stat + chips + '<div class="section-title"><h2>' + window.t("today_title") + '</h2><span class="muted">' + list.length + "</span></div>" + body;
  }

  function viewDoctor() {
    var doc = S.doctor(ST.doctorSel) || S.data.doctors[0];
    if (doc) ST.doctorSel = doc.id;
    var list = S.apptsOn(ST.date).filter(function (a) { return a.doctorId === ST.doctorSel; });
    var c = stats(list);
    var chips = '<div class="chips">' + S.data.doctors.map(function (d) {
      return '<button class="chip ' + (ST.doctorSel === d.id ? "active" : "") + '" data-act="docsel" data-d="' + d.id + '">' + esc(L(d, "name")) + "</button>";
    }).join("") + "</div>";
    var head = doc ? '<div class="card"><div class="hstack" style="justify-content:space-between"><div><b style="font-size:16px">' + esc(L(doc, "name")) + '</b><div class="muted">' + esc(L(doc, "spec")) + "</div></div>" +
      '<div class="center"><b style="font-size:22px;color:var(--brand)">' + list.length + '</b><div class="muted">' + window.t("visits") + "</div></div></div></div>" : "";
    var stat = '<div class="stats">' +
      '<div class="stat"><b>' + c.booked + "</b><span>" + window.t("s_booked") + "</span></div>" +
      '<div class="stat"><b>' + c.arrived + "</b><span>" + window.t("s_arrived") + "</span></div>" +
      '<div class="stat"><b>' + c.in_progress + "</b><span>" + window.t("s_in") + "</span></div>" +
      '<div class="stat"><b>' + c.done + "</b><span>" + window.t("s_done") + "</span></div></div>";
    var rows = list.length ? list.map(function (a) {
      var extra = '<div class="actions"><button class="btn sm primary" data-act="visit" data-id="' + a.id + '">' + window.t("act_edit") + " · " + window.t("file_diagnosis") + "</button>" +
        '<button class="btn sm" data-act="file" data-id="' + a.patientId + '">' + window.t("act_file") + "</button>" +
        '<a class="btn sm wa" href="' + waHref(a, "reminder") + '" target="_blank" rel="noopener">' + window.t("act_wa") + "</a></div>";
      return apptCard(a, { noActions: true }).replace("</div></div>", extra + "</div></div>");
    }).join("") : emptyState(window.t("doctor_empty"));
    return modeSeg() + dateStrip() + chips + head + stat + '<div class="section-title"><h2>' + window.t("doctor_today") + '</h2><span class="muted">' + S.fmtDate(ST.date) + "</span></div>" + rows;
  }

  function summaryRows(a) {
    var p = S.patient(a.patientId), d = S.doctor(a.doctorId), sv = S.service(a.serviceId);
    return '<div class="kv"><span>' + window.t("common_patient") + "</span><b>" + esc(p ? p.name : "") + "</b></div>" +
      '<div class="kv"><span>' + window.t("common_doctor") + "</span><b>" + esc(d ? L(d, "name") : "") + "</b></div>" +
      '<div class="kv"><span>' + window.t("common_date") + "</span><b>" + S.fmtDate(a.date) + "</b></div>" +
      '<div class="kv"><span>' + window.t("common_time") + "</span><b>" + S.timeLabel(a.time) + "</b></div>" +
      '<div class="kv"><span>' + window.t("common_price") + "</span><b>" + (sv ? sv.price : 0) + " " + window.t("common_egp") + "</b></div>";
  }

  function viewBook() {
    var b = ST.book;
    if (b.done) {
      var a = S.data.appointments.find(function (x) { return x.id === b.lastId; });
      return '<div class="card center"><div style="font-size:44px">✅</div><h3>' + window.t("book_done_t") + "</h3>" +
        '<p class="muted">' + window.t("book_done_b") + "</p>" +
        (a ? '<div class="hr"></div>' + summaryRows(a) : "") +
        '<div class="hstack" style="justify-content:center;margin-top:12px">' +
        (a ? '<a class="btn wa" data-live="1" href="' + waHref(a, "confirm") + '" target="_blank" rel="noopener">' + window.t("act_wa") + "</a>" : "") +
        '<button class="btn primary" data-act="book_reset">' + window.t("book_again") + "</button></div></div>";
    }
    var steps = '<div class="steps">' + [1, 2, 3, 4].map(function (n) { return '<div class="s ' + (b.step >= n ? "on" : "") + '"></div>'; }).join("") + "</div>";
    var titles = { 1: "book_step1", 2: "book_step2", 3: "book_step3", 4: "book_step4" };
    var html = steps + '<div class="section-title"><h2>' + window.t(titles[b.step]) + '</h2><span class="muted">' + window.t("book_title") + "</span></div>";

    if (b.step === 1) {
      html += '<div class="card"><h3>' + window.t("book_service") + "</h3>" + S.data.services.map(function (s) {
        return '<button class="lrow pickrow" data-act="book_service" data-d="' + s.id + '"><span class="av">' + (b.serviceId === s.id ? "✓" : "•") + '</span>' +
          '<span class="grow"><b>' + esc(L(s, "name")) + "</b><small>" + s.price + " " + window.t("common_egp") + " · " + s.min + " " + window.t("common_min") + "</small></span></button>";
      }).join("") + "</div>";
      html += '<div class="card"><h3>' + window.t("book_doctor") + "</h3>" + S.data.doctors.map(function (d) {
        return '<button class="lrow pickrow" data-act="book_doctor" data-d="' + d.id + '"><span class="av">' + esc(L(d, "name").replace("د. ", "").charAt(0)) + '</span>' +
          '<span class="grow"><b>' + esc(L(d, "name")) + "</b><small>" + esc(L(d, "spec")) + "</small></span></button>";
      }).join("") + "</div>";
      html += '<button class="btn primary block" data-act="book_next" data-n="2">' + window.t("book_next") + "</button>";
    }

    if (b.step === 2) {
      var days = [];
      for (var i = 0; i < 14; i++) days.push(S.addDays(S.todayISO(), i));
      html += '<div class="card"><h3>' + window.t("book_date") + '</h3><div class="datestrip">' + days.map(function (d) {
        var sd = S.shortDay(d);
        return '<button class="dchip ' + (d === b.date ? "active" : "") + '" data-act="book_date" data-d="' + d + '"><span>' + sd.day + "</span><b>" + sd.num + "</b><span>" + sd.mon + "</span></button>";
      }).join("") + "</div></div>";
      var slots = b.doctorId ? S.slotsFor(b.doctorId, b.date) : [];
      html += '<div class="card"><h3>' + window.t("book_slot") + "</h3>" + (slots.length ?
        '<div class="slots">' + slots.map(function (s) {
          return '<button class="slot ' + (b.time === s.time ? "active" : "") + '" data-act="book_time" data-d="' + s.time + '" ' + (s.free ? "" : "disabled") + ">" + S.timeLabel(s.time) + "</button>";
        }).join("") + "</div>" : '<p class="muted">' + window.t("book_pick_first") + "</p>") + "</div>";
      html += '<div class="hstack"><button class="btn ghost" data-act="book_next" data-n="1">' + window.t("book_back") + '</button><button class="btn primary" style="flex:1;justify-content:center" data-act="book_next" data-n="3">' + window.t("book_next") + "</button></div>";
    }

    if (b.step === 3) {
      var seg = '<div class="seg" style="margin-bottom:12px"><button data-act="book_pmode" data-v="new" class="' + (b.mode === "new" ? "active" : "") + '">' + window.t("book_patient_new") + '</button>' +
        '<button data-act="book_pmode" data-v="old" class="' + (b.mode === "old" ? "active" : "") + '">' + window.t("book_patient_old") + "</button></div>";
      if (b.mode === "new") {
        html += '<div class="card">' + seg +
          '<div class="field"><label>' + window.t("book_name") + '</label><input id="bkName" value="' + esc(b.name) + '"></div>' +
          '<div class="field"><label>' + window.t("book_phone") + '</label><input id="bkPhone" inputmode="tel" value="' + esc(b.phone) + '" placeholder="01xxxxxxxxx"></div>' +
          '<div class="field"><label>' + window.t("book_notes") + ' <span class="muted">(' + window.t("common_optional") + ')</span></label><textarea id="bkNotes">' + esc(b.notes) + "</textarea></div></div>";
      } else {
        html += '<div class="card">' + seg + '<div class="field"><input id="bkSearch" placeholder="' + window.t("book_search") + '" value="' + esc(b.q || "") + '"></div>' +
          '<div id="bkList">' + S.data.patients.filter(function (p) {
            var q = (b.q || "").trim().toLowerCase();
            return !q || p.name.toLowerCase().indexOf(q) > -1 || String(p.phone).indexOf(q) > -1;
          }).map(function (p) {
            return '<button class="lrow pickrow" data-act="book_existing" data-d="' + p.id + '"><span class="av">' + esc(p.name.charAt(0)) + '</span>' +
              '<span class="grow"><b>' + esc(p.name) + "</b><small>" + esc(p.phone) + "</small></span>" +
              (b.existingId === p.id ? '<span class="pill done">✓</span>' : "") + "</button>";
          }).join("") + "</div></div>";
      }
      html += '<div class="hstack"><button class="btn ghost" data-act="book_next" data-n="2">' + window.t("book_back") + '</button><button class="btn primary" style="flex:1;justify-content:center" data-act="book_next" data-n="4">' + window.t("book_next") + "</button></div>";
    }

    if (b.step === 4) {
      var sv = S.service(b.serviceId), dc = S.doctor(b.doctorId);
      var pname = b.mode === "old" ? (S.patient(b.existingId) || {}).name : b.name;
      html += '<div class="card"><h3>' + window.t("book_step4") + "</h3>" +
        '<div class="kv"><span>' + window.t("common_patient") + "</span><b>" + esc(pname || "—") + "</b></div>" +
        '<div class="kv"><span>' + window.t("common_doctor") + "</span><b>" + esc(dc ? L(dc, "name") : "—") + "</b></div>" +
        '<div class="kv"><span>' + window.t("common_service") + "</span><b>" + esc(sv ? L(sv, "name") : "—") + "</b></div>" +
        '<div class="kv"><span>' + window.t("common_date") + "</span><b>" + S.fmtDate(b.date) + "</b></div>" +
        '<div class="kv"><span>' + window.t("common_time") + "</span><b>" + S.timeLabel(b.time) + "</b></div>" +
        '<div class="kv"><span>' + window.t("common_price") + "</span><b>" + (sv ? sv.price : 0) + " " + window.t("common_egp") + "</b></div></div>";
      html += '<div class="hstack"><button class="btn ghost" data-act="book_next" data-n="3">' + window.t("book_back") + '</button><button class="btn primary" style="flex:1;justify-content:center" data-act="book_submit">' + window.t("book_confirm") + "</button></div>";
    }
    return html;
  }

  function viewPatients() {
    var q = (ST.search || "").trim().toLowerCase();
    var list = S.data.patients.filter(function (p) {
      return !q || p.name.toLowerCase().indexOf(q) > -1 || String(p.phone).indexOf(q) > -1;
    });
    var rows = list.length ? list.map(function (p) {
      var visits = S.data.appointments.filter(function (a) { return a.patientId === p.id && a.status === "done"; }).length;
      return '<button class="lrow pickrow" data-act="file" data-id="' + p.id + '"><span class="av">' + esc(p.name.charAt(0)) + '</span>' +
        '<span class="grow"><b>' + esc(p.name) + "</b><small>" + esc(p.phone) + " · " + visits + " " + window.t("visits") + "</small></span><span>›</span></button>";
    }).join("") : '<div class="empty"><span class="big">🔍</span>' + window.t("patients_empty") + "</div>";
    return '<div class="toolbar"><div class="searchbox" style="flex:1"><span class="i">🔍</span><input id="patSearch" placeholder="' + window.t("patients_search") + '" value="' + esc(ST.search) + '"></div>' +
      '<button class="btn primary" data-act="pat_new">+</button></div>' +
      '<div class="section-title"><h2>' + window.t("patients_title") + '</h2><span class="muted">' + list.length + "</span></div>" +
      '<div class="card" style="padding:2px 14px">' + rows + "</div>";
  }

  function viewFile() {
    var p = S.patient(ST.patientId);
    if (!p) return emptyState(window.t("patients_empty"));
    var visits = S.data.appointments.filter(function (a) { return a.patientId === p.id; })
      .sort(function (a, b) { return (b.date + b.time).localeCompare(a.date + a.time); });
    var done = visits.filter(function (a) { return a.status === "done"; });
    var head = '<div class="card"><div class="hstack" style="justify-content:space-between;align-items:flex-start">' +
      '<div class="hstack"><span class="av" style="width:46px;height:46px;font-size:18px">' + esc(p.name.charAt(0)) + '</span><div><b style="font-size:16px">' + esc(p.name) + '</b><div class="muted">' + esc(p.phone || window.t("no_phone")) + "</div></div></div>" +
      '<div class="hstack"><a class="btn sm wa" href="' + S.wa(p.phone, window.t("wa_general", { clinic: S.data.clinic.name })) + '" target="_blank" rel="noopener">' + window.t("act_wa") + "</a>" +
      '<a class="btn sm" href="tel:' + esc(p.phone) + '">' + window.t("act_call") + "</a></div></div>" +
      '<div class="hr"></div><div class="stats" style="grid-template-columns:repeat(3,1fr)">' +
      '<div class="stat"><b>' + done.length + "</b><span>" + window.t("file_total_visits") + "</span></div>" +
      '<div class="stat"><b>' + (p.age || "—") + "</b><span>" + window.t("file_age") + "</span></div>" +
      '<div class="stat"><b>' + (done.length ? S.shortDay(done[0].date).num + " " + S.shortDay(done[0].date).mon : "—") + "</b><span>" + window.t("file_last_visit") + "</span></div></div></div>";
    var noteCard = '<div class="card"><h3>' + window.t("file_notes") + '</h3><textarea id="fileNotes" style="width:100%;min-height:80px;border:1px solid var(--line);border-radius:11px;padding:11px 12px;font-size:14px;background:#fff;outline:none">' + esc(p.notes || "") + "</textarea>" +
      '<button class="btn primary" data-act="file_save_notes" data-id="' + p.id + '">' + window.t("act_save") + "</button></div>";
    var hist = '<div class="section-title"><h2>' + window.t("file_history") + '</h2><span class="muted">' + visits.length + "</span></div>" +
      (visits.length ? visits.map(function (a) {
        var d = S.doctor(a.doctorId), sv = S.service(a.serviceId);
        return '<div class="card"><div class="hstack" style="justify-content:space-between"><b>' + S.fmtDate(a.date) + " · " + S.timeLabel(a.time) + "</b>" + statusPill(a.status) + "</div>" +
          '<div class="muted">' + esc(d ? L(d, "name") : "") + (sv ? " · " + esc(L(sv, "name")) : "") + "</div>" +
          (a.diagnosis ? '<div style="margin-top:6px"><b>' + window.t("file_diagnosis") + ":</b> " + esc(a.diagnosis) + "</div>" : "") +
          (a.rx ? '<div style="margin-top:4px;white-space:pre-line"><b>' + window.t("file_rx") + ":</b> " + esc(a.rx) + "</div>" : "") +
          (a.notes ? '<div class="muted" style="margin-top:4px">' + esc(a.notes) + "</div>" : "") +
          '<div class="actions"><button class="btn sm" data-act="visit" data-id="' + a.id + '">' + window.t("act_edit") + "</button></div></div>";
      }).join("") : emptyState(window.t("file_novisits")));
    var del = '<button class="btn danger block" data-act="pat_del" data-id="' + p.id + '">' + window.t("act_delete") + " · " + window.t("common_patient") + "</button>";
    return '<button class="btn ghost sm" data-act="nav" data-v="patients" style="align-self:flex-start">‹ ' + window.t("nav_patients") + "</button>" + head + noteCard + hist + del;
  }

  function viewRem() {
    var t = S.todayISO(), tm = S.addDays(t, 1);
    var seg = '<div class="seg"><button data-act="remtab" data-v="today" class="' + (ST.remTab === "today" ? "active" : "") + '">' + window.t("rem_today") + '</button>' +
      '<button data-act="remtab" data-v="tomorrow" class="' + (ST.remTab === "tomorrow" ? "active" : "") + '">' + window.t("rem_tomorrow") + "</button></div>";
    var day = ST.remTab === "today" ? t : tm;
    var list = S.apptsOn(day).filter(function (a) { return a.status === "booked" || a.status === "arrived"; });
    var rows = list.length ? list.map(function (a) {
      var p = S.patient(a.patientId), d = S.doctor(a.doctorId);
      return '<div class="appt"><div class="time">' + S.timeLabel(a.time) + '</div><div class="body">' +
        '<div class="name">' + esc(p ? p.name : "") + (a.reminderSent ? '<span class="pill done">' + window.t("rem_sent") + "</span>" : "") + "</div>" +
        '<div class="meta">' + esc(p ? p.phone : "") + " · " + esc(d ? L(d, "name") : "") + "</div>" +
        '<div class="actions"><a class="btn sm wa" href="' + waHref(a, "reminder") + '" target="_blank" rel="noopener" data-act="rem_open" data-id="' + a.id + '">' + window.t("rem_send") + "</a>" +
        (a.reminderSent ? '<button class="btn sm" data-act="rem_unsend" data-id="' + a.id + '">' + window.t("act_cancel") + "</button>" :
          '<button class="btn sm primary" data-act="rem_sent" data-id="' + a.id + '">' + window.t("rem_mark_btn") + "</button>") +
        "</div></div></div>";
    }).join("") : '<div class="empty"><span class="big">💬</span>' + window.t("rem_empty") + "</div>";
    var tpl = S.data.clinic.template || window.t("wa_reminder");
    return seg + '<div class="note">' + window.t("rem_note") + "</div>" + rows +
      '<div class="card"><h3>' + window.t("rem_preview") + '</h3><div class="muted" style="white-space:pre-line">' + esc(tpl) + "</div>" +
      '<button class="btn sm ghost" style="margin-top:10px" data-act="nav" data-v="settings">' + window.t("set_template") + "</button></div>";
  }

  function viewSettings() {
    var c = S.data.clinic;
    var f = ST.form || {};
    function v(k, d) { return f[k] != null ? f[k] : (d == null ? "" : d); }
    var clinicCard = '<div class="card"><h3>' + window.t("set_clinic") + "</h3>" +
      '<div class="field"><label>' + window.t("set_name") + '</label><input id="sName" value="' + esc(v("sName", c.name)) + '"></div>' +
      '<div class="field"><label>' + window.t("set_name_en") + '</label><input id="sNameEn" dir="ltr" value="' + esc(v("sNameEn", c.nameEn)) + '"></div>' +
      '<div class="field"><label>' + window.t("set_tag") + '</label><input id="sTag" value="' + esc(v("sTag", c.tag)) + '"></div>' +
      '<div class="field"><label>' + window.t("set_wa") + '</label><input id="sWa" dir="ltr" inputmode="tel" value="' + esc(v("sWa", c.phone || "01041665487")) + '"><span class="hint">في نسختك، الرقم ده رقمك انت</span></div>' +
      '<div class="field"><label>' + window.t("set_addr") + '</label><input id="sAddr" value="' + esc(v("sAddr", c.address)) + '"></div>' +
      '<div class="row2"><div class="field"><label>' + window.t("set_start") + '</label><input id="sStart" type="time" value="' + esc(c.start) + '"></div>' +
      '<div class="field"><label>' + window.t("set_end") + '</label><input id="sEnd" type="time" value="' + esc(c.end) + '"></div></div>' +
      '<div class="field"><label>' + window.t("set_slot") + '</label><input id="sSlot" type="number" min="5" max="120" value="' + esc(c.slot) + '"></div>' +
      '<button class="btn primary block" data-act="set_save">' + window.t("act_save") + "</button></div>";

    var tplCard = '<div class="card"><h3>' + window.t("set_template") + '</h3>' +
      '<div class="field"><textarea id="sTpl" placeholder="' + window.t("wa_reminder") + '">' + esc(c.template || "") + "</textarea>" +
      '<div class="muted">' + window.t("set_template_hint") + "</div></div>" +
      '<button class="btn primary block" data-act="set_save">' + window.t("act_save") + "</button></div>";

    var docRows = S.data.doctors.map(function (d) {
      return '<div class="lrow"><span class="av">' + esc(L(d, "name").replace("د. ", "").charAt(0)) + '</span><span class="grow"><b>' + esc(L(d, "name")) + "</b><small>" + esc(L(d, "spec")) + "</small></span>" +
        '<button class="btn sm" data-act="doc_edit" data-id="' + d.id + '">' + window.t("act_edit") + "</button>" +
        '<button class="btn sm danger" data-act="doc_del" data-id="' + d.id + '">✕</button></div>';
    }).join("");
    var doctorsCard = '<div class="card"><h3>' + window.t("set_doctors") + "</h3>" + docRows +
      '<button class="btn primary block" style="margin-top:10px" data-act="doc_add">+ ' + window.t("set_add_doctor") + "</button></div>";

    var svcRows = S.data.services.map(function (s) {
      return '<div class="lrow"><span class="av">' + s.price + '</span><span class="grow"><b>' + esc(L(s, "name")) + "</b><small>" + s.min + " " + window.t("common_min") + " · " + s.price + " " + window.t("common_egp") + "</small></span>" +
        '<button class="btn sm" data-act="svc_edit" data-id="' + s.id + '">' + window.t("act_edit") + "</button>" +
        '<button class="btn sm danger" data-act="svc_del" data-id="' + s.id + '">✕</button></div>';
    }).join("");
    var servicesCard = '<div class="card"><h3>' + window.t("set_services") + "</h3>" + svcRows +
      '<button class="btn primary block" style="margin-top:10px" data-act="svc_add">+ ' + window.t("set_add_service") + "</button></div>";

    var langCard = '<div class="card"><h3>' + window.t("set_lang") + '</h3><div class="seg">' +
      '<button data-act="set_lang" data-v="ar" class="' + (ST.lang === "ar" ? "active" : "") + '">العربية</button>' +
      '<button data-act="set_lang" data-v="en" class="' + (ST.lang === "en" ? "active" : "") + '">English</button></div></div>';

    var dataCard = '<div class="card"><h3>' + window.t("set_data") + '</h3>' +
      '<div class="hstack"><button class="btn" data-act="set_export">' + window.t("set_export") + "</button>" +
      '<button class="btn" data-act="set_import">' + window.t("set_import") + "</button>" +
      '<button class="btn danger" data-act="set_reset">' + window.t("set_reset") + "</button></div>" +
      '<input type="file" id="importFile" accept="application/json" hidden>' +
      '<div class="note" style="margin-top:12px">' + window.t("set_demo_note") + "</div></div>";

    return '<div class="section-title"><h2>' + window.t("set_title") + '</h2><span class="badge-demo">' + window.t("landing_demo") + "</span></div>" +
      clinicCard + tplCard + doctorsCard + servicesCard + langCard + dataCard;
  }

  /* ---------- sheets ---------- */
  function sheetVisit(id) {
    var a = S.data.appointments.find(function (x) { return x.id === id; });
    if (!a) return;
    var p = S.patient(a.patientId), d = S.doctor(a.doctorId);
    openSheet('<h3>' + window.t("file_title") + " — " + esc(p ? p.name : "") + "</h3>" +
      '<div class="muted" style="margin-bottom:10px">' + esc(d ? L(d, "name") : "") + " · " + S.fmtDate(a.date) + " · " + S.timeLabel(a.time) + "</div>" +
      '<div class="field"><label>' + window.t("file_diagnosis") + '</label><textarea id="vDiag" placeholder="' + window.t("diagnosis_ph") + '">' + esc(a.diagnosis || "") + "</textarea></div>" +
      '<div class="field"><label>' + window.t("file_rx") + '</label><textarea id="vRx" placeholder="' + window.t("rx_ph") + '">' + esc(a.rx || "") + "</textarea></div>" +
      '<div class="field"><label>' + window.t("book_notes") + '</label><input id="vNotes" value="' + esc(a.notes || "") + '"></div>' +
      '<div class="hstack"><button class="btn ghost" data-act="close">' + window.t("act_cancel") + "</button>" +
      '<button class="btn primary" style="flex:1;justify-content:center" data-act="visit_save" data-id="' + a.id + '">' + window.t("save_visit") + "</button></div>");
  }
  function sheetPatient() {
    openSheet('<h3>' + window.t("patients_add") + "</h3>" +
      '<div class="field"><label>' + window.t("book_name") + '</label><input id="npName"></div>' +
      '<div class="field"><label>' + window.t("book_phone") + '</label><input id="npPhone" inputmode="tel" placeholder="01xxxxxxxxx"></div>' +
      '<div class="row2"><div class="field"><label>' + window.t("file_age") + '</label><input id="npAge" type="number" min="0" max="120"></div>' +
      '<div class="field"><label>' + window.t("file_gender") + '</label><select id="npGender"><option value="female">' + window.t("file_female") + '</option><option value="male">' + window.t("file_male") + "</option></select></div></div>" +
      '<div class="field"><label>' + window.t("file_notes") + '</label><textarea id="npNotes"></textarea></div>' +
      '<div class="hstack"><button class="btn ghost" data-act="close">' + window.t("act_cancel") + "</button>" +
      '<button class="btn primary" style="flex:1;justify-content:center" data-act="pat_save">' + window.t("act_save") + "</button></div>");
  }
  function sheetDoctor(id) {
    var d = id ? S.doctor(id) : null;
    openSheet('<h3>' + (d ? window.t("act_edit") : window.t("set_add_doctor")) + "</h3>" +
      '<div class="field"><label>' + window.t("book_name") + '</label><input id="dName" value="' + esc(d ? d.name : "") + '"></div>' +
      '<div class="field"><label>' + window.t("set_name_en") + '</label><input id="dNameEn" dir="ltr" value="' + esc(d ? (d.nameEn || "") : "") + '"></div>' +
      '<div class="field"><label>' + window.t("set_spec") + '</label><input id="dSpec" value="' + esc(d ? d.spec : "") + '"></div>' +
      '<div class="hstack"><button class="btn ghost" data-act="close">' + window.t("act_cancel") + "</button>" +
      '<button class="btn primary" style="flex:1;justify-content:center" data-act="doc_save" data-id="' + (id || "") + '">' + window.t("act_save") + "</button></div>");
  }
  function sheetService(id) {
    var s = id ? S.service(id) : null;
    openSheet('<h3>' + (s ? window.t("act_edit") : window.t("set_add_service")) + "</h3>" +
      '<div class="field"><label>' + window.t("common_service") + '</label><input id="sSvcName" value="' + esc(s ? s.name : "") + '"></div>' +
      '<div class="field"><label>' + window.t("set_name_en") + '</label><input id="sSvcNameEn" dir="ltr" value="' + esc(s ? (s.nameEn || "") : "") + '"></div>' +
      '<div class="row2"><div class="field"><label>' + window.t("set_price") + '</label><input id="sSvcPrice" type="number" min="0" value="' + (s ? s.price : 150) + '"></div>' +
      '<div class="field"><label>' + window.t("set_min") + '</label><input id="sSvcMin" type="number" min="5" max="180" value="' + (s ? s.min : 20) + '"></div></div>' +
      '<div class="hstack"><button class="btn ghost" data-act="close">' + window.t("act_cancel") + "</button>" +
      '<button class="btn primary" style="flex:1;justify-content:center" data-act="svc_save" data-id="' + (id || "") + '">' + window.t("act_save") + "</button></div>");
  }

  /* ---------- render ---------- */
  var TABS = [
    { v: "today", k: "nav_today", i: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>' },
    { v: "book", k: "nav_book", i: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>' },
    { v: "patients", k: "nav_patients", i: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.4"/><path d="M2.6 20a6.4 6.4 0 0 1 12.8 0"/><path d="M16.2 5.4a3.4 3.4 0 0 1 0 5.2M18 20a6.6 6.6 0 0 0-2.2-4.9"/></svg>' },
    { v: "reminders", k: "nav_rem", i: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.8a8.2 8.2 0 0 1-11.9 7.3L4 21l1.9-5.1A8.2 8.2 0 1 1 21 11.8z"/></svg>' },
    { v: "settings", k: "nav_set", i: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 12h16M4 17h16"/><circle cx="9" cy="7" r="2.2" fill="#fff"/><circle cx="15" cy="12" r="2.2" fill="#fff"/><circle cx="8" cy="17" r="2.2" fill="#fff"/></svg>' }
  ];
  function lockWa() {
    var links = document.querySelectorAll("a.wa");
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (a.getAttribute("data-live") === "1") { a.classList.remove("off"); continue; }
      a.removeAttribute("href");
      a.removeAttribute("target");
      a.setAttribute("aria-disabled", "true");
      a.classList.add("off");
      var nx = a.nextElementSibling;
      if (!(nx && nx.classList && nx.classList.contains("offnote"))) {
        var sp = document.createElement("span");
        sp.className = "offnote";
        sp.textContent = "متعطّل في النسخة التجريبية";
        if (a.parentNode) a.parentNode.insertBefore(sp, a.nextSibling);
      }
    }
  }

  function render() {
    var act = document.activeElement && document.activeElement.id;
    var pos = null;
    try { pos = document.activeElement.selectionStart; } catch (e) { }
    var L2 = window.I18N[ST.lang] || window.I18N.ar;
    document.documentElement.dir = L2.dir;
    document.documentElement.lang = ST.lang;
    var c = S.data.clinic;
    var name = ST.lang === "ar" ? c.name : (c.nameEn || c.name);
    var tag = ST.lang === "ar" ? c.tag : (c.tagEn || c.tag);
    document.title = name + " · " + window.t("book_title");
    document.getElementById("clinicName").textContent = name;
    document.getElementById("clinicTag").textContent = tag || "";
    document.getElementById("logo").textContent = C.letter || name.charAt(0);
    document.getElementById("langBtn").textContent = L2.langName;

    var html = "";
    if (ST.view === "today") html = ST.mode === "doctor" ? viewDoctor() : viewToday();
    else if (ST.view === "book") html = viewBook();
    else if (ST.view === "patients") html = viewPatients();
    else if (ST.view === "file") html = viewFile();
    else if (ST.view === "reminders") html = viewRem();
    else if (ST.view === "settings") html = viewSettings();
    view.innerHTML = html;
    view.scrollTop = 0;

    tabbar.innerHTML = TABS.map(function (t) {
      var on = ST.view === t.v || (t.v === "patients" && ST.view === "file");
      return '<button class="tab ' + (on ? "active" : "") + '" data-act="nav" data-v="' + t.v + '"><span class="ic">' + t.i + "</span>" + window.t(t.k) + "</button>";
    }).join("");

    lockWa();

    if (act) {
      var el = document.getElementById(act);
      if (el) { el.focus(); try { if (pos != null) el.setSelectionRange(pos, pos); } catch (e) { } }
    }
  }

  /* ---------- actions ---------- */
  function findAppt(id) { return S.data.appointments.find(function (a) { return a.id === id; }); }

  var ACT = {
    nav: function (d) { ST.view = d.v; render(); },
    mode: function (d) { ST.mode = d.v; render(); },
    date: function (d) { ST.date = d.d; render(); },
    docfilter: function (d) { ST.docFilter = d.d; render(); },
    docsel: function (d) { ST.doctorSel = d.d; render(); },
    close: function () { closeSheet(); },
    status: function (d) {
      var a = findAppt(d.id); if (!a) return;
      a.status = d.st; S.save();
      toast(window.t(d.st === "arrived" ? "toast_checkin" : d.st === "in_progress" ? "toast_started" : d.st === "done" ? "toast_done" : "toast_noshow"));
      render();
      if (d.st === "done") sheetVisit(a.id);
    },
    file: function (d) { ST.patientId = d.id; ST.view = "file"; render(); },
    visit: function (d) { sheetVisit(d.id); },
    pat_new: function () { sheetPatient(); },
    pat_save: function () {
      var name = (document.getElementById("npName").value || "").trim();
      var phone = (document.getElementById("npPhone").value || "").trim();
      if (!name || phone.replace(/\D/g, "").length < 8) { toast(window.t("toast_need_name")); return; }
      var p = S.addPatient({ name: name, phone: phone, age: Number(document.getElementById("npAge").value) || null, gender: document.getElementById("npGender").value, notes: document.getElementById("npNotes").value || "" });
      closeSheet(); toast(window.t("toast_saved")); ST.patientId = p.id; ST.view = "file"; render();
    },
    pat_del: function (d) {
      if (!confirm(window.t("file_del_confirm"))) return;
      S.delPatient(d.id); toast(window.t("toast_deleted")); ST.view = "patients"; ST.patientId = null; render();
    },
    file_save_notes: function (d) {
      var p = S.patient(d.id); if (!p) return;
      p.notes = document.getElementById("fileNotes").value; S.save(); toast(window.t("toast_saved"));
    },
    visit_save: function (d) {
      var a = findAppt(d.id); if (!a) return;
      a.diagnosis = document.getElementById("vDiag").value.trim();
      a.rx = document.getElementById("vRx").value.trim();
      a.notes = document.getElementById("vNotes").value.trim();
      if (a.status === "in_progress") a.status = "done";
      S.save(); closeSheet(); toast(window.t("visit_saved")); render();
    },
    book_service: function (d) { ST.book.serviceId = d.d; render(); },
    book_doctor: function (d) { ST.book.doctorId = d.d; ST.book.time = ""; render(); },
    book_date: function (d) { ST.book.date = d.d; ST.book.time = ""; render(); },
    book_time: function (d) { ST.book.time = d.d; render(); },
    book_pmode: function (d) { ST.book.mode = d.v; render(); },
    book_existing: function (d) { ST.book.existingId = d.d; render(); },
    book_next: function (d) {
      var b = ST.book, n = Number(d.n);
      if (n === 2 && (!b.serviceId || !b.doctorId)) { toast(window.t("book_pick_first")); return; }
      if (n === 3 && !b.time) { toast(window.t("book_pick_first")); return; }
      if (n === 4) {
        if (b.mode === "new") {
          b.name = (document.getElementById("bkName") || {}).value || "";
          b.phone = (document.getElementById("bkPhone") || {}).value || "";
          b.notes = (document.getElementById("bkNotes") || {}).value || "";
          if (!b.name.trim() || b.phone.replace(/\D/g, "").length < 8) { toast(window.t("toast_need_name")); return; }
        } else if (!b.existingId) { toast(window.t("toast_need_name")); return; }
      }
      b.step = n; render();
    },
    book_submit: function () {
      var b = ST.book;
      var pid = b.mode === "old" ? b.existingId : S.addPatient({ name: b.name.trim(), phone: b.phone.trim(), age: null, gender: "", notes: "" }).id;
      var a = S.addAppt({ patientId: pid, doctorId: b.doctorId, serviceId: b.serviceId, date: b.date, time: b.time, notes: b.notes || "" });
      b.done = true; b.lastId = a.id; toast(window.t("toast_booked")); render();
    },
    book_reset: function () {
      ST.book = { step: 1, serviceId: "", doctorId: "", date: S.todayISO(), time: "", mode: "new", name: "", phone: "", notes: "", existingId: "", q: "", done: false, lastId: null };
      render();
    },
    remtab: function (d) { ST.remTab = d.v; render(); },
    rem_sent: function (d) { var a = findAppt(d.id); if (a) { a.reminderSent = true; S.save(); toast(window.t("toast_sent")); render(); } },
    rem_unsend: function (d) { var a = findAppt(d.id); if (a) { a.reminderSent = false; S.save(); render(); } },
    rem_open: function (d) { var a = findAppt(d.id); if (a) { a.reminderSent = true; S.save(); } },
    set_lang: function (d) { ST.lang = d.v; S.data.lang = d.v; S.save(); render(); },
    set_save: function () {
      var c = S.data.clinic;
      c.name = document.getElementById("sName").value.trim() || c.name;
      c.nameEn = document.getElementById("sNameEn").value.trim() || c.nameEn;
      c.tag = document.getElementById("sTag").value.trim();
      c.phone = (document.getElementById("sWa").value || "").replace(/[^0-9]/g, "").trim() || "01041665487";
      c.address = document.getElementById("sAddr").value.trim();
      c.start = document.getElementById("sStart").value || c.start;
      c.end = document.getElementById("sEnd").value || c.end;
      c.slot = Number(document.getElementById("sSlot").value) || c.slot;
      var tpl = document.getElementById("sTpl");
      if (tpl) c.template = tpl.value.trim();
      S.save(); toast(window.t("toast_saved")); render();
    },
    set_export: function () {
      var blob = new Blob([S.exportJSON()], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url; a.download = C.slug + "-backup-" + S.todayISO() + ".json";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      toast(window.t("toast_exported"));
    },
    set_import: function () { document.getElementById("importFile").click(); },
    set_reset: function () {
      if (!confirm(window.t("set_reset_confirm"))) return;
      S.reset(); ST.date = S.todayISO(); toast(window.t("toast_reset")); render();
    },
    doc_add: function () { sheetDoctor(null); },
    doc_edit: function (d) { sheetDoctor(d.id); },
    doc_del: function (d) {
      if (!confirm(window.t("act_delete") + "?")) return;
      S.data.doctors = S.data.doctors.filter(function (x) { return x.id !== d.id; }); S.save(); render();
    },
    doc_save: function (d) {
      var name = document.getElementById("dName").value.trim();
      if (!name) { toast(window.t("toast_need_name")); return; }
      var o = { name: name, nameEn: document.getElementById("dNameEn").value.trim(), spec: document.getElementById("dSpec").value.trim(), specEn: "" };
      if (d.id) { var x = S.doctor(d.id); Object.keys(o).forEach(function (k) { x[k] = o[k]; }); }
      else { o.id = S.uid("d"); S.data.doctors.push(o); }
      S.save(); closeSheet(); toast(window.t("toast_saved")); render();
    },
    svc_add: function () { sheetService(null); },
    svc_edit: function (d) { sheetService(d.id); },
    svc_del: function (d) {
      if (!confirm(window.t("act_delete") + "?")) return;
      S.data.services = S.data.services.filter(function (x) { return x.id !== d.id; }); S.save(); render();
    },
    svc_save: function (d) {
      var name = document.getElementById("sSvcName").value.trim();
      if (!name) { toast(window.t("toast_need_name")); return; }
      var o = { name: name, nameEn: document.getElementById("sSvcNameEn").value.trim(), price: Number(document.getElementById("sSvcPrice").value) || 0, min: Number(document.getElementById("sSvcMin").value) || 20 };
      if (d.id) { var x = S.service(d.id); Object.keys(o).forEach(function (k) { x[k] = o[k]; }); }
      else { o.id = S.uid("s"); S.data.services.push(o); }
      S.save(); closeSheet(); toast(window.t("toast_saved")); render();
    }
  };

  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("a.wa")) { e.preventDefault(); return; }
    var el = e.target.closest("[data-act]");
    if (!el) return;
    var act = el.getAttribute("data-act");
    if (act === "rem_open") return; // let the link open
    if (!ACT[act]) return;
    if (el.tagName !== "A") e.preventDefault();
    ACT[act]({ v: el.getAttribute("data-v"), d: el.getAttribute("data-d"), id: el.getAttribute("data-id"), st: el.getAttribute("data-st"), n: el.getAttribute("data-n") });
  });

  document.addEventListener("input", function (e) {
    var id = e.target.id;
    if (id === "patSearch") { ST.search = e.target.value; render(); }
    else if (id === "bkSearch") { ST.book.q = e.target.value; render(); }
    else if (id === "bkName") { ST.book.name = e.target.value; }
    else if (id === "bkPhone") { ST.book.phone = e.target.value; }
  });
  document.addEventListener("change", function (e) {
    if (e.target.id === "importFile" && e.target.files && e.target.files[0]) {
      var fr = new FileReader();
      fr.onload = function () {
        try { S.importJSON(String(fr.result)); toast(window.t("toast_imported")); render(); }
        catch (err) { toast(window.t("toast_bad_file")); }
      };
      fr.readAsText(e.target.files[0]);
    }
  });
  document.getElementById("langBtn").addEventListener("click", function () {
    ACT.set_lang({ v: ST.lang === "ar" ? "en" : "ar" });
  });

  /* ---------- boot ---------- */
  S.data = S.load();
  if (S.data.lang) ST.lang = S.data.lang;
  var root = document.documentElement;
  root.style.setProperty("--brand", C.brand);
  root.style.setProperty("--brand2", C.brand2);
  var tc = document.getElementById("themeColor");
  if (tc) tc.setAttribute("content", C.brand);
  function setBar() {
    var b = document.getElementById("demobar");
    if (b) root.style.setProperty("--barh", b.offsetHeight + "px");
  }
  setBar();
  window.addEventListener("resize", setBar);
  render();
})();
