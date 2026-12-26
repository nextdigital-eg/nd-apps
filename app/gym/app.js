/* جيم برو — الأفعال */
function parseCSV(text) {
  var t = String(text || '').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  var first = t.split('\n')[0] || '';
  var counts = { ',': (first.match(/,/g) || []).length, ';': (first.match(/;/g) || []).length, '\t': (first.match(/\t/g) || []).length };
  var d = ',';
  if (counts['\t'] >= counts[','] && counts['\t'] >= counts[';'] && counts['\t'] > 0) d = '\t';
  else if (counts[';'] > counts[',']) d = ';';
  var rows = [], row = [], cell = '', q = false;
  for (var i = 0; i < t.length; i++) {
    var c = t[i];
    if (q) {
      if (c === '"') { if (t[i + 1] === '"') { cell += '"'; i++; } else q = false; }
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === d) { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell.length || row.length) { row.push(cell); rows.push(row); }
  return rows.filter(function (r) { return r.some(function (x) { return String(x).trim() !== ''; }); });
}

var HEAD = {
  name: ['الاسم', 'اسم العميل', 'اسم', 'العميلة', 'name', 'client', 'client name'],
  phone: ['الموبايل', 'رقم الموبايل', 'الهاتف', 'التليفون', 'الرقم', 'phone', 'mobile', 'tel', 'whatsapp'],
  notes: ['ملاحظات', 'ملاحظة', 'notes', 'note', 'comment']
};

function normHead(s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ' '); }

function download(name, text, mime) {
  try {
    var blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    return true;
  } catch (e) { toast('التنزيل مش متاح هنا', true); return false; }
}

function csvCell(v) {
  var s = String(v == null ? '' : v);
  return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function copyText(text, okMsg) {
  var done = function () { toast(okMsg || 'اتنسخ'); };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, function () { legacyCopy(text, done); });
  } else legacyCopy(text, done);
}

function legacyCopy(text, done) {
  var ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); done(); } catch (e) { toast('مش قادر ينسخ — حدد النص وانسخه', true); }
  ta.remove();
}

/* ---------- الأفعال ---------- */
function rowsToMembers(rows) {
  var out = [];
  rows.forEach(function (r) {
    var name = '', phone = '', notes = '';
    if (Array.isArray(r)) {
      name = String(r[0] == null ? '' : r[0]).trim();
      phone = String(r[1] == null ? '' : r[1]).trim();
      notes = String(r[2] == null ? '' : r[2]).trim();
    } else if (r && typeof r === 'object') {
      var h = {};
      Object.keys(r).forEach(function (k) { h[normHead(k)] = r[k]; });
      name = String(h['الاسم'] || h['name'] || h['اسم العضو'] || h['العضو'] || h['اسم'] || '').trim();
      phone = String(h['الموبايل'] || h['phone'] || h['التليفون'] || h['الرقم'] || h['موبايل'] || '').trim();
      notes = String(h['ملاحظات'] || h['notes'] || '').trim();
    }
    if (!name || name.length < 2) return;
    if (/^(الاسم|name|اسم العضو)$/i.test(name)) return;
    out.push({ name: name, phone: phone, notes: notes });
  });
  return out;
}

function doImport() {
  var rows = UI.imp || [];
  if (!rows.length) { toast('مفيش أعضاء في الملف', true); return; }
  var fresh = rows.filter(function (r) {
    return !DB.members.some(function (m) { return (m.phone && r.phone && m.phone === r.phone) || m.name === r.name; });
  });
  /* الحد على الأعضاء الجداد بس — الصفوف المكررة مش بتتحسب */
  if (!licActive() && !licCanAdd()) {
    toast(licBlockedMsg(), true);
    return;
  }
  var t = todayISO(), n = 0;
  rows.forEach(function (r) {
    if (DB.members.some(function (m) { return (m.phone && r.phone && m.phone === r.phone) || m.name === r.name; })) return;
    DB.members.push({ id: uid('m'), name: r.name, phone: r.phone, notes: r.notes, createdAt: t });
    n++;
  });
  UI.imp = null;
  save(); closeSheet(); render();
  toast(n ? 'اتضاف ' + n + ' عضو' : 'كلهم موجودين بالفعل');
}

