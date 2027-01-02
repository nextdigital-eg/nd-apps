/* ============================================================
   reorder.js — قايمة إعادة الطلب
   الأصناف اللي وصلت للحد الأدنى (أو أقل) بكمية مقترحة للطلب،
   وجاهزة تتبعت للمورد على واتساب بضغطة.
   ============================================================ */

function reorderStockMod() {
  var st = D().stock || {}, rec = D().record || {};
  var ms = (typeof MODS === 'function' ? MODS() : []) || [];
  for (var i = 0; i < ms.length; i++) if (ms[i].k === st.mod || ms[i].k === rec.key) return ms[i];
  /* في تطبيقات الأصناف هي السجل الأساسي مش موديول — نقراه من السجل نفسه */
  if (rec.key) return { k: rec.key, label: rec.label || 'الأصناف', one: rec.one || 'صنف', title: rec.title || 'name', price: st.price || 'price', cost: st.cost || 'cost' };
  return ms[0] || null;
}

function reorderRows() {
  var m = reorderStockMod(), st = D().stock || {}, out = [];
  if (!m || !st.enabled) return out;
  var qk = st.qty || 'qty', mk = st.min || 'min';
  (mrecs(m.k) || []).forEach(function (r) {
    var q = num(r[qk]), mn = num(r[mk]);
    if (!mn || q > mn) return;
    out.push({
      id: r.id,
      name: String(r[titleKey()] || r.name || 'صنف'),
      qty: q, min: mn,
      need: Math.max(1, Math.ceil(mn * 2 - q))
    });
  });
  out.sort(function (a, b) { return (a.qty / a.min) - (b.qty / b.min); });
  /* مفيش صنف وصل الحد الأدنى؟ نعرض أقرب ٦ أصناف للحد — اقتراح استباقي واضح إنه مش حد أدنى */
  if (!out.length) {
    var all = (mrecs(m.k) || []).map(function (r) {
      var q = num(r[qk]), mn = num(r[mk]);
      if (!mn) return null;
      return {
        id: r.id, name: String(r[titleKey()] || r.name || 'صنف'),
        qty: q, min: mn, need: Math.max(1, Math.ceil(mn * 2 - q)), near: true
      };
    }).filter(Boolean).sort(function (a, b) { return (a.qty / a.min) - (b.qty / b.min); });
    out = all.slice(0, 6);
  }
  return out;
}

function reorderText(rows) {
  rows = rows || reorderRows();
  var t = 'قايمة إعادة طلب — ' + (DB.settings && DB.settings.name ? DB.settings.name : D().name) + '\n';
  t += 'التاريخ: ' + fullDate(todayISO()) + '\n';
  rows.forEach(function (r, i) {
    t += (i + 1) + ') ' + r.name + ' — متاح ' + arNum(r.qty) + ' / حد ' + arNum(r.min) + ' → اطلب ' + arNum(r.need) + '\n';
  });
  t += '\nمن ' + (DB.settings && DB.settings.name ? DB.settings.name : D().name);
  return t;
}

function reorderSheet() {
  var rows = reorderRows();
  var near = rows.length > 0 && rows[0].near;
  var h = sheetHead('قايمة إعادة الطلب');
  if (near) h += '<div class="card"><div class="tiny muted">مفيش صنف وصل الحد الأدنى — دي أقرب ' + arNum(rows.length) + ' أصناف للحد، تقدر تطلبها استباقي.</div></div>';
  if (!rows.length) {
    openSheet(h + '<div class="card"><div class="tiny muted">مفيش أصناف وصلت للحد الأدنى. المخزون كله فوق الحد.</div></div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">تمام</button></div>');
    return;
  }
  var wa = 'https://wa.me/?text=' + encodeURIComponent(reorderText(rows));
  h += '<div class="card tight">' + rows.map(function (r) {
    return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.name) + '</div>' +
      '<div class="l-sub">متاح ' + arNum(r.qty) + ' · الحد ' + arNum(r.min) + '</div></div>' +
      '<span class="st ' + (r.qty === 0 ? 'noshow' : 'hold') + '">اطلب ' + arNum(r.need) + '</span></div>';
  }).join('') + '</div>' +
    '<div class="hintline mt8">الكمية المقترحة = ضعف الحد الأدنى ناقص المتاح. عدّلها قبل ما تطلب لو محتاج.</div>' +
    '<div class="btn-row mt12"><a class="btn ok block" href="' + wa + '" target="_blank" rel="noopener">ابعت القايمة للمورد على واتساب</a></div>' +
    '<div class="btn-row"><button class="btn block" data-a="reorder-print" type="button">طباعة القايمة</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">تمام</button></div>';
  openSheet(h);
}

function reorderPrint() {
  var rows = reorderRows();
  if (!rows.length) { toast('مفيش أصناف محتاجة طلب'); return; }
  var w = window.open('', '_blank');
  if (!w) { toast('المتصفح منع فتح نافذة الطباعة', true); return; }
  var h = '<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>قايمة إعادة الطلب</title>' +
    '<style>body{font-family:system-ui,Tahoma,sans-serif;padding:18px;color:#111}h1{font-size:20px;margin:0 0 4px}p{margin:0 0 14px;color:#555;font-size:13px}' +
    'table{width:100%;border-collapse:collapse;font-size:14px}th,td{border:1px solid #ccc;padding:8px;text-align:right}th{background:#f2f2f2}</style></head><body>' +
    '<h1>قايمة إعادة الطلب</h1><p>' + esc(DB.settings && DB.settings.name ? DB.settings.name : D().name) + ' · ' + fullDate(todayISO()) + '</p>' +
    '<table><tr><th>الصنف</th><th>المتاح</th><th>الحد الأدنى</th><th>الكمية المطلوبة</th></tr>' +
    rows.map(function (r) {
      return '<tr><td>' + esc(r.name) + '</td><td>' + arNum(r.qty) + '</td><td>' + arNum(r.min) + '</td><td>' + arNum(r.need) + '</td></tr>';
    }).join('') + '</table></body></html>';
  w.document.write(h);
  w.document.close();
  w.focus();
  setTimeout(function () { try { w.print(); } catch (e) { } }, 300);
}
