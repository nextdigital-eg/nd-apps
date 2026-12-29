/* ============================================================
   clientcard.js — كارت العميلة
   كل عميلة: عدد الزيارات · آخر زيارة · الموعد الجاي · إجمالي المصروف ·
   المتبقي عليها، ومعاه تذكير واتساب.
   ============================================================ */

function ccClients() { return (typeof mrecs === 'function' ? mrecs('clients') : []) || []; }
function ccAppts() { return (typeof mrecs === 'function' ? mrecs('appts') : []) || []; }

function ccRows() {
  var today = todayISO();
  var pays = (DB && Array.isArray(DB.payments)) ? DB.payments : [];
  var byRec = {};
  pays.forEach(function (p) { if (p && p.recId) byRec[p.recId] = (byRec[p.recId] || 0) + num(p.amount); });
  var appts = ccAppts();
  return ccClients().map(function (c) {
    var cname = String(c.name || '');
    var mine = appts.filter(function (a) {
      if (a.clientId) return a.clientId === c.id;
      return cname && String(a.title || '').indexOf(cname) === 0;
    });
    var visits = 0, total = 0, paid = 0, last = '', next = '';
    mine.forEach(function (a) {
      var d = String(a.date || '').slice(0, 10);
      var tone = (typeof sxTone === 'function' ? sxTone(a.status) : '') || '';
      var v = num(a.price);
      if (tone === 'done') visits++;
      total += v;
      paid += byRec[a.id] || 0;
      if (tone === 'done' && d > last) last = d;
      if (tone !== 'done' && d && d >= today && (!next || d < next)) next = d;
    });
    return {
      id: c.id, name: String(c.name || 'عميلة'), phone: String(c.phone || ''),
      visits: visits, last: last, next: next, total: total, paid: paid, due: Math.max(0, total - paid), n: mine.length
    };
  }).sort(function (a, b) { return b.due - a.due || b.visits - a.visits; });
}

function ccText(r) {
  var s = 'أهلاً ' + r.name + '،\n';
  s += 'كارت حسابك في ' + (DB.settings && DB.settings.name ? DB.settings.name : D().name) + ':\n';
  s += 'عدد زياراتك: ' + arNum(r.visits) + '\n';
  if (r.last) s += 'آخر زيارة: ' + r.last + '\n';
  if (r.next) s += 'موعدك الجاي: ' + r.next + '\n';
  s += 'إجمالي الخدمات: ' + money(r.total) + '\n';
  s += 'المدفوع: ' + money(r.paid) + '\n';
  if (r.due > 0) s += 'المتبقي: ' + money(r.due) + '\n';
  s += 'مستنيينك.';
  return s;
}

function ccListSheet() {
  var rows = ccRows();
  var h = sheetHead('كارت العميلة');
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش عميلات مسجلين لسه.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  h += '<div class="card tight">' + rows.map(function (r) {
    return '<div class="list-row" data-a="cc" data-id="' + attr(r.id) + '"><div class="l-main">' +
      '<div class="l-title">' + esc(r.name) + '</div>' +
      '<div class="l-sub">' + arNum(r.visits) + ' زيارة' + (r.next ? ' · الجاي ' + esc(r.next) : '') + '</div></div>' +
      '<span class="st ' + (r.due > 0 ? 'noshow' : 'done') + '">' + (r.due > 0 ? money(r.due) : 'مسددة') + '</span></div>';
  }).join('') + '</div><div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function ccSheet(id) {
  var r = ccRows().filter(function (x) { return x.id === id; })[0];
  var h = sheetHead('كارت العميلة');
  if (!r) { openSheet(h + '<div class="card"><div class="tiny muted">مش لاقي العميلة.</div></div>'); return; }
  var _c = ccClients().filter(function (x) { return x.id === id; })[0] || {};
  var _cn = String(_c.name || '');
  var mine = ccAppts().filter(function (a) {
    if (a.clientId) return a.clientId === id;
    return _cn && String(a.title || '').indexOf(_cn) === 0;
  })
    .sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')); });
  var wa = 'https://wa.me/' + (r.phone ? r.phone.replace(/[^0-9]/g, '') : '') + '?text=' + encodeURIComponent(ccText(r));
  h += '<div class="card"><div class="kv"><span class="k">العميلة</span><span class="v">' + esc(r.name) + '</span></div>' +
    '<div class="kv"><span class="k">عدد الزيارات</span><span class="v mono">' + arNum(r.visits) + '</span></div>' +
    '<div class="kv"><span class="k">آخر زيارة</span><span class="v mono">' + esc(r.last || '—') + '</span></div>' +
    '<div class="kv"><span class="k">الموعد الجاي</span><span class="v mono">' + esc(r.next || '—') + '</span></div>' +
    '<div class="kv"><span class="k">إجمالي الخدمات</span><span class="v mono">' + money(r.total) + '</span></div>' +
    '<div class="kv"><span class="k">المدفوع</span><span class="v mono">' + money(r.paid) + '</span></div>' +
    '<div class="kv"><span class="k">المتبقي</span><span class="v mono">' + money(r.due) + '</span></div></div>';
  if (mine.length) {
    h += '<div class="card tight mt12">' + mine.slice(0, 8).map(function (a) {
      var lab = (typeof sxLab === 'function' ? sxLab(a.status) : a.status) || '—';
      return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(a.title || 'موعد') + '</div>' +
        '<div class="l-sub">' + esc(String(a.date || '').slice(0, 10)) + ' · ' + esc(a.time || '') + ' · ' + esc(lab) + '</div></div>' +
        '<span class="mono">' + money(num(a.price)) + '</span></div>';
    }).join('') + '</div>';
  }
  h += '<div class="btn-row mt12"><a class="btn ok block" href="' + wa + '" target="_blank" rel="noopener">ابعت الكارت على واتساب</a></div>' +
    '<div class="btn-row"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}
