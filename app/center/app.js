/* سنتر برو v2 — الأفعال: الاستيراد، التصدير، الأزرار، التشغيل */

/* ---------- استيراد CSV ---------- */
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

var HEAD_MAP = {
  name: ['الاسم', 'اسم الطالب', 'اسم', 'الطالب', 'name', 'student', 'student name', 'الاسم بالكامل'],
  guardian: ['ولي الأمر', 'ولي الامر', 'اسم ولي الأمر', 'الأب', 'الاب', 'guardian', 'parent', 'parent name', 'father'],
  phone: ['الموبايل', 'رقم الموبايل', 'الهاتف', 'التليفون', 'الرقم', 'phone', 'mobile', 'tel', 'whatsapp', 'رقم الواتساب'],
  group: ['المجموعة', 'المجموعه', 'الصف', 'الفصل', 'group', 'class', 'grade'],
  fee: ['الشهرية', 'الاشتراك', 'المبلغ', 'fee', 'amount', 'price', 'monthly'],
  notes: ['ملاحظات', 'ملاحظة', 'notes', 'note', 'comment']
};

function normHead(s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ' '); }

function mapColumns(header) {
  var map = {};
  header.forEach(function (h, i) {
    var n = normHead(h);
    Object.keys(HEAD_MAP).forEach(function (key) {
      if (map[key] != null) return;
      if (HEAD_MAP[key].some(function (h2) { return normHead(h2) === n; })) map[key] = i;
    });
  });
  return map;
}

function rowsToRecords(rows) {
  if (!rows.length) return [];
  var map = mapColumns(rows[0]);
  var hits = Object.keys(map).length;
  var start = 0, order;
  if (hits >= 2) { start = 1; }
  else { map = { name: 0, guardian: 1, phone: 2, group: 3, fee: 4, notes: 5 }; }
  order = rows.slice(start);
  return order.map(function (r) {
    return {
      name: String(r[map.name] == null ? '' : r[map.name]).trim(),
      guardian: map.guardian != null ? String(r[map.guardian] || '').trim() : '',
      phone: map.phone != null ? String(r[map.phone] || '').replace(/[^\d+]/g, '').trim() : '',
      groupName: map.group != null ? String(r[map.group] || '').trim() : '',
      fee: map.fee != null ? num(r[map.fee]) : 0,
      notes: map.notes != null ? String(r[map.notes] || '').trim() : ''
    };
  }).filter(function (r) { return r.name; });
}

function planImport(records) {
  var items = [], newGroups = [], skipped = 0, seen = {};
  records.forEach(function (r) {
    var key = normHead(r.name) + '|' + String(r.phone || '').replace(/\D/g, '');
    if (seen[key]) { skipped++; return; }
    seen[key] = true;
    var dup = DB.students.some(function (s) {
      if (normHead(s.name) !== normHead(r.name)) return false;
      var a = String(s.phone || '').replace(/\D/g, ''), b = String(r.phone || '').replace(/\D/g, '');
      return !a || !b || a === b;
    });
    if (dup) { skipped++; return; }
    var gname = r.groupName || 'بدون مجموعة';
    var g = DB.groups.find(function (x) { return normHead(x.name) === normHead(gname); });
    if (!g && newGroups.indexOf(gname) < 0) newGroups.push(gname);
    items.push({
      name: r.name, guardian: r.guardian, phone: r.phone, notes: r.notes,
      groupName: gname, fee: r.fee
    });
  });
  return { items: items, newGroups: newGroups, skipped: skipped };
}

