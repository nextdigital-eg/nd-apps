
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
  var G = window.GYM;
  var ST = { view: "today", lang: "ar", month: "", q: "", memberId: null, sheet: null, form: {} };
  window.STATE = ST;

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function money(n) { return Number(n || 0).toLocaleString(ST.lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB"); }
  function L(o, k) { return ST.lang === "ar" ? (o[k] || o[k + "En"] || "") : (o[k + "En"] || o[k] || ""); }
  function el(id) { return document.getElementById(id); }
  function toast(msg) {
    var t = el("toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 1800);
  }
  function statusPill(m) {
    var st = Store.status(m);
    return '<span class="pill ' + (st === "active" ? "done" : st === "soon" ? "arrived" : "no_show") + '">' + window.t("status_" + st) + "</span>";
  }
  function planName(m) { var p = Store.plan(m.planId); return p ? L(p, "name") : window.t("no_plan"); }
  function initial(n) { return String(n || "?").charAt(0); }

  /* ---------- views ---------- */
  function viewToday() {
    var checked = Store.attToday().length;
    var soon = Store.soon(), expired = Store.expired();
    var list = Store.active().slice().sort(function (a, b) { return Store.daysLeft(a) - Store.daysLeft(b); });
    var rows = list.map(function (m) {
      var on = Store.data.attendance.filter(function (a) { return a.memberId === m.id && a.date === Store.todayISO(); }).length > 0;
      return '<div class="lrow"><span class="av">' + esc(initial(m.name)) + '</span><span class="grow"><b>' + esc(m.name) + "</b><small>" +
        planName(m) + " · " + Store.fmtDate(Store.end(m)) + "</small></span>" +
        '<button class="btn sm ' + (on ? "primary" : "") + '" data-act="checkin" data-id="' + m.id + '">' + (on ? "✓" : "+") + "</button></div>";
    }).join("");
    var soonRows = soon.concat(expired).map(function (m) {
      return '<div class="lrow"><span class="av">' + esc(initial(m.name)) + '</span><span class="grow"><b>' + esc(m.name) + "</b><small>" +
        Store.fmtDate(Store.end(m)) + " · " + planName(m) + "</small></span>" + statusPill(m) +
        '<button class="btn sm" data-act="member" data-id="' + m.id + '">' + window.t("renew") + "</button></div>";
    }).join("");
    return '<div class="section-title"><h2>' + window.t("today_title") + '</h2><span class="muted">' + Store.fmtDate(Store.todayISO()) + "</span></div>" +
      '<div class="totals">' +
      '<div class="tot good"><b>' + money(checked) + "</b><span>" + window.t("stat_today") + "</span></div>" +
      '<div class="tot mid"><b>' + money(Store.active().length) + "</b><span>" + window.t("stat_active") + "</span></div>" +
      '<div class="tot bad"><b>' + money(soon.length + expired.length) + "</b><span>" + window.t("stat_soon") + "</span></div></div>" +
      '<div class="section-title"><h2>' + window.t("today_checkin") + "</h2></div>" +
      '<div class="card">' + (rows || '<div class="empty"><span class="big">🏋️</span>' + window.t("empty") + "</div>") + "</div>" +
      ((soon.length + expired.length) ? '<div class="section-title"><h2>' + window.t("today_soon") + "</h2></div><div class=\"card\">" + soonRows + "</div>" : "");
  }

  function viewMembers() {
    var q = ST.q.trim().toLowerCase();
    var list = Store.data.members.filter(function (m) {
      return !q || m.name.toLowerCase().indexOf(q) > -1 || String(m.phone).indexOf(q) > -1;
    });
    var rows = list.map(function (m) {
      return '<div class="lrow" data-id="' + m.id + '" style="cursor:pointer"><span class="av">' + esc(initial(m.name)) + '</span><span class="grow"><b>' + esc(m.name) + "</b><small>" +
        planName(m) + " · " + Store.fmtDate(Store.end(m)) + "</small></span>" + statusPill(m) + "</div>";
    }).join("");
    return '<div class="section-title"><h2>' + window.t("members_title") + '</h2><span class="muted">' + money(list.length) + " " + window.t("members_count") + "</span></div>" +
      '<div class="searchbox"><span class="i">🔍</span><input id="q" placeholder="' + window.t("search_member") + '" value="' + esc(ST.q) + '"></div>' +
      '<button class="btn primary block" data-act="add_member">' + window.t("add_member") + "</button>" +
      '<div class="card" style="margin-top:12px">' + (rows || '<div class="empty"><span class="big">👥</span>' + window.t("empty") + "</div>") + "</div>";
  }

  function viewMember() {
    var m = Store.member(ST.memberId);
    if (!m) return viewMembers();
    var month = ST.month || Store.monthKey(Store.todayISO());
    var pays = Store.data.payments.filter(function (p) { return p.memberId === m.id; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 6);
    var payRows = pays.map(function (p) {
      return '<div class="money"><div class="nm"><b>' + Store.monthLabel(p.month) + "</b><small>" + Store.fmtDate(p.date) + '</small></div><span class="amt paid">' + money(p.amount) + " " + window.t("egp") + "</span></div>";
    }).join("");
    return '<div class="section-title"><h2>' + esc(m.name) + "</h2>" + statusPill(m) + "</div>" +
      '<div class="card">' +
      '<div class="kv"><span>' + window.t("member_plan") + "</span><b>" + esc(planName(m)) + "</b></div>" +
      '<div class="kv"><span>' + window.t("member_start") + "</span><b>" + Store.fmtDate(m.start) + "</b></div>" +
      '<div class="kv"><span>' + window.t("member_end") + "</span><b>" + Store.fmtDate(Store.end(m)) + "</b></div>" +
      '<div class="kv"><span>' + window.t("member_coach") + "</span><b>" + esc(Store.coach(m.coachId) ? L(Store.coach(m.coachId), "name") : "—") + "</b></div>" +
      '<div class="kv"><span>' + window.t("member_att") + "</span><b>" + money(Store.attMember(m.id, month)) + " " + window.t("sessions") + "</b></div>" +
      '<div class="kv"><span>' + window.t("member_phone") + '</span><b dir="ltr">' + esc(m.phone) + "</b></div>" +
      '<div class="hstack" style="margin-top:10px;gap:8px">' +
      '<button class="btn primary" data-act="renew_sheet" data-id="' + m.id + '">' + window.t("renew") + "</button>" +
      '<a class="btn" href="tel:' + esc(m.phone) + '">' + window.t("call") + "</a>" +
      '<a class="btn" href="sms:' + esc(m.phone) + '">' + window.t("msg_member") + "</a></div></div>" +
      '<div class="section-title"><h2>' + window.t("member_pay") + "</h2></div>" +
      '<div class="card">' + (payRows || '<div class="empty">' + window.t("empty") + "</div>") + "</div>";
  }

  function viewMoney() {
    var month = ST.month || Store.monthKey(Store.todayISO());
    var tot = Store.monthTotal(month), exp = Store.expected();
    var list = Store.monthPayments(month).map(function (p) {
      var m = Store.member(p.memberId) || { name: "—" };
      return '<div class="money"><div class="nm"><b>' + esc(m.name) + "</b><small>" + Store.fmtDate(p.date) + '</small></div><span class="amt paid">' + money(p.amount) + " " + window.t("egp") + "</span></div>";
    }).join("");
    return '<div class="section-title"><h2>' + window.t("money_title") + "</h2></div>" +
      '<div class="hstack" style="justify-content:center;gap:14px;margin-bottom:10px">' +
      '<button class="btn sm" data-act="month" data-v="-1">‹</button><b>' + Store.monthLabel(month) + '</b><button class="btn sm" data-act="month" data-v="1">›</button></div>' +
      '<div class="totals">' +
      '<div class="tot mid"><b>' + money(exp) + "</b><span>" + window.t("money_expected") + "</span></div>" +
      '<div class="tot good"><b>' + money(tot.total) + "</b><span>" + window.t("money_collected") + "</span></div>" +
      '<div class="tot bad"><b>' + money(Math.max(0, exp - tot.total)) + "</b><span>" + window.t("money_gap") + "</span></div></div>" +
      '<div class="section-title"><h2>' + window.t("money_list") + "</h2><span class=\"muted\">" + money(tot.count) + "</span></div>" +
      '<div class="card">' + (list || '<div class="empty"><span class="big">💰</span>' + window.t("empty") + "</div>") + "</div>";
  }

  function viewSettings() {
    var g = Store.data.gym;
    var plans = Store.data.plans.map(function (p) {
      return '<div class="lrow"><span class="grow"><b>' + esc(L(p, "name")) + "</b><small>" + money(p.months) + " " + window.t("months") + " · " + money(p.price) + " " + window.t("egp") + "</small></span>" +
        '<button class="btn sm" data-act="edit_plan" data-id="' + p.id + '">' + window.t("edit") + "</button>" +
        '<button class="btn sm danger" data-act="del_plan" data-id="' + p.id + '">✕</button></div>';
    }).join("");
    var coaches = Store.data.coaches.map(function (c) {
      return '<div class="lrow"><span class="av">' + esc(initial(L(c, "name").replace("كابتن ", ""))) + '</span><span class="grow"><b>' + esc(L(c, "name")) + "</b><small>" + esc(L(c, "spec")) + "</small></span>" +
        '<button class="btn sm" data-act="edit_coach" data-id="' + c.id + '">' + window.t("edit") + "</button>" +
        '<button class="btn sm danger" data-act="del_coach" data-id="' + c.id + '">✕</button></div>';
    }).join("");
    return '<div class="section-title"><h2>' + window.t("settings_title") + "</h2></div>" +
      '<div class="card"><h3>' + window.t("gym_data") + "</h3>" +
      '<div class="field"><label>' + window.t("gym_name") + '</label><input id="gName" value="' + esc(g.name) + '"></div>' +
      '<div class="field"><label>' + window.t("gym_name_en") + '</label><input id="gNameEn" dir="ltr" value="' + esc(g.nameEn) + '"></div>' +
      '<div class="field"><label>' + window.t("gym_addr") + '</label><input id="gAddr" value="' + esc(g.address) + '"></div>' +
      '<div class="field"><label>' + window.t("gym_ig") + '</label><input id="gPhone" dir="ltr" inputmode="tel" value="' + esc(g.phone || "01041665487") + '"><span class="hint">في نسختك، الرقم ده رقمك انت</span></div>' +
      '<button class="btn primary block" data-act="save_gym">' + window.t("save") + "</button></div>" +
      '<div class="section-title"><h2>' + window.t("plans") + '</h2></div><div class="card">' + plans +
      '<button class="btn block" data-act="edit_plan">+ ' + window.t("add") + "</button></div>" +
      '<div class="section-title"><h2>' + window.t("coaches") + '</h2></div><div class="card">' + coaches +
      '<button class="btn block" data-act="edit_coach">+ ' + window.t("add") + "</button></div>" +
      '<div class="card"><h3>' + window.t("data") + "</h3>" +
      '<div class="hstack" style="gap:8px"><button class="btn" data-act="export">' + window.t("export") + "</button>" +
      '<button class="btn" data-act="import">' + window.t("import") + "</button>" +
      '<button class="btn danger" data-act="reset">' + window.t("reset") + "</button></div>" +
      '<div class="muted" style="margin-top:8px;font-size:12px">' + window.t("demo_note") + "</div></div>";
  }

  /* ---------- sheets ---------- */
  function sheet(html) {
    el("sheet").innerHTML = html;
    el("modal").hidden = false;
  }
  function closeSheet() { el("modal").hidden = true; el("sheet").innerHTML = ""; ST.sheet = null; }

  function sheetRenew(m) {
    ST.sheet = "renew";
    var opts = Store.data.plans.map(function (p) {
      return '<option value="' + p.id + '"' + (p.id === m.planId ? " selected" : "") + ">" + esc(L(p, "name")) + " — " + money(p.price) + " " + window.t("egp") + "</option>";
    }).join("");
    sheet('<div class="hstack" style="justify-content:space-between"><h3>' + window.t("renew") + '</h3><button class="btn sm" data-act="close">✕</button></div>' +
      '<div class="muted" style="margin:4px 0 10px">' + esc(m.name) + "</div>" +
      '<div class="field"><label>' + window.t("plan") + '</label><select id="rPlan">' + opts + "</select></div>" +
      '<div class="field"><label>' + window.t("amount") + '</label><input id="rAmount" type="number" value="' + (Store.plan(m.planId) ? Store.plan(m.planId).price : 0) + '"></div>' +
      '<button class="btn primary block" data-act="do_renew" data-id="' + m.id + '">' + window.t("save") + "</button>");
  }

  function sheetMember() {
    ST.sheet = "member";
    var opts = Store.data.plans.map(function (p) { return '<option value="' + p.id + '">' + esc(L(p, "name")) + "</option>"; }).join("");
    var cops = Store.data.coaches.map(function (c) { return '<option value="' + c.id + '">' + esc(L(c, "name")) + "</option>"; }).join("");
    sheet('<div class="hstack" style="justify-content:space-between"><h3>' + window.t("add_member") + '</h3><button class="btn sm" data-act="close">✕</button></div>' +
      '<div class="field"><label>' + window.t("member_name") + '</label><input id="mName"></div>' +
      '<div class="field"><label>' + window.t("member_phone") + '</label><input id="mPhone" dir="ltr" inputmode="tel" placeholder="01xxxxxxxxx"></div>' +
      '<div class="field"><label>' + window.t("plan") + '</label><select id="mPlan">' + opts + "</select></div>" +
      '<div class="field"><label>' + window.t("member_coach") + '</label><select id="mCoach">' + cops + "</select></div>" +
      '<button class="btn primary block" data-act="do_member">' + window.t("save") + "</button>");
  }

  function sheetPlan(p) {
    ST.sheet = "plan";
    sheet('<div class="hstack" style="justify-content:space-between"><h3>' + (p ? window.t("edit") : window.t("add")) + " — " + window.t("plan") + '</h3><button class="btn sm" data-act="close">✕</button></div>' +
      '<div class="field"><label>' + window.t("plan_name") + '</label><input id="pName" value="' + esc(p ? p.name : "") + '"></div>' +
      '<div class="field"><label>' + window.t("plan_months") + '</label><input id="pMonths" type="number" value="' + (p ? p.months : 1) + '"></div>' +
      '<div class="field"><label>' + window.t("plan_price") + '</label><input id="pPrice" type="number" value="' + (p ? p.price : 600) + '"></div>' +
      '<button class="btn primary block" data-act="do_plan" data-id="' + (p ? p.id : "") + '">' + window.t("save") + "</button>");
  }

  function sheetCoach(c) {
    ST.sheet = "coach";
    sheet('<div class="hstack" style="justify-content:space-between"><h3>' + (c ? window.t("edit") : window.t("add")) + " — " + window.t("coaches") + '</h3><button class="btn sm" data-act="close">✕</button></div>' +
      '<div class="field"><label>' + window.t("coach_name") + '</label><input id="cName" value="' + esc(c ? c.name : "") + '"></div>' +
      '<div class="field"><label>' + window.t("coach_spec") + '</label><input id="cSpec" value="' + esc(c ? c.spec : "") + '"></div>' +
      '<button class="btn primary block" data-act="do_coach" data-id="' + (c ? c.id : "") + '">' + window.t("save") + "</button>");
  }

  /* ---------- render ---------- */
  function render() {
    var body = ST.view === "today" ? viewToday() : ST.view === "members" ? (ST.memberId ? viewMember() : viewMembers()) : ST.view === "money" ? viewMoney() : viewSettings();
    el("view").innerHTML = body;
    el("gymName").textContent = ST.lang === "ar" ? Store.data.gym.name : Store.data.gym.nameEn;
    el("gymTag").textContent = ST.lang === "ar" ? Store.data.gym.tag : Store.data.gym.tagEn;
    el("logo").textContent = G.letter || Store.data.gym.name.charAt(0);
    document.documentElement.dir = ST.lang === "ar" ? "rtl" : "ltr";
    document.documentElement.style.setProperty("--brand", G.color || "#f97316");
    document.documentElement.style.setProperty("--brand2", G.color || "#f97316");
    document.documentElement.lang = ST.lang;
    el("langBtn").textContent = ST.lang === "ar" ? "EN" : "ع";
    [].forEach.call(document.querySelectorAll(".tab"), function (b) {
      b.classList.toggle("active", b.dataset.v === ST.view || (ST.view === "members" && b.dataset.v === "members"));
    });
    if (ST.view === "members" && !ST.memberId) {
      var q = el("q");
      if (q) q.oninput = function () { ST.q = this.value; var p = this.selectionStart; render(); var n = el("q"); if (n) { n.focus(); n.setSelectionRange(p, p); } };
    }
  }

  /* ---------- actions ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-act]");
    if (!t) {
      var row = e.target.closest(".lrow");
      if (row && row.dataset.id && ST.view === "members") { ST.memberId = row.dataset.id; render(); }
      return;
    }
    var a = t.dataset.act, id = t.dataset.id;
    if (a === "nav") { ST.view = t.dataset.v; ST.memberId = null; render(); }
    else if (a === "lang") { ST.lang = ST.lang === "ar" ? "en" : "ar"; Store.data.lang = ST.lang; Store.save(); render(); }
    else if (a === "checkin") { var _t = Store.todayISO(); var _has = Store.data.attendance.some(function (x) { return x.memberId === id && x.date === _t; }); if (_has && !confirm("إلغاء حضور هذا العضو؟")) { return; } var on = Store.checkin(id); render(); toast(on ? window.t("checked") : window.t("unchecked")); }
    else if (a === "member") { ST.view = "members"; ST.memberId = id; render(); }
    else if (a === "add_member") sheetMember();
    else if (a === "renew_sheet") sheetRenew(Store.member(id));
    else if (a === "do_renew") {
      var pl = el("rPlan").value, amt = el("rAmount").value;
      Store.renew(id, pl, amt); closeSheet(); render(); toast(window.t("renewed"));
    }
    else if (a === "do_member") {
      var nm = el("mName").value.trim();
      if (!nm) { toast(window.t("need_name")); return; }
      Store.data.members.push({ id: Store.uid("m"), name: nm, phone: el("mPhone").value.trim(), planId: el("mPlan").value, start: Store.todayISO(), coachId: el("mCoach").value, notes: "" });
      Store.save(); closeSheet(); render(); toast(window.t("saved"));
    }
    else if (a === "month") {
      var m = ST.month || Store.monthKey(Store.todayISO());
      var d = new Date(m + "-01T00:00:00");
      d.setMonth(d.getMonth() + Number(t.dataset.v));
      ST.month = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
      render();
    }
    else if (a === "save_gym") {
      var g = Store.data.gym;
      g.name = el("gName").value.trim() || g.name;
      g.nameEn = el("gNameEn").value.trim() || g.nameEn;
      g.address = el("gAddr").value.trim();
      g.phone = (el("gPhone").value || "").replace(/[^0-9]/g, "").trim() || "01041665487";
      Store.save(); render(); toast(window.t("saved"));
    }
    else if (a === "edit_plan") sheetPlan(id ? Store.data.plans.filter(function (p) { return p.id === id; })[0] : null);
    else if (a === "do_plan") {
      var pn = el("pName").value.trim(); if (!pn) { toast(window.t("need_name")); return; }
      var obj = { name: pn, nameEn: pn, months: Number(el("pMonths").value) || 1, price: Number(el("pPrice").value) || 0 };
      if (id) { var ex = Store.data.plans.filter(function (p) { return p.id === id; })[0]; ex.name = obj.name; ex.months = obj.months; ex.price = obj.price; }
      else { obj.id = Store.uid("p"); Store.data.plans.push(obj); }
      Store.save(); closeSheet(); render(); toast(window.t("saved"));
    }
    else if (a === "del_plan") { Store.data.plans = Store.data.plans.filter(function (p) { return p.id !== id; }); Store.save(); render(); }
    else if (a === "edit_coach") sheetCoach(id ? Store.data.coaches.filter(function (c) { return c.id === id; })[0] : null);
    else if (a === "do_coach") {
      var cn = el("cName").value.trim(); if (!cn) { toast(window.t("need_name")); return; }
      var sp = el("cSpec").value.trim();
      if (id) { var ec = Store.data.coaches.filter(function (c) { return c.id === id; })[0]; ec.name = cn; ec.spec = sp; }
      else { Store.data.coaches.push({ id: Store.uid("c"), name: cn, nameEn: cn, spec: sp, specEn: sp }); }
      Store.save(); closeSheet(); render(); toast(window.t("saved"));
    }
    else if (a === "del_coach") { Store.data.coaches = Store.data.coaches.filter(function (c) { return c.id !== id; }); Store.save(); render(); }
    else if (a === "close") closeSheet();
    else if (a === "export") {
      var blob = new Blob([JSON.stringify(Store.data, null, 2)], { type: "application/json" });
      var url = URL.createObjectURL(blob), link = document.createElement("a");
      link.href = url; link.download = "gym-" + G.slug + "-backup.json"; link.click(); URL.revokeObjectURL(url);
    }
    else if (a === "import") {
      var inp = document.createElement("input"); inp.type = "file"; inp.accept = ".json";
      inp.onchange = function () {
        var f = inp.files[0]; if (!f) return;
        var r = new FileReader();
        r.onload = function () { try { Store.data = JSON.parse(r.result); Store.save(); render(); toast(window.t("saved")); } catch (err) { toast("ملف غير صالح"); } };
        r.readAsText(f);
      };
      inp.click();
    }
    else if (a === "reset") { if (confirm(window.t("confirm_del"))) { Store.reset(G); ST.memberId = null; render(); toast(window.t("saved")); } }
  });

  Store.init(G);
  ST.lang = Store.data.lang || "ar";
  ST.month = Store.monthKey(Store.todayISO());
  render();
})();