function exportBackup() {
  if (download('نسخة-جيم-برو-' + todayISO() + '.json', JSON.stringify(DB, null, 2), 'application/json')) {
    DB.meta = DB.meta || {};
    DB.meta.lastBackup = new Date().toISOString();
    save();
    toast('النسخة نزلت');
  }
}

function exportMembersCSV() {
  var lines = [['الاسم', 'الموبايل', 'ملاحظات', 'حالة الاشتراك', 'آخر يوم', 'مرات الحضور'].join(',')];
  DB.members.forEach(function (m) {
    var st = memberState(m.id), s = currentSub(m.id);
    var v = DB.checkins.filter(function (c) { return c.memberId === m.id; }).length;
    lines.push([m.name, m.phone || '', m.notes || '', (ST[st] || ST.none).label, s ? s.end : '', v].map(csvCell).join(','));
  });
  if (download('أعضاء-جيم-برو-' + todayISO() + '.csv', '\uFEFF' + lines.join('\n'), 'text/csv;charset=utf-8')) toast('ملف الأعضاء نزل');
}

function printReport(m) {
  var g = DB.gym;
  var html = '<div class="rep"><div class="rep-head"><div><div class="rep-title">' + esc(g.name || 'جيم برو') + '</div>' +
    '<div class="rep-sub">' + esc(g.owner || '') + (g.phone ? ' · ' + esc(g.phone) : '') + '</div></div>' +
    '<div class="rep-badge">' + esc(monthLabel(m)) + '</div></div>' + reportHTML(m) + '</div>';
  printHTML(html);
}

function printReceipt(id) {
  var p = DB.payments.find(function (x) { return x.id === id; });
  if (!p) return;
  var m = mem(p.memberId), s = DB.subs.find(function (x) { return x.id === p.subId; }) || {}, g = DB.gym;
  var html = '<div class="rep"><div class="rep-head"><div><div class="rep-title">' + esc(g.name || 'جيم برو') + '</div>' +
    '<div class="rep-sub">' + esc(g.owner || '') + (g.phone ? ' · ' + esc(g.phone) : '') + '</div></div>' +
    '<div class="rep-badge">إيصال</div></div>' +
    '<div class="rep-line">العضو: <b>' + esc(m.name) + '</b> · الباقة: <b>' + esc(s.planId ? plan(s.planId).name : '—') + '</b></div>' +
    '<div class="rep-line">الفترة: <b>' + esc(fullDate(s.start || p.date)) + ' — ' + esc(fullDate(s.end || p.date)) + '</b></div>' +
    '<div class="rep-foot">المبلغ: <b>' + money(p.amount) + '</b> · التاريخ: <b>' + fullDate(p.date) + '</b> · رقم الإيصال: <b>' + esc(p.no || '') + '</b></div>' +
    '<div class="rep-sign">توقيع المستلم: ..................................</div></div>';
  printHTML(html);
}

function resetDB(keepMeta) {
  DB = {
    v: 2, demo: false,
    gym: { name: '', owner: '', phone: '', address: '', open: '08:00', close: '23:00' },
    plans: [], members: [], subs: [], checkins: [], payments: [],
    meta: keepMeta ? (DB.meta || {}) : {}
  };
}

