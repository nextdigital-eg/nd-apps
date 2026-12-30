/* ============================================================
   run.js — تشغيل النهاردة
   الأوردرات المفتوحة مقسّمة على الفرق، بعدد الغرف وقيمتها،
   وواتساب لقائد الفريق بالعناوين، وكشف للطباعة.
   ============================================================ */

var CR_DONE = ['خلص', 'اتسلّم', 'ملغي', 'اتلغى'];

function crJobs() {
  var list = (typeof mrecs === 'function' ? mrecs('jobs') : []) || [];
  var out = [];
  list.forEach(function (r) {
    var s = String(r.status || ''), done = false, i;
    for (i = 0; i < CR_DONE.length; i++) if (s.indexOf(CR_DONE[i]) === 0) done = true;
    if (done) return;
    out.push({
      id: r.id, address: String(r.address || '—'), kind: String(r.kind || ''),
      team: String(r.team || 'من غير فريق'), rooms: num(r.rooms), price: num(r.price), status: s
    });
  });
  return out;
}

function crTeams() {
  var jobs = crJobs(), map = {}, order = [];
  jobs.forEach(function (j) {
    if (!map[j.team]) { map[j.team] = { name: j.team, jobs: [], rooms: 0, value: 0 }; order.push(j.team); }
    var g = map[j.team];
    g.jobs.push(j); g.rooms += j.rooms; g.value += j.price;
  });
  var staff = (typeof mrecs === 'function' ? mrecs('team') : []) || [];
  order.forEach(function (k) {
    var hit = staff.filter(function (p) { return String(p.name || '').indexOf(k) === 0 || String(p.name || '').indexOf(k) >= 0; })[0];
    map[k].phone = hit ? String(hit.phone || '') : '';
    map[k].shift = hit ? String(hit.shift || '') : '';
  });
  return order.map(function (k) { return map[k]; });
}

function crStats() {
  var jobs = crJobs();
  return {
    jobs: jobs.length,
    teams: crTeams().length,
    rooms: jobs.reduce(function (s, j) { return s + j.rooms; }, 0),
    value: jobs.reduce(function (s, j) { return s + j.price; }, 0)
  };
}

function crText(g) {
  var nm = (DB.settings && DB.settings.name) ? DB.settings.name : (D().name || 'الشركة');
  var lines = ['شغل النهاردة — ' + nm, fullDate(todayISO()), ''];
  g.jobs.forEach(function (j, i) {
    lines.push((i + 1) + ') ' + j.address + (j.kind ? ' — ' + j.kind : '') + ' — ' + arNum(j.rooms) + ' غرفة');
  });
  lines.push('', 'إجمالي: ' + arNum(g.jobs.length) + ' أوردر · ' + money(g.value));
  return lines.join('\n');
}

function crSheet() {
  var teams = crTeams(), st = crStats();
  var h = sheetHead('تشغيل النهاردة');
  if (!teams.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش شغل مفتوح.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card"><div class="kv"><span class="k">أوردرات مفتوحة</span><span class="v mono">' + arNum(st.jobs) + '</span></div>' +
    '<div class="kv"><span class="k">فرق</span><span class="v mono">' + arNum(st.teams) + '</span></div>' +
    '<div class="kv"><span class="k">غرف</span><span class="v mono">' + arNum(st.rooms) + '</span></div>' +
    '<div class="kv"><span class="k">قيمة الشغل</span><span class="v mono">' + money(st.value) + '</span></div></div>';
  teams.forEach(function (g) {
    h += '<div class="card mt6"><div class="list-row"><div class="l-main"><div class="l-title">' + esc(g.name) + '</div>' +
      '<div class="l-sub">' + arNum(g.jobs.length) + ' أوردر · ' + arNum(g.rooms) + ' غرفة · ' + money(g.value) + (g.shift ? ' · ' + esc(g.shift) : '') + '</div></div>' +
      '<span class="st new">' + arNum(g.jobs.length) + '</span></div>' +
      '<div class="card tight mt6">' + g.jobs.map(function (j) {
        return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(j.address) + '</div>' +
          '<div class="l-sub">' + esc(j.kind || '—') + ' · ' + arNum(j.rooms) + ' غرفة · ' + money(j.price) + '</div></div>' +
          '<span class="st active">' + esc(j.status || '—') + '</span></div>';
      }).join('') + '</div>' +
      (g.phone ? '<div class="btn-row mt6"><a class="btn ok block" href="https://wa.me/2' + esc(g.phone.replace(/^0/, '')) + '?text=' + encodeURIComponent(crText(g)) + '" target="_blank" rel="noopener">ابعت للفريق شغل النهاردة</a></div>' : '') +
      '</div>';
  });
  h += '<div class="btn-row mt12"><button class="btn block" data-a="cr-print" type="button">طباعة خطة اليوم</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function crPrint() {
  var teams = crTeams();
  if (!teams.length) { toast('مفيش شغل مفتوح'); return; }
  var body = '';
  teams.forEach(function (g) {
    body += '<h2>' + esc(g.name) + (g.phone ? ' — ' + esc(g.phone) : '') + '</h2>' +
      '<table><tr><th>العنوان</th><th>نوع التنظيف</th><th>غرف</th><th>الحالة</th><th>القيمة</th></tr>' +
      g.jobs.map(function (j) {
        return '<tr><td>' + esc(j.address) + '</td><td>' + esc(j.kind || '—') + '</td><td>' + arNum(j.rooms) + '</td><td>' + esc(j.status || '—') + '</td><td>' + arNum(j.price) + '</td></tr>';
      }).join('') + '</table>';
  });
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>خطة اليوم</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:19px;margin:0 0 4px}' +
    'h2{font-size:15px;margin:16px 0 6px}table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:7px;text-align:right}th{background:#f2f2f2}</style></head><body>' +
    '<h1>خطة اليوم</h1><div style="font-size:12px;color:#555">' + fullDate(todayISO()) + '</div>' + body + '</body></html>');
  w.document.close(); w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
