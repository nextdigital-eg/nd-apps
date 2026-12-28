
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
  var V = window.VENUE;
  var ST = { view: "hall", lang: "ar", cashDate: "", catId: "all", orderId: null, filter: "all", sheet: null, payMethod: "cash" };
  window.STATE = ST;
  function el(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function money(n) { return Number(n || 0).toLocaleString(ST.lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB"); }
  function L(o, k) { return ST.lang === "ar" ? (o[k] || o[k + "En"] || "") : (o[k + "En"] || o[k] || ""); }
  function t(k) { return window.t(k); }
  var C = window.Store;
  function order(id) { return C.data.orders.filter(function (o) { return o.id === id; })[0]; }
  function toast(msg) { var x = el("toast"); x.textContent = msg; x.classList.add("show"); clearTimeout(x._t); x._t = setTimeout(function () { x.classList.remove("show"); }, 1900); }
  function sheet(html) { el("sheet").innerHTML = html; el("modal").hidden = false; }
  function closeSheet() { el("modal").hidden = true; el("sheet").innerHTML = ""; ST.sheet = null; ST.orderId = null; }

  /* ---------- views ---------- */
  function viewHall() {
    var busy = C.data.tables.filter(function (t) { return C.state(t.id) !== "free"; }).length;
    var free = C.data.tables.length - busy;
    var today = C.dayStats(C.todayISO()).total;
    var cards = C.data.tables.map(function (tb) {
      var st = C.state(tb.id), o = C.openOrder(tb.id);
      return '<button class="tcard ' + st + '" data-act="table" data-id="' + tb.id + '">' +
        "<b>" + esc(L(tb, "name")) + "</b>" +
        "<small>" + esc(tb.zone) + " · " + money(tb.seats) + " " + t("seats") + "</small>" +
        (o ? '<span class="amt">' + money(C.total(o)) + " " + t("egp") + "</span>" : "") +
        '<span class="st">' + t("state_" + st) + "</span></button>";
    }).join("");
    return '<div class="stats">' +
      '<div class="stat"><b>' + money(busy) + "</b><span>" + t("stat_busy") + "</span></div>" +
      '<div class="stat"><b>' + money(free) + "</b><span>" + t("stat_free") + "</span></div>" +
      '<div class="stat"><b>' + money(today) + "</b><span>" + t("stat_today") + "</span></div>" +
      "</div>" +
      '<div class="section-title"><h2>' + t("hall_title") + '</h2><span class="muted">' + money(C.data.tables.length) + " " + cnt(C.data.tables.length, "common_tables") + "</span></div>" +
      '<div class="tgrid">' + cards + "</div>";
  }

  function viewOrders() {
    var rank = { new: 0, prep: 1, ready: 2, served: 3 };
    var list = C.kitchen().slice().sort(function (a, b) { return (rank[a.status] - rank[b.status]) || (b.no - a.no); });
    if (ST.filter !== "all") list = list.filter(function (o) { return o.status === ST.filter; });
    var chips = [["all", t("filter_all")], ["new", t("st_new")], ["prep", t("st_prep")], ["ready", t("st_ready")]]
      .map(function (c) { return '<button class="chip ' + (ST.filter === c[0] ? "active" : "") + '" data-act="filter" data-id="' + c[0] + '">' + c[1] + "</button>"; }).join("");
    var tickets = list.map(function (o) {
      var tb = C.table(o.tableId);
      var lines = o.items.map(function (l) {
        return "<li><span>" + esc(L(l, "name")) + "</span><span class=\"q\">×" + money(l.qty) + "</span></li>";
      }).join("");
      var act = o.status === "new" ? "prep" : o.status === "prep" ? "ready" : "served";
      var label = o.status === "new" ? t("act_start") : o.status === "prep" ? t("act_ready") : t("act_serve");
      return '<div class="ticket"><div class="th"><b>' + esc(tb ? L(tb, "name") : "") + " · " + t("order_no") + " " + money(o.no) + "</b>" +
        '<span class="pill ' + (o.status === "new" ? "booked" : o.status === "prep" ? "in_progress" : "done") + '">' + t("st_" + o.status) + "</span></div>" +
        '<div class="muted" style="margin-top:2px">' + C.hm(o.sentAt || o.createdAt) + " · " + money(C.total(o)) + " " + t("egp") + "</div>" +
        "<ul>" + lines + "</ul>" +
        '<div class="hstack" style="margin-top:9px"><button class="btn primary sm" data-act="advance" data-id="' + o.id + '">' + label + "</button>" +
        '<button class="btn sm" data-act="open_order" data-id="' + o.id + '">' + t("bill") + "</button></div></div>";
    }).join("");
    return '<div class="section-title"><h2>' + t("orders_title") + '</h2><span class="muted">' + t("kitchen") + "</span></div>" +
      '<div class="chips">' + chips + "</div>" +
      (tickets || '<div class="card"><div class="empty"><span class="big">🧾</span>' + t("empty_kitchen") + "</div></div>");
  }

  function viewMenu() {
    var chips = '<button class="chip ' + (ST.catId === "all" ? "active" : "") + '" data-act="cat" data-id="all">' + t("filter_all") + "</button>" +
      C.data.cats.map(function (c) { return '<button class="chip ' + (ST.catId === c.id ? "active" : "") + '" data-act="cat" data-id="' + c.id + '">' + esc(L(c, "name")) + "</button>"; }).join("");
    var items = C.data.items.filter(function (i) { return ST.catId === "all" || i.catId === ST.catId; });
    var rows = items.map(function (i) {
      var catName = L(C.cat(i.catId) || { name: "" }, "name");
      return '<div class="mitem ' + (i.available ? "" : "off") + '">' +
        '<span class="grow"><b>' + esc(L(i, "name")) + '</b><small>' + esc(catName) + '</small></span>' +
        '<span class="p">' + money(i.price) + " " + t("egp") + '</span>' +
        '<button class="btn sm" data-act="toggle_item" data-id="' + i.id + '">' + (i.available ? t("available") : t("unavailable")) + '</button>' +
        '<button class="btn sm" data-act="edit_item" data-id="' + i.id + '">' + t("edit") + '</button>' +
        '<button class="btn sm danger" data-act="del_item" data-id="' + i.id + '">✕</button></div>';
    }).join("");
    return '<div class="section-title"><h2>' + t("menu_title") + '</h2><button class="btn sm primary" data-act="add_item">' + t("add_item") + "</button></div>" +
      '<div class="chips">' + chips + "</div>" +
      '<div class="card">' + (rows || '<div class="empty">' + t("empty") + "</div>") + "</div>";
  }

  function viewCash() {
    var date = ST.cashDate || C.todayISO();
    var s = C.dayStats(date);
    var strip = "";
    for (var d = 6; d >= 0; d--) {
      var day = C.addDays(C.todayISO(), -d);
      strip += '<button class="dchip ' + (day === date ? "active" : "") + '" data-act="cash_date" data-id="' + day + '"><b>' + money(day.slice(8, 10)) + "</b><span>" + C.shortDate(day).split(" ")[1] + "</span></button>";
    }
    var rows = s.list.map(function (o) {
      var tb = C.table(o.tableId);
      return '<div class="money"><span class="nm"><b>' + esc(tb ? L(tb, "name") : "") + " · " + t("order_no") + " " + money(o.no) + "</b><small>" + C.hm(o.paidAt) + " · " + t(o.method) + "</small></span>" +
        '<span class="amt paid">' + money(C.total(o)) + " " + t("egp") + "</span></div>";
    }).join("");
    return '<div class="section-title"><h2>' + t("cash_title") + "</h2><span class=\"muted\">" + C.fmtDate(date) + "</span></div>" +
      '<div class="datestrip">' + strip + "</div>" +
      '<div class="totals">' +
      '<div class="tot mid"><b>' + money(s.total) + "</b><span>" + t("sales") + "</span></div>" +
      '<div class="tot"><b>' + money(s.count) + "</b><span>" + t("orders_count") + "</span></div>" +
      '<div class="tot good"><b>' + money(s.avg) + "</b><span>" + t("avg") + "</span></div></div>" +
      '<div class="card"><h3>' + t("by_method") + "</h3>" +
      '<div class="kv"><span>' + t("cash") + "</span><b>" + money(s.byMethod.cash || 0) + " " + t("egp") + "</b></div>" +
      '<div class="kv"><span>' + t("card") + "</span><b>" + money(s.byMethod.card || 0) + " " + t("egp") + "</b></div>" +
      '<div class="kv"><span>' + t("wallet") + "</span><b>" + money(s.byMethod.wallet || 0) + " " + t("egp") + "</b></div></div>" +
      '<div class="section-title"><h2>' + t("paid_list") + '</h2><span class="muted">' + money(s.count) + "</span></div>" +
      '<div class="card">' + (rows || '<div class="empty">' + t("empty") + "</div>") + "</div>" +
      '<button class="btn block" data-act="close_day">' + t("close_day") + "</button>";
  }

  function viewSettings() {
    var v = C.data.venue;
    var tables = C.data.tables.map(function (tb) {
      return '<div class="lrow"><span class="av">' + money(tb.seats) + '</span><span class="grow"><b>' + esc(L(tb, "name")) + "</b><small>" + esc(tb.zone) + "</small></span>" +
        '<button class="btn sm" data-act="edit_table" data-id="' + tb.id + '">' + t("edit") + "</button>" +
        '<button class="btn sm danger" data-act="del_table" data-id="' + tb.id + '">✕</button></div>';
    }).join("");
    return '<div class="section-title"><h2>' + t("settings_title") + "</h2></div>" +
      '<div class="card"><h3>' + t("venue_data") + "</h3>" +
      '<div class="field"><label>' + t("venue_name") + '</label><input id="sName" value="' + esc(v.name) + '"></div>' +
      '<div class="field"><label>' + t("venue_name_en") + '</label><input id="sNameEn" dir="ltr" value="' + esc(v.nameEn) + '"></div>' +
      '<div class="field"><label>' + t("venue_tag") + '</label><input id="sTag" value="' + esc(v.tag) + '"></div>' +
      '<div class="field"><label>' + t("address") + '</label><input id="sAddr" value="' + esc(v.address) + '"></div>' +
      '<div class="field"><label>' + t("hours") + '</label><input id="sHours" value="' + esc(v.hours) + '"></div>' +
      '<div class="field"><label>' + t("gym_ig") + '</label><input id="sPhone" dir="ltr" inputmode="tel" value="' + esc(v.phone || "01041665487") + '"><span class="hint">في نسختك، الرقم ده رقمك انت</span></div>' +
      '<button class="btn primary block" data-act="save_venue">' + t("save") + "</button></div>" +
      '<div class="section-title"><h2>' + t("tables") + '</h2><button class="btn sm" data-act="add_table">' + t("add_table") + "</button></div>" +
      '<div class="card">' + tables + "</div>" +
      '<div class="card"><h3>' + t("data") + "</h3>" +
      '<div class="hstack" style="gap:8px"><button class="btn" data-act="export">' + t("export") + "</button>" +
      '<button class="btn" data-act="import">' + t("import") + "</button>" +
      '<button class="btn danger" data-act="reset">' + t("reset") + "</button></div>" +
      '<div class="note" style="margin-top:10px">' + t("demo_note") + "</div></div>";
  }

  /* ---------- order sheet ---------- */
  function sheetOrder(orderId) {
    var o = order(orderId); if (!o) return;
    ST.orderId = orderId; ST.sheet = "order";
    var tb = C.table(o.tableId);
    var cart = o.items.map(function (l) {
      return '<div class="lrow"><span class="grow"><b>' + esc(L(l, "name")) + "</b><small>" + money(l.price) + " " + t("egp") + "</small></span>" +
        '<span class="qty"><button data-act="dec" data-id="' + l.itemId + '">−</button><b>' + money(l.qty) + '</b><button data-act="inc" data-id="' + l.itemId + '">+</button></span></div>';
    }).join("");
    var cats = '<button class="chip ' + (ST.catId === "all" ? "active" : "") + '" data-act="ocat" data-id="all">' + t("filter_all") + "</button>" +
      C.data.cats.map(function (c) { return '<button class="chip ' + (ST.catId === c.id ? "active" : "") + '" data-act="ocat" data-id="' + c.id + '">' + esc(L(c, "name")) + "</button>"; }).join("");
    var picks = C.data.items.filter(function (i) { return i.available && (ST.catId === "all" || i.catId === ST.catId); }).map(function (i) {
      return '<button class="pick" data-act="add" data-id="' + i.id + '"><b>' + esc(L(i, "name")) + "</b><span>" + money(i.price) + " " + t("egp") + "</span></button>";
    }).join("");
    var total = C.total(o);
    var foot = o.items.length === 0 ? '<div class="muted center">' + t("empty_cart") + "</div>" :
      (o.status === "open"
        ? '<button class="btn primary block" data-act="send">' + t("send_kitchen") + " · " + money(total) + " " + t("egp") + "</button>"
        : '<div class="hstack" style="gap:6px;margin-bottom:8px">' +
          '<button class="btn sm ' + (ST.payMethod === "cash" ? "primary" : "") + '" data-act="pm" data-id="cash">' + t("cash") + "</button>" +
          '<button class="btn sm ' + (ST.payMethod === "card" ? "primary" : "") + '" data-act="pm" data-id="card">' + t("card") + "</button>" +
          '<button class="btn sm ' + (ST.payMethod === "wallet" ? "primary" : "") + '" data-act="pm" data-id="wallet">' + t("wallet") + "</button></div>" +
          '<button class="btn primary block" data-act="pay">' + t("pay_now") + " · " + money(total) + " " + t("egp") + "</button>");
    sheet('<div class="hstack" style="justify-content:space-between"><h3>' + esc(tb ? L(tb, "name") : "") + " · " + t("order_no") + " " + money(o.no) + '</h3><button class="btn sm" data-act="close">✕</button></div>' +
      '<div class="muted" style="margin-bottom:8px">' + t("st_" + o.status) + " · " + C.hm(o.createdAt) + "</div>" +
      (cart ? '<div class="card" style="padding:6px 12px;margin-bottom:10px">' + cart + "</div>" : "") +
      '<div class="chips" style="margin-bottom:8px">' + cats + "</div>" +
      '<div class="pickgrid">' + picks + "</div>" +
      '<div class="cartbar"><div class="hstack" style="justify-content:space-between;margin-bottom:8px">' +
      '<span class="muted">' + money(C.count(o)) + " " + t("items") + "</span><b>" + t("total") + ": " + money(total) + " " + t("egp") + "</b></div>" + foot + "</div>");
  }

  function sheetItem(it) {
    ST.sheet = "item";
    var cats = C.data.cats.map(function (c) { return '<option value="' + c.id + '"' + (it && it.catId === c.id ? " selected" : "") + ">" + esc(L(c, "name")) + "</option>"; }).join("");
    sheet('<div class="hstack" style="justify-content:space-between"><h3>' + (it ? t("edit") : t("add_item")) + '</h3><button class="btn sm" data-act="close">✕</button></div>' +
      '<div class="field"><label>' + t("item_name") + '</label><input id="iName" value="' + esc(it ? it.name : "") + '"></div>' +
      '<div class="field"><label>' + t("item_name_en") + '</label><input id="iNameEn" dir="ltr" value="' + esc(it ? it.nameEn : "") + '"></div>' +
      '<div class="row2"><div class="field"><label>' + t("item_price") + '</label><input id="iPrice" type="number" value="' + (it ? it.price : 99) + '"></div>' +
      '<div class="field"><label>' + t("item_cat") + '</label><select id="iCat">' + cats + "</select></div></div>" +
      '<button class="btn primary block" data-act="save_item" data-id="' + (it ? it.id : "") + '">' + t("save") + "</button>");
  }

  function sheetTable(tb) {
    ST.sheet = "table";
    sheet('<div class="hstack" style="justify-content:space-between"><h3>' + (tb ? t("edit") : t("add_table")) + '</h3><button class="btn sm" data-act="close">✕</button></div>' +
      '<div class="field"><label>' + t("table_name") + '</label><input id="tName" value="' + esc(tb ? tb.name : "") + '"></div>' +
      '<div class="row2"><div class="field"><label>' + t("table_seats") + '</label><input id="tSeats" type="number" value="' + (tb ? tb.seats : 4) + '"></div>' +
      '<div class="field"><label>' + t("zone") + '</label><input id="tZone" value="' + esc(tb ? tb.zone : "الصالة") + '"></div></div>' +
      '<button class="btn primary block" data-act="save_table" data-id="' + (tb ? tb.id : "") + '">' + t("save") + "</button>");
  }

  /* ---------- render ---------- */
  function render() {
    el("vName").textContent = ST.lang === "ar" ? C.data.venue.name : C.data.venue.nameEn;
    el("vTag").textContent = ST.lang === "ar" ? C.data.venue.tag : (C.data.venue.tagEn || C.data.venue.tag);
    document.documentElement.dir = ST.lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = ST.lang;
    el("langBtn").textContent = ST.lang === "ar" ? "EN" : "ع";
    var tabs = document.querySelectorAll(".tabbar .tab");
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].classList.toggle("active", tabs[i].dataset.v === ST.view);
      tabs[i].querySelector("span:last-child").textContent = t("nav_" + tabs[i].dataset.v);
    }
    var html = ST.view === "hall" ? viewHall() : ST.view === "orders" ? viewOrders() : ST.view === "menu" ? viewMenu() : ST.view === "cash" ? viewCash() : viewSettings();
    el("view").innerHTML = html;
  }

  /* ---------- events ---------- */
  document.addEventListener("click", function (e) {
    var node = e.target.closest("[data-act]");
    if (!node) { if (e.target.id === "modal") closeSheet(); return; }
    var a = node.dataset.act, id = node.dataset.id;
    if (a === "nav") { ST.view = node.dataset.v; ST.catId = "all"; ST.filter = "all"; render(); return; }
    if (a === "lang") { ST.lang = ST.lang === "ar" ? "en" : "ar"; C.data.lang = ST.lang; C.save(); render(); return; }
    if (a === "close") { closeSheet(); return; }
    if (a === "table") {
      var st = C.state(id);
      var o = C.openOrder(id);
      if (!o) o = C.newOrder(id);
      ST.catId = "all"; sheetOrder(o.id); render(); return;
    }
    if (a === "open_order") { ST.catId = "all"; sheetOrder(id); return; }
    if (a === "add") { C.addItem(ST.orderId, id); sheetOrder(ST.orderId); render(); return; }
    if (a === "inc") { C.setQty(ST.orderId, id, 1); sheetOrder(ST.orderId); render(); return; }
    if (a === "dec") { C.setQty(ST.orderId, id, -1); sheetOrder(ST.orderId); render(); return; }
    if (a === "ocat") { ST.catId = id; sheetOrder(ST.orderId); return; }
    if (a === "send") {
      var oo = order(ST.orderId);
      if (!oo || !oo.items.length) { toast(t("empty_cart")); return; }
      C.send(ST.orderId); toast(t("sent")); closeSheet(); render(); return;
    }
    if (a === "pm") { ST.payMethod = id; sheetOrder(ST.orderId); return; }
    if (a === "pay") { C.pay(ST.orderId, ST.payMethod); toast(t("paid_toast")); closeSheet(); render(); return; }
    if (a === "advance") { C.advance(id); render(); return; }
    if (a === "filter") { ST.filter = id; render(); return; }
    if (a === "cat") { ST.catId = id; render(); return; }
    if (a === "cash_date") { ST.cashDate = id; render(); return; }
    if (a === "close_day") {
      var s = C.dayStats(ST.cashDate || C.todayISO());
      toast(t("day_closed") + " " + money(s.total) + " " + t("egp"));
      return;
    }
    if (a === "toggle_item") {
      var it = C.item(id); it.available = !it.available; C.save(); render(); return;
    }
    if (a === "add_item") { sheetItem(null); return; }
    if (a === "edit_item") { sheetItem(C.item(id)); return; }
    if (a === "del_item") { if (confirm(t("confirm_del"))) { C.data.items = C.data.items.filter(function (x) { return x.id !== id; }); C.save(); render(); } return; }
    if (a === "save_item") {
      var nm = el("iName").value.trim();
      if (!nm) { toast(t("need_name")); return; }
      var price = Number(el("iPrice").value) || 0, cat = el("iCat").value, nmEn = el("iNameEn").value.trim();
      if (id) { var x = C.item(id); x.name = nm; x.nameEn = nmEn || nm; x.price = price; x.catId = cat; }
      else { C.data.items.push({ id: C.uid("i"), catId: cat, name: nm, nameEn: nmEn || nm, price: price, available: true }); }
      C.save(); closeSheet(); toast(t("saved")); render(); return;
    }
    if (a === "add_table") { sheetTable(null); return; }
    if (a === "edit_table") { sheetTable(C.table(id)); return; }
    if (a === "del_table") {
      if (confirm(t("confirm_del"))) { C.data.tables = C.data.tables.filter(function (x) { return x.id !== id; }); C.save(); render(); }
      return;
    }
    if (a === "save_table") {
      var tn = el("tName").value.trim();
      if (!tn) { toast(t("need_name")); return; }
      var seats = Number(el("tSeats").value) || 2, zone = el("tZone").value.trim() || "الصالة";
      if (id) { var tb = C.table(id); tb.name = tn; tb.nameEn = tn; tb.seats = seats; tb.zone = zone; }
      else { C.data.tables.push({ id: C.uid("t"), name: tn, nameEn: tn, seats: seats, zone: zone }); }
      C.save(); closeSheet(); toast(t("saved")); render(); return;
    }
    if (a === "save_venue") {
      var v = C.data.venue;
      v.name = el("sName").value.trim() || v.name;
      v.nameEn = el("sNameEn").value.trim() || v.nameEn;
      v.tag = el("sTag").value.trim(); v.tagEn = v.tag;
      v.address = el("sAddr").value.trim(); v.hours = el("sHours").value.trim();
      v.phone = (el("sPhone").value || "").replace(/[^0-9]/g, "").trim() || "01041665487";
      C.save(); toast(t("saved")); render(); return;
    }
    if (a === "export") {
      var blob = new Blob([JSON.stringify(C.data, null, 2)], { type: "application/json" });
      var url = URL.createObjectURL(blob), link = document.createElement("a");
      link.href = url; link.download = "maeda-" + V.slug + "-" + C.todayISO() + ".json"; link.click();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      return;
    }
    if (a === "import") {
      var inp = document.createElement("input"); inp.type = "file"; inp.accept = "application/json";
      inp.onchange = function () {
        var f = inp.files[0]; if (!f) return;
        var r = new FileReader();
        r.onload = function () {
          try { var d = JSON.parse(r.result); if (!d.venue || !d.items) throw 0; C.data = d; C.save(); render(); toast(t("saved")); }
          catch (err) { toast("ملف مش صالح"); }
        };
        r.readAsText(f);
      };
      inp.click(); return;
    }
    if (a === "reset") {
      if (confirm(t("confirm_del"))) { C.reset(V); render(); toast(t("saved")); }
      return;
    }
  });

  /* ---------- boot ---------- */
  C.init(V);
  ST.lang = C.data.lang || "ar";
  document.documentElement.style.setProperty("--brand", V.color || "#b91c1c");
  document.documentElement.style.setProperty("--brand2", V.color || "#b91c1c");
  var meta = document.querySelector('meta[name=theme-color]'); if (meta) meta.setAttribute("content", V.color || "#b91c1c");
  render();
})();