/* ---------- الأفعال ---------- */
function onClick(e) {
  var el = e.target.closest('[data-a]');
  if (!el) return;
  var a = el.dataset.a;
  var id = el.dataset.id || '';
  switch (a) {
    case 'week-wa': {
      var wph = (DB.gym && DB.gym.phone) || '';
      var wlink = waLink(wph, weekText());
      if (!wlink) { toast('سجّل رقم المحل من «المزيد» الأول', true); break; }
      window.open(wlink, '_blank');
      toast('اتفتح واتساب — ابعت التقرير لنفسك');
      break;
    }
    case 'nav': UI.tab = el.dataset.tab; UI.member = null; UI.q = ''; render(); break;
    case 'open-member': UI.member = id; render(); break;
    case 'back': UI.member = null; render(); break;
    case 'new-member': {
      if (!licCanAdd()) { toast(licBlockedMsg(), true); return; }
      openSheet(memberSheet('')); break;
    }
    case 'edit-member': openSheet(memberSheet(id)); break;
    case 'save-member': {
      var name = ($('#f-name').value || '').trim();
      var phone = ($('#f-phone').value || '').trim();
      var notes = ($('#f-notes').value || '').trim();
      if (name.length < 2) { toast('اكتب اسم العضو', true); return; }
      if (phone && !/^0\d{8,11}$/.test(phone.replace(/\D/g, ''))) { toast('رقم الموبايل مش مظبوط', true); return; }
      if (id) {
        var m0 = mem(id);
        m0.name = name; m0.phone = phone; m0.notes = notes;
      } else {
        var nm = { id: uid('m'), name: name, phone: phone, notes: notes, createdAt: todayISO() };
        DB.members.push(nm);
        UI.member = nm.id;
      }
      save(); closeSheet(); render(); toast(id ? 'اتعدل' : 'اتضاف');
      break;
    }
    case 'del-member': {
      if (!confirm('هتمسح العضو وكل اشتراكاته ومدفوعاته. متأكد؟')) return;
      DB.members = DB.members.filter(function (m) { return m.id !== id; });
      DB.subs = DB.subs.filter(function (s) { return s.memberId !== id; });
      DB.checkins = DB.checkins.filter(function (c) { return c.memberId !== id; });
      DB.payments = DB.payments.filter(function (p) { return p.memberId !== id; });
      UI.member = null;
      save(); closeSheet(); render(); toast('اتمسح');
      break;
    }
    case 'renew': openSheet(renewSheet(id)); break;
    case 'save-renew': {
      var planId = $('#f-plan').value;
      var start = $('#f-start').value || todayISO();
      var pl = plan(planId);
      var pr = numField($('#f-price'), 'السعر', { min: 0, def: pl.price });
      if (!pr.ok) { toast(pr.err, true); return; }
      var paid = $('#f-paid').value === '1';
      var end = shiftISO(start, pl.days);
      var sub = { id: uid('sb'), memberId: id, planId: planId, start: start, end: end, price: pr.value, paid: paid };
      DB.subs.push(sub);
      if (paid) {
        DB.payments.push({ id: uid('pay'), memberId: id, subId: sub.id, amount: pr.value, date: todayISO(), method: 'كاش', no: 'P' + (1000 + DB.payments.length + 1) });
      }
      save(); closeSheet(); render(); toast('الاشتراك اتسجل لحد ' + fullDate(end));
      break;
    }
    case 'checkin-sheet': openSheet(checkinSheet()); break;
    case 'check-in': {
      var mid = id;
      if (!mid) { var row = el.closest('[data-id]'); mid = row ? row.dataset.id : ''; }
      if (!mid || checkedToday(mid)) return;
      var pst = memberState(mid);
      if (pst === 'future') { var fs = nextSub(mid); toast('الاشتراك لسه مبداءش — يبدأ ' + fullDate(fs ? fs.start : ''), true); return; }
      var now = new Date();
      DB.checkins.push({ id: uid('ck'), memberId: mid, date: todayISO(), time: pad(now.getHours()) + ':' + pad(now.getMinutes()) });
      var st = memberState(mid);
      save();
      var sn = $('#sheet');
      if (sn && !sn.hidden && sn.querySelector('.ci-list')) openSheet(checkinSheet()); else render();
      toast(st === 'expired' || st === 'none' ? 'اتسجل — بس اشتراكه خلص، جدده' : 'اتسجل الحضور');
      break;
    }
    case 'undo-check-in': {
      DB.checkins = DB.checkins.filter(function (c) { return c.id !== id; });
      save(); render(); toast('اتشال');
      break;
    }
    case 'new-plan': openSheet(planSheet('')); break;
    case 'edit-plan': openSheet(planSheet(id)); break;
    case 'save-plan': {
      var pn = ($('#f-name').value || '').trim();
      if (pn.length < 2) { toast('اكتب اسم الباقة', true); return; }
      var dr = numField($('#f-days'), 'عدد الأيام', { min: 1, def: 30 });
      if (!dr.ok) { toast(dr.err, true); return; }
      var prr = numField($('#f-price'), 'السعر', { min: 0, def: 0 });
      if (!prr.ok) { toast(prr.err, true); return; }
      if (id) { var pp = plan(id); pp.name = pn; pp.days = dr.value; pp.price = prr.value; }
      else DB.plans.push({ id: uid('pl'), name: pn, days: dr.value, price: prr.value });
      save(); closeSheet(); render(); toast('اتحفظت');
      break;
    }
    case 'camp-renew-wa': campRenewOpen(id); break;
    case 'camp-seg': UI.campSeg = el.dataset.seg || null; render(); break;
    case 'camp-show': UI.campShow = !UI.campShow; render(); break;
    case 'camp-new': campCustSheet(null); break;
    case 'camp-edit': campCustSheet(id); break;
    case 'camp-cust-save': {
      var gv = function (k) { var e2 = document.getElementById(k); return e2 ? e2.value : ''; };
      var nm = gv('cu-name'), phv = gv('cu-phone');
      if (!String(nm).trim()) { toast('اكتب الاسم', true); break; }
      campCustSave(id || null, { name: nm, phone: phv, birth: gv('cu-birth') });
      closeSheet(); render(); toast('اتحفظ');
      break;
    }
    case 'camp-visit': campVisit(id); closeSheet(); render(); toast('اتسجلت زيارة النهاردة'); break;
    case 'camp-del': {
      if (!confirm('هتمسح العميل ده وكل اللي عليه. متأكد؟')) break;
      campCustDel(id); closeSheet(); render(); toast('اتمسح');
      break;
    }
    case 'camp-wa': campWaSheet(id); break;
    case 'camp-tpl': campTplSheet(); break;
    case 'camp-tpl-save': {
      ['reminder', 'offer', 'thanks', 'birth'].forEach(function (k) {
        var t = document.getElementById('tpl-' + k);
        if (t) campTplSave(k, t.value);
      });
      closeSheet(); render(); toast('القوالب اتحفظت');
      break;
    }
    case 'camp-open': {
      var cu = campGet(id), kind = window.__campKind || 'reminder';
      var box = document.getElementById('camp-text');
      var msg = box ? box.value : campFill(kind, cu || { name: '' });
      var link = campWaLink(cu ? cu.phone : '', msg);
      if (!link) { toast('رقم غير صالح', true); break; }
      campLogAdd(id, kind);
      window.open(link, '_blank');
      closeSheet(); render();
      toast('اتفتح واتساب — ابعت الرسالة بنفسك');
      break;
    }
    case 'camp-csv': campDownload(el.dataset.seg || 'all'); break;
    case 'receipt': openSheet(receiptSheet(id)); break;
    case 'receipt-print': printReceipt(id); break;
    case 'report-print': printReport(UI.month || monthOf(todayISO())); break;
    case 'edit-gym': openSheet(gymSheet()); break;
    case 'save-gym': {
      DB.gym = {
        name: ($('#f-name').value || '').trim(), owner: ($('#f-owner').value || '').trim(),
        phone: ($('#f-phone').value || '').trim(), address: ($('#f-address').value || '').trim(),
        open: $('#f-open').value || '08:00', close: $('#f-close').value || '23:00'
      };
      save(); closeSheet(); render(); toast('اتحفظ');
      break;
    }
    case 'setup-save': {
      DB.gym = {
        name: ($('#f-name').value || '').trim(), owner: ($('#f-owner').value || '').trim(),
        phone: ($('#f-phone').value || '').trim(), address: ($('#f-address').value || '').trim(),
        open: '08:00', close: '23:00'
      };
      if (!DB.gym.name) { toast('اكتب اسم الجيم الأول', true); return; }
      UI.tab = 'today'; UI.member = null;
      save(); closeSheet(); render(); toast('يلا نبدأ');
      break;
    }
    case 'pick-date': { UI.date = el.dataset.val || el.value; UI.tab = 'today'; render(); break; }
    case 'open-date': { var di = $('#day-input'); if (di) { di.value = UI.date || todayISO(); try { di.showPicker(); } catch (err) { di.focus(); } } break; }
    case 'pick-month': UI.month = el.dataset.val; render(); break;
    case 'import-members': { var cf = document.getElementById('csv-file'); if (cf) cf.click(); break; }
    case 'do-import': doImport(); break;
    case 'export': exportBackup(); break;
    case 'export-csv': exportMembersCSV(); break;
    case 'import': $('#restore-file').click(); break;
    case 'clear-demo': case 'wipe': {
      if (!confirm(a === 'clear-demo' ? 'هتمسح البيانات التجريبية وتبدأ بشغلك. متأكد؟' : 'هتمسح كل البيانات نهائي. متأكد؟')) return;
      resetDB(true);
      save(); render(); setupSheet();
      break;
    }
    case 'lic-open': licSheet(); break;
    case 'lic-save': {
      var licCode = ($('#lic-code').value || '').trim();
      if (!licCode) { toast('الصق الكود الأول', true); return; }
      licVerify(licCode).then(function (r) {
        var msg = document.getElementById('lic-msg');
        if (!r.ok) {
          if (msg) { msg.textContent = r.err; msg.className = 'hintline bad'; }
          toast(r.err, true);
          return;
        }
        licServerActivate(licCode, r.payload).then(function (sv) {
          if (!sv.ok) {
            if (msg) { msg.textContent = sv.err; msg.className = 'hintline bad'; }
            toast(sv.err, true);
            return;
          }
          licApply(licCode, r.payload);
          closeSheet(); render();
          toast('اتفعّل — كود العميل ' + r.payload.c);
        });
      });
      break;
    }
    case 'pin-set': pinSetSheet(); break;
    case 'pin-save': {
      var p1 = ($('#pin1').value || '').replace(/\D/g, '');
      var p2 = ($('#pin2').value || '').replace(/\D/g, '');
      if (p1.length < 4) { toast('الرقم 4 أرقام على الأقل', true); return; }
      if (p1 !== p2) { toast('الرقمين مش زي بعض', true); return; }
      var salt = randCode(8);
      var rec = randCode(4) + '-' + randCode(4);
      hashText(p1 + '|' + salt).then(function (h) {
        DB.meta = DB.meta || {};
        DB.meta.pin = { salt: salt, hash: h, len: p1.length };
        return hashText(rec + '|' + salt);
      }).then(function (rh) {
        DB.meta.recovery = { salt: DB.meta.pin.salt, hash: rh };
        UI.recCode = rec;
        save(); render(); recoverySheet();
      });
      break;
    }
    case 'pin-change': pinChangeSheet(); break;
    case 'pin-change-save': {
      var cur = ($('#pin0').value || '').replace(/\D/g, '');
      var n1 = ($('#pin1').value || '').replace(/\D/g, '');
      var n2 = ($('#pin2').value || '').replace(/\D/g, '');
      if (n1.length < 4) { toast('الرقم الجديد 4 أرقام على الأقل', true); return; }
      if (n1 !== n2) { toast('الرقمين مش زي بعض', true); return; }
      var pin0 = DB.meta.pin;
      hashText(cur + '|' + pin0.salt).then(function (h) {
        if (h !== pin0.hash) {
          ['#pin0', '#pin1', '#pin2'].forEach(function (q) { var el2 = $(q); if (el2) el2.value = ''; });
          toast('الرقم الحالي غلط — جرّب تاني', true); return;
        }
        var salt2 = randCode(8);
        return hashText(n1 + '|' + salt2).then(function (h2) {
          DB.meta.pin = { salt: salt2, hash: h2, len: n1.length };
          save(); closeSheet(); render(); toast('الرقم اتغير');
        });
      });
      break;
    }
    case 'pin-remove': pinRemoveSheet(); break;
    case 'pin-remove-save': {
      var c0 = ($('#pin0').value || '').replace(/\D/g, '');
      var pp2 = DB.meta.pin;
      hashText(c0 + '|' + pp2.salt).then(function (h) {
        if (h !== pp2.hash) { toast('الرقم غلط', true); return; }
        DB.meta.pin = null; DB.meta.recovery = null;
        save(); closeSheet(); render(); toast('القفل اتلغى');
      });
      break;
    }
    case 'lock-now': showLock('اكتب الرقم السري'); break;
    case 'pin-key': pinKey(el.dataset.k); break;
    case 'pin-forgot': forgotSheet(); break;
    case 'lock-restore': { var rf = document.getElementById('restore-file'); if (rf) rf.click(); break; }
    case 'rec-check': {
      var code = ($('#rec-in').value || '').trim().toUpperCase();
      var rec2 = DB.meta.recovery;
      if (!rec2) { toast('مفيش كود استرجاع محفوظ', true); return; }
      hashText(code + '|' + rec2.salt).then(function (h) {
        if (h !== rec2.hash) { toast('الكود غلط', true); return; }
        DB.meta.pin = null; DB.meta.recovery = null;
        save(); closeSheet(); hideLock(); startApp(); toast('اتفتح — اعمل رقم جديد من «المزيد»');
      });
      break;
    }
    case 'copy-recovery': copyText(UI.recCode || '', 'الكود اتنسخ'); break;
    case 'close-sheet': closeSheet(); break;
    default: break;
  }
}

