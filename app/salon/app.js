/* صالون برو — الأفعال: الحجز، الاستيراد، التصدير، التشغيل */

/* ---------- CSV ---------- */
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

function rowsToClients(rows) {
  if (!rows.length) return [];
  var map = {}, hits = 0;
  rows[0].forEach(function (h, i) {
    var n = normHead(h);
    Object.keys(HEAD).forEach(function (k) {
      if (map[k] != null) return;
      if (HEAD[k].some(function (x) { return normHead(x) === n; })) { map[k] = i; hits++; }
    });
  });
  var start = hits >= 2 ? 1 : 0;
  if (hits < 2) map = { name: 0, phone: 1, notes: 2 };
  return rows.slice(start).map(function (r) {
    return {
      name: String(r[map.name] == null ? '' : r[map.name]).trim(),
      phone: map.phone != null ? String(r[map.phone] || '').replace(/[^\d+]/g, '').trim() : '',
      notes: map.notes != null ? String(r[map.notes] || '').trim() : ''
    };
  }).filter(function (r) { return r.name; });
}

function doImport() {
  var items = UI.imp;
  if (!items || !items.length) return;
  if (!licActive() && !licCanAdd()) {
    toast(licBlockedMsg(), true);
    return;
  }
  items.forEach(function (it) {
    DB.clients.push({ id: uid('c'), name: it.name, phone: it.phone, notes: it.notes || '', createdAt: todayISO() });
  });
  save();
  var n = items.length;
  UI.imp = null;
  closeSheet();
  render();
  toast('اتضاف ' + clientsWord(n));
}

/* ---------- تصدير ---------- */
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

function exportBackup() {
  if (download('نسخة-صالون-برو-' + todayISO() + '.json', JSON.stringify(DB, null, 2), 'application/json')) {
    DB.meta.lastBackup = new Date().toISOString();
    save();
    toast('النسخة نزلت');
  }
}

