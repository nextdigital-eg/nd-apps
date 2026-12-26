/* ورشة برو — الأفعال: الأوامر، الاستيراد، التصدير، التشغيل */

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
  name: ['الاسم', 'اسم العميل', 'اسم', 'name', 'client', 'customer'],
  phone: ['الموبايل', 'رقم الموبايل', 'الهاتف', 'التليفون', 'الرقم', 'phone', 'mobile', 'tel'],
  plate: ['النمرة', 'رقم العربية', 'اللوحة', 'plate', 'car', 'plate number'],
  model: ['الموديل', 'العربية', 'نوع العربية', 'model', 'car model'],
  notes: ['ملاحظات', 'ملاحظة', 'notes', 'note']
};

function normHead(s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ' '); }

function rowsToCustomers(rows) {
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
  if (hits < 2) map = { name: 0, phone: 1, plate: 2, model: 3, notes: 4 };
  var out = [], plateCount = 0;
  rows.slice(start).forEach(function (r) {
    var name = String(r[map.name] == null ? '' : r[map.name]).trim();
    if (!name) return;
    var item = {
      name: name,
      phone: map.phone != null ? String(r[map.phone] || '').replace(/[^\d+]/g, '').trim() : '',
      plate: map.plate != null ? String(r[map.plate] || '').trim() : '',
      model: map.model != null ? String(r[map.model] || '').trim() : '',
      notes: map.notes != null ? String(r[map.notes] || '').trim() : ''
    };
    if (item.plate) plateCount++;
    out.push(item);
  });
  out.plateCount = plateCount;
  return out;
}