function onChange(e) {
  var el = e.target.closest('[data-a]');
  if (!el) return;
  var a = el.dataset.a;
  if (a === 'pick-date') { UI.date = el.value; render(); }
  else if (a === 'csv-file') {
    var f = el.files && el.files[0];
    if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      var items = rowsToMembers(parseCSV(String(r.result)));
      if (!items.length) { toast('مفيش أسماء واضحة في الملف', true); return; }
      UI.imp = items;
      openSheet(importSheet(items));
    };
    r.readAsText(f, 'utf-8');
    el.value = '';
  }
  else if (a === 'restore-file') {
    var sf = el.files && el.files[0];
    if (!sf) return;
    var sr = new FileReader();
    sr.onload = function () {
      try {
        var sdb = JSON.parse(String(sr.result));
        if (!sdb || !Array.isArray(sdb.members)) throw new Error('bad');
        if (!confirm('هيتم استرجاع النسخة دي مكان البيانات الحالية. نكمل؟')) return;
        DB = sdb;
        DB.plans = DB.plans || []; DB.members = DB.members || [];
        DB.subs = DB.subs || []; DB.checkins = DB.checkins || []; DB.payments = DB.payments || [];
        DB.meta = DB.meta || {}; migrate(); save();
        hideLock(); startApp(); toast('النسخة اترجعت والتطبيق اتفتح');
      } catch (err) { toast('الملف مش نسخة صحيحة', true); }
    };
    sr.readAsText(sf);
    el.value = '';
  }
  else if (a === 'f-plan') {
    var pv = $('#renew-preview');
    if (pv) { var pl2 = plan(el.value); pv.textContent = 'الباقة ' + pl2.days + ' يوم — السعر ' + money(pl2.price); }
    var pi = $('#f-price');
    if (pi && !pi.value) pi.placeholder = String(pl2.price);
  }
}