function doImport() {
  var plan = UI.imp;
  if (!plan || !plan.items.length) return;
  if (!licActive() && !licCanAdd()) {
    toast(licBlockedMsg(), true);
    return;
  }
  plan.items.forEach(function (it) {
    var g = DB.groups.find(function (x) { return normHead(x.name) === normHead(it.groupName); });
    if (!g) {
      g = { id: uid('g'), name: it.groupName, days: '', time: '', fee: it.fee || 0 };
      DB.groups.push(g);
    }
    DB.students.push({
      id: uid('s'), name: it.name, guardian: it.guardian, phone: it.phone, groupId: g.id,
      fee: it.fee || g.fee || 0, active: true, notes: it.notes || ''
    });
  });
  save();
  var n = plan.items.length;
  UI.imp = null;
  closeSheet();
  render();
  toast('اتضاف ' + studentsWord(n));
}

/* ---------- استيراد XLSX ---------- */
function u8ToStr(b) { return new TextDecoder('utf-8').decode(b); }

function decodeEnt(s) {
  return String(s).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, function (_, h) { return String.fromCharCode(parseInt(h, 16)); })
    .replace(/&#(\d+);/g, function (_, d) { return String.fromCharCode(parseInt(d, 10)); })
    .replace(/&amp;/g, '&');
}

function inflateRaw(bytes) {
  if (typeof DecompressionStream === 'undefined') return Promise.reject(new Error('unsupported'));
  var ds = new DecompressionStream('deflate-raw');
  var stream = new Blob([bytes]).stream().pipeThrough(ds);
  return new Response(stream).arrayBuffer().then(function (b) { return new Uint8Array(b); });
}

function unzip(buf) {
  var dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  var eocd = -1;
  for (var i = buf.length - 22; i >= 0 && i > buf.length - 66000; i--) {
    if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) return Promise.reject(new Error('bad zip'));
  var count = dv.getUint16(eocd + 10, true);
  var off = dv.getUint32(eocd + 16, true);
  var jobs = [];
  var p = off;
  for (var k = 0; k < count; k++) {
    if (dv.getUint32(p, true) !== 0x02014b50) break;
    var method = dv.getUint16(p + 10, true);
    var csize = dv.getUint32(p + 20, true);
    var nlen = dv.getUint16(p + 28, true);
    var elen = dv.getUint16(p + 30, true);
    var clen = dv.getUint16(p + 32, true);
    var lho = dv.getUint32(p + 42, true);
    var name = u8ToStr(buf.subarray(p + 46, p + 46 + nlen));
    jobs.push({ name: name, method: method, csize: csize, lho: lho });
    p += 46 + nlen + elen + clen;
  }
  var out = {};
  return jobs.reduce(function (chain, j) {
    return chain.then(function () {
      var lnlen = dv.getUint16(j.lho + 26, true);
      var lelen = dv.getUint16(j.lho + 28, true);
      var start = j.lho + 30 + lnlen + lelen;
      var raw = buf.subarray(start, start + j.csize);
      if (j.method === 0) { out[j.name] = raw; return; }
      return inflateRaw(raw).then(function (inf) { out[j.name] = inf; });
    });
  }, Promise.resolve()).then(function () { return out; });
}

function readShared(xml) {
  var out = [];
  var siRe = /<si>([\s\S]*?)<\/si>/g, m;
  while ((m = siRe.exec(xml))) {
    var t = '', tRe = /<t[^>]*>([\s\S]*?)<\/t>/g, mm;
    while ((mm = tRe.exec(m[1]))) t += decodeEnt(mm[1]);
    out.push(t);
  }
  return out;
}

function colIndex(ref) {
  var letters = String(ref).replace(/[^A-Z]/g, '');
  var n = 0;
  for (var i = 0; i < letters.length; i++) n = n * 26 + (letters.charCodeAt(i) - 64);
  return n - 1;
}