function csvCell(v) {
  var s = String(v == null ? '' : v);
  return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function exportClientsCSV() {
  var lines = [['الاسم', 'الموبايل', 'ملاحظات', 'عدد الزيارات', 'إجمالي المدفوع'].join(',')];
  DB.clients.forEach(function (c) {
    var done = clientAppts(c.id).filter(function (a) { return a.status === 'done'; });
    lines.push([c.name, c.phone || '', c.notes || '', done.length, sum(done, function (a) { return a.price; })].map(csvCell).join(','));
  });
  if (download('عملاء-صالون-برو-' + todayISO() + '.csv', '\uFEFF' + lines.join('\n'), 'text/csv;charset=utf-8')) {
    toast('ملف العملاء نزل');
  }
}

function receiptPrintHTML(id) {
  var a = DB.appts.find(function (x) { return x.id === id; });
  if (!a) return '';
  var c = cli(a.clientId), s = svc(a.serviceId), w = staffOf(a.staffId);
  return '<div class="rep"><div class="rep-head"><div><div class="rep-title">' + esc(DB.salon.name) + '</div>' +
    '<div class="rep-sub">' + esc(DB.salon.owner || '') + (DB.salon.phone ? ' · ' + esc(DB.salon.phone) : '') + '</div></div>' +
    '<div class="rep-badge">إيصال</div></div>' +
    '<div class="rep-line">العميل: <b>' + esc(c.name) + '</b> · الخدمة: <b>' + esc(s.name) + '</b>' + (w.name ? ' · الموظفة: <b>' + esc(w.name) + '</b>' : '') + '</div>' +
    '<div class="rep-foot">المبلغ: <b>' + money(a.price) + '</b> · التاريخ: <b>' + fullDate(a.date) + ' — ' + fmtTime(a.time) + '</b> · الحالة: <b>' + (a.paid ? 'مدفوع' : 'غير مدفوع') + '</b></div>' +
    '<div class="rep-sign">توقيع المستلم: ..................................</div></div>';
}

/* ---------- نسخ ---------- */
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
function onClick(e) {
  var el = e.target.closest('[data-a]');
  if (!el) return;
  var a = el.dataset.a, id = el.dataset.id;
  switch (a) {
    case 'week-wa': {
      var wph = (DB.salon && DB.salon.phone) || '';
      var wlink = waLink(wph, weekText());
      if (!wlink) { toast('سجّل رقم المحل من «المزيد» الأول', true); break; }
      window.open(wlink, '_blank');
      toast('اتفتح واتساب — ابعت التقرير لنفسك');
      break;
    }
    case 'nav': UI.tab = el.dataset.tab; UI.client = null; render(); break;
    case 'back': UI.client = null; render(); break;
    case 'open-client': UI.client = id; render(); break;
    case 'pick-date': UI.date = el.dataset.val || el.value; UI.booking.date = UI.date; render(); break;
    case 'open-date': {
      var di = document.getElementById('day-input');
      if (!di) return;
      if (di.showPicker) { try { di.showPicker(); return; } catch (err) { } }
      di.click();
      break;
    }
    case 'pick-month': UI.month = el.dataset.val; render(); break;
    case 'go-book': UI.tab = 'book'; UI.booking.date = UI.date || todayISO(); render(); break;
    case 'pick-client': UI.booking.clientId = el.value; break;
    case 'pick-service': {
      UI.booking.serviceId = id;
      UI.booking.price = svc(id).price;
      render();
      break;
    }
    case 'pick-staff': UI.booking.staffId = id; UI.booking.time = ''; render(); break;
    case 'pick-time': UI.booking.time = el.dataset.t; render(); break;
    case 'save-booking': {
      var b = UI.booking;
      if (!b.clientId) { toast('اختار العميل الأول', true); return; }
      if (!b.serviceId) { toast('اختار الخدمة', true); return; }
      if (!b.time) { toast('اختار الميعاد', true); return; }
      var dateB = b.date || UI.date || todayISO();
      var free = staffFree(dateB, b.time, b.serviceId, null);
      if (!free.length) { toast('مفيش موظفة فاضية في الميعاد ده — اختار ميعاد تاني', true); return; }
      var staffId = b.staffId || '';
      if (staffId && !free.some(function (x) { return x.id === staffId; })) {
        toast('الموظفة دي عندها حجز في الميعاد ده — اختار ميعاد تاني أو موظفة تانية', true); return;
      }
      if (!staffId) staffId = free[0].id;
      var price;
      if (String($('#bk-price').value || '').trim() === '') price = svc(b.serviceId).price;
      else {
        var pR = numField($('#bk-price'), 'السعر', { min: 0 });
        if (!pR.ok) { toast(pR.err, true); return; }
        price = pR.value;
      }
      var note = ($('#bk-note') || {}).value || '';
      var appt = {
        id: uid('a'), clientId: b.clientId, serviceId: b.serviceId, staffId: staffId,
        date: dateB, time: b.time, status: 'booked',
        price: price, paid: false, note: note.trim()
      };
      DB.appts.push(appt);
      save();
      UI.date = appt.date;
      UI.tab = 'today';
      UI.booking = { serviceId: '', staffId: '', time: '', clientId: '', price: '', date: appt.date };
      render();
      toast('الحجز اتسجل ' + fmtTime(appt.time));
      msgSheet('تذكير العميل', remindMsg(appt), cli(appt.clientId).phone);
      break;
    }
    case 'book-for': {
      UI.booking = { serviceId: '', staffId: '', time: '', clientId: id, price: '', date: UI.date || todayISO() };
      UI.client = null; UI.tab = 'book'; render();
      break;
    }
    case 'mark-done': {
      var ap = DB.appts.find(function (x) { return x.id === id; });
      if (!ap) return;
      openSheet(sheetHead('تم الخدمة') +
        '<div class="note mb8">' + esc(cli(ap.clientId).name) + ' — ' + esc(svc(ap.serviceId).name) + ' · ' + money(ap.price) + '</div>' +
        '<div class="field"><label>المبلغ اللي اتحصل</label><input id="done-price" inputmode="decimal" value="' + ap.price + '"></div>' +
        '<div class="btn-row"><button class="btn primary block" data-a="done-paid" data-id="' + id + '" type="button">تم ودفع</button>' +
        '<button class="btn block" data-a="done-unpaid" data-id="' + id + '" type="button">تم من غير دفع</button>' +
        '<button class="btn block" data-a="close-sheet" type="button">إلغاء</button></div>');
      break;
    }
    case 'done-paid': case 'done-unpaid': {
      var ap2 = DB.appts.find(function (x) { return x.id === id; });
      if (!ap2) return;
      var pv = $('#done-price');
      if (pv && String(pv.value || '').trim() !== '') {
        var pvR = numField(pv, 'المبلغ', { min: 0 });
        if (!pvR.ok) { toast(pvR.err, true); return; }
        ap2.price = pvR.value;
      }
      ap2.status = 'done';
      ap2.paid = a === 'done-paid';
      save(); closeSheet(); render();
      toast(a === 'done-paid' ? 'تم — ' + money(ap2.price) : 'تم من غير دفع');
      if (ap2.paid) receiptSheet(ap2.id);
      break;
    }
    case 'mark-cancel': {
      var ap3 = DB.appts.find(function (x) { return x.id === id; });
      if (!ap3) return;
      if (!confirm('تلغي الموعد ده؟')) return;
      ap3.status = 'cancelled';
      save(); render(); toast('اتلغى');
      break;
    }
    case 'remind': {
      var ap4 = DB.appts.find(function (x) { return x.id === id; });
      if (!ap4) return;
      msgSheet('تذكير العميل', remindMsg(ap4), cli(ap4.clientId).phone);
      break;
    }
    case 'camp-appt-wa': campApptOpen(id); break;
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
      if (!confirm('هتمسح العميل ده ومواعيده. متأكد؟')) break;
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
    case 'receipt': receiptSheet(id); break;
    case 'receipt-print': printHTML(receiptPrintHTML(id)); break;
    case 'report-print': printHTML(reportHTML(UI.month || monthOf(todayISO()))); break;
    case 'schedule-print': printHTML(scheduleHTML(UI.date || todayISO())); break;
    case 'copy-msg': copyText(($('#msg-text') || {}).value || '', 'النص اتنسخ'); break;
    case 'new-client': clientSheet(); break;
    case 'edit-client': clientSheet(id); break;
    case 'save-client': {
      var nm = ($('#cf-name').value || '').trim();
      if (!nm) { toast('اكتب الاسم', true); return; }
      var data = { name: nm, phone: ($('#cf-phone').value || '').trim(), notes: ($('#cf-notes').value || '').trim() };
      var cid = $('#cf-id').value;
      if (!cid && !licCanAdd()) { toast(licBlockedMsg(), true); return; }
      if (cid) Object.assign(cli(cid), data);
      else {
        var nc = Object.assign({ id: uid('c'), createdAt: todayISO() }, data);
        DB.clients.push(nc);
        UI.booking.clientId = nc.id;
        if (UI.tab === 'clients') UI.client = nc.id;
      }
      save(); closeSheet(); render(); toast('اتحفظ');
      break;
    }
    case 'del-client': {
      if (!confirm('حذف العميل وكل مواعيده؟')) return;
      DB.clients = DB.clients.filter(function (c) { return c.id !== id; });
      DB.appts = DB.appts.filter(function (x) { return x.clientId !== id; });
      UI.client = null; save(); closeSheet(); render(); toast('اتحذف');
      break;
    }
    case 'client-wa': {
      var c2 = cli(id);
      msgSheet('رسالة للعميل', 'السلام عليكم ' + c2.name + ' 🌸\nوحشتينا في ' + DB.salon.name + '.\nلو عايزة تحجزي ميعاد كلمينا.\n' + (DB.salon.owner || '') + ' — ' + (DB.salon.phone || ''), c2.phone);
      break;
    }
    case 'new-service': serviceSheet(); break;
    case 'edit-service': serviceSheet(id); break;
    case 'save-service': {
      var sn = ($('#sv-name').value || '').trim();
      if (!sn) { toast('اكتب اسم الخدمة', true); return; }
      var spR = numField($('#sv-price'), 'السعر', { min: 0 });
      if (!spR.ok) { toast(spR.err, true); return; }
      var smR = numField($('#sv-min'), 'المدة', { min: 5, def: 30 });
      if (!smR.ok) { toast(smR.err, true); return; }
      var sdata = { name: sn, price: spR.value, minutes: smR.value };
      var sid = $('#sv-id').value;
      if (sid) Object.assign(svc(sid), sdata);
      else DB.services.push(Object.assign({ id: uid('sv') }, sdata));
      save(); closeSheet(); render(); toast('اتحفظ');
      break;
    }
    case 'del-service': {
      if (!confirm('حذف الخدمة؟')) return;
      DB.services = DB.services.filter(function (s) { return s.id !== id; });
      save(); closeSheet(); render(); toast('اتحذفت');
      break;
    }
    case 'new-staff': staffSheet(); break;
    case 'edit-staff': staffSheet(id); break;
    case 'save-staff': {
      var stn = ($('#stf-name').value || '').trim();
      if (!stn) { toast('اكتب الاسم', true); return; }
      var stid = $('#stf-id').value;
      if (stid) Object.assign(staffOf(stid), { name: stn });
      else DB.staff.push({ id: uid('st'), name: stn });
      save(); closeSheet(); render(); toast('اتحفظ');
      break;
    }
    case 'del-staff': {
      if (!confirm('حذف من الفريق؟')) return;
      DB.staff = DB.staff.filter(function (s) { return s.id !== id; });
      DB.appts.forEach(function (x) { if (x.staffId === id) x.staffId = ''; });
      save(); closeSheet(); render(); toast('اتحذف');
      break;
    }
    case 'edit-salon': salonSheet(); break;
    case 'save-salon': {
      var salname = ($('#sl-name').value || '').trim();
      if (!salname) { toast('اكتب اسم الصالون', true); return; }
      DB.salon = {
        name: salname, owner: ($('#sl-owner').value || '').trim(), phone: ($('#sl-phone').value || '').trim(),
        address: ($('#sl-address').value || '').trim(),
        open: $('#sl-open').value || '10:00', close: $('#sl-close').value || '22:00',
        slot: num($('#sl-slot').value) || 30
      };
      save(); closeSheet(); render(); toast('اتحفظ');
      break;
    }
    case 'import-clients': $('#csv-file').click(); break;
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
    case 'do-import': doImport(); break;
    case 'export': exportBackup(); break;
    case 'export-csv': exportClientsCSV(); break;
    case 'import': $('#import-file').click(); break;
    case 'clear-demo': case 'wipe': {
      if (!confirm(a === 'clear-demo' ? 'هتمسح البيانات التجريبية وتبدأ بشغلك. متأكد؟' : 'هتمسح كل البيانات نهائي. متأكد؟')) return;
      DB = {
        v: 2, demo: false,
        salon: { name: '', owner: '', phone: '', address: '', open: '10:00', close: '22:00', slot: 30 },
        services: [], staff: [], clients: [], appts: [], meta: DB.meta
      };
      save(); render(); setupSheet();
      break;
    }
    case 'setup-save': {
      DB.salon = {
        name: ($('#su-name').value || '').trim(), owner: ($('#su-owner').value || '').trim(),
        phone: ($('#su-phone').value || '').trim(), address: ($('#su-address').value || '').trim(),
        open: DB.salon.open || '10:00', close: DB.salon.close || '22:00', slot: DB.salon.slot || 30
      };
      var svn = ($('#su-svc').value || '').trim();
      if (svn) {
        var svpR = numField($('#su-svc-price'), 'سعر الخدمة', { min: 0, def: 0 });
        if (!svpR.ok) { toast(svpR.err, true); return; }
        var svmR = numField($('#su-svc-min'), 'مدة الخدمة', { min: 5, def: 30 });
        if (!svmR.ok) { toast(svmR.err, true); return; }
        DB.services.push({ id: uid('sv'), name: svn, price: svpR.value, minutes: svmR.value });
      }
      var stn = ($('#su-staff').value || '').trim();
      if (stn) DB.staff.push({ id: uid('st'), name: stn });
      save(); closeSheet(); render(); toast('الصالون اتظبط');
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
        DB.meta.pin = { salt: salt, hash: h, len: p1.length };
        return hashText(rec + '|' + salt);
      }).then(function (rh) {
        DB.meta.recovery = { salt: salt, hash: rh };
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
      var pp = DB.meta.pin;
      hashText(c0 + '|' + pp.salt).then(function (h) {
        if (h !== pp.hash) { toast('الرقم غلط', true); return; }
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
        save(); closeSheet(); hideLock(); startApp(); toast('اتفتح — اعملي رقم جديد من «المزيد»');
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
  if (a === 'pick-date') { UI.date = el.value; UI.booking.date = UI.date; render(); }
  else if (a === 'pick-book-date') { UI.booking.date = el.value; UI.booking.time = ''; render(); }
  else if (a === 'pick-client') { UI.booking.clientId = el.value; }
  else if (a === 'csv-file') {
    var f = el.files && el.files[0];
    if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      var items = rowsToClients(parseCSV(String(r.result)));
      if (!items.length) { toast('مفيش أسماء واضحة في الملف', true); return; }
      importSheet(items);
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
        if (!sdb || !Array.isArray(sdb.appts)) throw new Error('bad');
        if (!confirm('هيتم استرجاع النسخة دي مكان البيانات الحالية. نكمل؟')) return;
        DB = sdb;
        DB.services = DB.services || []; DB.staff = DB.staff || [];
        DB.clients = DB.clients || []; DB.appts = DB.appts || [];
        DB.meta = DB.meta || {}; migrate(); save();
        hideLock(); startApp(); toast('النسخة اترجعت والتطبيق اتفتح');
      } catch (err) { toast('الملف مش نسخة صحيحة', true); }
    };
    sr.readAsText(sf);
    el.value = '';
  }
  else if (a === 'import-file') {
    var bf = el.files && el.files[0];
    if (!bf) return;
    var rr = new FileReader();
    rr.onload = function () {
      try {
        var db = JSON.parse(String(rr.result));
        if (!db || !Array.isArray(db.appts)) throw new Error('bad');
        if (!confirm('الاستيراد هيستبدل البيانات الحالية. نكمل؟')) return;
        DB = db;
        DB.services = DB.services || []; DB.staff = DB.staff || [];
        DB.clients = DB.clients || []; DB.appts = DB.appts || [];
        DB.meta = DB.meta || {}; migrate(); save(); render(); toast('البيانات اترجعت');
      } catch (err) { toast('الملف مش نسخة صحيحة', true); }
    };
    rr.readAsText(bf);
    el.value = '';
  }
}

function onInput(e) {
  var el = e.target.closest('[data-a]');
  if (!el) return;
  if (el.dataset.a === 'book-price') { UI.booking.price = el.value; return; }
  if (el.dataset.a === 'book-note') { UI.booking.note = el.value; return; }
  if (el.dataset.a === 'search') {
    UI.q = el.value;
    render();
    var box = $('#pq');
    if (box) { box.focus(); var v = box.value; box.setSelectionRange(v.length, v.length); }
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
  UI.booking.date = todayISO();
  document.addEventListener('click', onClick);
  document.addEventListener('change', onChange);
  document.addEventListener('input', onInput);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheet(); });
  $('#sheet').addEventListener('click', function (e) { if (e.target.id === 'sheet') closeSheet(); });
  ['pointerdown', 'keydown'].forEach(function (ev) {
    document.addEventListener(ev, function () { UI.lastAct = Date.now(); }, true);
  });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && DB.meta && DB.meta.pin && Date.now() - UI.lastAct > 5 * 60000) {
      showLock('قفل تلقائي بعد فترة');
    }
  });
  if (DB.meta && DB.meta.pin) showLock('اكتب الرقم السري');
  else render();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
        reg.update().catch(function () { });
        if (navigator.serviceWorker.controller) {
          navigator.serviceWorker.addEventListener('controllerchange', function () {
            if (window.__swReloaded) return;
            var _sh = document.querySelector('#sheet, dialog[open]');
            if (_sh && (_sh.tagName === 'DIALOG' || !_sh.hidden)) return;
            window.__swReloaded = true;
            location.reload();
          });
        }
      }).catch(function () { });
    });
  }
}

document.addEventListener('DOMContentLoaded', boot);
