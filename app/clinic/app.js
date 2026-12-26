/* ---------- عيادة برو: الأحداث والتشغيل ---------- */
function openPatient(id) { UI.patient = id; UI.tooth = ''; render(); }
function lockHTML() {
  return '<div class="lock"><div class="lock-card"><h2>عيادة برو</h2><p class="hintline">اكتب الرقم السري</p>' +
    '<input id="lock-pin" type="password" inputmode="numeric" autocomplete="off">' +
    '<div class="btn-row mt12"><button class="btn primary block" data-a="lock-open" type="button">فتح</button></div>' +
    '<div id="lock-msg" class="hintline bad mt8"></div></div></div>';
}
function showLock() { UI.locked = true; var el = document.getElementById('lock'); el.innerHTML = lockHTML(); el.hidden = false; var i = document.getElementById('lock-pin'); if (i) setTimeout(function () { i.focus(); }, 120); }
function hideLock() { UI.locked = false; var el = document.getElementById('lock'); if (el) { el.hidden = true; el.innerHTML = ''; } }
function openApp() { if (!load()) seed(); migrate(); if (DB.meta && DB.meta.pin) showLock(); else startApp(); }
function startApp() { hideLock(); render(); }
function download(name, text, mime) {
  try {
    var blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    return true;
  } catch (e) { toast('التنزيل مش مسموح هنا', true); return false; }
}
function backup() { if (download('نسخة-عيادة-برو-' + todayISO() + '.json', JSON.stringify(DB), 'application/json')) toast('النسخة نزلت'); }
function receiptHTML(payId) {
  var y = DB.payments.find(function (x) { return x.id === payId; });
  if (!y) return '';
  var p = pat(y.patientId), c = DB.clinic || {};
  return '<div class="receipt"><h2>' + esc(c.name || 'عيادة برو') + '</h2><div>' + esc(c.address || '') + (c.phone ? ' · ' + esc(c.phone) : '') + '</div><hr>' +
    '<div>إيصال رقم: ' + esc(y.no || '') + '</div><div>التاريخ: ' + esc(fullDate(y.date)) + '</div><div>المريض: ' + esc(p.name) + '</div>' +
    '<div>المبلغ: ' + money(y.amount) + '</div><div>طريقة الدفع: ' + esc(y.method || '') + '</div><hr><div>شكرًا لزيارتكم</div></div>';
}
function onClick(e) {
  var el = e.target.closest('[data-a]');
  if (!el) return;
  var a = el.dataset.a, id = el.dataset.id || '';
  switch (a) {
    case 'week-wa': {
      var wph = (DB.clinic && DB.clinic.phone) || '';
      var wlink = waLink(wph, weekText());
      if (!wlink) { toast('سجّل رقم المحل من «المزيد» الأول', true); break; }
      window.open(wlink, '_blank');
      toast('اتفتح واتساب — ابعت التقرير لنفسك');
      break;
    }
    case 'tab': UI.tab = el.dataset.tab; UI.patient = null; render(); break;
    case 'back': UI.patient = null; render(); break;
    case 'open-patient': openPatient(id); break;
    case 'new-patient': openSheet(patientSheet()); break;
    case 'edit-patient': openSheet(patientSheet(pat(UI.patient))); break;
    case 'save-patient': {
      if (!id && !licCanAdd()) { toast(licBlockedMsg(), true); return; }
      var name = ($('#f-name').value || '').trim();
      if (name.length < 2) { toast('اكتب اسم المريض', true); return; }
      var phone = ($('#f-phone').value || '').trim(), age = ($('#f-age').value || '').trim(), notes = ($('#f-notes').value || '').trim();
      if (id) {
        var p0 = DB.patients.find(function (x) { return x.id === id; });
        if (p0) { p0.name = name; p0.phone = phone; p0.age = age; p0.notes = notes; }
      } else {
        var np = { id: uid('pt'), name: name, phone: phone, age: age, notes: notes, createdAt: todayISO() };
        DB.patients.push(np); UI.patient = np.id;
      }
      save(); closeSheet(); render(); toast(id ? 'اتعدل' : 'اتضاف');
      break;
    }
    case 'new-appt': openSheet(apptSheet(UI.patient, '')); break;
    case 'edit-appt': openSheet(apptSheet('', id)); break;
    case 'save-appt': {
      var pid = $('#f-patient').value, date = $('#f-date').value || todayISO(), time = $('#f-time').value || '12:00';
      var procId = $('#f-proc').value, note = ($('#f-note').value || '').trim();
      if (!pid) { toast('اختار المريض', true); return; }
      if (id) {
        var a0 = DB.appts.find(function (x) { return x.id === id; });
        if (a0) { a0.patientId = pid; a0.date = date; a0.time = time; a0.procId = procId; a0.notes = note; }
      } else {
        DB.appts.push({ id: uid('ap'), patientId: pid, date: date, time: time, procId: procId, notes: note, done: false });
      }
      save(); closeSheet(); render(); toast('الموعد اتحفظ');
      break;
    }
    case 'appt-done': {
      var ap = DB.appts.find(function (x) { return x.id === id; });
      if (ap) { ap.done = true; save(); }
      render(); toast('الموعد اتعلّم تم');
      break;
    }
    case 'appt-wa': {
      var a1 = DB.appts.find(function (x) { return x.id === id; });
      if (!a1) return;
      var p1 = pat(a1.patientId), c1 = DB.clinic || {};
      var msg = 'أهلاً ' + p1.name + '، فاكرينك في ' + (c1.name || 'العيادة') + ' يوم ' + fullDate(a1.date) + ' الساعة ' + fmtTime(a1.time) + ' (' + proc(a1.procId).name + '). لو محتاج تغيّر الميعاد كلّمنا على ' + (c1.phone || '') + '.';
      var link = waLink(p1.phone, msg);
      if (!link) { toast('مفيش رقم موبايل للمريض', true); return; }
      window.open(link, '_blank');
      break;
    }
    case 'recall-wa': {
      var p2 = pat(id), c2 = DB.clinic || {}, r2 = recallOf(id);
      if (!r2) { toast('مفيش زيارة سابقة', true); return; }
      var msg2 = 'أهلاً ' + p2.name + '، عدّى ٦ شهور على آخر زيارة ليك في ' + (c2.name || 'العيادة') + ' (' + fullDate(r2.last) + '). حابب تحجز موعد متابعة؟ كلّمنا على ' + (c2.phone || '') + '.';
      var l2 = waLink(p2.phone, msg2);
      if (!l2) { toast('مفيش رقم موبايل للمريض', true); return; }
      window.open(l2, '_blank');
      break;
    }
    case 'pick-tooth': UI.tooth = (UI.tooth === id ? '' : id); render(); break;
    case 'add-treatment': openSheet(treatmentSheet(UI.patient, UI.tooth)); break;
    case 'save-treatment': {
      var tooth = ($('#f-tooth').value || '').replace(/\D/g, '');
      var procId2 = $('#f-proc').value;
      var pr = numField($('#f-price'), 'السعر', { min: 0, def: proc(procId2).price });
      if (!pr.ok) { toast(pr.err, true); return; }
      DB.treatments.push({ id: uid('tr'), patientId: id, tooth: tooth, procId: procId2, price: pr.value, date: $('#f-date').value || todayISO(), done: false });
      save(); closeSheet(); render(); toast('اتضاف لخطة العلاج');
      break;
    }
    case 'treat-done': {
      var t0 = DB.treatments.find(function (x) { return x.id === id; });
      if (t0) { t0.done = true; save(); }
      render(); toast('اتعلّم تم');
      break;
    }
    case 'del-treat': {
      if (!confirm('هتمسح البند من خطة العلاج. متأكد؟')) return;
      DB.treatments = DB.treatments.filter(function (x) { return x.id !== id; });
      save(); render(); toast('اتمسح');
      break;
    }
    case 'add-pay': openSheet(paySheet(UI.patient)); break;
    case 'save-pay': {
      var amt = numField($('#f-amount'), 'المبلغ', { min: 1 });
      if (!amt.ok) { toast(amt.err, true); return; }
      DB.payments.push({ id: uid('py'), patientId: id, amount: amt.value, date: $('#f-date').value || todayISO(), method: $('#f-method').value, no: 'R' + (1000 + DB.payments.length + 1) });
      save(); closeSheet(); render(); toast('الدفعة اتسجلت');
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
    case 'receipt': printHTML(receiptHTML(id)); break;
    case 'edit-clinic': openSheet(clinicSheet()); break;
    case 'save-clinic': {
      DB.clinic = DB.clinic || {};
      DB.clinic.name = ($('#f-name').value || '').trim() || 'عيادة برو';
      DB.clinic.doctor = ($('#f-doctor').value || '').trim();
      DB.clinic.phone = ($('#f-phone').value || '').trim();
      DB.clinic.address = ($('#f-address').value || '').trim();
      DB.clinic.open = $('#f-open').value || '10:00';
      DB.clinic.close = $('#f-close').value || '21:00';
      save(); closeSheet(); render(); toast('اتحفظ');
      break;
    }
    case 'procs': openSheet(procsSheet()); break;
    case 'new-proc': openSheet(procSheet('')); break;
    case 'edit-proc': openSheet(procSheet(id)); break;
    case 'save-proc': {
      var pn = ($('#f-pname').value || '').trim();
      if (pn.length < 2) { toast('اكتب اسم الإجراء', true); return; }
      var pp = numField($('#f-pprice'), 'السعر', { min: 0, def: 0 });
      if (!pp.ok) { toast(pp.err, true); return; }
      if (id) { var pc0 = DB.procs.find(function (x) { return x.id === id; }); if (pc0) { pc0.name = pn; pc0.price = pp.value; } }
      else DB.procs.push({ id: uid('pc'), name: pn, price: pp.value, days: 0 });
      save(); closeSheet(); openSheet(procsSheet()); toast('اتحفظ');
      break;
    }
    case 'month-prev': UI.month = shiftMonth(UI.month || monthOf(todayISO()), -1); render(); break;
    case 'month-next': UI.month = shiftMonth(UI.month || monthOf(todayISO()), 1); render(); break;
    case 'print-report': {
      var mm = UI.month || monthOf(todayISO()), ms = monthStats(mm);
      printHTML('<div class="receipt"><h2>' + esc((DB.clinic || {}).name || 'عيادة برو') + '</h2><div>تقرير ' + esc(monthLabel(mm)) + '</div><hr><div>المحصّل: ' + money(ms.collected) + '</div><div>زيارات: ' + ms.visits + '</div><div>إجمالي المستحق: ' + money(ms.debt) + '</div></div>');
      break;
    }
    case 'backup': backup(); break;
    case 'restore': { var rf = document.getElementById('restore-file'); if (rf) rf.click(); break; }
    case 'wipe': {
      if (!confirm('هتمسح كل البيانات وتبدأ من جديد. متأكد؟')) return;
      DB.patients = []; DB.appts = []; DB.treatments = []; DB.payments = [];
      DB.demo = false; save(); render(); toast('اتمسح — ابدأ تضيف مرضاك');
      break;
    }
    case 'pin-set': openSheet(pinSheet()); break;
    case 'pin-save': {
      var p1 = ($('#pin1').value || '').replace(/\D/g, ''), p2 = ($('#pin2').value || '').replace(/\D/g, '');
      if (p1.length < 4) { toast('الرقم 4 أرقام على الأقل', true); return; }
      if (p1 !== p2) { toast('الرقمين مش زي بعض', true); return; }
      var salt = randCode(8);
      hashText(p1 + '|' + salt).then(function (h) {
        DB.meta = DB.meta || {}; DB.meta.pin = { salt: salt, hash: h };
        save(); closeSheet(); render(); toast('القفل اتشغّل');
      });
      break;
    }
    case 'lock-open': {
      var v = ($('#lock-pin').value || '').replace(/\D/g, ''), pin = DB.meta.pin;
      hashText(v + '|' + pin.salt).then(function (h) {
        if (h !== pin.hash) { var m = document.getElementById('lock-msg'); if (m) m.textContent = 'الرقم غلط'; return; }
        startApp();
      });
      break;
    }
    case 'lic-open': licSheet(); break;
    case 'lic-save': {
      var licCode = ($('#lic-code').value || '').trim();
      if (!licCode) { toast('الصق الكود الأول', true); return; }
      licVerify(licCode).then(function (r) {
        var msg = document.getElementById('lic-msg');
        if (!r.ok) { if (msg) { msg.textContent = r.err; msg.className = 'hintline bad'; } toast(r.err, true); return; }
        licServerActivate(licCode, r.payload).then(function (sv) {
          if (!sv.ok) { if (msg) { msg.textContent = sv.err; msg.className = 'hintline bad'; } toast(sv.err, true); return; }
          licApply(licCode, r.payload); closeSheet(); render(); toast('اتفعّل — كود العميل ' + r.payload.c);
        });
      });
      break;
    }
    case 'close-sheet': closeSheet(); break;
    default: break;
  }
}

function onChange(e) {
  var el = e.target.closest('[data-a]');
  if (!el) return;
  var a = el.dataset.a;
  if (a === 'pick-date') { UI.date = el.value; render(); }
  else if (a === 'restore-file') {
    var f = el.files && el.files[0];
    if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var db = JSON.parse(String(r.result));
        if (!db || !Array.isArray(db.patients)) throw new Error('bad');
        if (!confirm('هيتم استرجاع النسخة دي مكان البيانات الحالية. نكمل؟')) return;
        DB = db; DB.procs = DB.procs || []; DB.appts = DB.appts || [];
        DB.treatments = DB.treatments || []; DB.payments = DB.payments || [];
        DB.meta = DB.meta || {}; migrate(); save(); startApp(); toast('النسخة اترجعت');
      } catch (err) { toast('الملف مش نسخة صحيحة', true); }
    };
    r.readAsText(f, 'utf-8'); el.value = '';
  }
  else if (a === 'f-proc') {
    var pi = document.getElementById('f-price');
    if (pi) { var o = el.options[el.selectedIndex]; if (o && o.dataset && o.dataset.price) pi.value = String(o.dataset.price); }
  }
}

function onInput(e) {
  var el = e.target.closest('[data-a]');
  if (!el) return;
  if (el.dataset.a === 'search') {
    UI.q = el.value; render();
    var box = document.getElementById('pq');
    if (box) { box.focus(); box.setSelectionRange(box.value.length, box.value.length); }
  }
}

function boot() {
  openApp();
  document.addEventListener('click', onClick, false);
  document.addEventListener('change', onChange, false);
  document.addEventListener('input', onInput, false);
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) { reg.update(); }).catch(function () {});
    var reloaded = false, hadCtrl = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (reloaded) return;
      if (!hadCtrl) { hadCtrl = true; return; }
      var sh = document.getElementById('sheet');
      if (sh && !sh.hidden) return;
      reloaded = true; location.reload();
    });
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
