/* ============================================================
   seasons.js — مواسم الزرع والحصاد
   كل موسم: المساحة، تاريخ الزرع، وميعاد الحصاد، والباقي
   كام يوم، وكشف يتطبع للمزارع.
   ============================================================ */

function ssRows() {
  var today = todayISO();
  var list = (typeof mrecs === 'function' ? mrecs('seasons') : []) || [];
  var out = list.map(function (r) {
    var plant = String(r.plant || '').slice(0, 10);
    var harvest = String(r.harvest || '').slice(0, 10);
    function left(iso) {
      if (!iso) return null;
      var a = new Date(iso + 'T00:00:00'), b = new Date(today + 'T00:00:00');
      if (isNaN(a.getTime())) return null;
      return Math.round((a - b) / 86400000);
    }
    return {
      id: r.id, name: String(r.name || '—'), area: num(r.area),
      plant: plant, harvest: harvest,
      toHarvest: left(harvest), sincePlant: plant ? (left(plant) !== null ? -left(plant) : null) : null
    };
  });
  out.sort(function (a, b) { return (a.toHarvest === null ? 9999 : a.toHarvest) - (b.toHarvest === null ? 9999 : b.toHarvest); });
  return out;
}

function ssStats() {
  var rows = ssRows();
  var soon = rows.filter(function (r) { return r.toHarvest !== null && r.toHarvest >= 0 && r.toHarvest <= 30; });
  return {
    crops: rows.length,
    area: rows.reduce(function (s, r) { return s + r.area; }, 0),
    soon: soon.length,
    ripe: rows.filter(function (r) { return r.toHarvest !== null && r.toHarvest < 0; }).length
  };
}

function ssWhen(r) {
  if (r.toHarvest === null) return '—';
  if (r.toHarvest < 0) return 'جاهز من ' + arNum(Math.abs(r.toHarvest)) + ' يوم';
  if (r.toHarvest === 0) return 'الحصاد النهاردة';
  return 'باقي ' + arNum(r.toHarvest) + ' يوم';
}

function ssSheet() {
  var rows = ssRows(), st = ssStats();
  var h = sheetHead('مواسم الزرع والحصاد');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش مواسم مسجّلة.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">مواسم</span><span class="v mono">' + arNum(st.crops) + '</span></div>' +
    '<div class="kv"><span class="k">إجمالي المساحة</span><span class="v mono">' + arNum(st.area) + ' فدان</span></div>' +
    '<div class="kv"><span class="k">حصاد خلال ٣٠ يوم</span><span class="v mono">' + arNum(st.soon) + '</span></div>' +
    '<div class="kv"><span class="k">جاهز للحصاد</span><span class="v mono">' + arNum(st.ripe) + '</span></div></div>';
  h += '<div class="card tight mt12">' + rows.map(function (r) {
    return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + '</div>' +
      '<div class="l-sub">' + arNum(r.area) + ' فدان · زرع ' + esc(r.plant || '—') + ' · حصاد ' + esc(r.harvest || '—') + '</div></div>' +
      '<span class="st ' + (r.toHarvest !== null && r.toHarvest < 0 ? 'done' : 'new') + '">' + ssWhen(r) + '</span></div>';
  }).join('') + '</div>';
  h += '<div class="btn-row mt12"><button class="btn block" data-a="ss-print" type="button">طباعة خطة الحصاد</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function ssPrint() {
  var rows = ssRows();
  if (!rows.length) { toast('مفيش مواسم'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>خطة الحصاد</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' +
    '<h1>خطة الحصاد</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>' +
    '<table><tr><th>المحصول</th><th>المساحة</th><th>تاريخ الزرع</th><th>تاريخ الحصاد</th><th>الباقي</th></tr>' +
    rows.map(function (r) {
      return '<tr><td>' + esc(r.name) + '</td><td>' + arNum(r.area) + '</td><td>' + esc(r.plant || '—') + '</td><td>' + esc(r.harvest || '—') + '</td><td>' + ssWhen(r) + '</td></tr>';
    }).join('') + '</table></body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
