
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
  var KEY = "maeda_";
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function todayISO() { return iso(new Date()); }
  function nowHM() { var d = new Date(); return pad(d.getHours()) + ":" + pad(d.getMinutes()); }
  function addDays(s, n) { var p = s.split("-").map(Number), d = new Date(p[0], p[1] - 1, p[2]); d.setDate(d.getDate() + n); return iso(d); }
  function uid(p) { return p + Math.random().toString(36).slice(2, 8); }

  var AR_MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  var EN_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var AR_DAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  var EN_DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  function lang() { return (window.STATE && window.STATE.lang) || "ar"; }
  function arNum(x) { return String(x).replace(/[0-9]/g, function (c) { return c; }); }
  function fmtDate(s) {
    if (!s) return "";
    var p = s.split("-").map(Number), d = new Date(p[0], p[1] - 1, p[2]), l = lang();
    return (l === "ar" ? AR_DAYS[d.getDay()] : EN_DAYS[d.getDay()]) + "، " + (l === "ar" ? arNum(d.getDate()) : d.getDate()) + " " + (l === "ar" ? AR_MONTHS[d.getMonth()] : EN_MONTHS[d.getMonth()]);
  }
  function shortDate(s) {
    var p = s.split("-").map(Number), d = new Date(p[0], p[1] - 1, p[2]), l = lang();
    return (l === "ar" ? arNum(d.getDate()) : d.getDate()) + " " + (l === "ar" ? AR_MONTHS[d.getMonth()] : EN_MONTHS[d.getMonth()]);
  }
  function hm(t) {
    if (!t) return "";
    var p = t.split(":").map(Number), l = lang();
    var h = p[0] % 12 === 0 ? 12 : p[0] % 12, ap = p[0] < 12 ? (l === "ar" ? "ص" : "AM") : (l === "ar" ? "م" : "PM");
    var s = (l === "ar" ? arNum(h) : h) + ":" + (l === "ar" ? arNum(pad(p[1])) : pad(p[1])) + " " + ap;
    return s;
  }

  function seed(V) {
    var t = todayISO();
    var items = V.items.map(function (i) { return { id: i.id, catId: i.catId, name: i.name, nameEn: i.nameEn, price: i.price, available: true }; });
    var pick = function (ids) { return ids.map(function (id) { var it = items.filter(function (x) { return x.id === id; })[0]; return { itemId: id, name: it.name, nameEn: it.nameEn, price: it.price, qty: 1 }; }); };
    var orders = [], no = 101;
    // paid history for the last 6 days
    var names = ["محمود سيد", "هدى فؤاد", "أحمد جابر", "سلمى نبيل", "كريم رشاد", "نيرة عمرو", "طارق منير", "هبة الله"];
    for (var d = 1; d <= 6; d++) {
      var day = addDays(t, -d);
      var n = 3 + (d % 3);
      for (var k = 0; k < n; k++) {
        var it = items[(d * 3 + k) % items.length], it2 = items[(d + k * 2) % items.length];
        var list = [{ itemId: it.id, name: it.name, nameEn: it.nameEn, price: it.price, qty: 1 + (k % 2) }];
        if (k % 2 === 0) list.push({ itemId: it2.id, name: it2.name, nameEn: it2.nameEn, price: it2.price, qty: 1 });
        orders.push({
          id: uid("o"), no: no++, tableId: V.tables[(k + d) % V.tables.length].id, items: list,
          status: "paid", createdAt: pad(12 + k) + ":" + pad(10 + (k * 7) % 45), date: day, sentAt: pad(12 + k) + ":" + pad(10 + (k * 7) % 45),
          paidAt: pad(13 + k) + ":" + pad(20 + (k * 5) % 35), method: k % 3 === 0 ? "card" : k % 5 === 0 ? "wallet" : "cash"
        });
      }
    }
    // today's paid orders
    for (var j = 0; j < 5; j++) {
      var a = items[(j * 2) % items.length], b = items[(j * 3 + 1) % items.length];
      orders.push({
        id: uid("o"), no: no++, tableId: V.tables[j % V.tables.length].id,
        items: [{ itemId: a.id, name: a.name, nameEn: a.nameEn, price: a.price, qty: 1 }, { itemId: b.id, name: b.name, nameEn: b.nameEn, price: b.price, qty: 1 + (j % 2) }],
        status: "paid", createdAt: pad(11 + j) + ":" + pad(5 + j * 9), date: t, sentAt: pad(11 + j) + ":" + pad(5 + j * 9), paidAt: pad(12 + j) + ":" + pad(15 + j * 7), method: j % 3 === 0 ? "card" : "cash"
      });
    }
    // two open tables: one eating, one waiting for the bill
    var o1 = items[0], o2 = items[4], o3 = items[1], o4 = items[3];
    orders.push({ id: uid("o"), no: no++, tableId: V.tables[1].id, items: [{ itemId: o1.id, name: o1.name, nameEn: o1.nameEn, price: o1.price, qty: 2 }, { itemId: o4.id, name: o4.name, nameEn: o4.nameEn, price: o4.price, qty: 2 }], status: "prep", createdAt: "20:15", date: t, sentAt: "20:15", paidAt: "", method: "" });
    orders.push({ id: uid("o"), no: no++, tableId: V.tables[3].id, items: [{ itemId: o3.id, name: o3.name, nameEn: o3.nameEn, price: o3.price, qty: 1 }, { itemId: o2.id, name: o2.name, nameEn: o2.nameEn, price: o2.price, qty: 1 }], status: "ready", createdAt: "20:02", date: t, sentAt: "20:02", paidAt: "", method: "" });
    return {
      version: 1,
      venue: { name: V.nameAr, nameEn: V.nameEn, tag: V.tagAr, tagEn: V.tagEn, address: V.address, addressEn: V.addressEn, phone: V.phone || "01041665487", hours: V.hoursAr, hoursEn: V.hoursEn, type: V.type },
      tables: V.tables.map(function (x) { return { id: x.id, name: x.name, nameEn: x.nameEn, seats: x.seats, zone: x.zone }; }),
      cats: V.cats.map(function (c) { return { id: c.id, name: c.name, nameEn: c.nameEn }; }),
      items: items, orders: orders, counter: no, lang: "ar"
    };
  }

  var S = {
    data: null, slug: null,
    init: function (V) {
      S.slug = V.slug;
      var raw = null;
      try { raw = localStorage.getItem(KEY + V.slug); } catch (e) { raw = null; }
      S.data = raw ? JSON.parse(raw) : seed(V);
      if (!S.data.venue.phone) S.data.venue.phone = "01041665487";
      return S.data;
    },
    save: function () { try { localStorage.setItem(KEY + S.slug, JSON.stringify(S.data)); } catch (e) {} },
    reset: function (V) { try { localStorage.removeItem(KEY + S.slug); } catch (e) {} S.init(V); },
    table: function (id) { return S.data.tables.filter(function (t) { return t.id === id; })[0]; },
    item: function (id) { return S.data.items.filter(function (i) { return i.id === id; })[0]; },
    cat: function (id) { return S.data.cats.filter(function (c) { return c.id === id; })[0]; },
    openOrder: function (tableId) {
      return S.data.orders.filter(function (o) { return o.tableId === tableId && o.status !== "paid"; })[0];
    },
    state: function (tableId) {
      var o = S.openOrder(tableId);
      if (!o) return "free";
      return (o.status === "ready" || o.status === "served") ? "bill" : "busy";
    },
    total: function (o) { return o.items.reduce(function (s, l) { return s + l.price * l.qty; }, 0); },
    count: function (o) { return o.items.reduce(function (s, l) { return s + l.qty; }, 0); },
    newOrder: function (tableId) {
      var o = { id: uid("o"), no: S.data.counter++, tableId: tableId, items: [], status: "open", createdAt: nowHM(), date: todayISO(), sentAt: "", paidAt: "", method: "" };
      S.data.orders.push(o); S.save(); return o;
    },
    addItem: function (orderId, itemId) {
      var o = S.data.orders.filter(function (x) { return x.id === orderId; })[0]; if (!o) return;
      var line = o.items.filter(function (l) { return l.itemId === itemId; })[0];
      if (line) line.qty++;
      else { var it = S.item(itemId); o.items.push({ itemId: itemId, name: it.name, nameEn: it.nameEn, price: it.price, qty: 1 }); }
      S.save();
    },
    setQty: function (orderId, itemId, delta) {
      var o = S.data.orders.filter(function (x) { return x.id === orderId; })[0]; if (!o) return;
      o.items = o.items.map(function (l) { return l.itemId === itemId ? { itemId: l.itemId, name: l.name, nameEn: l.nameEn, price: l.price, qty: l.qty + delta } : l; })
        .filter(function (l) { return l.qty > 0; });
      S.save();
    },
    send: function (orderId) {
      var o = S.data.orders.filter(function (x) { return x.id === orderId; })[0]; if (!o) return;
      o.status = "new"; o.sentAt = nowHM(); S.save();
    },
    advance: function (orderId) {
      var o = S.data.orders.filter(function (x) { return x.id === orderId; })[0]; if (!o) return;
      o.status = o.status === "new" ? "prep" : o.status === "prep" ? "ready" : "served";
      S.save(); return o.status;
    },
    pay: function (orderId, method) {
      var o = S.data.orders.filter(function (x) { return x.id === orderId; })[0]; if (!o) return;
      o.status = "paid"; o.paidAt = nowHM(); o.method = method || "cash"; o.date = todayISO(); S.save();
    },
    cancel: function (orderId) {
      S.data.orders = S.data.orders.filter(function (o) { return o.id !== orderId; }); S.save();
    },
    kitchen: function () { return S.data.orders.filter(function (o) { return o.status === "new" || o.status === "prep" || o.status === "ready"; }); },
    open: function () { return S.data.orders.filter(function (o) { return o.status !== "paid"; }); },
    dayPaid: function (date) { return S.data.orders.filter(function (o) { return o.status === "paid" && o.date === date; }).sort(function (a, b) { return a.paidAt < b.paidAt ? 1 : -1; }); },
    dayStats: function (date) {
      var list = S.dayPaid(date), total = list.reduce(function (s, o) { return s + S.total(o); }, 0);
      var byMethod = { cash: 0, card: 0, wallet: 0 };
      list.forEach(function (o) { byMethod[o.method] = (byMethod[o.method] || 0) + S.total(o); });
      return { count: list.length, total: total, avg: list.length ? Math.round(total / list.length) : 0, byMethod: byMethod, list: list };
    },
    ig: function () { return "https://wa.me/201041665487?text=%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%E2%80%94%20%D9%88%D8%B5%D9%84%D8%AA%20%D9%85%D9%86%20%D8%A7%D9%84%D9%85%D9%88%D9%82%D8%B9"; },
    todayISO: todayISO, addDays: addDays, fmtDate: fmtDate, shortDate: shortDate, hm: hm, uid: uid, nowHM: nowHM
  };
  window.Store = S;
})();