function onInput(e) {
  var el = e.target.closest('[data-a]');
  if (!el) return;
  if (el.dataset.a === 'search') {
    UI.q = el.value;
    render();
    var box = $('#mq');
    if (box) { box.focus(); var v = box.value; box.setSelectionRange(v.length, v.length); }
  } else if (el.dataset.a === 'ci-search') {
    var q = el.value.trim().toLowerCase();
    $$('.ci-list .list-row').forEach(function (row) {
      var t = (row.textContent || '').toLowerCase();
      row.hidden = !!q && t.indexOf(q) < 0;
    });
  }
}

/* ---------- التشغيل ---------- */
function startApp() {
  hideLock();
  render();
}

function boot() {
  if (!load()) seed();
  migrate();
  UI.date = todayISO();
  UI.month = monthOf(todayISO());
  if (DB.meta && DB.meta.pin) { showLock('اكتب الرقم السري'); }
  else startApp();
  document.addEventListener('click', onClick, false);
  document.addEventListener('change', onChange, false);
  document.addEventListener('input', onInput, false);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && DB.meta && DB.meta.pin && !UI.locked) {
      var idle = Date.now() - (UI.lastAct || 0);
      if (idle > 300000) showLock('اكتب الرقم السري');
    }
  });
  document.addEventListener('click', function () { UI.lastAct = Date.now(); }, true);
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
      reg.update();
    }).catch(function () {});
    var reloaded = false, hadCtrl = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (reloaded) return;
      if (!hadCtrl) { hadCtrl = true; return; }
      var sh = $('#sheet');
      if (sh && !sh.hidden) return;
      reloaded = true;
      location.reload();
    });
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
