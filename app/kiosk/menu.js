/* ============================================================
   menu.js — منيو الكشك المتاح النهاردة
   كل صنف بسعره وحالته: متاح · خلص · قرب يخلص · قرب ينتهي.
   بيتطبع منيو نضيف للعميل، وبيتعرف منه اللي المفروض يتشال.
   ============================================================ */

function mnItems() {
  var key = (typeof D === 'function' && D().record && D().record.key) || 'items';
  return (typeof mrecs === 'function' ? mrecs(key) : []) || [];
}

function mnDaysLeft(exp) {
  var s = String(exp || '').slice(0, 10);
  if (!s) return null;
  var d = new Date(s + 'T00:00:00');
  if (isNaN(d.getTime())) return null;
  var t = new Date((typeof todayISO === 'function' ? todayISO() : new Date().toISOString().slice(0, 10)) + 'T00:00:00');
  return Math.round((d - t) / 86400000);
}

function mnRows() {
  return mnItems().map(function (it) {
    var qty = num(it.qty), mn = num(it.min), dl = mnDaysLeft(it.exp);
    var state = 'ok';
    if (qty <= 0) state = 'out';
    else if (dl !== null && dl < 0) state = 'expired';
    else if (dl !== null && dl <= 3) state = 'soon-exp';
    else if (mn && qty <= mn) state = 'low';
    return {
      id: it.id, name: String(it.name || '—'), cat: String(it.cat || ''),
      price: num(it.price), qty: qty, unit: String(it.unit || ''),
      days: dl, state: state
    };
  }).sort(function (a, b) {
    var order = { out: 0, expired: 1, 'soon-exp': 2, low: 3, ok: 4 };
    if (order[a.state] !== order[b.state]) return order[a.state] - order[b.state];
    return String(a.cat).localeCompare(String(b.cat)) || String(a.name).localeCompare(String(b.name));
  });
}

function mnStats() {
  var rows = mnRows();
  return {
    total: rows.length,
    ok: rows.filter(function (r) { return r.state === 'ok'; }).length,
    out: rows.filter(function (r) { return r.state === 'out'; }).length,
    low: rows.filter(function (r) { return r.state === 'low'; }).length,
    exp: rows.filter(function (r) { return r.state === 'expired' || r.state === 'soon-exp'; }).length
  };
}

function mnLabel(state) {
  return state === 'out' ? 'خلص' : state === 'expired' ? 'منتهي' : state === 'soon-exp' ? 'قرب ينتهي'
    : state === 'low' ? 'قرب يخلص' : 'متاح';
}

function mnSheet() {
  var rows = mnRows(), st = mnStats();
  var h = sheetHead('منيو الكشك النهاردة');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش أصناف مسجّلة في الكشك لسه.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">أصناف المنيو</span><span class="v mono">' + arNum(st.total) + '</span></div>' +
    '<div class="kv"><span class="k">متاح النهاردة</span><span class="v mono">' + arNum(st.ok) + '</span></div>' +
    '<div class="kv"><span class="k">خلص</span><span class="v mono">' + arNum(st.out) + '</span></div>' +
    '<div class="kv"><span class="k">قرب يخلص</span><span class="v mono">' + arNum(st.low) + '</span></div>' +
    '<div class="kv"><span class="k">قرب ينتهي / منتهي</span><span class="v mono">' + arNum(st.exp) + '</span></div></div>';
  var byCat = {};
  rows.forEach(function (r) { (byCat[r.cat || 'منيو'] = byCat[r.cat || 'منيو'] || []).push(r); });
  Object.keys(byCat).forEach(function (c) {
    h += '<div class="card tight mt12"><div class="l-sub" style="font-weight:800">' + esc(c) + '</div>' +
      byCat[c].map(function (r) {
        return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + '</div>' +
          '<div class="l-sub">' + money(r.price) + (r.unit ? ' / ' + esc(r.unit) : '') +
          ' · متاح ' + arNum(r.qty) + (r.days !== null ? ' · ' + (r.days < 0 ? 'منتهي من ' + arNum(Math.abs(r.days)) + ' يوم' : 'باقي ' + arNum(r.days) + ' يوم') : '') + '</div></div>' +
          '<span class="st ' + (r.state === 'ok' ? 'done' : 'noshow') + '">' + mnLabel(r.state) + '</span></div>';
      }).join('') + '</div>';
  });
  h += '<div class="btn-row mt12"><button class="btn block" data-a="mn-print" type="button">طباعة المنيو</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function mnPrint() {
  var rows = mnRows();
  if (!rows.length) { toast('مفيش أصناف'); return; }
  var nm = (DB.settings && DB.settings.name) ? DB.settings.name : (D().name || 'الكشك');
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  var byCat = {};
  rows.forEach(function (r) { (byCat[r.cat || 'منيو'] = byCat[r.cat || 'منيو'] || []).push(r); });
  var body = '<h1>' + esc(nm) + ' — المنيو</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>';
  Object.keys(byCat).forEach(function (c) {
    body += '<h2 style="font-size:15px;margin:14px 0 6px">' + esc(c) + '</h2><table>' +
      byCat[c].map(function (r) {
        return '<tr><td>' + esc(r.name) + '</td><td>' + arNum(r.price) + ' جنيه</td><td>' + (r.state === 'out' || r.state === 'expired' ? '—' : 'متاح') + '</td></tr>';
      }).join('') + '</table>';
  });
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>المنيو</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}td{border-bottom:1px solid #e5e5e5;padding:7px;text-align:right}</style></head><body>' +
    body + '</body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
