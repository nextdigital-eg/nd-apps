/* ================== تصدير: Excel (xlsx) · PDF · CSV ==================
   مفيش أي مكتبة خارجية — الكود ده بيكتب ملف xlsx حقيقي (zip + XML) وPDF حقيقي
   (صفحة صورة JPEG). الاتنين بيتفتحوا في إكسل/جوجل شيتس وأي قارئ PDF. */

/* ---------- CRC32 + ZIP (بدون ضغط) ---------- */
var CRC_TABLE = (function () {
  var t = new Uint32Array(256);
  for (var n = 0; n < 256; n++) {
    var c = n;
    for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    t[n] = c >>> 0;
  }
  return t;
})();
function crc32(bytes) {
  var c = 0xFFFFFFFF;
  for (var i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}
function strBytes(s) {
  var out = new Uint8Array(s.length);
  for (var i = 0; i < s.length; i++) out[i] = s.charCodeAt(i) & 0xFF;
  return out;
}
function utf8Bytes(s) {
  if (window.TextEncoder) return new TextEncoder().encode(s);
  return strBytes(unescape(encodeURIComponent(s)));
}
function zipStore(files) {
  /* files: [{name, data:Uint8Array}] */
  var chunks = [], central = [], offset = 0;
  var d = new Date(), dosTime = ((d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() / 2)) & 0xFFFF;
  var dosDate = (((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate()) & 0xFFFF;
  files.forEach(function (f) {
    var nameB = utf8Bytes(f.name), data = f.data, crc = crc32(data);
    var lh = new Uint8Array(30 + nameB.length);
    var dv = new DataView(lh.buffer);
    dv.setUint32(0, 0x04034b50, true); dv.setUint16(4, 20, true); dv.setUint16(6, 0x0800, true);
    dv.setUint16(8, 0, true); dv.setUint16(10, dosTime, true); dv.setUint16(12, dosDate, true);
    dv.setUint32(14, crc, true); dv.setUint32(18, data.length, true); dv.setUint32(22, data.length, true);
    dv.setUint16(26, nameB.length, true); dv.setUint16(28, 0, true);
    lh.set(nameB, 30);
    chunks.push(lh, data);
    var cd = new Uint8Array(46 + nameB.length), dv2 = new DataView(cd.buffer);
    dv2.setUint32(0, 0x02014b50, true); dv2.setUint16(4, 20, true); dv2.setUint16(6, 20, true);
    dv2.setUint16(8, 0x0800, true); dv2.setUint16(10, 0, true);
    dv2.setUint16(12, dosTime, true); dv2.setUint16(14, dosDate, true);
    dv2.setUint32(16, crc, true); dv2.setUint32(20, data.length, true); dv2.setUint32(24, data.length, true);
    dv2.setUint16(28, nameB.length, true); dv2.setUint16(30, 0, true); dv2.setUint16(32, 0, true);
    dv2.setUint16(34, 0, true); dv2.setUint16(36, 0, true); dv2.setUint32(38, 0, true);
    dv2.setUint32(42, offset, true);
    cd.set(nameB, 46);
    central.push(cd);
    offset += lh.length + data.length;
  });
  var cdSize = central.reduce(function (s, c) { return s + c.length; }, 0);
  var eocd = new Uint8Array(22), dv3 = new DataView(eocd.buffer);
  dv3.setUint32(0, 0x06054b50, true); dv3.setUint16(4, 0, true); dv3.setUint16(6, 0, true);
  dv3.setUint16(8, files.length, true); dv3.setUint16(10, files.length, true);
  dv3.setUint32(12, cdSize, true); dv3.setUint32(16, offset, true); dv3.setUint16(20, 0, true);
  var all = chunks.concat(central, [eocd]);
  var total = all.reduce(function (s, c) { return s + c.length; }, 0);
  var out = new Uint8Array(total), pos = 0;
  all.forEach(function (c) { out.set(c, pos); pos += c.length; });
  return out;
}

/* ---------- XLSX ---------- */
function xmlEsc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c];
  }).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
}
function colName(i) {
  var s = '';
  i = i + 1;
  while (i > 0) { var m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); }
  return s;
}
function sheetXml(rows, opts) {
  opts = opts || {};
  var out = ['<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
    '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'];
  if (opts.rtl !== false) out.push('<sheetViews><sheetView rightToLeft="1" workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>');
  out.push('<sheetData>');
  rows.forEach(function (row, ri) {
    out.push('<row r="' + (ri + 1) + '">');
    row.forEach(function (cell, ci) {
      var ref = colName(ci) + (ri + 1);
      var style = ri === 0 ? ' s="1"' : '';
      if (cell == null || cell === '') { out.push('<c r="' + ref + '"' + style + '/>'); return; }
      if (typeof cell === 'number' && isFinite(cell)) out.push('<c r="' + ref + '"' + style + '><v>' + cell + '</v></c>');
      else out.push('<c r="' + ref + '" t="inlineStr"' + style + '><is><t xml:space="preserve">' + xmlEsc(cell) + '</t></is></c>');
    });
    out.push('</row>');
  });
  out.push('</sheetData></worksheet>');
  return out.join('');
}
function safeSheetName(n) {
  var s = String(n || 'Sheet').replace(/[\[\]\*\?\/\\:]/g, ' ').trim().slice(0, 31);
  return s || 'Sheet';
}
function xlsxBytes(sheets) {
  var names = [], seen = {};
  sheets.forEach(function (s) {
    var n = safeSheetName(s.name), base = n, i = 2;
    while (seen[n]) { n = base.slice(0, 28) + ' ' + i; i++; }
    seen[n] = 1;
    names.push({ name: n, rows: s.rows });
  });
  var files = [];
  var ct = ['<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">',
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>',
    '<Default Extension="xml" ContentType="application/xml"/>',
    '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>',
    '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'];
  names.forEach(function (s, i) {
    ct.push('<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>');
  });
  ct.push('</Types>');
  files.push({ name: '[Content_Types].xml', data: utf8Bytes(ct.join('')) });
  files.push({
    name: '_rels/.rels', data: utf8Bytes('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
      '</Relationships>')
  });
  var wb = ['<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
    '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>'];
  names.forEach(function (s, i) { wb.push('<sheet name="' + xmlEsc(s.name) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>'); });
  wb.push('</sheets></workbook>');
  files.push({ name: 'xl/workbook.xml', data: utf8Bytes(wb.join('')) });
  var rels = ['<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'];
  names.forEach(function (s, i) { rels.push('<Relationship Id="rId' + (i + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>'); });
  rels.push('<Relationship Id="rId' + (names.length + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>');
  rels.push('</Relationships>');
  files.push({ name: 'xl/_rels/workbook.xml.rels', data: utf8Bytes(rels.join('')) });
  files.push({
    name: 'xl/styles.xml', data: utf8Bytes('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      '<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts>' +
      '<fills count="1"><fill><patternFill patternType="none"/></fill></fills>' +
      '<borders count="1"><border/></borders>' +
      '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
      '<cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs>' +
      '</styleSheet>')
  });
  names.forEach(function (s, i) {
    files.push({ name: 'xl/worksheets/sheet' + (i + 1) + '.xml', data: utf8Bytes(sheetXml(s.rows)) });
  });
  return zipStore(files);
}

/* ---------- بناء الشيتات من البيانات ---------- */
function modSheet(m) {
  var head = mfields(m).map(function (f) { return f.label; });
  var rows = [head];
  mrecs(m.k).forEach(function (r) {
    rows.push(mfields(m).map(function (f) {
      var v = r[f.k];
      if (f.type === 'ref') return refLabel(f, v) || '';
      if (f.type === 'status') { var s = statusOf(m, r); return s ? s.label : ''; }
      if (f.money || f.type === 'num') return v == null || v === '' ? '' : num(v);
      if (f.type === 'date' || f.type === 'time') return v ? String(v) : '';
      return v == null ? '' : String(v);
    }));
  });
  return { name: m.label || m.one, rows: rows };
}
function exportSheets() {
  if (typeof exAllowed === "function" && !exAllowed()) return exBlocked();
  var out = [];
  var s = DB.settings || {};
  var _demoMark = (typeof DEMO !== 'undefined' && DEMO) ? [['⚠️ بيانات تجريبية — مش بيانات محل حقيقي'], []] : [];
  out.push({
    name: 'الملخص', rows: _demoMark.concat([
      ['تطبيق', D().name],
      ['المحل', s.name || ''],
      ['الموبايل', s.phone || ''],
      ['العنوان', s.address || ''],
      ['تاريخ التصدير', todayISO()],
      [],
      ['القسم', 'العدد'],
    ].concat(MODS().map(function (m) { return [m.label, mrecs(m.k).length]; }))
      .concat([
        ['دفعات', DB.payments.length],
        ['مبيعات', DB.sales.length],
        ['حضور', DB.att.length],
        ['ورديات', (DB.shifts || []).length],
        [],
        ['إجمالي المستحق', debtTotal()],
        ['قيمة المخزون', hasStock() ? stockValue() : 0]
      ]))
  });
  MODS().forEach(function (m) { out.push(modSheet(m)); });
  if (DB.payments.length) {
    out.push({
      name: 'الدفعات', rows: [['التاريخ', 'العميل', 'المبلغ', 'ملاحظة']].concat(DB.payments.map(function (p) {
        return [p.date || '', recTitle(rec(p.recId)), num(p.amount), p.note || ''];
      }))
    });
  }
  if (DB.sales.length) {
    out.push({
      name: 'المبيعات', rows: [['التاريخ', 'الصنف', 'الكمية', 'السعر', 'الإجمالي', 'الدفع']].concat(DB.sales.map(function (x) {
        return [x.date || '', x.recName || '', num(x.qty), num(x.price), num(x.total), x.pay === 'credit' ? 'آجل' : 'كاش'];
      }))
    });
  }
  if (DB.att.length) {
    out.push({ name: 'الحضور', rows: [['التاريخ', 'الاسم']].concat(DB.att.map(function (a) { return [a.date || '', recTitle(rec(a.recId))]; })) });
  }
  if ((DB.shifts || []).length) {
    out.push({
      name: 'الورديات', rows: [['التاريخ', 'البداية', 'نقدية البداية', 'كاش مبيعات', 'تحصيل', 'المتوقع', 'المعدود', 'الفرق']].concat(DB.shifts.map(function (x) {
        return [x.date || '', isoHM(x.at || ''), num(x.opening), num(x.cashSales), num(x.payments), num(x.expected), num(x.counted), num(x.diff)];
      }))
    });
  }
  if (DB.customers && DB.customers.length) {
    out.push({
      name: 'العملاء', rows: [['الاسم', 'الموبايل', 'آخر زيارة', 'المستحق']].concat(DB.customers.map(function (c) {
        return [c.name || '', c.phone || '', c.last || '', num(c.due)];
      }))
    });
  }
  return out;
}
function exportXLSX() {
  if (typeof exAllowed === "function" && !exAllowed()) return exBlocked();
  try {
    var bytes = xlsxBytes(exportSheets());
    /* اسم الملف لاتيني: الأسماء العربية في خاصية download بتتشال في بعض المتصفحات فينزل الملف بلا امتداد */
    var ok = download(((typeof DEMO !== 'undefined' && DEMO) ? 'demo-data-' : 'data-') + D().slug + '-' + todayISO() + '.xlsx',
      new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
    if (ok) toast('ملف إكسل نزل — افتحه بإكسل أو جوجل شيتس');
    return ok;
  } catch (e) {
    toast('التصدير فشل: ' + (e && e.message ? e.message : 'خطأ'), true);
    return false;
  }
}

/* ---------- PDF: نرسم التقرير على كانفس (بيعمل تشكيل عربي صح) وبعدين نحطه في PDF ---------- */
function jpegFromCanvas(canvas, quality) {
  var url = canvas.toDataURL('image/jpeg', quality || 0.86);
  var b64 = url.split(',')[1];
  var bin = atob(b64);
  var out = new Uint8Array(bin.length);
  for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function pdfFromJpegs(pages, wPt, hPt) {
  /* pages: [{jpg:Uint8Array, w, h}] */
  var objs = [], offsets = [];
  function add(str) { objs.push(str); }
  var pageIds = [], contentIds = [], imgIds = [];
  var n = pages.length;
  var first = 3;
  for (var i = 0; i < n; i++) {
    pageIds.push(first + i * 3);
    contentIds.push(first + i * 3 + 1);
    imgIds.push(first + i * 3 + 2);
  }
  add('<</Type/Catalog/Pages 2 0 R>>');
  add('<</Type/Pages/Kids[' + pageIds.map(function (id) { return id + ' 0 R'; }).join(' ') + ']/Count ' + n + '>>');
  pages.forEach(function (p, i) {
    add('<</Type/Page/Parent 2 0 R/MediaBox[0 0 ' + wPt + ' ' + hPt + ']/Resources<</XObject<</Im0 ' + imgIds[i] + ' 0 R>>>>/Contents ' + contentIds[i] + ' 0 R>>');
    var content = 'q ' + wPt + ' 0 0 ' + hPt + ' 0 0 cm /Im0 Do Q';
    add('<</Length ' + content.length + '>>stream\n' + content + '\nendstream');
    add({ img: p });
  });
  var chunks = [], total = 0;
  function push(s) { var b = strBytes(s); chunks.push(b); total += b.length; }
  push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
  for (var i = 0; i < objs.length; i++) {
    offsets[i] = total;
    var o = objs[i];
    push((i + 1) + ' 0 obj\n');
    if (typeof o === 'string') { push(o + '\nendobj\n'); }
    else {
      var jpg = o.img.jpg;
      push('<</Type/XObject/Subtype/Image/Width ' + o.img.w + '/Height ' + o.img.h + '/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ' + jpg.length + '>>stream\n');
      chunks.push(jpg); total += jpg.length;
      push('\nendstream\nendobj\n');
    }
  }
  var xref = total;
  var x = 'xref\n0 ' + (objs.length + 1) + '\n0000000000 65535 f \n';
  for (var k = 0; k < objs.length; k++) x += ('0000000000' + offsets[k]).slice(-10) + ' 00000 n \n';
  push(x);
  push('trailer\n<</Size ' + (objs.length + 1) + '/Root 1 0 R>>\nstartxref\n' + xref + '\n%%EOF\n');
  var out = new Uint8Array(total), pos = 0;
  chunks.forEach(function (c) { out.set(c, pos); pos += c.length; });
  return out;
}
/* رسم صفحة تقرير */
function reportPages() {
  var W = 1240, H = 1754, M = 80;
  var pages = [];
  var canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  var ctx = canvas.getContext('2d');
  var y = 0;
  function font(size, bold) { ctx.font = (bold ? 'bold ' : '') + size + 'px "Noto Sans Arabic","Segoe UI",Tahoma,Arial,sans-serif'; }
  function line(text, size, bold, gap) {
    font(size || 30, bold);
    ctx.fillStyle = bold ? '#0f172a' : '#334155';
    ctx.fillText(text, W - M, y);
    y += gap || (size || 30) + 16;
  }
  function kv(k, v) {
    font(28, false); ctx.fillStyle = '#334155'; ctx.fillText(k, W - M, y);
    font(28, true); ctx.fillStyle = '#0f172a'; ctx.textAlign = 'left'; ctx.fillText(v, M, y); ctx.textAlign = 'right';
    y += 44;
    ctx.strokeStyle = '#e4ebee'; ctx.beginPath(); ctx.moveTo(M, y - 14); ctx.lineTo(W - M, y - 14); ctx.stroke();
  }
  function newPage() {
    ctx = canvas.getContext('2d');
    ctx.direction = 'rtl'; ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
    y = M + 40;
  }
  function flush() {
    ctx.direction = 'rtl'; ctx.textAlign = 'right';
    font(20); ctx.fillStyle = '#94a3b8';
    ctx.fillText(D().name + ' · البيانات على جهازك · ' + fullDate(todayISO()), W - M, H - 60);
    pages.push({ jpg: jpegFromCanvas(canvas, 0.86), w: W, h: H });
    canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H;
    newPage();
  }
  newPage();
  var s = DB.settings || {};
  line(s.name || D().name, 46, true, 60);
  line('تقرير ' + monthLabel(UI.month || monthOf(todayISO())), 30, false, 50);
  y += 10;
  var m = UI.month || monthOf(todayISO()), ms = monthStats(m);
  if (hasSales()) {
    kv('المبيعات', money(ms.sales));
    kv('عدد الفواتير', arNum(ms.salesCount));
    kv('الربح التقديري', money(ms.profit));
  }
  if (hasPay()) {
    kv('المحصّل', money(ms.collected));
    kv('عدد الدفعات', arNum(ms.payCount));
  }
  kv('إجمالي المستحق على العملاء', money(ms.debt));
  if (hasStock()) {
    kv('قيمة المخزون (شراء)', money(stockValue()));
    kv('أصناف ناقصة', arNum(lowList().length));
    kv('قرب تنتهي', arNum(nearExpList().length));
  }
  var w = weekStats();
  y += 24; line('الأسبوع الحالي', 30, true, 50);
  kv('من ' + fullDate(w.start) + ' إلى ' + fullDate(w.end), money(w.sales) + (hasPay() ? ' · تحصيل ' + money(w.collected) : ''));
  kv('عدد العمليات', arNum(w.ops));
  kv('جداد الأسبوع', arNum(w.newCount) + ' ' + (D().record.one || ''));
  if (w.top.length) {
    y += 24; line('أكتر ٣ مبيعات', 30, true, 50);
    w.top.forEach(function (t) { kv(t.name, arNum(t.qty)); });
  }
  /* الورديات */
  var sh = (DB.shifts || []).filter(function (x) { return monthOf(x.date) === m && x.closed; });
  if (sh.length) {
    y += 24; line('الورديات', 30, true, 50);
    if (y > H - 260) flush();
    sh.slice(-12).forEach(function (x) {
      kv(fullDate(x.date) + ' — متوقع ' + money(x.expected), 'معدود ' + money(x.counted) + ' · فرق ' + (num(x.diff) === 0 ? 'مطابق' : money(x.diff)));
    });
  }
  /* آخر العملاء عليهم مستحق */
  var due = recs().map(function (r) { return { r: r, t: totals(r) }; }).filter(function (x) { return x.t.due > 0; })
    .sort(function (a, b) { return b.t.due - a.t.due; }).slice(0, 15);
  if (due.length) {
    if (y > H - 300) flush();
    y += 24; line('عليهم مستحق', 30, true, 50);
    due.forEach(function (x) { kv(recTitle(x.r), money(x.t.due)); });
  }
  flush();
  return pages;
}
function exportPDF() {
  if (typeof exAllowed === "function" && !exAllowed()) return exBlocked();
  try {
    if (document.fonts && document.fonts.ready) { /* ننتظر الخطوط لو مش جاهزة */ }
    var pages = reportPages();
    var bytes = pdfFromJpegs(pages, 595, 842);
    var ok = download('تقرير-' + D().slug + '-' + todayISO() + '.pdf', new Blob([bytes], { type: 'application/pdf' }));
    if (ok) toast('ملف التقرير نزل (' + arNum(pages.length) + ' صفحة)');
    return ok;
  } catch (e) {
    toast('تصدير التقرير فشل: ' + (e && e.message ? e.message : 'خطأ'), true);
    return false;
  }
}

/* ---------- CSV ---------- */
/* تعقيم CSV: أي خانة تبدأ بـ = + @ أو tab/CR بتتسبق بعلامة اقتباس عشان Excel
   ما ينفّذهاش كمعادلة. الأرقام السالبة (-5) بتفضل رقم عادي. */
function csvCell(x) {
  var s = String(x == null ? '' : x);
  if (/^[=+@\t\r]/.test(s) || /^-(?!\d)/.test(s)) s = "'" + s;
  return '"' + s.replace(/"/g, '""') + '"';
}
function csvText(rows) {
  return '\ufeff' + rows.map(function (row) {
    return row.map(csvCell).join(',');
  }).join('\r\n');
}
function exportCSV() {
  if (typeof exAllowed === "function" && !exAllowed()) return exBlocked();
  var m = MODS()[0];
  var rows = (typeof DEMO !== 'undefined' && DEMO) ? [['بيانات تجريبية — مش بيانات محل حقيقي'], []] : [];
  rows.push(mfields(m).map(function (f) { return f.label; }));
  mrecs(m.k).forEach(function (r) {
    rows.push(mfields(m).map(function (f) {
      if (f.type === 'ref') return refLabel(f, r[f.k]) || '';
      if (f.type === 'status') { var s = statusOf(m, r); return s ? s.label : ''; }
      return r[f.k] == null ? '' : String(r[f.k]);
    }));
  });
  return download('csv-' + D().slug + '-' + todayISO() + '.csv', csvText(rows), 'text/csv;charset=utf-8');
}
