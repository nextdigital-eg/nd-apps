/* ============================================================
   queue.js — دور الانتظار
   مين مستني في الصالون دلوقتي وترتيبه، مين بيتعمله،
   وزر واتساب «دورك قرّب»، وكشف يتطبع.
   ============================================================ */

function bqClients() {
  var list = (typeof mrecs === 'function' ? mrecs('clients') : []) || [];
  var by = {};
  list.forEach(function (c, i) { by[i] = c; });
  return by;
}

function bqRows() {
  var list = (typeof mrecs === 'function' ? mrecs('visits') : []) || [];
  var clients = bqClients();
  var out = [];
  list.forEach(function (v) {
    var st = String(v.status || '');
    if (/خلص|تم|مدفوع|ملغي/.test(st)) return;
    var c = clients[v.r] || {};
    out.push({
      id: v.id, name: String(c.name || v.cname || 'عميل'), phone: String(c.phone || v.cphone || ''),
      service: String(v.service || ''), barber: String(v.barber || ''),
      price: num(v.price), tip: num(v.tip), status: st,
      now: /بيتعمل|شغال/.test(st), waiting: /انتظار|مستني/.test(st)
    });
  });
  out.sort(function (a, b) { return (b.now ? 1 : 0) - (a.now ? 1 : 0); });
  return out;
}

function bqStats() {
  var rows = bqRows();
  return {
    open: rows.length,
    waiting: rows.filter(function (r) { return r.waiting; }).length,
    now: rows.filter(function (r) { return r.now; }).length,
    cash: rows.reduce(function (s, r) { return s + r.price; }, 0),
    next: rows.filter(function (r) { return r.waiting; })[0] || null
  };
}

function bqText(r) {
  var nm = (DB.settings && DB.settings.name) ? DB.settings.name : (D().name || 'الصالون');
  return 'أهلاً ' + r.name + '،\nدورك قرّب في ' + nm + '.' + (r.service ? '\n' + r.service : '') + '\nلو مش جاي كلّمنا.';
}

function bqSheet() {
  var rows = bqRows(), st = bqStats();
  var h = sheetHead('دور الانتظار');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش حد مستني دلوقتي.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">في الانتظار</span><span class="v mono">' + arNum(st.waiting) + '</span></div>' +
    '<div class="kv"><span class="k">بيتعمل دلوقتي</span><span class="v mono">' + arNum(st.now) + '</span></div>' +
    '<div class="kv"><span class="k">قيمة الشغل</span><span class="v mono">' + money(st.cash) + '</span></div></div>';
  if (st.next) {
    h += '<div class="card mt12"><div class="tiny muted">اللي جاي في الدور</div>' +
      '<div class="l-title mt6">' + esc(st.next.name) + '</div>' +
      '<div class="l-sub">' + esc(st.next.service || '—') + ' · ' + esc(st.next.barber || '') + '</div>' +
      (st.next.phone ? '<div class="btn-row mt12"><a class="btn ok block" href="https://wa.me/2' + esc(st.next.phone.replace(/^0/, '')) + '?text=' + encodeURIComponent(bqText(st.next)) + '" target="_blank" rel="noopener">ابعتله دورك قرّب</a></div>' : '') +
      '</div>';
  }
  h += '<div class="sec-head mt12"><h2>الترتيب</h2><span class="hint">' + arNum(rows.length) + '</span></div>' +
    '<div class="card tight">' + rows.map(function (r, i) {
      return '<div class="list-row"><div class="l-main"><div class="l-title">' + arNum(i + 1) + '. ' + esc(r.name) + '</div>' +
        '<div class="l-sub">' + esc(r.service || '—') + ' · ' + esc(r.barber || '') + ' · ' + money(r.price) + '</div></div>' +
        '<span class="st ' + (r.now ? 'done' : 'new') + '">' + (r.now ? 'بيتعمل' : 'مستني') + '</span></div>';
    }).join('') + '</div>';
  h += '<div class="btn-row mt12"><button class="btn block" data-a="bq-print" type="button">طباعة الدور</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function bqPrint() {
  var rows = bqRows();
  if (!rows.length) { toast('مفيش حد مستني'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>دور الانتظار</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' +
    '<h1>دور الانتظار</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>' +
    '<table><tr><th>#</th><th>العميل</th><th>الخدمة</th><th>الحلاق</th><th>الحالة</th><th>الحساب</th></tr>' +
    rows.map(function (r, i) {
      return '<tr><td>' + (i + 1) + '</td><td>' + esc(r.name) + '</td><td>' + esc(r.service) + '</td><td>' + esc(r.barber) + '</td><td>' + (r.now ? 'بيتعمل' : 'مستني') + '</td><td>' + arNum(r.price) + '</td></tr>';
    }).join('') + '</table></body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
