/* شحنتي برو — التصدير والطباعة والنسخ الاحتياطي ولصق الأوردرات */
(function (g) {
  'use strict';
  var SH = g.SH, UI = g.UI;

  function download(name, text, mime) {
    var blob = new Blob([text], { type: (mime || 'text/plain') + ';charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 800);
  }

  function csvCell(v) {
    var s = String(v == null ? '' : v);
    return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function toCSV(rows) {
    return '\ufeff' + rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n');
  }

  function ordersCSV(db, orders) {
    var head = ['التاريخ', 'رقم الأوردر', 'العميل', 'الموبايل', 'المحافظة', 'المنتج', 'الكمية', 'سعر البيع',
      'إجمالي الأوردر', 'تكلفة المنتج', 'الشحن', 'رسوم التحصيل', 'شركة الشحن', 'البوليصة', 'الحالة', 'صافي الربح'];
    var rows = [head];
    orders.forEach(function (o) {
      rows.push([
        o.date, o.no || '', o.customer || '', o.phone || '', o.gov || '', o.product || '', o.qty || 1,
        SH.r2(o.price), SH.lineTotal(o), SH.costTotal(o), SH.r2(o.ship), SH.feeOf(o),
        SH.courierName(db, o.courierId), o.awb || '', (SH.STATUS[o.status] || {}).label || '', SH.netOf(o, db)
      ]);
    });
    return toCSV(rows);
  }

  function exportOrdersCSV(db, orders, label) {
    var name = 'shahneti-orders-' + (label || SH.todayISO()) + '.csv';
    download(name, ordersCSV(db, orders), 'text/csv');
  }

  function exportBackup(db) {
    var copy = JSON.parse(JSON.stringify(db));
    copy.meta = copy.meta || {};
    copy.meta.backupAt = new Date().toISOString();
    download('shahneti-backup-' + SH.todayISO() + '.json', JSON.stringify(copy, null, 1), 'application/json');
  }

  /* ---------- الطباعة ---------- */
  function printHTML(html) {
    var area = document.getElementById('printArea');
    area.innerHTML = '<div class="p-doc">' + html + '</div>';
    area.hidden = false;
    setTimeout(function () {
      try { window.print(); } catch (e) { UI.toast('الطباعة مش متاحة هنا', true); }
      setTimeout(function () { area.hidden = true; }, 600);
    }, 60);
  }

  function head(db, title, sub) {
    var name = db.shop.name || 'شحنتي برو';
    return '<div class="p-head"><div><h1>' + UI.esc(title) + '</h1><p>' + UI.esc(sub) + '</p></div>' +
      '<div style="text-align:end"><b>' + UI.esc(name) + '</b><br><span>' + UI.esc(db.shop.phone || '') + '</span><br>' +
      '<span>' + SH.ar(SH.todayISO()) + '</span></div></div>';
  }

  function statementHTML(db, courierId, from, to, label) {
    var st = SH.courierStats(db, courierId, from, to);
    var list = db.orders.filter(function (o) {
      return o.courierId === courierId && o.status === 'delivered' && SH.inRange(o.date, from, to);
    }).sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); });
    var pays = db.payouts.filter(function (p) {
      return p.courierId === courierId && SH.inRange(p.date, from, to);
    }).sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); });

    var rows = list.map(function (o) {
      return '<tr><td>' + SH.ar(o.date) + '</td><td>' + UI.esc(o.awb || '—') + '</td><td>' + UI.esc(o.customer) +
        '</td><td>' + UI.esc(o.product) + ' × ' + SH.ar(o.qty) + '</td><td>' + SH.money(SH.lineTotal(o)) +
        '</td><td>' + SH.money(o.ship) + '</td><td>' + SH.money(SH.feeOf(o)) + '</td><td>' + SH.money(SH.courierOwedOf(o)) + '</td></tr>';
    }).join('');

    var payRows = pays.map(function (p) {
      return '<tr><td>' + SH.ar(p.date) + '</td><td>' + UI.esc(p.method || '—') + '</td><td>' + UI.esc(p.note || '') +
        '</td><td>' + SH.money(p.amount) + '</td></tr>';
    }).join('');

    var html = head(db, 'كشف حساب — ' + SH.courierName(db, courierId),
      'الفترة: ' + (label || 'الكل') + ' · الأوردرات المسلّمة: ' + SH.ar(st.delivered)) +
      '<table><thead><tr><th>التاريخ</th><th>البوليصة</th><th>العميل</th><th>المنتج</th><th>COD</th><th>شحن</th><th>تحصيل</th><th>المستحق</th></tr></thead>' +
      '<tbody>' + (rows || '<tr><td colspan="8">مفيش أوردرات مسلّمة في الفترة دي</td></tr>') + '</tbody></table>' +
      (payRows ? '<h3 style="font-size:12.5px;margin:12px 0 4px">التحويلات اللي وصلت</h3><table><thead><tr><th>التاريخ</th><th>الطريقة</th><th>ملاحظة</th><th>المبلغ</th></tr></thead><tbody>' + payRows + '</tbody></table>' : '') +
      '<div class="p-sum">' +
      '<div><span>إجمالي COD المسلّم</span><span>' + SH.money(st.cod) + '</span></div>' +
      '<div><span>رسوم التحصيل</span><span>- ' + SH.money(st.fees) + '</span></div>' +
      '<div><span>مصاريف الشحن (مسلّم + مرتجع)</span><span>- ' + SH.money(st.ship) + '</span></div>' +
      '<div><span>الصافي المفروض يوصلك</span><span>' + SH.money(st.net) + '</span></div>' +
      '<div><span>اللي وصلك فعلًا</span><span>' + SH.money(st.paid) + '</span></div>' +
      '<div class="t"><span>الباقي عند الشركة</span><span>' + SH.money(st.balance) + '</span></div>' +
      '</div>' +
      '<p style="font-size:10.5px;color:#475569;margin-top:12px">الحساب: COD − رسوم التحصيل − مصاريف الشحن (رايح جاي في المرتجع) − التحويلات المستلمة.</p>';
    return html;
  }
  function printStatement(db, courierId, from, to, label) {
    printHTML(statementHTML(db, courierId, from, to, label));
  }

  function reportHTML(db, from, to, label) {
    var s = SH.summary(db, from, to);
    var cs = SH.allCourierStats(db, from, to);
    var rows = cs.map(function (c) {
      return '<tr><td>' + UI.esc(SH.courierName(db, c.id)) + '</td><td>' + SH.ar(c.delivered) + '</td><td>' + SH.ar(c.returned) +
        '</td><td>' + SH.pct(c.returnRate) + '</td><td>' + SH.money(c.cod) + '</td><td>' + SH.money(c.net) +
        '</td><td>' + SH.money(c.paid) + '</td><td>' + SH.money(c.balance) + '</td></tr>';
    }).join('');
    var html = head(db, 'تقرير الشحن والتحصيل', 'الفترة: ' + (label || 'الكل')) +
      '<table><thead><tr><th>الشركة</th><th>مسلّم</th><th>مرتجع</th><th>نسبة المرتجع</th><th>COD</th><th>المستحق</th><th>وصل</th><th>الباقي</th></tr></thead><tbody>' + (rows || '<tr><td colspan="8">مفيش بيانات</td></tr>') + '</tbody></table>' +
      '<div class="p-sum">' +
      '<div><span>عدد الأوردرات</span><span>' + SH.ar(s.orders) + '</span></div>' +
      '<div><span>مسلّم / مرتجع</span><span>' + SH.ar(s.delivered) + ' / ' + SH.ar(s.returned) + '</span></div>' +
      '<div><span>نسبة المرتجع</span><span>' + SH.pct(s.returnRate) + '</span></div>' +
      '<div><span>إجمالي المبيعات المسلّمة</span><span>' + SH.money(s.revenue) + '</span></div>' +
      '<div class="t"><span>صافي الربح المحقّق</span><span>' + SH.money(s.profitRealized) + '</span></div>' +
      '</div>';
    return html;
  }
  function printReport(db, from, to, label) {
    printHTML(reportHTML(db, from, to, label));
  }

  /* ---------- رسالة واتساب للعميل ---------- */
  function waOrderLink(db, o) {
    var phone = SH.lat(String(o.phone || '')).replace(/[^0-9]/g, '');
    if (phone.indexOf('0') === 0) phone = '2' + phone;
    var st = (SH.STATUS[o.status] || {}).label || '';
    var lines = [
      'أهلاً ' + (o.customer || '') + ' 👋',
      'أوردرك: ' + (o.product || '') + (o.qty > 1 ? ' × ' + o.qty : ''),
      'الإجمالي: ' + SH.money(SH.lineTotal(o)) + ' جنيه (دفع عند الاستلام)',
      'الحالة: ' + st
    ];
    if (o.awb) lines.push('رقم البوليصة: ' + o.awb);
    lines.push('لو محتاج أي تعديل كلّمني.');
    var text = encodeURIComponent(lines.join('\n'));
    return 'https://wa.me/' + phone + '?text=' + text;
  }

  /* ---------- لصق أوردرات من واتساب ----------
     بيفهم سطور زي:  منى محمد 01012345678 350 تيشيرت قطن
     أو:            01012345678 - 350 - بنطلون
     بيرجّع [{name, phone, amount, product, ok, why}] */
  function parsePaste(text) {
    var out = [];
    String(text || '').split(/\r?\n/).forEach(function (line) {
      var raw = line.trim();
      if (!raw) return;
      var m = raw.match(/01\d{9}/);
      if (!m) { out.push({ raw: raw, ok: false, why: 'مفيش رقم موبايل' }); return; }
      var phone = m[0];
      var rest = raw.replace(phone, ' ').replace(/\s+/g, ' ').trim();
      /* المبلغ: أول رقم من ٢ لـ ٦ خانات مش جزء من الموبايل */
      var amt = null, prod = rest;
      var nums = rest.match(/\d{2,6}/g) || [];
      if (nums.length) {
        amt = +nums[nums.length - 1];
        var idx = rest.lastIndexOf(nums[nums.length - 1]);
        prod = (rest.slice(0, idx) + ' ' + rest.slice(idx + nums[nums.length - 1].length)).replace(/[-,،:|]+/g, ' ').replace(/\s+/g, ' ').trim();
      }
      var name = '', product = prod;
      if (prod) {
        var parts = prod.split(' ');
        if (parts.length >= 2) { name = parts.slice(0, 2).join(' '); product = parts.slice(2).join(' ') || ''; }
        else { name = prod; product = ''; }
      }
      out.push({ raw: raw, ok: !!amt, why: amt ? '' : 'مفيش مبلغ', name: name, phone: phone, amount: amt, product: product });
    });
    return out;
  }

  function applyPaste(db, items, opts) {
    var made = [];
    items.forEach(function (it) {
      if (!it.ok) return;
      var c = opts.courierId || (db.couriers[0] && db.couriers[0].id);
      var no = nextNo(db);
      var o = {
        id: SH.uid(), no: no, date: opts.date || SH.todayISO(),
        customer: it.name || 'عميل', phone: it.phone, gov: '', address: '',
        product: it.product || 'منتج', qty: 1,
        price: it.amount, cost: +opts.cost || 0, ship: +opts.ship || 0,
        feePct: opts.feePct == null ? db.shop.feePct : +opts.feePct,
        courierId: c, awb: '', status: 'new', note: 'من لصق واتساب', created: SH.todayISO()
      };
      db.orders.push(o); made.push(o);
    });
    return made;
  }

  function nextNo(db) {
    var max = 1000;
    (db.orders || []).forEach(function (o) { if (+o.no > max) max = +o.no; });
    return max + 1;
  }

  g.IO = {
    download: download, toCSV: toCSV, ordersCSV: ordersCSV, exportOrdersCSV: exportOrdersCSV,
    exportBackup: exportBackup, printHTML: printHTML, printStatement: printStatement, printReport: printReport,
    statementHTML: statementHTML, reportHTML: reportHTML,
    waOrderLink: waOrderLink, parsePaste: parsePaste, applyPaste: applyPaste, nextNo: nextNo
  };
})(window);