function doImport() {
  var items = UI.imp;
  if (!items || !items.length) return;
  /* الاستيراد ده بيضيف عملاء وعربيات بس، ومش بيضيف أوامر شغل — والحد في التجربة على أوامر الشغل لوحدها */
  items.forEach(function (it) {
    var c = DB.customers.find(function (x) { return normHead(x.name) === normHead(it.name); });
    if (!c) {
      c = { id: uid('c'), name: it.name, phone: it.phone, notes: it.notes, createdAt: todayISO() };
      DB.customers.push(c);
    }
    if (it.plate && !DB.cars.some(function (x) { return x.customerId === c.id && normHead(x.plate) === normHead(it.plate); })) {
      DB.cars.push({ id: uid('car'), customerId: c.id, plate: it.plate, model: it.model || '' });
    }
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
  if (download('نسخة-ورشة-برو-' + todayISO() + '.json', JSON.stringify(DB, null, 2), 'application/json')) {
    DB.meta.lastBackup = new Date().toISOString();
    save();
    toast('النسخة نزلت');
  }
}

function csvCell(v) {
  var s = String(v == null ? '' : v);
  return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function exportCustomersCSV() {
  var lines = [['الاسم', 'الموبايل', 'النمرة', 'الموديل', 'عدد الأوامر'].join(',')];
  DB.customers.forEach(function (c) {
    var cars = DB.cars.filter(function (x) { return x.customerId === c.id; });
    var car = cars[0] || { plate: '', model: '' };
    lines.push([c.name, c.phone || '', car.plate, car.model, customerJobs(c.id).length].map(csvCell).join(','));
  });
  if (download('عملاء-ورشة-برو-' + todayISO() + '.csv', '\uFEFF' + lines.join('\n'), 'text/csv;charset=utf-8')) {
    toast('ملف العملاء نزل');
  }
}

/* ---------- طباعة ---------- */
function jobPrintHTML(id) {
  var j = jobOf(id);
  if (!j) return '';
  var c = cust(j.customerId), car = carOf(j.carId);
  var rows = (j.items || []).map(function (it, i) {
    return '<tr><td>' + (i + 1) + '</td><td class="nm">' + esc(it.name) + '</td><td>' + (it.kind === 'part' ? 'قطعة' : 'عمالة') + '</td>' +
      '<td>' + num(it.qty) + '</td><td>' + money(it.price) + '</td><td>' + money(num(it.qty) * num(it.price)) + '</td></tr>';
  }).join('');
  return '<div class="rep"><div class="rep-head"><div><div class="rep-title">' + esc(DB.shop.name) + '</div>' +
    '<div class="rep-sub">' + esc(DB.shop.owner || '') + (DB.shop.phone ? ' · ' + esc(DB.shop.phone) : '') + (DB.shop.address ? ' · ' + esc(DB.shop.address) : '') + '</div></div>' +
    '<div class="rep-badge">أمر شغل ' + esc(j.no) + '</div></div>' +
    '<div class="rep-line">العميل: <b>' + esc(c.name) + '</b> · الموبايل: <b>' + esc(c.phone || '—') + '</b> · العربية: <b>' + esc(car.plate) + ' — ' + esc(car.model) + '</b></div>' +
    '<div class="rep-line">دخلت: <b>' + fullDate(j.dateIn) + '</b> · الوعد: <b>' + (j.promised ? fullDate(j.promised) : '—') + '</b> · الحالة: <b>' + ST[j.status].label + '</b></div>' +
    '<div class="rep-line">الشكوى: <b>' + esc(j.complaint || '—') + '</b></div>' +
    '<table class="rep-table"><thead><tr><th>#</th><th>البند</th><th>النوع</th><th>كمية</th><th>سعر</th><th>إجمالي</th></tr></thead>' +
    '<tbody>' + (rows || '<tr><td colspan="6">مفيش بنود</td></tr>') + '</tbody>' +
    '<tfoot><tr><td colspan="5">الإجمالي</td><td>' + money(jobTotal(j)) + '</td></tr></tfoot></table>' +
    '<div class="rep-foot">قطع: <b>' + money(partsTotal(j)) + '</b> · عمالة: <b>' + money(laborTotal(j)) + '</b> · ' + (j.paid ? '<b>مدفوع</b>' : 'غير مدفوع') + '</div>' +
    '<div class="rep-sign">توقيع العميل: ..................................</div></div>';
}

function reportHTML(m) {
  var s = monthStats(m);
  var delivered = DB.jobs.filter(function (j) { return j.status === 'delivered' && monthOf(j.promised) === m; });
  var rows = delivered.map(function (j) {
    return '<tr><td>' + j.no + '</td><td class="nm">' + esc(cust(j.customerId).name) + '</td><td>' + esc(carOf(j.carId).plate) + '</td>' +
      '<td>' + money(partsTotal(j)) + '</td><td>' + money(laborTotal(j)) + '</td><td>' + money(jobTotal(j)) + '</td></tr>';
  }).join('');
  return '<div class="rep"><div class="rep-head"><div><div class="rep-title">' + esc(DB.shop.name) + '</div>' +
    '<div class="rep-sub">' + esc(DB.shop.owner || '') + (DB.shop.phone ? ' · ' + esc(DB.shop.phone) : '') + '</div></div>' +
    '<div class="rep-badge">تقرير ' + esc(monthLabel(m)) + '</div></div>' +
    '<div class="rep-line">أوامر اتسلمت: <b>' + s.delivered + '</b> · الإيراد: <b>' + money(s.revenue) + '</b> · قطع: <b>' + money(s.parts) + '</b> · عمالة: <b>' + money(s.labor) + '</b></div>' +
    '<table class="rep-table"><thead><tr><th>أمر</th><th>العميل</th><th>العربية</th><th>قطع</th><th>عمالة</th><th>الإجمالي</th></tr></thead>' +
    '<tbody>' + (rows || '<tr><td colspan="6">مفيش أوامر مسلَّمة</td></tr>') + '</tbody>' +
    '<tfoot><tr><td colspan="5">الإجمالي</td><td>' + money(s.revenue) + '</td></tr></tfoot></table>' +
    '<div class="rep-foot">متوسط الأمر: <b>' + money(s.avg) + '</b> · أوامر شغالة دلوقتي: <b>' + s.open + '</b></div>' +
    '<div class="rep-sign">توقيع: ..................................</div></div>';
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

function nextJobNo() {
  var max = 1000;
  DB.jobs.forEach(function (j) {
    var n = Number(String(j.no || '').replace(/\D/g, ''));
    if (n > max) max = n;
  });
  return 'J' + (max + 1);
}

/* ---------- الأفعال ---------- */
function onClick(e) {
  var el = e.target.closest('[data-a]');
  if (!el) return;
  var a = el.dataset.a, id = el.dataset.id;
  switch (a) {
    case 'week-wa': {
      var wph = (DB.shop && DB.shop.phone) || '';
      var wlink = waLink(wph, weekText());
      if (!wlink) { toast('سجّل رقم المحل من «المزيد» الأول', true); break; }
      window.open(wlink, '_blank');
      toast('اتفتح واتساب — ابعت التقرير لنفسك');
      break;
    }
    case 'nav': UI.tab = el.dataset.tab; UI.job = null; UI.customer = null; render(); break;
    case 'back': UI.job = null; UI.customer = null; render(); break;
    case 'open-job': UI.job = id; render(); break;
    case 'open-customer': UI.customer = id; UI.job = null; render(); break;
    case 'filter': UI.filter = el.dataset.f; render(); break;
    case 'pick-month': UI.month = el.dataset.val; render(); break;
    case 'nj-customer': UI.newjob.customerId = el.value; UI.newjob.carId = ''; render(); break;
    case 'nj-car': UI.newjob.carId = el.value; break;
    case 'nj-date': UI.newjob.dateIn = el.value; render(); break;
    case 'nj-promised': UI.newjob.promised = el.value; render(); break;
    case 'open-date': {
      var d1 = document.getElementById('nj-date');
      if (!d1) return;
      if (d1.showPicker) { try { d1.showPicker(); return; } catch (err) { } }
      d1.click();
      break;
    }
    case 'open-date2': {
      var d2 = document.getElementById('nj-promised');
      if (!d2) return;
      if (d2.showPicker) { try { d2.showPicker(); return; } catch (err) { } }
      d2.click();
      break;
    }
    case 'save-job': {
      var nj = UI.newjob;
      if (!nj.customerId) { toast('اختار العميل', true); return; }
      if (!nj.carId) { toast('اختار العربية', true); return; }
      if (!licCanAdd()) { toast(licBlockedMsg(), true); return; }
      var din = nj.dateIn || todayISO();
      if (nj.promised && nj.promised < din) { toast('الوعد مش ممكن يكون قبل دخول العربية', true); return; }
      var job = {
        id: uid('j'), no: nextJobNo(), customerId: nj.customerId, carId: nj.carId,
        dateIn: din, promised: nj.promised || '',
        status: 'received', complaint: (($('#nj-complaint') || {}).value || '').trim(),
        items: [], paid: false, notes: ''
      };
      DB.jobs.push(job);
      save();
      UI.newjob = {};
      UI.job = job.id;
      render();
      toast('اتفتح ' + job.no);
      break;
    }
    case 'set-status': {
      var j1 = jobOf(id);
      if (!j1) return;
      var st = el.dataset.s;
      if (st === 'cancelled' && !confirm('تلغي الأمر؟')) return;
      j1.status = st;
      if (st === 'delivered') {
        if (!j1.deliveredAt) j1.deliveredAt = todayISO();
      } else if (j1.deliveredAt) {
        delete j1.deliveredAt;
      }
      save(); render(); toast('الحالة: ' + ST[st].label);
      break;
    }
    case 'toggle-paid': {
      var j2 = jobOf(id);
      if (!j2) return;
      j2.paid = !j2.paid;
      save(); render(); toast(j2.paid ? 'اتسجل مدفوع' : 'اتشال الدفع');
      break;
    }
    case 'add-item': itemSheet(el.dataset.kind); break;
    case 'edit-item': itemSheet(null, id); break;
    case 'save-item': {
      var j3 = jobOf(UI.job);
      if (!j3) return;
      var nm = ($('#it-name').value || '').trim();
      if (!nm) { toast('اكتب وصف البند', true); return; }
      var qtyR = numField($('#it-qty'), 'الكمية', { min: 0.01, def: 1 });
      if (!qtyR.ok) { toast(qtyR.err, true); return; }
      var priceR = numField($('#it-price'), 'السعر', { min: 0 });
      if (!priceR.ok) { toast(priceR.err, true); return; }
      var data = { kind: $('#it-kind').value, name: nm, qty: qtyR.value, price: priceR.value };
      var iid = $('#it-id').value;
      if (iid) {
        var ex = j3.items.find(function (x) { return x.id === iid; });
        if (ex) Object.assign(ex, data);
      } else {
        j3.items.push(Object.assign({ id: uid('it') }, data));
      }
      save(); closeSheet(); render(); toast('اتحفظ');
      break;
    }
    case 'del-item': {
      var j4 = jobOf(UI.job);
      if (!j4) return;
      j4.items = j4.items.filter(function (x) { return x.id !== id; });
      save(); closeSheet(); render(); toast('اتحذف');
      break;
    }
    case 'status-link': statusLinkSheet(id); break;
    case 'copy-link': copyText(($('#st-link') || {}).value || '', 'اللينك اتنسخ'); break;
    case 'job-receipt': receiptSheet(id); break;
    case 'job-print': printHTML(jobPrintHTML(id)); break;
    case 'report-print': printHTML(reportHTML(UI.month || monthOf(todayISO()))); break;
    case 'copy-msg': copyText(($('#msg-text') || {}).value || '', 'النص اتنسخ'); break;
    case 'new-customer': customerSheet(); break;
    case 'edit-customer': customerSheet(id); break;
    case 'save-customer': {
      var cn = ($('#cf-name').value || '').trim();
      if (!cn) { toast('اكتب الاسم', true); return; }
      var cdata = { name: cn, phone: ($('#cf-phone').value || '').trim(), notes: ($('#cf-notes').value || '').trim() };
      var cid = $('#cf-id').value;
      if (cid) Object.assign(cust(cid), cdata);
      else {
        var nc = Object.assign({ id: uid('c'), createdAt: todayISO() }, cdata);
        DB.customers.push(nc);
        UI.newjob.customerId = nc.id;
        UI.newjob.carId = '';
        if (UI.tab === 'customers') UI.customer = nc.id;
      }
      save(); closeSheet(); render(); toast('اتحفظ');
      break;
    }
    case 'del-customer': {
      if (!confirm('حذف العميل وعربياته وأوامره؟')) return;
      DB.customers = DB.customers.filter(function (c) { return c.id !== id; });
      DB.cars = DB.cars.filter(function (x) { return x.customerId !== id; });
      DB.jobs = DB.jobs.filter(function (j) { return j.customerId !== id; });
      UI.customer = null; save(); closeSheet(); render(); toast('اتحذف');
      break;
    }
    case 'customer-wa': {
      var c2 = cust(id);
      var msg = 'السلام عليكم ' + c2.name + '،\nمعاك ' + (DB.shop.owner || '') + ' من ' + DB.shop.name + '.\nلو محتاج أي حاجة في العربية كلمني.\n' + (DB.shop.phone || '');
      openSheet(sheetHead('رسالة للعميل') +
        '<div class="field"><label>نص الرسالة</label><textarea id="msg-text" style="min-height:120px">' + esc(msg) + '</textarea></div>' +
        '<div class="btn-row">' + (waLink(c2.phone, msg) ? '<a class="btn ok block" href="' + waLink(c2.phone, msg) + '" target="_blank" rel="noopener">إرسال على واتساب</a>' : '') +
        '<button class="btn block" data-a="copy-msg" type="button">نسخ النص</button>' +
        '<button class="btn block" data-a="close-sheet" type="button">إغلاق</button></div>');
      break;
    }
    case 'new-job-for': {
      UI.newjob = { customerId: id, dateIn: todayISO() };
      UI.customer = null; UI.tab = 'new'; render();
      break;
    }
    case 'new-car': case 'new-car-for': carSheet(null, id || UI.newjob.customerId); break;
    case 'edit-car': carSheet(id); break;
    case 'save-car': {
      var plate = ($('#car-plate').value || '').trim();
      if (!plate) { toast('اكتب النمرة', true); return; }
      var cid2 = $('#car-cust').value;
      var carData = { plate: plate, model: ($('#car-model').value || '').trim() };
      var carId = $('#car-id').value;
      if (carId) Object.assign(carOf(carId), carData);
      else {
        var ncar = Object.assign({ id: uid('car'), customerId: cid2 }, carData);
        DB.cars.push(ncar);
        UI.newjob.carId = ncar.id;
      }
      save(); closeSheet(); render(); toast('اتحفظ');
      break;
    }
    case 'del-car': {
      if (!confirm('حذف العربية؟')) return;
      DB.cars = DB.cars.filter(function (x) { return x.id !== id; });
      save(); closeSheet(); render(); toast('اتحذفت');
      break;
    }
    case 'edit-shop': shopSheet(); break;
    case 'save-shop': {
      var sname = ($('#sh-name').value || '').trim();
      if (!sname) { toast('اكتب اسم الورشة', true); return; }
      DB.shop = {
        name: sname, owner: ($('#sh-owner').value || '').trim(), phone: ($('#sh-phone').value || '').trim(),
        address: ($('#sh-address').value || '').trim(), hours: ($('#sh-hours').value || '').trim()
      };
      save(); closeSheet(); render(); toast('اتحفظ');
      break;
    }
    case 'import-customers': $('#csv-file').click(); break;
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
    case 'export-csv': exportCustomersCSV(); break;
    case 'import': $('#import-file').click(); break;
    case 'del-job': {
      if (!confirm('حذف أمر الشغل؟')) return;
      DB.jobs = DB.jobs.filter(function (j) { return j.id !== id; });
      UI.job = null; save(); render(); toast('اتحذف');
      break;
    }
    case 'clear-demo': case 'wipe': {
      if (!confirm(a === 'clear-demo' ? 'هتمسح البيانات التجريبية وتبدأ بشغلك. متأكد؟' : 'هتمسح كل البيانات نهائي. متأكد؟')) return;
      DB = {
        v: 2, demo: false,
        shop: { name: '', owner: '', phone: '', address: '', hours: '' },
        customers: [], cars: [], jobs: [], meta: DB.meta
      };
      save(); render(); setupSheet();
      break;
    }
    case 'setup-save': {
      DB.shop = {
        name: ($('#su-name').value || '').trim(), owner: ($('#su-owner').value || '').trim(),
        phone: ($('#su-phone').value || '').trim(), address: ($('#su-address').value || '').trim(),
        hours: ($('#su-hours').value || '').trim()
      };
      save(); closeSheet(); render(); toast('الورشة اتظبطت');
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
        save(); closeSheet(); hideLock(); startApp(); toast('اتفتح — اعملك رقم جديد من «المزيد»');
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
  if (a === 'nj-customer') { UI.newjob.customerId = el.value; UI.newjob.carId = ''; render(); }
  else if (a === 'nj-car') { UI.newjob.carId = el.value; }
  else if (a === 'nj-date') { UI.newjob.dateIn = el.value; render(); }
  else if (a === 'nj-promised') { UI.newjob.promised = el.value; render(); }
  else if (a === 'csv-file') {
    var f = el.files && el.files[0];
    if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      var items = rowsToCustomers(parseCSV(String(r.result)));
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
        if (!sdb || !Array.isArray(sdb.jobs)) throw new Error('bad');
        if (!confirm('هيتم استرجاع النسخة دي مكان البيانات الحالية. نكمل؟')) return;
        DB = sdb;
        DB.customers = DB.customers || []; DB.cars = DB.cars || []; DB.jobs = DB.jobs || [];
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
        if (!db || !Array.isArray(db.jobs)) throw new Error('bad');
        if (!confirm('الاستيراد هيستبدل البيانات الحالية. نكمل؟')) return;
        DB = db;
        DB.customers = DB.customers || []; DB.cars = DB.cars || []; DB.jobs = DB.jobs || [];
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
  if (el.dataset.a === 'nj-complaint') { UI.newjob.complaint = el.value; return; }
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
  UI.month = monthOf(todayISO());
  UI.newjob.dateIn = todayISO();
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