function readSheet(xml, shared) {
  var rows = [];
  var rowRe = /<row[^>]*>([\s\S]*?)<\/row>/g, rm;
  while ((rm = rowRe.exec(xml))) {
    var cells = [], cRe = /<c([^>]*)>([\s\S]*?)<\/c>|<c([^>]*)\/>/g, cm;
    while ((cm = cRe.exec(rm[1]))) {
      var attrs = cm[1] || cm[3] || '';
      var inner = cm[2] || '';
      var refM = attrs.match(/r="([A-Z]+\d+)"/);
      var idx = refM ? colIndex(refM[1]) : cells.length;
      var typeM = attrs.match(/t="([^"]+)"/);
      var type = typeM ? typeM[1] : 'n';
      var val = '';
      if (type === 'inlineStr') {
        var isM = inner.match(/<t[^>]*>([\s\S]*?)<\/t>/);
        val = isM ? decodeEnt(isM[1]) : '';
      } else {
        var vM = inner.match(/<v>([\s\S]*?)<\/v>/);
        val = vM ? vM[1] : '';
        if (type === 's') val = shared[Number(val)] || '';
        else val = decodeEnt(val);
      }
      cells[idx] = val;
    }
    var arr = [];
    for (var i = 0; i < cells.length; i++) arr.push(cells[i] == null ? '' : cells[i]);
    if (arr.some(function (x) { return String(x).trim() !== ''; })) rows.push(arr);
  }
  return rows;
}

function readXlsx(file) {
  return file.arrayBuffer().then(function (ab) {
    return unzip(new Uint8Array(ab));
  }).then(function (files) {
    var shared = files['xl/sharedStrings.xml'] ? readShared(u8ToStr(files['xl/sharedStrings.xml'])) : [];
    var sheets = Object.keys(files).filter(function (n) { return /^xl\/worksheets\/sheet\d+\.xml$/.test(n); }).sort();
    if (!sheets.length) throw new Error('no sheet');
    return readSheet(u8ToStr(files[sheets[0]]), shared);
  });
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
  if (download('نسخة-سنتر-برو-' + todayISO() + '.json', JSON.stringify(DB, null, 2), 'application/json')) {
    DB.meta.lastBackup = new Date().toISOString();
    save();
    toast('النسخة نزلت');
  }
}

