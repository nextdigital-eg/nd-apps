/* ============================================================
   waste.js — الهالك والتالف
   كل اللي بيتلف: تالف · منتهي الصلاحية · كسور · فرق جرد ·
   مرتجع من عميل. القيمة بتتحسب بتكلفة الصنف، ونسبتها من
   المشتريات، وكشف يطلع للمراجعة والطباعة.
   ============================================================ */

var WASTE_REASONS = ['تالف', 'منتهي الصلاحية', 'كسور', 'رطوبة / تسريب', 'فرق جرد', 'مرتجع من عميل'];

function wasteRecs() {
  return (typeof mrecs === 'function' ? mrecs('waste') : []) || [];
}

function wasteItems() {
  var key = (typeof D === 'function' && D().record && D().record.key) || 'items';
  return (typeof mrecs === 'function' ? mrecs(key) : []) || [];
}

function wasteCostOf(name) {
  var s = String(name || '').trim(), list = wasteItems(), i;
  for (i = 0; i < list.length; i++) {
    if (String(list[i].name || '').trim() === s) return num(list[i].cost);
  }
  for (i = 0; i < list.length; i++) {
    var k = String(list[i].name || '').trim();
    if (k && (k.indexOf(s) >= 0 || s.indexOf(k) >= 0)) return num(list[i].cost);
  }
  return 0;
}

function hwRows() {
  var out = [];
  /* ١) اللي اتسجل بإيده من الشاشة */
  wasteRecs().forEach(function (w) {
    var qty = num(w.qty);
    out.push({
      id: w.id, kind: 'هالك مسجّل', name: String(w.name || '—'),
      reason: String(w.reason || ''), qty: qty,
      value: num(w.value) || qty * (num(w.cost) || wasteCostOf(w.name)),
      date: String(w.date || w.since || '').slice(0, 10)
    });
  });
  /* ٢) نواقص الجرد */
  var st = (typeof mrecs === 'function' ? mrecs('stocktake') : []) || [];
  st.forEach(function (s) {
    var diff = num(s.counted) - num(s.sys);
    if (diff >= 0) return;
    var unit = wasteCostOf(s.name);
    out.push({
      id: s.id, kind: 'فرق جرد', name: String(s.name || '—'), reason: 'نقص جرد',
      qty: Math.abs(diff), value: Math.abs(diff) * unit,
      date: String(s.date || s.since || '').slice(0, 10)
    });
  });
  /* ٣) المرتجعات اللي بترجع للمخزن تالفة */
  var rt = (typeof mrecs === 'function' ? mrecs('returns') : []) || [];
  rt.forEach(function (r) {
    var val = num(r.total) || num(r.value);
    if (!val) return;
    out.push({
      id: r.id, kind: 'مرتجع', name: String(r.name || r.item || r.customer || '—'),
      reason: String(r.reason || 'مرتجع'), qty: num(r.qty) || 1, value: val,
      date: String(r.date || r.since || '').slice(0, 10)
    });
  });
  out.sort(function (a, b) { return b.value - a.value; });
  return out;
}

function hwStats() {
  var rows = hwRows();
  var purchases = (typeof mrecs === 'function' ? mrecs('purchases') : []) || [];
  var bought = purchases.reduce(function (s, p) { return s + (num(p.total) || num(p.qty) * num(p.cost)); }, 0);
  var loss = rows.reduce(function (s, r) { return s + r.value; }, 0);
  return {
    rows: rows.length, loss: loss, bought: bought,
    pct: bought > 0 ? Math.round((loss / bought) * 1000) / 10 : 0
  };
}

function hwFormHtml() {
  var items = wasteItems().slice(0, 400);
  var opts = items.map(function (it) {
    return '<option value="' + attr(it.name) + '">' + esc(it.name) + (num(it.qty) ? ' — متاح ' + arNum(num(it.qty)) : '') + '</option>';
  }).join('');
  return '<div class="card mt12"><div class="l-title">سجّل تالف</div>' +
    '<div class="fld mt6"><label>الصنف</label><select id="waste-item" class="inp">' + (opts || '<option value="">مفيش أصناف</option>') + '</select></div>' +
    '<div class="fld mt6"><label>الكمية التالفة</label><input id="waste-qty" class="inp" inputmode="decimal" value="1"></div>' +
    '<div class="fld mt6"><label>السبب</label><select id="waste-why" class="inp">' +
      WASTE_REASONS.map(function (r) { return '<option value="' + attr(r) + '">' + esc(r) + '</option>'; }).join('') +
    '</select></div>' +
    '<div class="btn-row mt8"><button class="btn primary block" data-a="waste-save" type="button">سجّل الهالك</button></div>' +
    '<div id="waste-msg" class="tiny muted mt6"></div></div>';
}

