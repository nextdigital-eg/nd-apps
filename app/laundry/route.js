/* ============================================================
   route.js — خط سير المندوب
   استلام وتسليم النهاردة والمتأخر، متجمّعين على كل مندوب،
   ويتطبع للمندوب أو يتبعتله واتساب.
   ============================================================ */

function routeRows() {
  var today = todayISO();
  var tom = shiftISO(today, 1);
  var list = (typeof mrecs === 'function' ? mrecs('moves') : []) || [];
  var out = [];
  list.forEach(function (r) {
    var d = String(r.date || r.since || r.at || '').slice(0, 10);
    if (!d) return;
    var tone = (typeof sxTone === 'function' ? sxTone(r.status) : '') || '';
    if (tone === 'done') return;
    if (d > tom) return;
    out.push({
      id: r.id, date: d, late: d < today, soon: d === tom,
      kind: String(r.kind || 'تسليم'),
      address: String(r.address || '—'),
      pieces: num(r.pieces),
      driver: String(r.driver || 'من غير مندوب'),
      name: String(r.cname || r.name || '')
    });
  });
  out.sort(function (a, b) { return a.date.localeCompare(b.date) || a.driver.localeCompare(b.driver); });
  return out;
}

function routeByDriver() {
  var by = {};
  routeRows().forEach(function (r) {
    var k = r.driver || 'من غير مندوب';
    (by[k] = by[k] || []).push(r);
  });
  return by;
}

function routeText(driver) {
  var rows = routeByDriver()[driver] || [];
  var s = 'خط سير النهاردة — ' + (DB.settings && DB.settings.name ? DB.settings.name : D().name) + '\n';
  s += 'المندوب: ' + driver + '\n';
  rows.forEach(function (r, i) {
    s += (i + 1) + ') ' + r.kind + ' — ' + r.address + ' · ' + arNum(r.pieces) + ' قطعة' + (r.late ? ' (متأخر من ' + r.date + ')' : '') + '\n';
  });
  s += 'إجمالي ' + arNum(rows.length) + ' مهمة';
  return s;
}

function routeSheet() {
  var rows = routeRows(), by = routeByDriver();
  var h = sheetHead('خط سير المندوب');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش استلام أو تسليم مستحق النهاردة.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  var late = rows.filter(function (r) { return r.late; }).length;
  h += '<div class="card"><div class="kv"><span class="k">مهام النهاردة والمتأخرة</span><span class="v mono">' + arNum(rows.length) + '</span></div>' +
    '<div class="kv"><span class="k">منهم متأخر</span><span class="v mono">' + arNum(late) + '</span></div></div>';
  Object.keys(by).forEach(function (drv) {
    h += '<div class="sec-head mt12"><h2>' + esc(drv) + '</h2><span class="hint">' + arNum(by[drv].length) + '</span></div>' +
      '<div class="card tight">' + by[drv].map(function (r) {
        return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.kind) + ' — ' + esc(r.address) + '</div>' +
          '<div class="l-sub">' + arNum(r.pieces) + ' قطعة · ' + esc(r.date) + (r.late ? ' · متأخر' : '') + '</div></div>' +
          '<span class="st ' + (r.late ? 'noshow' : 'new') + '">' + (r.late ? 'متأخر' : (r.soon ? 'بكرة' : 'النهاردة')) + '</span></div>';
      }).join('') + '</div>' +
      '<div class="btn-row"><a class="btn ok block" href="https://wa.me/?text=' + encodeURIComponent(routeText(drv)) + '" target="_blank" rel="noopener">ابعت خط السير لـ' + esc(drv) + '</a></div>';
  });
  h += '<div class="btn-row"><button class="btn block" data-a="route-print" type="button">طباعة خط السير</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function routePrint() {
  var rows = routeRows();
  if (!rows.length) { toast('مفيش مهام مستحقة'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>خط السير</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 10px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' +
    '<h1>خط سير ' + fullDate(todayISO()) + '</h1><table><tr><th>المندوب</th><th>النوع</th><th>العنوان</th><th>القطع</th><th>التاريخ</th></tr>' +
    rows.map(function (r) {
      return '<tr><td>' + esc(r.driver) + '</td><td>' + esc(r.kind) + '</td><td>' + esc(r.address) + '</td><td>' + arNum(r.pieces) + '</td><td>' + esc(r.date) + '</td></tr>';
    }).join('') + '</table></body></html>');
  w.document.close();
  w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