function csvCell(v) {
  var s = String(v == null ? '' : v);
  return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function exportStudentsCSV() {
  var head = ['الاسم', 'ولي الأمر', 'الموبايل', 'المجموعة', 'الشهرية', 'ملاحظات'];
  var lines = [head.join(',')];
  DB.students.forEach(function (s) {
    /* نفس التقنيع اللي في الواجهة — تصدير رقم كامل أسوأ من عرضه */
    var ph = String(s.phone || '');
    try { if (typeof maskVal === 'function' && typeof exAllowed === 'function' && !exAllowed()) ph = maskVal(ph); } catch (e0) { }
    lines.push([s.name, s.guardian || '', ph, group(s.groupId).name, feeOf(s), s.notes || ''].map(csvCell).join(','));
  });
  if (download('طلبة-سنتر-برو-' + todayISO() + '.csv', '\uFEFF' + lines.join('\n'), 'text/csv;charset=utf-8')) {
    toast('ملف الطلبة نزل');
  }
}

/* ---------- طباعة ---------- */
function stmtPrintHTML(sid, m) {
  var s = student(sid);
  var at = monthAtt(sid, m);
  var pays = DB.payments.filter(function (p) { return p.studentId === sid && p.month === m; });
  var fee = feeOf(s), paid = monthPaid(sid, m), due = Math.max(0, fee - paid);
  var rows = at.map(function (a) {
    return '<tr><td>' + a.date + '</td><td>' + DAYS[new Date(a.date + 'T12:00:00').getDay()] + '</td><td>' + ST[a.status].label + '</td></tr>';
  }).join('');
  var prow = pays.map(function (p) {
    return '<tr><td>' + p.date + '</td><td>' + money(p.amount) + '</td><td>' + esc(p.method) + '</td></tr>';
  }).join('');
  return '<div class="rep"><div class="rep-head"><div><div class="rep-title">' + esc(DB.center.name) + '</div>' +
    '<div class="rep-sub">' + esc(DB.center.teacher || '') + (DB.center.phone ? ' · ' + esc(DB.center.phone) : '') + '</div></div>' +
    '<div class="rep-badge">كشف حساب ' + esc(monthLabel(m)) + '</div></div>' +
    '<div class="rep-line">الطالب: <b>' + esc(s.name) + '</b> · المجموعة: <b>' + esc(group(s.groupId).name) + '</b> · ولي الأمر: <b>' + esc(s.guardian || '—') + '</b> · تاريخ الكشف: <b>' + fullDate(todayISO()) + '</b></div>' +
    '<table class="rep-table"><thead><tr><th>التاريخ</th><th>اليوم</th><th>الحالة</th></tr></thead><tbody>' + (rows || '<tr><td colspan="3">مفيش حصص</td></tr>') + '</tbody></table>' +
    '<table class="rep-table"><thead><tr><th>تاريخ الدفع</th><th>المبلغ</th><th>الطريقة</th></tr></thead><tbody>' + (prow || '<tr><td colspan="3">مفيش دفعات</td></tr>') + '</tbody></table>' +
    '<div class="rep-foot">الشهرية: <b>' + money(fee) + '</b> · المدفوع: <b>' + money(paid) + '</b> · المتبقي: <b>' + money(due) + '</b></div>' +
    '<div class="rep-sign">توقيع: ..................................</div></div>';
}

function receiptPrintHTML(pid) {
  var p = DB.payments.find(function (x) { return x.id === pid; });
  if (!p) return '';
  var s = student(p.studentId);
  return '<div class="rep"><div class="rep-head"><div><div class="rep-title">' + esc(DB.center.name) + '</div>' +
    '<div class="rep-sub">' + esc(DB.center.teacher || '') + (DB.center.phone ? ' · ' + esc(DB.center.phone) : '') + '</div></div>' +
    '<div class="rep-badge">إيصال دفع ' + esc(p.no || '') + '</div></div>' +
    '<div class="rep-line">الطالب: <b>' + esc(s.name) + '</b> · عن شهر: <b>' + esc(monthLabel(p.month)) + '</b></div>' +
    '<div class="rep-foot">المبلغ: <b>' + money(p.amount) + '</b> · الطريقة: <b>' + esc(p.method) + '</b> · المتبقي: <b>' + money(dueOf(s, p.month)) + '</b> · التاريخ: <b>' + fullDate(p.date) + '</b></div>' +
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
      var wph = (DB.center && DB.center.phone) || '';
      var wlink = waLink(wph, weekText());
      if (!wlink) { toast('سجّل رقم المحل من «المزيد» الأول', true); break; }
      window.open(wlink, '_blank');
      toast('اتفتح واتساب — ابعت التقرير لنفسك');
      break;
    }
    case 'nav': UI.tab = el.dataset.tab; UI.student = null; render(); break;
    case 'back': UI.student = null; render(); break;
    case 'open-student': UI.student = id; UI.stmtMonth = ''; render(); break;
    case 'pick-date': UI.date = el.dataset.val || el.value; render(); break;
    case 'open-date': {
      var di = document.getElementById('att-day');
      if (!di) return;
      if (di.showPicker) { try { di.showPicker(); return; } catch (e) { } }
      di.click();
      break;
    }
    case 'pick-group': UI.group = el.value; render(); break;
    case 'pick-month': UI.month = el.dataset.val; render(); break;
    case 'view-group': UI.group = id; UI.tab = 'att'; render(); break;
    case 'mark': {
      var date = UI.date || todayISO();
      var ex = attOf(id, date);
      if (ex) ex.status = el.dataset.s;
      else DB.attendance.push({ id: uid('at'), studentId: id, date: date, status: el.dataset.s });
      save(); render();
      break;
    }
    case 'mark-all': {
      var d2 = UI.date || todayISO();
      groupStudents(el.dataset.g).forEach(function (s) {
        var ex2 = attOf(s.id, d2);
        if (ex2) { if (ex2.status === 'absent') ex2.status = 'present'; }
        else DB.attendance.push({ id: uid('at'), studentId: s.id, date: d2, status: 'present' });
      });
      save(); render(); toast('تم تسجيل الكل حاضر');
      break;
    }
    case 'new-student': studentSheet(); break;
    case 'edit-student': studentSheet(id); break;
    case 'save-student': {
      var name = ($('#sf-name').value || '').trim();
      if (!name) { toast('اكتب اسم الطالب', true); return; }
      var gid = $('#sf-group').value;
      var fee;
      if (String($('#sf-fee').value || '').trim() === '') fee = num(group(gid).fee);
      else {
        var feeR = numField($('#sf-fee'), 'الشهرية', { min: 0 });
        if (!feeR.ok) { toast(feeR.err, true); return; }
        fee = feeR.value;
      }
      var data = {
        name: name, guardian: ($('#sf-guardian').value || '').trim(), phone: ($('#sf-phone').value || '').trim(),
        groupId: gid, fee: fee, notes: ($('#sf-notes').value || '').trim(), active: true
      };
      var sid = $('#sf-id').value;
      if (!sid && !licCanAdd()) { toast(licBlockedMsg(), true); return; }
      if (sid) Object.assign(student(sid), data);
      else { var ns = Object.assign({ id: uid('s'), createdAt: new Date().toISOString() }, data); DB.students.push(ns); UI.student = ns.id; }
      save(); closeSheet(); render(); toast('تم الحفظ');
      break;
    }
    case 'del-student': {
      if (!confirm('حذف الطالب وكل حضوره ودفعاته؟')) return;
      DB.students = DB.students.filter(function (s) { return s.id !== id; });
      DB.attendance = DB.attendance.filter(function (x) { return x.studentId !== id; });
      DB.payments = DB.payments.filter(function (x) { return x.studentId !== id; });
      UI.student = null; save(); closeSheet(); render(); toast('اتحذف');
      break;
    }
    case 'pay': closeSheet(); paySheet(id); break;
    case 'save-pay': {
      var sid2 = $('#pay-id').value;
      var amtR = numField($('#pay-amount'), 'المبلغ', { min: 1 });
      if (!amtR.ok) { toast(amtR.err, true); return; }
      var amount = amtR.value;
      var mm = UI.month || monthOf(todayISO());
      var pay = {
        id: uid('pay'), studentId: sid2, month: mm, amount: amount,
        method: $('#pay-method').value, date: todayISO(),
        note: ($('#pay-note').value || '').trim(),
        no: 'P' + String(1001 + DB.payments.length)
      };
      DB.payments.push(pay);
      save(); closeSheet(); render();
      toast('اتسجل دفع ' + money(amount));
      receiptSheet(pay.id);
      break;
    }
    case 'receipt': receiptSheet(el.dataset.pid); break;
    case 'receipt-print': printHTML(receiptPrintHTML(el.dataset.pid)); break;
    case 'copy-receipt': copyText(($('#rc-text') || {}).value || '', 'نص الإيصال اتنسخ'); break;
    case 'wa': waSheet(id); break;
    case 'copy-wa': copyText(($('#wa-text') || {}).value || '', 'الرسالة اتنسخت'); break;
    case 'statement': UI.stmtMonth = UI.stmtMonth || monthOf(todayISO()); statementSheet(id); break;
    case 'stmt-month': UI.stmtMonth = el.dataset.val; statementSheet(UI.student); break;
    case 'stmt-wa': {
      var s3 = student(id);
      var msg = statementText(s3, UI.stmtMonth || monthOf(todayISO()));
      var link = waLink(s3.phone, msg);
      if (link) window.open(link, '_blank');
      else copyText(msg, 'مفيش رقم — الكشف اتنسخ');
      break;
    }
    case 'stmt-print': printHTML(stmtPrintHTML(id, UI.stmtMonth || monthOf(todayISO()))); break;
    case 'report-group': reportSheet(id); break;
    case 'report-all': reportSheet(''); break;
    case 'report-print': printHTML(reportHTML(el.dataset.g || '', UI.month || monthOf(todayISO()))); break;
    case 'new-group': groupSheet(); break;
    case 'edit-group': groupSheet(id); break;
    case 'save-group': {
      var gname = ($('#gf-name').value || '').trim();
      if (!gname) { toast('اكتب اسم المجموعة', true); return; }
      var gFeeR = numField($('#gf-fee'), 'الشهرية', { min: 0, def: 0 });
      if (!gFeeR.ok) { toast(gFeeR.err, true); return; }
      var gdata = { name: gname, days: ($('#gf-days').value || '').trim(), time: ($('#gf-time').value || '').trim(), fee: gFeeR.value };
      var ggid = $('#gf-id').value;
      if (ggid) Object.assign(group(ggid), gdata);
      else DB.groups.push(Object.assign({ id: uid('g') }, gdata));
      save(); closeSheet(); render(); toast('تم الحفظ');
      break;
    }
    case 'del-group': {
      if (!confirm('حذف المجموعة؟ الطلبة هيفضلوا في السنتر بشهريتهم الحالية بدون مجموعة.')) return;
      DB.students.forEach(function (s) { if (s.groupId === id) { if (!s.fee) s.fee = num(group(id).fee); s.groupId = ''; } });
      DB.groups = DB.groups.filter(function (g) { return g.id !== id; });
      if (UI.group === id) UI.group = DB.groups[0] ? DB.groups[0].id : '';
      save(); closeSheet(); render(); toast('اتحذفت');
      break;
    }
    case 'edit-center': {
      var c = DB.center;
      openSheet(sheetHead('بيانات السنتر') +
        '<div class="field"><label>اسم السنتر</label><input id="cf-name" value="' + esc(c.name || '') + '"></div>' +
        '<div class="field"><label>اسم المدرس</label><input id="cf-teacher" value="' + esc(c.teacher || '') + '"></div>' +
        '<div class="field"><label>الموبايل</label><input id="cf-phone" inputmode="tel" value="' + esc(c.phone || '') + '"></div>' +
        '<div class="field"><label>العنوان</label><input id="cf-address" value="' + esc(c.address || '') + '"></div>' +
        '<div class="btn-row"><button class="btn primary block" data-a="save-center" type="button">حفظ</button></div>');
      break;
    }
    case 'save-center': {
      var cname = ($('#cf-name').value || '').trim();
      if (!cname) { toast('اكتب اسم السنتر', true); return; }
      DB.center = {
        name: cname, teacher: ($('#cf-teacher').value || '').trim(),
        phone: ($('#cf-phone').value || '').trim(), address: ($('#cf-address').value || '').trim()
      };
      save(); closeSheet(); render(); toast('اتحفظ');
      break;
    }
    case 'import-students': $('#csv-file').click(); break;
    case 'camp-due-wa': campDueOpen(id); break;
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
    case 'export-csv': exportStudentsCSV(); break;
    case 'import': $('#import-file').click(); break;
    case 'clear-demo': case 'wipe': {
      if (!confirm(a === 'clear-demo' ? 'هتمسح البيانات التجريبية وتبدأ بسنترك. متأكد؟' : 'هتمسح كل البيانات نهائي. متأكد؟')) return;
      DB = {
        v: 2, demo: false, center: { name: '', teacher: '', phone: '', address: '' },
        groups: [], students: [], attendance: [], payments: [], meta: DB.meta
      };
      save(); render(); setupSheet();
      break;
    }
    case 'setup-save': {
      DB.center = {
        name: ($('#su-name').value || '').trim(), teacher: ($('#su-teacher').value || '').trim(),
        phone: ($('#su-phone').value || '').trim(), address: ($('#su-address').value || '').trim()
      };
      var gn = ($('#su-group').value || '').trim();
      if (gn) {
        var gfR = numField($('#su-fee'), 'شهريتها', { min: 0, def: 0 });
        if (!gfR.ok) { toast(gfR.err, true); return; }
        var ng = { id: uid('g'), name: gn, days: '', time: '', fee: gfR.value };
        DB.groups.push(ng);
        UI.group = ng.id;
      }
      save(); closeSheet(); render(); toast('السنتر اتظبط');
      break;
    }
    /* --- القفل --- */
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
        var salt = randCode(8);
        return hashText(n1 + '|' + salt).then(function (h2) {
          DB.meta.pin = { salt: salt, hash: h2 };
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
  if (a === 'pick-date') { UI.date = el.value; render(); }
  else if (a === 'pick-group') { UI.group = el.value; render(); }
  else if (a === 'csv-file') {
    var f = el.files && el.files[0];
    if (!f) return;
    var isZip = /\.xlsx$/i.test(f.name);
    if (isZip) {
      readXlsx(f).then(function (rows) {
        var recs = rowsToRecords(rows);
        if (!recs.length) { toast('مفيش أسماء واضحة في الملف', true); return; }
        importSheet(recs);
      }).catch(function (err) {
        toast('مش قادر يقرا ملف إكسل ده — احفظه CSV وجرب', true);
      });
    } else {
      var r = new FileReader();
      r.onload = function () {
        var recs = rowsToRecords(parseCSV(String(r.result)));
        if (!recs.length) { toast('مفيش أسماء واضحة في الملف', true); return; }
        importSheet(recs);
      };
      r.readAsText(f, 'utf-8');
    }
    el.value = '';
  }
  else if (a === 'restore-file') {
    var sf = el.files && el.files[0];
    if (!sf) return;
    var sr = new FileReader();
    sr.onload = function () {
      try {
        var sdb = JSON.parse(String(sr.result));
        if (!sdb || !Array.isArray(sdb.students)) throw new Error('bad');
        if (!confirm('هيتم استرجاع النسخة دي مكان البيانات الحالية. نكمل؟')) return;
        DB = sdb;
        DB.groups = DB.groups || []; DB.attendance = DB.attendance || []; DB.payments = DB.payments || [];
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
        if (!db || !Array.isArray(db.students)) throw new Error('bad');
        if (!confirm('الاستيراد هيستبدل البيانات الحالية. نكمل؟')) return;
        DB = db;
        DB.groups = DB.groups || []; DB.attendance = DB.attendance || []; DB.payments = DB.payments || [];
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

function demoBar() {
  if (document.getElementById('__demo')) return;
  var bar = document.createElement('div');
  bar.id = '__demo';
  bar.style.cssText = 'position:relative;z-index:99999;background:#fef3c7;color:#78350f;border-bottom:2px solid #f59e0b;'
    + 'padding:8px 10px;font:700 13px/1.6 system-ui,Tahoma,Arial,sans-serif;text-align:center;direction:rtl';
  bar.innerHTML = 'وضع ديمو — البيانات وهمية وبتتصفّر كل مرة تفتح الصفحة'
    + ' · <a href="/" style="color:#92400e;text-decoration:underline">افتح نسختك</a>';
  document.body.insertBefore(bar, document.body.firstChild);
}

function boot() {
  try { DEMO_MODE = /(?:^|[?&])demo=1(?:&|$)/.test(location.search); } catch (e) { DEMO_MODE = false; }
  if (DEMO_MODE) { seed(); demoBar(); }
  else if (!load()) seed();
  migrate();
  UI.date = todayISO();
  UI.month = monthOf(todayISO());
  UI.group = DB.groups[0] ? DB.groups[0].id : '';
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
