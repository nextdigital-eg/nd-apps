/* شحنتي برو — الشاشات */
(function (g) {
  'use strict';
  var SH = g.SH, UI = g.UI, IO = g.IO;
  var esc = UI.esc, money = SH.money, ar = SH.ar, IC = UI.icon;

  var S = { tab: 'home', range: 'month', filter: 'all', courier: 'all', q: '' };

  function db() { return SH.db(); }
  function rerender() { render(); }

  /* ================= الرئيسية ================= */
  function viewHome() {
    var d = db();
    var r = SH.rangeOf(S.range);
    var s = SH.summary(d, r.from, r.to);
    var owed = SH.totalsOwed(d, r.from, r.to);
    var today = SH.todayISO();
    var pendingOld = d.orders.filter(function (o) {
      return (o.status === 'new' || o.status === 'shipped') && o.date && (SH.addDays(o.date, 4) <= today);
    });

    var alerts = '';
    if (owed.balance > 0) {
      alerts += '<div class="alert warn"><span class="ai">' + IC('wallet', 17) + '</span><div>عند شركات الشحن <b>' + money(owed.balance) + ' جنيه</b> لسه ما وصلوش. <a href="#" data-a="go" data-tab="collect" style="font-weight:800">شوف الكشف</a></div></div>';
    } else if (owed.paid > 0) {
      alerts += '<div class="alert ok"><span class="ai">' + IC('check', 17) + '</span><div>كل التحصيلات اللي في الفترة دي وصلت — مفيش حد عليك حاجة.</div></div>';
    }
    if (pendingOld.length) {
      alerts += '<div class="alert bad"><span class="ai">' + IC('clock', 17) + '</span><div><b>' + pendingOld.length + ' أوردر</b> لسه في الطريق أو جديد من أكتر من 4 أيام. اسأل الشركة فيهم.</div></div>';
    }
    if (s.returnRate >= 15) {
      alerts += '<div class="alert warn"><span class="ai">' + IC('back', 17) + '</span><div>نسبة المرتجع <b>' + SH.pct(s.returnRate) + '</b> — أعلى من الطبيعي. شوف المحافظات في التقارير.</div></div>';
    }

    var recent = d.orders.slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); }).slice(0, 5);

    return '' +
      '<div class="h-title"><h1>أهلاً' + (d.shop.name ? '، ' + esc(d.shop.name) : '') + '</h1><span class="sub">' + SH.dtLong(today) + '</span></div>' +

      '<div class="kpis">' +
        '<div class="kpi ok"><span class="lbl">ربح محقّق (' + r.label + ')</span><span class="val">' + money(s.profitRealized) + '<small>ج</small></span><span class="hint">من ' + s.delivered + ' أوردر مسلّم</span></div>' +
        '<div class="kpi warn"><span class="lbl">عند شركات الشحن</span><span class="val">' + money(owed.balance) + '<small>ج</small></span><span class="hint">مستحق ليك</span></div>' +
        '<div class="kpi"><span class="lbl">أوردرات في الشغل</span><span class="val">' + s.pending + '</span><span class="hint">متوقع ' + money(s.profitExpected) + ' ج ربح</span></div>' +
        '<div class="kpi ' + (s.returnRate >= 15 ? 'bad' : '') + '"><span class="lbl">نسبة المرتجع</span><span class="val">' + SH.pct(s.returnRate) + '</span><span class="hint">' + s.returned + ' مرتجع من ' + (s.delivered + s.returned) + '</span></div>' +
      '</div>' +

      (alerts ? '<div class="alerts">' + alerts + '</div>' : '') +

      '<div class="card">' +
        '<h2>ابدأ من هنا</h2>' +
        '<div class="row-actions">' +
          '<button class="btn" type="button" data-a="order-new" style="flex:1">' + IC('plus', 17) + ' أوردر جديد</button>' +
          '<button class="btn soft" type="button" data-a="paste-open" style="flex:1">' + IC('paste', 17) + ' لصق أوردرات</button>' +
        '</div>' +
        '<div class="row-actions" style="margin-top:8px">' +
          '<button class="btn ghost" type="button" data-a="go" data-tab="collect" style="flex:1">' + IC('wallet', 17) + ' التحصيل</button>' +
          '<button class="btn ghost" type="button" data-a="go" data-tab="reports" style="flex:1">' + IC('chart', 17) + ' التقارير</button>' +
        '</div>' +
      '</div>' +

      '<div class="h-title" style="margin-top:16px"><h1 style="font-size:16px">آخر الأوردرات</h1><span class="sub"><a href="#" data-a="go" data-tab="orders" style="text-decoration:none">كلهم</a></span></div>' +
      (recent.length ? orderList(d, recent) : emptyBox('box', 'لسه مفيش أوردرات', 'ابدأ بأول أوردر، أو الصق قائمة أوردرات من واتساب مرة واحدة.', 'order-new', 'أضف أول أوردر'));
  }

  function emptyBox(icon, title, sub, action, label) {
    return '<div class="empty"><span class="ei">' + IC(icon, 30) + '</span><b>' + esc(title) + '</b><p>' + esc(sub) + '</p>' +
      (action ? '<button class="btn" type="button" data-a="' + action + '">' + IC('plus', 17) + ' ' + esc(label) + '</button>' : '') + '</div>';
  }

  function statusPill(st) {
    var s = SH.STATUS[st] || SH.STATUS['new'];
    return '<span class="pill ' + s.cls + '">' + s.label + '</span>';
  }

  function orderList(d, list) {
    return '<div class="rows">' + list.map(function (o) {
      var net = SH.netOf(o, d);
      var netCls = net < 0 ? 'style="color:#b91c1c"' : 'style="color:#0f766e"';
      return '<div class="orow" data-a="order-open" data-id="' + esc(o.id) + '">' +
        '<div class="oi"><div class="on"><span class="cust">' + esc(o.customer) + '</span>' + statusPill(o.status) + '</div>' +
        '<div class="om">' + esc(o.product || '') + (o.qty > 1 ? ' × ' + o.qty : '') + ' · ' + esc(SH.courierName(d, o.courierId)) + ' · ' + SH.dt(o.date) + '</div></div>' +
        '<div class="or"><b>' + money(SH.lineTotal(o)) + '</b><i ' + netCls + '>' + money(net) + ' صافي</i></div>' +
        '</div>';
    }).join('') + '</div>';
  }

  /* ================= الأوردرات ================= */
  function viewOrders() {
    var d = db();
    var list = d.orders.filter(function (o) {
      if (S.filter !== 'all' && o.status !== S.filter) return false;
      if (S.courier !== 'all' && o.courierId !== S.courier) return false;
      if (S.q) {
        var q = SH.lat(S.q).toLowerCase();
        var hay = [o.customer, o.phone, o.product, o.awb, o.gov, o.note].join(' ').toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    }).sort(function (a, b) { return String(b.date).localeCompare(String(a.date)) || String(b.no).localeCompare(String(a.no)); });

    var chips = [['all', 'الكل']].concat(SH.STATUS_ORDER.map(function (k) { return [k, SH.STATUS[k].label]; }));
    var counts = { all: d.orders.length };
    SH.STATUS_ORDER.forEach(function (k) { counts[k] = d.orders.filter(function (o) { return o.status === k; }).length; });

    return '' +
      '<div class="h-title"><h1>الأوردرات</h1><span class="sub">' + list.length + ' من ' + d.orders.length + '</span></div>' +
      '<div class="tools"><div class="search"><span>' + IC('search', 17) + '</span><input id="q" type="search" placeholder="اسم، موبايل، بوليصة، منتج" value="' + esc(S.q) + '"></div>' +
      '<button class="btn" type="button" data-a="order-new" style="padding:0 15px" aria-label="أوردر جديد">' + IC('plus', 19) + '</button></div>' +
      '<div class="chips">' + chips.map(function (c) {
        return '<button class="chip' + (S.filter === c[0] ? ' on' : '') + '" type="button" data-a="filter" data-v="' + c[0] + '">' + c[1] + ' ' + (counts[c[0]] || 0) + '</button>';
      }).join('') + '</div>' +
      '<div class="tools" style="margin-bottom:12px"><select id="cf" style="flex:1;border:1px solid #e3e8f2;border-radius:12px;padding:11px 12px;font:inherit;background:#fff">' +
      '<option value="all">كل شركات الشحن</option>' +
      d.couriers.map(function (c) { return '<option value="' + esc(c.id) + '"' + (S.courier === c.id ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') +
      '</select><button class="btn ghost" type="button" data-a="csv">' + IC('down', 16) + ' CSV</button></div>' +
      (list.length ? orderList(d, list) : emptyBox('search', 'مفيش نتايج', 'جرّب تغيّر الفلتر أو البحث، أو ضيف أوردر جديد.', 'order-new', 'أوردر جديد'));
  }

  /* ================= نموذج الأوردر ================= */
  function openOrderForm(id) {
    var d = db();
    var o = id ? d.orders.filter(function (x) { return x.id === id; })[0] : null;
    var isNew = !o;
    o = o || {
      id: '', no: IO.nextNo(d), date: SH.todayISO(), customer: '', phone: '', gov: 'القاهرة', address: '',
      product: '', qty: 1, price: '', cost: '', ship: '', feePct: d.shop.feePct,
      courierId: (d.couriers[0] || {}).id, awb: '', status: 'new', note: ''
    };

    var html = '' +
      '<div class="frow">' +
        '<div class="field"><label>اسم العميل</label><input id="f-customer" value="' + esc(o.customer) + '" placeholder="منى محمد"></div>' +
        '<div class="field"><label>الموبايل</label><input id="f-phone" inputmode="tel" value="' + esc(o.phone) + '" placeholder="01012345678"></div>' +
      '</div>' +
      '<div class="frow">' +
        '<div class="field"><label>المحافظة</label><select id="f-gov">' + SH.GOVS.map(function (x) {
          return '<option' + (o.gov === x ? ' selected' : '') + '>' + x + '</option>';
        }).join('') + '</select></div>' +
        '<div class="field"><label>شركة الشحن</label><select id="f-courier">' + d.couriers.map(function (c) {
          return '<option value="' + esc(c.id) + '"' + (o.courierId === c.id ? ' selected' : '') + '>' + esc(c.name) + '</option>';
        }).join('') + '</select></div>' +
      '</div>' +
      '<div class="field"><label>العنوان</label><input id="f-address" value="' + esc(o.address) + '" placeholder="الشارع، رقم العمارة، علامة مميزة"></div>' +
      '<div class="field"><label>المنتج</label><input id="f-product" value="' + esc(o.product) + '" placeholder="تيشيرت قطن"></div>' +
      '<div class="frow3">' +
        '<div class="field"><label>الكمية</label><input id="f-qty" type="number" inputmode="numeric" min="1" step="1" value="' + esc(o.qty) + '"></div>' +
        '<div class="field"><label>سعر البيع</label><input id="f-price" type="number" inputmode="decimal" min="0" step="1" value="' + esc(o.price) + '"></div>' +
        '<div class="field"><label>تكلفة الوحدة</label><input id="f-cost" type="number" inputmode="decimal" min="0" step="1" value="' + esc(o.cost) + '"></div>' +
      '</div>' +
      '<div class="frow3">' +
        '<div class="field"><label>الشحن</label><input id="f-ship" type="number" inputmode="decimal" min="0" step="1" value="' + esc(o.ship) + '"><div class="hint">بتتحسمه الشركة</div></div>' +
        '<div class="field"><label>رسوم التحصيل</label><input id="f-fee" type="number" inputmode="decimal" min="0" step="0.1" value="' + esc(o.feePct) + '"><div class="hint">% من قيمة الأوردر</div></div>' +
        '<div class="field"><label>التاريخ</label><input id="f-date" type="date" value="' + esc(o.date) + '"></div>' +
      '</div>' +
      '<div class="frow">' +
        '<div class="field"><label>رقم البوليصة</label><input id="f-awb" value="' + esc(o.awb) + '" placeholder="اختياري"></div>' +
        '<div class="field"><label>الحالة</label><select id="f-status">' + SH.STATUS_ORDER.map(function (k) {
          return '<option value="' + k + '"' + (o.status === k ? ' selected' : '') + '>' + SH.STATUS[k].label + '</option>';
        }).join('') + '</select></div>' +
      '</div>' +
      '<div class="field"><label>ملاحظة</label><input id="f-note" value="' + esc(o.note) + '" placeholder="اختياري"></div>' +

      '<div class="calc" id="calc">' +
        '<div><span>إجمالي الأوردر (COD)</span><span id="c-total">—</span></div>' +
        '<div><span>تكلفة المنتج</span><span id="c-cost">—</span></div>' +
        '<div><span>الشحن</span><span id="c-ship">—</span></div>' +
        '<div><span>رسوم التحصيل</span><span id="c-fee">—</span></div>' +
        '<div class="total good" id="c-netrow"><span>صافي الربح المتوقع</span><b id="c-net">—</b></div>' +
      '</div>' +
      '<div class="row-actions"><button class="btn" type="button" data-a="order-save" data-id="' + esc(o.id) + '" style="flex:1">' + (isNew ? 'احفظ الأوردر' : 'احفظ التعديل') + '</button>' +
      '<button class="btn ghost" type="button" data-x="close">إلغاء</button></div>' +
      (isNew ? '' : '<button class="btn danger-line block" type="button" data-a="order-del" data-id="' + esc(o.id) + '" style="margin-top:8px">' + IC('trash', 16) + ' امسح الأوردر</button>');

    UI.openSheet(isNew ? 'أوردر جديد' : 'تعديل الأوردر رقم ' + o.no, html, function (w) {
      function read() {
        return {
          id: o.id, no: o.no,
          customer: w.querySelector('#f-customer').value.trim(),
          phone: w.querySelector('#f-phone').value.trim(),
          gov: w.querySelector('#f-gov').value,
          address: w.querySelector('#f-address').value.trim(),
          product: w.querySelector('#f-product').value.trim(),
          qty: +w.querySelector('#f-qty').value || 1,
          price: +w.querySelector('#f-price').value || 0,
          cost: +w.querySelector('#f-cost').value || 0,
          ship: +w.querySelector('#f-ship').value || 0,
          feePct: +w.querySelector('#f-fee').value || 0,
          date: w.querySelector('#f-date').value || SH.todayISO(),
          awb: w.querySelector('#f-awb').value.trim(),
          status: w.querySelector('#f-status').value,
          note: w.querySelector('#f-note').value.trim()
        };
      }
      function paint() {
        var t = read();
        var total = SH.lineTotal(t), fee = SH.feeOf(t), cost = SH.costTotal(t);
        var net = SH.netOf(t, db());
        w.querySelector('#c-total').textContent = money(total) + ' ج';
        w.querySelector('#c-cost').textContent = money(cost) + ' ج';
        w.querySelector('#c-ship').textContent = money(t.ship) + ' ج';
        w.querySelector('#c-fee').textContent = money(fee) + ' ج';
        w.querySelector('#c-net').textContent = money(net) + ' ج';
        w.querySelector('#c-netrow').className = 'total ' + (net >= 0 ? 'good' : 'bad');
      }
      Array.prototype.forEach.call(w.querySelectorAll('input,select'), function (el) {
        el.addEventListener('input', paint); el.addEventListener('change', paint);
      });
      paint();
      w.__read = read;
    });
  }

  function saveOrderFromSheet(sheetWrap, id) {
    var d = db();
    var read = sheetWrap.__read;
    if (typeof read !== 'function') return;
    var t = read();
    if (!t.customer) { UI.toast('اكتب اسم العميل', true); return; }
    var phone = SH.lat(t.phone).replace(/\s|-/g, '');
    if (!/^(\+?20)?1\d{9}$/.test(phone) && !/^0?1\d{9}$/.test(phone) && !/^\d{8,15}$/.test(phone)) { UI.toast('رقم الموبايل مش مظبوط', true); return; }
    if (!t.price) { UI.toast('اكتب سعر البيع', true); return; }
    if (id) {
      var o = d.orders.filter(function (x) { return x.id === id; })[0];
      if (o) { Object.keys(t).forEach(function (k) { o[k] = t[k]; }); }
      UI.toast('اتحفظ التعديل');
    } else {
      t.id = SH.uid(); t.created = SH.todayISO();
      if (!t.no) t.no = IO.nextNo(d);
      d.orders.push(t);
      UI.toast('اتضاف الأوردر رقم ' + t.no);
    }
    SH.save(); UI.closeSheet(); rerender();
  }

  /* ================= تفاصيل الأوردر ================= */
  function openOrderDetail(id) {
    var d = db();
    var o = d.orders.filter(function (x) { return x.id === id; })[0];
    if (!o) return;
    var net = SH.netOf(o, d);
    var html = '' +
      '<div style="display:flex;align-items:center;gap:8px;margin-bottom:10px"><b style="font-size:17px">' + money(SH.lineTotal(o)) + ' ج</b>' + statusPill(o.status) +
      '<span style="margin-inline-start:auto;font-size:12px;color:#6b7a90">أوردر رقم ' + o.no + '</span></div>' +
      '<dl class="dl">' +
        '<dt>العميل</dt><dd>' + esc(o.customer) + '</dd>' +
        '<dt>الموبايل</dt><dd class="mono"><a href="tel:' + esc(o.phone) + '" style="text-decoration:none">' + esc(o.phone) + '</a></dd>' +
        '<dt>المحافظة</dt><dd>' + esc(o.gov || '—') + '</dd>' +
        '<dt>العنوان</dt><dd>' + esc(o.address || '—') + '</dd>' +
        '<dt>المنتج</dt><dd>' + esc(o.product || '—') + ' × ' + o.qty + '</dd>' +
        '<dt>الشركة</dt><dd>' + esc(SH.courierName(d, o.courierId)) + (o.awb ? ' · <span class="mono">' + esc(o.awb) + '</span>' : '') + '</dd>' +
        '<dt>التاريخ</dt><dd>' + SH.dt(o.date) + '</dd>' +
        '<dt>التكلفة</dt><dd>' + money(SH.costTotal(o)) + ' ج</dd>' +
        '<dt>الشحن</dt><dd>' + money(o.ship) + ' ج</dd>' +
        '<dt>رسوم التحصيل</dt><dd>' + money(SH.feeOf(o)) + ' ج (' + SH.pct(o.feePct) + ')</dd>' +
        '<dt>صافي الربح</dt><dd style="color:' + (net >= 0 ? '#0f766e' : '#b91c1c') + '">' + money(net) + ' ج</dd>' +
        (o.note ? '<dt>ملاحظة</dt><dd>' + esc(o.note) + '</dd>' : '') +
      '</dl>' +
      '<div class="row-actions" style="margin-bottom:10px">' +
        SH.STATUS_ORDER.map(function (k) {
          if (k === o.status) return '';
          return '<button class="btn sm ' + (k === 'delivered' ? 'ok' : (k === 'returned' ? 'bad' : 'ghost')) + '" type="button" data-a="status" data-id="' + esc(o.id) + '" data-v="' + k + '">' + SH.STATUS[k].label + '</button>';
        }).join('') +
      '</div>' +
      '<div class="row-actions">' +
        '<a class="btn wa" style="flex:1" href="' + IO.waOrderLink(d, o) + '" target="_blank" rel="noopener">' + IC('chat', 17) + ' رسالة للعميل</a>' +
        '<button class="btn ghost" type="button" data-a="order-edit" data-id="' + esc(o.id) + '" style="flex:1">تعديل</button>' +
      '</div>';
    UI.openSheet('أوردر رقم ' + o.no, html);
  }

  /* ================= التحصيل ================= */
  function viewCollect() {
    var d = db();
    var r = SH.rangeOf(S.range);
    var stats = SH.allCourierStats(d, r.from, r.to);
    var tot = SH.totalsOwed(d, r.from, r.to);
    var pays = d.payouts.filter(function (p) { return SH.inRange(p.date, r.from, r.to); })
      .sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });

    var rangeChips = [['month', 'الشهر ده'], ['last', 'الشهر اللي فات'], ['90', '90 يوم'], ['all', 'الكل']];

    return '' +
      '<div class="h-title"><h1>التحصيل</h1><span class="sub">' + r.label + '</span></div>' +
      '<div class="chips">' + rangeChips.map(function (c) {
        return '<button class="chip' + (S.range === c[0] ? ' on' : '') + '" type="button" data-a="range" data-v="' + c[0] + '">' + c[1] + '</button>';
      }).join('') + '</div>' +

      '<div class="card" style="margin-bottom:12px">' +
        '<h2>الإجمالي</h2>' +
        '<div class="kpis" style="margin:0">' +
          '<div class="kpi ' + (tot.balance > 0 ? 'bad' : 'ok') + '"><span class="lbl">الباقي عند الشركات</span><span class="val">' + money(tot.balance) + '<small>ج</small></span></div>' +
          '<div class="kpi"><span class="lbl">وصل فعلًا</span><span class="val">' + money(tot.paid) + '<small>ج</small></span></div>' +
        '</div>' +
        '<p class="mini" style="margin-top:8px">المستحق = قيمة الأوردرات المسلّمة − رسوم التحصيل − مصاريف الشحن. المرتجعات بتحسب شحنها عليك.</p>' +
      '</div>' +

      (stats.length ? stats.map(function (s) { return courierCard(d, s); }).join('') :
        emptyBox('truck', 'مفيش شركات شحن', 'ضيف شركة من الإعدادات الأول.', 'settings', 'الإعدادات')) +

      '<div class="card" style="margin-top:4px">' +
        '<h2>التحويلات اللي وصلت</h2>' +
        (pays.length ? '<div class="rows">' + pays.map(function (p) {
          return '<div class="orow" style="cursor:default"><div class="oi"><div class="on"><span class="cust">' + esc(SH.courierName(d, p.courierId)) + '</span></div>' +
            '<div class="om">' + SH.dt(p.date) + ' · ' + esc(p.method || '') + (p.note ? ' · ' + esc(p.note) : '') + '</div></div>' +
            '<div class="or"><b>' + money(p.amount) + '</b><i style="color:#0f766e">وصل</i></div>' +
            '<button class="btn sm ghost" type="button" data-a="payout-del" data-id="' + esc(p.id) + '" aria-label="امسح">' + IC('x', 15) + '</button></div>';
        }).join('') + '</div>' : '<p class="mini">لسه مسجلتش أي تحويل في الفترة دي.</p>') +
      '</div>';
  }

  function courierCard(d, s) {
    var cls = s.balance > 0 ? 'owe' : 'clear';
    var label = s.balance > 0 ? 'الباقي عند الشركة' : (s.balance < 0 ? 'دفعت زيادة' : 'الحساب مقفول');
    return '<div class="ccard">' +
      '<div class="ch"><b>' + esc(SH.courierName(d, s.id)) + '</b><span class="cnt">' + s.count + ' أوردر</span></div>' +
      '<div class="grid2">' +
        '<div><span>مسلّم</span><span>' + s.delivered + '</span></div>' +
        '<div><span>مرتجع</span><span>' + s.returned + ' (' + SH.pct(s.returnRate) + ')</span></div>' +
        '<div><span>COD مسلّم</span><span>' + money(s.cod) + '</span></div>' +
        '<div><span>رسوم التحصيل</span><span>' + money(s.fees) + '</span></div>' +
        '<div><span>مصاريف الشحن</span><span>' + money(s.ship) + '</span></div>' +
        '<div><span>وصل فعلًا</span><span>' + money(s.paid) + '</span></div>' +
      '</div>' +
      '<div class="bal"><span class="bl2">' + label + '</span><b class="' + cls + '">' + money(Math.abs(s.balance)) + ' ج</b></div>' +
      '<div class="acts">' +
        '<button class="btn sm" type="button" data-a="payout-open" data-id="' + esc(s.id) + '" style="flex:1">' + IC('plus', 15) + ' سجّل تحويل</button>' +
        '<button class="btn sm ghost" type="button" data-a="print-statement" data-id="' + esc(s.id) + '" style="flex:1">' + IC('print', 15) + ' كشف</button>' +
      '</div>' +
    '</div>';
  }

  function openPayout(courierId) {
    var d = db();
    var r = SH.rangeOf(S.range);
    var s = SH.courierStats(d, courierId, r.from, r.to);
    var html = '' +
      '<p class="mini" style="margin:0 0 12px">الباقي عند <b>' + esc(SH.courierName(d, courierId)) + '</b> دلوقتي: <b>' + money(s.balance) + ' ج</b></p>' +
      '<div class="frow">' +
        '<div class="field"><label>المبلغ</label><input id="p-amount" type="number" inputmode="decimal" value="' + (s.balance > 0 ? s.balance : '') + '"></div>' +
        '<div class="field"><label>التاريخ</label><input id="p-date" type="date" value="' + SH.todayISO() + '"></div>' +
      '</div>' +
      '<div class="field"><label>الطريقة</label><select id="p-method"><option>فودافون كاش</option><option>انستاباي</option><option>تحويل بنكي</option><option>كاش</option></select></div>' +
      '<div class="field"><label>ملاحظة</label><input id="p-note" placeholder="اختياري"></div>' +
      '<div class="row-actions"><button class="btn ok" type="button" data-a="payout-save" data-id="' + esc(courierId) + '" style="flex:1">سجّل التحويل</button>' +
      '<button class="btn ghost" type="button" data-x="close">إلغاء</button></div>';
    UI.openSheet('تحويل من ' + SH.courierName(d, courierId), html);
  }

  /* ================= التقارير ================= */
  function viewReports() {
    var d = db();
    var r = SH.rangeOf(S.range);
    var s = SH.summary(d, r.from, r.to);
    var months = SH.monthly(d, 6);
    var maxP = Math.max.apply(null, months.map(function (m) { return Math.abs(m.profit); }).concat([1]));
    var cs = SH.allCourierStats(d, r.from, r.to).filter(function (c) { return c.count > 0; });
    var prods = SH.topProducts(d, r.from, r.to, 5);
    var govs = SH.returnsByGov(d, r.from, r.to, 5).filter(function (x) { return x.returned > 0; });
    var maxProd = Math.max.apply(null, prods.map(function (p) { return p.profit; }).concat([1]));

    var rangeChips = [['month', 'الشهر ده'], ['last', 'الشهر اللي فات'], ['90', '90 يوم'], ['all', 'الكل']];

    return '' +
      '<div class="h-title"><h1>التقارير</h1><span class="sub">' + r.label + '</span></div>' +
      '<div class="chips">' + rangeChips.map(function (c) {
        return '<button class="chip' + (S.range === c[0] ? ' on' : '') + '" type="button" data-a="range" data-v="' + c[0] + '">' + c[1] + '</button>';
      }).join('') + '</div>' +

      '<div class="kpis">' +
        '<div class="kpi ok"><span class="lbl">ربح محقّق</span><span class="val">' + money(s.profitRealized) + '<small>ج</small></span><span class="hint">' + s.delivered + ' مسلّم · ' + s.returned + ' مرتجع</span></div>' +
        '<div class="kpi"><span class="lbl">مبيعات مسلّمة</span><span class="val">' + money(s.revenue) + '<small>ج</small></span><span class="hint">متوسط الأوردر ' + money(s.avgOrder) + ' ج</span></div>' +
        '<div class="kpi ' + (s.returnRate >= 15 ? 'bad' : '') + '"><span class="lbl">نسبة المرتجع</span><span class="val">' + SH.pct(s.returnRate) + '</span></div>' +
        '<div class="kpi warn"><span class="lbl">مصاريف الشحن</span><span class="val">' + money(s.ship) + '<small>ج</small></span><span class="hint">رسوم تحصيل ' + money(s.fees) + ' ج</span></div>' +
      '</div>' +

      '<div class="card"><h2>الربح آخر 6 شهور</h2>' + months.map(function (m) {
        var w = Math.round(Math.abs(m.profit) * 100 / maxP);
        return '<div class="bar"><div class="bl"><span>' + m.label + '</span><span>' + money(m.profit) + ' ج</span></div>' +
          '<div class="bt"><div class="bf ' + (m.profit >= 0 ? 'ok' : 'bad') + '" style="width:' + w + '%"></div></div></div>';
      }).join('') + '</div>' +

      '<div class="card"><h2>المرتجع لكل شركة</h2>' + (cs.length ? cs.map(function (c) {
        var w = Math.min(100, Math.round(c.returnRate));
        return '<div class="bar"><div class="bl"><span>' + esc(SH.courierName(d, c.id)) + '</span><span>' + SH.pct(c.returnRate) + ' · ' + c.returned + ' من ' + (c.delivered + c.returned) + '</span></div>' +
          '<div class="bt"><div class="bf ' + (c.returnRate >= 15 ? 'bad' : 'ok') + '" style="width:' + w + '%"></div></div></div>';
      }).join('') : '<p class="mini">مفيش شحنات في الفترة دي.</p>') + '</div>' +

      '<div class="card"><h2>أعلى المنتجات ربحًا</h2>' + (prods.length ? prods.map(function (p) {
        var w = Math.round(p.profit * 100 / maxProd);
        return '<div class="bar"><div class="bl"><span>' + esc(p.name) + '</span><span>' + money(p.profit) + ' ج · ' + p.qty + ' قطعة</span></div>' +
          '<div class="bt"><div class="bf" style="width:' + w + '%"></div></div></div>';
      }).join('') : '<p class="mini">لسه مفيش أوردرات مسلّمة.</p>') + '</div>' +

      '<div class="card"><h2>أعلى محافظات في المرتجع</h2>' + (govs.length ? govs.map(function (x) {
        var w = Math.min(100, Math.round(x.rate));
        return '<div class="bar"><div class="bl"><span>' + esc(x.name) + '</span><span>' + SH.pct(x.rate) + ' · ' + x.returned + ' من ' + x.shipped + '</span></div>' +
          '<div class="bt"><div class="bf ' + (x.rate >= 20 ? 'bad' : 'warn') + '" style="width:' + w + '%"></div></div></div>';
      }).join('') : '<p class="mini">مفيش مرتجعات في الفترة دي — كده تمام.</p>') + '</div>' +

      '<div class="row-actions" style="margin:2px 0 8px">' +
        '<button class="btn ghost" type="button" data-a="csv" style="flex:1">' + IC('down', 16) + ' تصدير CSV</button>' +
        '<button class="btn ghost" type="button" data-a="print-report" style="flex:1">' + IC('print', 16) + ' طباعة التقرير</button>' +
      '</div>';
  }

  /* ================= الإعدادات ================= */
  function openSettings() {
    var d = db();
    var html = '' +
      '<div class="field"><label>اسم المتجر</label><input id="s-name" value="' + esc(d.shop.name) + '" placeholder="متجر نور"></div>' +
      '<div class="field"><label>موبايل المتجر</label><input id="s-phone" inputmode="tel" value="' + esc(d.shop.phone) + '" placeholder="01001234567"></div>' +
      '<div class="frow">' +
        '<div class="field"><label>نسبة التحصيل الافتراضية</label><input id="s-fee" type="number" step="0.1" min="0" value="' + esc(d.shop.feePct) + '"><div class="hint">% من قيمة الأوردر</div></div>' +
        '<div class="field"><label>شحن المرتجع</label><select id="s-ret"><option value="1"' + (d.shop.returnDouble !== false ? ' selected' : '') + '>رايح جاي (×2)</option><option value="0"' + (d.shop.returnDouble === false ? ' selected' : '') + '>مرة واحدة بس</option></select></div>' +
      '</div>' +
      '<button class="btn block" type="button" data-a="settings-save">احفظ الإعدادات</button>' +

      '<h2 style="font-size:14px;margin:18px 0 8px">شركات الشحن</h2>' +
      '<div class="rows">' + d.couriers.map(function (c) {
        return '<div class="orow" style="cursor:default"><div class="oi"><div class="on"><span class="cust">' + esc(c.name) + '</span></div>' +
          '<div class="om">رسوم تحصيل ' + SH.pct(c.fee) + '</div></div>' +
          '<button class="btn sm ghost" type="button" data-a="courier-del" data-id="' + esc(c.id) + '" aria-label="امسح">' + IC('x', 15) + '</button></div>';
      }).join('') + '</div>' +
      '<div class="frow" style="margin-top:9px">' +
        '<div class="field" style="margin:0"><input id="nc-name" placeholder="اسم الشركة"></div>' +
        '<div class="field" style="margin:0"><input id="nc-fee" type="number" step="0.1" min="0" placeholder="رسوم %"></div>' +
      '</div>' +
      '<button class="btn soft block" type="button" data-a="courier-add" style="margin-top:8px">' + IC('plus', 16) + ' ضيف شركة</button>' +

      '<h2 style="font-size:14px;margin:18px 0 8px">النسخة الاحتياطية</h2>' +
      '<div class="row-actions">' +
        '<button class="btn ghost" type="button" data-a="backup" style="flex:1">' + IC('down', 16) + ' نزّل نسخة</button>' +
        '<button class="btn ghost" type="button" data-a="restore" style="flex:1">' + IC('up', 16) + ' رجّع نسخة</button>' +
      '</div>' +
      '<p class="mini" style="margin-top:8px">البيانات كلها على جهازك. نزّل نسخة كل فترة — لو مسحت بيانات المتصفح بتروح.</p>' +

      '<h2 style="font-size:14px;margin:18px 0 8px">منطقة خطر</h2>' +
      '<button class="btn danger-line block" type="button" data-a="wipe">' + IC('trash', 16) + ' امسح كل البيانات</button>' +
      '<p class="mini" style="margin-top:14px;text-align:center">شحنتي برو — نسخة 1.0 · بتشتغل من غير نت</p>';
    UI.openSheet('الإعدادات', html);
  }

  /* ================= لصق أوردرات ================= */
  function openPaste() {
    var d = db();
    var html = '' +
      '<p class="mini" style="margin:0 0 10px">الصق الأوردرات زي ما هي من واتساب — كل أوردر في سطر: <b>اسم وموبايل ومبلغ</b>. هنرتبهم لوحدنا وتشوفهم قبل الحفظ.</p>' +
      '<div class="field"><label>الأوردرات</label><textarea id="pa-text" placeholder="منى محمد 01012345678 350 تيشيرت قطن&#10;أحمد كمال 01198765432 550 بنطلون جينز"></textarea></div>' +
      '<div class="frow">' +
        '<div class="field"><label>شركة الشحن</label><select id="pa-courier">' + d.couriers.map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(c.name) + '</option>'; }).join('') + '</select></div>' +
        '<div class="field"><label>الشحن لكل أوردر</label><input id="pa-ship" type="number" value="55"></div>' +
      '</div>' +
      '<button class="btn block" type="button" data-a="paste-run">رتّبهم وشوفهم</button>' +
      '<div id="pa-out" style="margin-top:12px"></div>';
    UI.openSheet('لصق أوردرات من واتساب', html);
  }

  function runPaste() {
    var txt = UI.$('#pa-text').value;
    var items = IO.parsePaste(txt);
    var ok = items.filter(function (x) { return x.ok; });
    var bad = items.filter(function (x) { return !x.ok; });
    var out = UI.$('#pa-out');
    if (!items.length) { out.innerHTML = '<p class="mini">الصق سطور الأول.</p>'; return; }
    out.innerHTML =
      '<p style="font-size:13px;font-weight:800;margin:0 0 8px">لقيت ' + ok.length + ' أوردر جاهز' + (bad.length ? ' · ' + bad.length + ' سطر مش مفهوم' : '') + '</p>' +
      (ok.length ? '<div class="rows" style="margin-bottom:10px">' + ok.map(function (x) {
        return '<div class="orow" style="cursor:default"><div class="oi"><div class="on"><span class="cust">' + esc(x.name || 'بدون اسم') + '</span></div>' +
          '<div class="om">' + esc(x.phone) + (x.product ? ' · ' + esc(x.product) : '') + '</div></div><div class="or"><b>' + money(x.amount) + '</b></div></div>';
      }).join('') + '</div><button class="btn ok block" type="button" data-a="paste-add">أضف الـ' + ok.length + ' أوردر</button>' : '') +
      (bad.length ? '<p class="mini" style="margin-top:10px;color:#b91c1c">سطور مش مفهومة: ' + bad.map(function (b) { return esc(String(b.raw).slice(0, 30)); }).join(' · ') + '</p>' : '');
    out.__items = ok;
  }

  /* ================= الراوتر ================= */
  function render() {
    var d = db();
    UI.renderTopbar(S);
    UI.renderTabbar(S);
    var v = '';
    if (S.tab === 'orders') v = viewOrders();
    else if (S.tab === 'collect') v = viewCollect();
    else if (S.tab === 'reports') v = viewReports();
    else v = viewHome();
    UI.$('#view').innerHTML = v;
    var qi = UI.$('#q');
    if (qi) {
      qi.addEventListener('input', function () {
        S.q = qi.value;
        var pos = qi.selectionStart;
        render();
        var nq = UI.$('#q');
        if (nq) { nq.focus(); try { nq.setSelectionRange(pos, pos); } catch (e) { } }
      });
    }
    var cf = UI.$('#cf');
    if (cf) cf.addEventListener('change', function () { S.courier = cf.value; render(); });
    UI.setTitle((S.tab === 'orders' ? 'الأوردرات' : S.tab === 'collect' ? 'التحصيل' : S.tab === 'reports' ? 'التقارير' : 'الرئيسية') + ' — شحنتي برو');
  }

  function go(tab) {
    S.tab = tab;
    UI.closeSheet();
    render();
    window.scrollTo(0, 0);
  }

  /* ================= الأحداث ================= */
  function bind() {
    document.addEventListener('click', function (ev) {
      var el = ev.target.closest('[data-a],[data-x]');
      if (!el) return;
      var x = el.getAttribute('data-x');
      if (x === 'close') { ev.preventDefault(); UI.closeSheet(); return; }
      var a = el.getAttribute('data-a');
      if (!a) return;
      var id = el.getAttribute('data-id'), v = el.getAttribute('data-v');
      var d = db();

      switch (a) {
        case 'go': {
          ev.preventDefault();
          var t = el.getAttribute('data-tab');
          if (t === 'settings') { openSettings(); break; }
          go(t);
          break;
        }
        case 'filter': S.filter = v; render(); break;
        case 'range': S.range = v; render(); break;
        case 'order-new': openOrderForm(); break;
        case 'order-open': openOrderDetail(id); break;
        case 'order-edit': openOrderForm(id); break;
        case 'order-save': saveOrderFromSheet(UI.$('#sheet'), id); break;
        case 'order-del':
          UI.confirmBox('تمسح الأوردر ده خالص؟', function () {
            d.orders = d.orders.filter(function (o) { return o.id !== id; });
            SH.save(); UI.closeSheet(); UI.toast('اتمسح'); render();
          }, 'امسح');
          break;
        case 'status': {
          var o = d.orders.filter(function (x2) { return x2.id === id; })[0];
          if (o) { o.status = v; SH.save(); UI.toast('الحالة: ' + SH.STATUS[v].label); UI.closeSheet(); render(); }
          break;
        }
        case 'payout-open': openPayout(id); break;
        case 'payout-save': {
          var amt = +UI.$('#p-amount').value || 0;
          if (amt <= 0) { UI.toast('اكتب مبلغ أكبر من صفر', true); break; }
          d.payouts.push({ id: SH.uid(), courierId: id, date: UI.$('#p-date').value || SH.todayISO(), amount: amt, method: UI.$('#p-method').value, note: UI.$('#p-note').value.trim() });
          SH.save(); UI.closeSheet(); UI.toast('اتسجل التحويل'); render();
          break;
        }
        case 'payout-del': {
          var pid = id;
          UI.confirmBox('تمسح التحويل ده؟', function () {
            d.payouts = d.payouts.filter(function (p) { return p.id !== pid; });
            SH.save(); UI.toast('اتمسح'); render();
          }, 'امسح');
          break;
        }
        case 'print-statement': {
          var r = SH.rangeOf(S.range);
          IO.printStatement(d, id, r.from, r.to, r.label);
          break;
        }
        case 'print-report': { var rr = SH.rangeOf(S.range); IO.printReport(d, rr.from, rr.to, rr.label); break; }
        case 'csv': {
          var rng = SH.rangeOf(S.range);
          var list = d.orders.filter(function (o2) { return SH.inRange(o2.date, rng.from, rng.to); });
          if (S.tab === 'orders' && S.filter !== 'all') list = list.filter(function (o3) { return o3.status === S.filter; });
          IO.exportOrdersCSV(d, list, SH.todayISO());
          UI.toast('اتنزّل ملف CSV');
          break;
        }
        case 'settings': openSettings(); break;
        case 'settings-save': {
          d.shop.name = UI.$('#s-name').value.trim();
          d.shop.phone = UI.$('#s-phone').value.trim();
          d.shop.feePct = +UI.$('#s-fee').value || 0;
          d.shop.returnDouble = UI.$('#s-ret').value === '1';
          SH.save(); UI.closeSheet(); UI.toast('اتحفظت الإعدادات'); render();
          break;
        }
        case 'courier-add': {
          var nm = UI.$('#nc-name').value.trim();
          if (!nm) { UI.toast('اكتب اسم الشركة', true); break; }
          d.couriers.push({ id: 'c' + SH.uid(), name: nm, fee: +UI.$('#nc-fee').value || 0 });
          SH.save(); openSettings(); UI.toast('اتضافت الشركة');
          break;
        }
        case 'courier-del': {
          var cid = id;
          var used = d.orders.filter(function (o4) { return o4.courierId === cid; }).length;
          UI.confirmBox(used ? 'الشركة دي عليها ' + used + ' أوردر. لو مسحتها الأوردرات هتفضل من غير شركة.' : 'تمسح الشركة دي؟', function () {
            d.couriers = d.couriers.filter(function (c) { return c.id !== cid; });
            SH.save(); openSettings(); UI.toast('اتمسحت');
          }, 'امسح');
          break;
        }
        case 'backup': IO.exportBackup(d); UI.toast('اتنزّلت النسخة'); break;
        case 'restore': { var f = UI.$('#restore-file'); if (f) f.click(); break; }
        case 'wipe':
          UI.confirmBox('ده بيمسح كل الأوردرات والتحصيلات من الجهاز. نزّل نسخة الأول لو محتاجها. متأكد؟', function () {
            SH.replaceDB(SH.blank()); UI.closeSheet(); UI.toast('اتمسح كله'); render();
          }, 'امسح كل حاجة');
          break;
        case 'paste-open': openPaste(); break;
        case 'paste-run': runPaste(); break;
        case 'paste-add': {
          var items = UI.$('#pa-out').__items || [];
          var made = IO.applyPaste(d, items, {
            courierId: UI.$('#pa-courier').value,
            ship: +UI.$('#pa-ship').value || 0,
            date: SH.todayISO()
          });
          SH.save(); UI.closeSheet(); UI.toast('اتضاف ' + made.length + ' أوردر'); go('orders');
          break;
        }
      }
    });

    /* إغلاق الشيت بالضغط على الخلفية */
    document.addEventListener('click', function (ev) {
      if (ev.target && ev.target.id === 'sheet') UI.closeSheet();
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && UI.isSheetOpen()) UI.closeSheet();
    });

    /* استرجاع نسخة احتياطية */
    var rf = document.getElementById('restore-file');
    if (rf) rf.addEventListener('change', function () {
      var file = rf.files && rf.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var obj = JSON.parse(String(reader.result));
          if (!obj || !Array.isArray(obj.orders)) throw new Error('bad');
          SH.replaceDB(obj); UI.closeSheet(); UI.toast('رجعت النسخة'); render();
        } catch (e) { UI.toast('الملف مش نسخة شحنتي', true); }
      };
      reader.readAsText(file);
      rf.value = '';
    });
  }

  g.VIEWS = { render: render, bind: bind, go: go, state: S };
})(window);