function hwSheet() {
  var rows = hwRows(), st = hwStats();
  var h = sheetHead('الهالك والتالف');
  h += '<div class="card"><div class="kv"><span class="k">بنود الهالك</span><span class="v mono">' + arNum(st.rows) + '</span></div>' +
    '<div class="kv"><span class="k">قيمة الهالك</span><span class="v mono">' + money(st.loss) + '</span></div>' +
    '<div class="kv"><span class="k">إجمالي المشتريات</span><span class="v mono">' + money(st.bought) + '</span></div>' +
    '<div class="kv"><span class="k">نسبة الهالك</span><span class="v mono">' + arNum(st.pct) + '٪</span></div></div>';
  h += hwFormHtml();
  if (rows.length) {
    h += '<div class="card tight mt12">' + rows.map(function (r) {
      return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + '</div>' +
        '<div class="l-sub">' + esc(r.kind) + (r.reason ? ' · ' + esc(r.reason) : '') + ' · ' + arNum(r.qty) + (r.date ? ' · ' + esc(r.date) : '') + '</div></div>' +
        '<span class="v mono">' + money(r.value) + '</span></div>';
    }).join('') + '</div>';
  } else {
    h += '<div class="card mt12"><div class="tiny muted">مفيش هالك مسجّل — سجّل أول تالف من الفورم فوق.</div></div>';
  }
  h += '<div class="btn-row mt12"><button class="btn block" data-a="hw-print" type="button">طباعة كشف الهالك</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function wasteSave() {
  var sel = document.getElementById('waste-item');
  var qtyEl = document.getElementById('waste-qty');
  var whyEl = document.getElementById('waste-why');
  var msg = document.getElementById('waste-msg');
  var name = sel ? String(sel.value || '').trim() : '';
  var qty = qtyEl ? num(qtyEl.value) : 0;
  if (!name) { if (msg) msg.textContent = 'اختار الصنف الأول'; return; }
  if (!(qty > 0)) { if (msg) msg.textContent = 'الكمية لازم تكون أكبر من صفر'; return; }
  var cost = wasteCostOf(name);
  var rec = {
    id: (typeof uid === 'function' ? uid('ws') : 'ws' + Date.now()),
    name: name, qty: qty, reason: whyEl ? String(whyEl.value || '') : 'تالف',
    cost: cost, value: Math.round(qty * cost * 100) / 100,
    date: (typeof todayISO === 'function' ? todayISO() : new Date().toISOString().slice(0, 10)),
    since: (typeof todayISO === 'function' ? todayISO() : new Date().toISOString().slice(0, 10))
  };
  wasteRecs().push(rec);
  if (typeof save === 'function') save({ quiet: true });
  if (typeof toast === 'function') toast('اتسجل: ' + name + ' · ' + (rec.value ? money(rec.value) : 'بدون تكلفة'));
  hwSheet();
}

function hwPrint() {
  var rows = hwRows();
  if (!rows.length) { toast('مفيش هالك'); return; }
  var st = hwStats();
  var nm = (DB.settings && DB.settings.name) ? DB.settings.name : (D().name || 'المحل');
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>كشف الهالك</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}' +
    '.tot{margin-top:10px;font-size:13px}</style></head><body>' +
    '<h1>' + esc(nm) + ' — كشف الهالك والتالف</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>' +
    '<table><tr><th>الصنف</th><th>النوع</th><th>السبب</th><th>الكمية</th><th>القيمة</th><th>التاريخ</th></tr>' +
    rows.map(function (r) {
      return '<tr><td>' + esc(r.name) + '</td><td>' + esc(r.kind) + '</td><td>' + esc(r.reason || '—') + '</td><td>' + arNum(r.qty) + '</td><td>' + arNum(r.value) + '</td><td>' + esc(r.date || '—') + '</td></tr>';
    }).join('') + '</table>' +
    '<div class="tot">إجمالي الهالك ' + arNum(st.loss) + ' من مشتريات ' + arNum(st.bought) + ' — النسبة ' + arNum(st.pct) + '٪</div></body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}

/* تشغيل زرار «سجّل الهالك» من غير ما نلمس boot.js */
document.addEventListener('click', function (e) {
  var el = e.target && e.target.closest ? e.target.closest('[data-a="waste-save"]') : null;
  if (!el) return;
  e.preventDefault();
  wasteSave();
}, true);
