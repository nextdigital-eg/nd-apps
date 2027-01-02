/* صياغة الفرق بالأيام: ماضي «قبل» ومستقبل «بعد» — عشان مفيش «قبل -1 يوم» */
function sxAgo(d) {
  d = Number(d) || 0;
  if (d > 0) return ['قبل', sxA(d), 'يوم'].join(' ');
  if (d === 0) return 'النهاردة';
  return ['بعد', sxA(-d), 'يوم'].join(' ');
}
/* ============================================================
   sx.js — تقارير فاتورة برو (محسوبة من حالات ومواعيد وموديولات التطبيق)
   ============================================================ */

var SX = { days: 30 };
var SX_CONF = {
  enabled: true,
  screens: ["cases", "topcases", "reg_invoices", "pipe_invoices", "monthly", "aging", "attown", "cust_invoices", "reg_customers", "pay"],
  src: [],
  terms: {
  "cases": "الفواتير وقيمتها",
  "topcases": "أعلى الفواتير",
  "reg_invoices": "سجل الفواتير",
  "pipe_invoices": "مسار الفواتير",
  "monthly": "حركة آخر ٦ شهور",
  "aging": "فواتير قديمة",
  "attown": "المدفوع والمتأخر",
  "cust_invoices": "أعلى العملاء",
  "reg_customers": "سجل العملاء",
  "pay": "التحصيل والمتبقي",
  "title": "تقارير"
},
  features: [
  "عدد السجلات وقيمتها ومتوسطها — الفواتير وقيمتها",
  "أعلى ٨ سجلات قيمة — أعلى الفواتير",
  "كل الفواتير وحالاتها — سجل الفواتير",
  "مسار الفواتير: مدفوعة وجزئية وغير مدفوعة — مسار الفواتير",
  "حركة آخر ٦ شهور",
  "سجلات قديمة محتاجة متابعة — فواتير قديمة",
  "المنتهي والملغي — المدفوع والمتأخر",
  "أعلى العملاء صرفًا — أعلى العملاء",
  "السجل وحالاته — سجل العملاء",
  "التحصيل والمتبقي ونسبة السداد — التحصيل والمتبقي"
]
};

function sxCfg() { var d = (typeof D === 'function' ? D() : {}) || {}; return d.sx || SX_CONF; }
function sxOn() { return true; }   /* تاب التقارير موحّد في كل التطبيقات — الأقسام الفاضية بتقول «لسه مفيش بيانات» */
function sxT(k, def) { var c = sxCfg().terms || {}; return c[k] || def; }
function sxFieldLabel(k) {
  var M = { group: 'المجموعة', course: 'الكورس', class: 'الفصل', subject: 'المادة', activity: 'النشاط', specialty: 'التخصص', service: 'الخدمة', case: 'الحالة', diagnosis: 'التشخيص', test: 'الفحص', animal: 'النوع', type: 'النوع', kind: 'النوع', unit: 'الوحدة', supplier: 'المورد', category: 'القسم', halaqa: 'الحلقة' };
  return M[k] || k;
}
function sxE(x) { var s = String(x == null ? '' : x); if (typeof arText === 'function') s = arText(s); return (typeof esc === 'function' ? esc(s) : s); }
function sxN(x) { var n = Number(x); if (isFinite(n)) return n; return (typeof num === 'function' ? (Number(num(x)) || 0) : 0); }
/* sxM = فلوس: أرقام لاتينية (٥ بتترسم دايرة زي ٠ في الأرقام الهندية) */
function sxM(n) { n = sxN(n); var v = Math.round(n); return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function sxA(n) { return (typeof arNum === 'function' ? arNum(n) : String(n)); }
function sxPc(n) { return sxA(Math.round(sxN(n))) + '%'; }
function sxStat(k, v) { return '<div class="stat"><div class="k">' + sxE(k) + '</div><div class="v mono">' + v + '</div></div>'; }
function sxStats(arr) { return '<div class="stat-grid">' + arr.map(function (x) { return sxStat(x[0], x[1]); }).join('') + '</div>'; }
function sxHead(k, def, hint) { return '<div class="sec-head"><h2>' + sxE(sxT(k, def)) + '</h2>' + (hint ? '<span class="hint">' + sxE(hint) + '</span>' : '') + '</div>'; }
function sxEmpty(head, msg) { return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">' + sxE(msg) + '</div></div></div>'; }
function sxRecs() { try { return (typeof recs === 'function' ? recs() : []) || []; } catch (e) { return []; } }
function sxMod(k) { try { return (typeof mrecs === 'function' ? mrecs(k) : []) || []; } catch (e) { return []; } }
function sxSrc() {
  var rs = sxRecs(), i, any = 0, keys, all = [], j, k;
  for (i = 0; i < rs.length; i++) if (sxVal(rs[i]) > 0) { any = 1; break; }
  if (any) return rs;
  keys = sxCfg().src || [];
  for (j = 0; j < keys.length; j++) { k = sxMod(keys[j]); for (i = 0; i < k.length; i++) all.push(k[i]); }
  return all.length ? all : rs;
}
function sxSales() { try { return (typeof DB !== 'undefined' && DB && Array.isArray(DB.sales)) ? DB.sales : []; } catch (e) { return []; } }
function sxVal(r) {
  r = r || {};
  var ks = ['total', 'fee', 'price', 'value', 'amount', 'cost'], i, v;
  for (i = 0; i < ks.length; i++) { v = sxN(r[ks[i]]); if (v) return v; }
  return 0;
}
function sxName(r) {
  r = r || {};
  return String(r.name || r.cname || r.clinic || r.customer || r.supplier || r.title || r.patient || r.item || 'سجل');
}
function sxBars(list, unit) {
  if (!list.length) return '';
  var max = 0, i;
  for (i = 0; i < list.length; i++) if (list[i].v > max) max = list[i].v;
  if (!max) max = 1;
  return '<div class="card">' + list.map(function (x) {
    var pc = Math.max(2, Math.round((x.v / max) * 100));
    return '<div class="kv"><span class="k" style="flex:1">' + sxE(x.n) + '</span><span class="v">' + (x.t || (sxM(x.v) + ' ' + unit)) + '</span></div>' +
      '<div style="height:6px;background:#eee;border-radius:4px;margin:2px 0 8px"><div style="height:6px;width:' + pc + '%;background:var(--brand);border-radius:4px"></div></div>';
  }).join('') + '</div>';
}
function sxKv(rows) {
  if (!rows.length) return '';
  return '<div class="card">' + rows.map(function (x) {
    return '<div class="kv"><span class="k" style="flex:1">' + sxE(x[0]) + '</span><span class="v">' + sxE(x[1]) + '</span></div>';
  }).join('') + '</div>';
}
function sxDays(d) {
  if (!d) return null;
  var t = new Date(String(d).length <= 10 ? String(d) + 'T12:00:00' : d).getTime();
  if (!isFinite(t)) return null;
  return Math.floor((Date.now() - t) / 86400000);
}
function sxDate(d) {
  if (!d) return '';
  var s = String(d);
  return s.length > 10 ? s.slice(0, 10) : s;
}
/* حالة الموديول: الاسم العربي والتصنيف من إعدادات الموديولات */
function sxStatusMeta(k) {
  var ms = [], i, j, sts;
  try { ms = (typeof D === 'function' && D() && D().modules) || []; } catch (e) { ms = []; }
  for (i = 0; i < ms.length; i++) {
    sts = ms[i] && ms[i].statuses;
    if (!sts) continue;
    for (j = 0; j < sts.length; j++) if (sts[j] && sts[j].k === k) return sts[j];
  }
  return null;
}
function sxLab(k) {
  var m = sxStatusMeta(k);
  if (m) return m.label || k;
  var F = { booked: 'محجوز', done: 'تم', noshow: 'غاب', cancel: 'ملغي', cancelled: 'ملغي', working: 'شغال',
    ready: 'جاهز', delivered: 'اتسلّم', inspect: 'فحص', received: 'مستلم', active: 'نشط', hold: 'موقوف',
    frozen: 'موقوف', expired: 'منتهي', paid: 'مدفوع', partial: 'مدفوع جزئيًا', unpaid: 'غير مدفوع',
    open: 'مفتوح', closed: 'مغلق', new: 'جديد' };
  return F[String(k || '')] || k;
}
function sxTone(k) { var m = sxStatusMeta(k); return m ? (m.tone || '') : ''; }
function sxCls(st) {
  var s = String(st || ''), tn = sxTone(s);
  if (tn === 'done') return 'done';
  if (tn === 'cancel') return 'cancel';
  if (tn) return 'open';
  if (/غاب|ملغي|رفض|no.?show|expired|مرفوض|منتهي/i.test(s)) return 'cancel';
  if (/خلص|اتسلّم|اتدفع|وصل|تم |حضر|جاهز|اتصور|done|paid|closed/i.test(s)) return 'done';
  return 'open';
}

function sxGroup(list, keyFn, valFn) {
  var by = {}, i, k, v;
  for (i = 0; i < list.length; i++) {
    k = String(keyFn(list[i]) || '').trim();
    k = sxLab(k) || 'غير محدد';
    v = valFn ? valFn(list[i]) : 0;
    by[k] = by[k] || { n: k, c: 0, v: 0 };
    by[k].c++; by[k].v += v;
  }
  return Object.keys(by).map(function (x) { return by[x]; }).sort(function (a, b) { return b.v - a.v || b.c - a.c; });
}
function sxTypeKey() {
  var rs = sxSrc(), keys = ['activity', 'subject', 'specialty', 'group', 'course', 'halaqa', 'service', 'case', 'diagnosis', 'test', 'animal', 'type', 'kind', 'unit', 'supplier'], i, j;
  for (i = 0; i < keys.length; i++) {
    for (j = 0; j < rs.length; j++) if (rs[j] && rs[j][keys[i]]) return keys[i];
  }
  return '';
}
function sxFinal(st) { return sxCls(st) === 'done'; }
function sxOpen(st) { return !sxFinal(st); }

/* ١) الحالات وقيمتها */
function sxCases(key, def) {
  var rs = sxSrc(), n = rs.length, tot = 0, i, mx = 0;
  for (i = 0; i < n; i++) { tot += sxVal(rs[i]); if (sxVal(rs[i]) > mx) mx = sxVal(rs[i]); }
  var head = sxHead(key, def, sxA(n) + ' حالة');
  if (!n) return sxEmpty(head, 'مفيش حالات مسجلة.');
  return '<div class="sec">' + head + sxStats([
    ['عدد الحالات', sxA(n)],
    ['إجمالي القيمة', sxM(tot) + ' جنيه'],
    ['متوسط الحالة', sxM(tot / n) + ' جنيه'],
    ['أعلى حالة', sxM(mx) + ' جنيه']
  ]) + '</div>';
}

/* ٢) أعلى الحالات قيمة */
function sxTopCases(key, def) {
  var rs = sxSrc(), head = sxHead(key, def, sxA(rs.length) + ' حالة');
  if (!rs.length) return sxEmpty(head, 'مفيش حالات مسجلة.');
  var list = rs.slice().sort(function (a, b) { return sxVal(b) - sxVal(a); }).slice(0, 8).map(function (r) {
    var d = sxDays(r.since || r.date);
    return { n: sxName(r), v: sxVal(r), t: sxM(sxVal(r)) + ' جنيه' + (d == null ? '' : ' · ' + sxAgo(d)) };
  });
  return '<div class="sec">' + head + sxBars(list, 'جنيه') + '</div>';
}

/* ٣) أنواع الحالات */
function sxTypes(key, def) {
  var rs = sxSrc(), f = sxTypeKey(), head = sxHead(key, def, f ? '' : 'مفيش تصنيف');
  if (!rs.length) return sxEmpty(head, 'مفيش حالات مسجلة.');
  if (!f) return sxEmpty(head, 'مفيش تصنيف مسجل للحالات.');
  var list = sxGroup(rs, function (r) { return r[f]; }, sxVal);
  return '<div class="sec">' + head + sxBars(list.slice(0, 10), 'جنيه') +
    '<div class="card"><div class="tiny muted">التصنيف من خانة «' + sxE(sxFieldLabel(f)) + '» في كل حالة.</div></div></div>';
}

/* تاريخ السجل: من الحقول المعتادة، ولو مفيش من الـid نفسه — عشان شارت الشهور يقرا الديمو */
function sxRecDate(r) {
  if (!r) return null;
  var keys = ['since', 'date', 'at', 'day', 'visit', 'last', 'when', 'created', 'ts', 'time', 'd'];
  for (var i = 0; i < keys.length; i++) {
    var v = r[keys[i]];
    if (v && /^\d{4}-\d{2}-\d{2}/.test(String(v))) return String(v);
  }
  var m = String(r.id || '').split('-')[1] || '';
  if (m.length >= 8) {
    var t = parseInt(m.slice(0, 8), 36);
    if (isFinite(t) && t > 1000000000000) return new Date(t).toISOString().slice(0, 10);
  }
  return null;
}
/* ٤) حركة آخر ٦ شهور */
function sxMonthly(key, def) {
  var rs = sxSrc(), now = new Date(), out = [], i, m, rs2, cnt, val, d;
  for (i = 5; i >= 0; i--) {
    var st = new Date(now.getFullYear(), now.getMonth() - i, 1), en = new Date(now.getFullYear(), now.getMonth() - i + 1, 1);
    cnt = 0; val = 0;
    for (m = 0; m < rs.length; m++) {
      d = (typeof sxRecDate === 'function' ? sxRecDate(rs[m]) : (rs[m].since || rs[m].date || rs[m].at));
      if (!d) continue;
      var t = new Date(String(d).length <= 10 ? String(d) + 'T12:00:00' : d).getTime();
      if (t >= st.getTime() && t < en.getTime()) { cnt++; val += sxVal(rs[m]); }
    }
    out.push({ n: (typeof monthName === 'function' ? monthName(st.getMonth()) : String(st.getMonth() + 1)) + ' ' + (typeof arNum === 'function' ? arNum(st.getFullYear()) : st.getFullYear()), v: val, t: sxA(cnt) + ' حالة · ' + sxM(val) + ' جنيه' });
  }
  var head = sxHead(key, def, 'آخر ٦ شهور');
  if (!rs.length) return sxEmpty(head, 'مفيش حالات مسجلة.');
  return '<div class="sec">' + head + sxBars(out, 'جنيه') + '</div>';
}

/* ٥) حالات قديمة محتاجة متابعة */
/* تاريخ الإنشاء من الـid (uid = بادئة-<timestamp base36><عشوائي>) */
function sxIdDays(id) {
  var m = String(id || '').split('-')[1] || '';
  if (m.length < 8) return null;
  var t = parseInt(m.slice(0, 8), 36);
  if (!isFinite(t) || t < 1000000000000) return null;
  return Math.floor((Date.now() - t) / 86400000);
}

function sxAging(key, def) {
  var rs = sxSrc(), b = [0, 0, 0, 0], i, d, old = [];
  for (i = 0; i < rs.length; i++) {
    d = sxDays(rs[i].since || rs[i].date);
    if (d == null) d = sxIdDays(rs[i].id);
    if (d == null) continue;
    if (d <= 30) b[0]++; else if (d <= 60) b[1]++; else if (d <= 90) b[2]++; else b[3]++;
    if (d > 60) old.push({ n: sxName(rs[i]), v: d, t: sxAgo(d) });
  }
  var head = sxHead(key, def, sxA(old.length) + ' حالة قديمة');
  if (!rs.length) return sxEmpty(head, 'مفيش حالات مسجلة.');
  old.sort(function (a, c) { return c.v - a.v; });
  return '<div class="sec">' + head + sxStats([
    ['آخر ٣٠ يوم', sxA(b[0])],
    ['٣١ – ٦٠ يوم', sxA(b[1])],
    ['٦١ – ٩٠ يوم', sxA(b[2])],
    ['أكتر من ٩٠ يوم', sxA(b[3])]
  ]) + sxBars(old.slice(0, 6), 'يوم') + '</div>';
}

/* ٦) شرائح قيمة الحالة */
function sxBands(key, def) {
  var rs = sxSrc(), lim = [300, 800, 2000, 1e12], nm = ['أقل من ٣٠٠', '٣٠٠ – ٨٠٠', '٨٠٠ – ٢٠٠٠', 'أكتر من ٢٠٠٠'];
  var cnt = [0, 0, 0, 0], val = [0, 0, 0, 0], i, j, v;
  for (i = 0; i < rs.length; i++) {
    v = sxVal(rs[i]);
    for (j = 0; j < lim.length; j++) if (v < lim[j]) { cnt[j]++; val[j] += v; break; }
  }
  var head = sxHead(key, def, sxA(rs.length) + ' حالة');
  if (!rs.length) return sxEmpty(head, 'مفيش حالات مسجلة.');
  var list = nm.map(function (n, ix) { return { n: n + ' جنيه', v: cnt[ix], t: sxA(cnt[ix]) + ' حالة · ' + sxM(val[ix]) + ' جنيه' }; });
  return '<div class="sec">' + head + sxBars(list, 'حالة') + '</div>';
}

/* ٧) تركيز الإيراد */
function sxFocus(key, def) {
  var rs = sxSrc(), by = {}, i, k, tot = 0;
  for (i = 0; i < rs.length; i++) {
    k = sxName(rs[i]);
    by[k] = (by[k] || 0) + sxVal(rs[i]);
    tot += sxVal(rs[i]);
  }
  var list = Object.keys(by).map(function (x) { return { n: x, v: by[x] }; }).sort(function (a, b) { return b.v - a.v; });
  var head = sxHead(key, def, 'أعلى ٣');
  if (!list.length) return sxEmpty(head, 'مفيش حالات مسجلة.');
  var top3 = list.slice(0, 3).reduce(function (a, b) { return a + b.v; }, 0);
  var pc = tot ? (top3 / tot) * 100 : 0;
  return '<div class="sec">' + head + sxStats([
    ['أعلى ٣ حالات', sxM(top3) + ' جنيه'],
    ['نسبتهم من الإيراد', sxPc(pc)],
    ['إجمالي الإيراد', sxM(tot) + ' جنيه'],
    ['عدد الحالات', sxA(list.length)]
  ]) + '<div class="card"><div class="tiny muted">' + (pc >= 60 ? 'الإيراد مركّز في كام حالة — خد بالك.' : 'التوزيع صحي — مفيش حالة ماسكة أغلب الشغل.') + '</div></div></div>';
}

/* ٨) الحضور والغياب (من حالات المواعيد) */
function sxAtt(keys, key, def) {
  var all = [], i, j, rs;
  for (i = 0; i < keys.length; i++) { rs = sxMod(keys[i]); for (j = 0; j < rs.length; j++) all.push(rs[j]); }
  var head = sxHead(key, def, sxA(all.length) + ' ميعاد');
  if (!all.length) return sxEmpty(head, 'مفيش مواعيد مسجلة.');
  var done = 0, no = 0, wait = 0;
  for (i = 0; i < all.length; i++) {
    if (sxCls(all[i].status) === 'cancel') no++;
    else if (sxFinal(all[i].status)) done++;
    else wait++;
  }
  var pc = all.length ? (no / all.length) * 100 : 0;
  var st = sxGroup(all, function (r) { return r.status || 'من غير حالة'; }, function () { return 1; });
  return '<div class="sec">' + head + sxStats([
    ['كل المواعيد', sxA(all.length)],
    ['حضر / خلص', sxA(done)],
    ['غاب / ملغي', sxA(no)],
    ['نسبة الغياب', sxPc(pc)]
  ]) + sxBars(st.slice(0, 6), 'ميعاد') +
    '<div class="card"><div class="tiny muted">' + (pc >= 20 ? 'نسبة الغياب عالية — محتاج تأكيد بالمواعيد قبل الميعاد.' : 'نسبة الغياب تحت السيطرة.') + ' · لسه ' + sxA(wait) + ' ميعاد مفتوح.</div></div></div>';
}

/* ٩) مسار الطلبات */
function sxPipe(keys, key, def) {
  var all = [], i, j, rs;
  for (i = 0; i < keys.length; i++) { rs = sxMod(keys[i]); for (j = 0; j < rs.length; j++) all.push(rs[j]); }
  var head = sxHead(key, def, sxA(all.length) + ' سجل');
  if (!all.length) return sxEmpty(head, 'مفيش سجلات مسجلة.');
  var open = 0, openV = 0, doneV = 0, i2;
  for (i2 = 0; i2 < all.length; i2++) {
    if (sxOpen(all[i2].status)) { open++; openV += sxVal(all[i2]); } else doneV += sxVal(all[i2]);
  }
  var st = sxGroup(all, function (r) { return r.status || 'من غير حالة'; }, sxVal);
  return '<div class="sec">' + head + sxStats([
    ['مفتوح', sxA(open)],
    ['قيمة المفتوح', sxM(openV) + ' جنيه'],
    ['خلص / اتسلّم', sxM(doneV) + ' جنيه'],
    ['إجمالي السجلات', sxA(all.length)]
  ]) + sxBars(st.slice(0, 8), 'جنيه') + '</div>';
}

/* ١٠) المستحق والمتأخر */
function sxDue(keys, key, def) {
  var all = [], i, j, rs;
  for (i = 0; i < keys.length; i++) { rs = sxMod(keys[i]); for (j = 0; j < rs.length; j++) all.push(rs[j]); }
  var head = sxHead(key, def, sxA(all.length) + ' استحقاق');
  if (!all.length) return sxEmpty(head, 'مفيش استحقاقات مسجلة.');
  var late = [], soon = [], far = 0, nod = 0, i2, r, dt, d;
  for (i2 = 0; i2 < all.length; i2++) {
    r = all[i2];
    dt = r.exp || r.next || r.due || r.until || '';
    if (!dt) { nod++; continue; }
    d = sxDays(dt);
    if (d == null) { nod++; continue; }
    d = -d;
    if (d < 0) late.push({ n: sxName(r), v: 1, t: 'متأخر ' + sxA(-d) + ' يوم' });
    else if (d <= 30) soon.push({ n: sxName(r), v: 1, t: 'بعد ' + sxA(d) + ' يوم' });
    else far++;
  }
  return '<div class="sec">' + head + sxStats([
    ['متأخر', sxA(late.length)],
    ['خلال ٣٠ يوم', sxA(soon.length)],
    ['بعيد', sxA(far)],
    ['من غير تاريخ', sxA(nod)]
  ]) + sxBars(late.concat(soon).slice(0, 8), 'استحقاق') + '</div>';
}

/* ١١) الأسعار والتغطية */
function sxPrice(keys, key, def) {
  var all = [], i, j, rs;
  for (i = 0; i < keys.length; i++) { rs = sxMod(keys[i]); for (j = 0; j < rs.length; j++) all.push(rs[j]); }
  var head = sxHead(key, def, sxA(all.length) + ' بند');
  if (!all.length) return sxEmpty(head, 'مفيش بنود مسجلة.');
  var vals = all.map(sxVal).filter(function (x) { return x > 0; }).sort(function (a, b) { return a - b; });
  var sum = vals.reduce(function (a, b) { return a + b; }, 0);
  var list = all.slice().sort(function (a, b) { return sxVal(b) - sxVal(a); }).slice(0, 8).map(function (r) {
    return { n: sxName(r), v: sxVal(r), t: sxM(sxVal(r)) + ' جنيه' };
  });
  return '<div class="sec">' + head + sxStats([
    ['عدد البنود', sxA(all.length)],
    ['أقل سعر', sxM(vals[0] || 0) + ' جنيه'],
    ['أعلى سعر', sxM(vals[vals.length - 1] || 0) + ' جنيه'],
    ['متوسط السعر', sxM(vals.length ? sum / vals.length : 0) + ' جنيه']
  ]) + sxBars(list, 'جنيه') + '</div>';
}

/* ١٢) السجل والحالات */
function sxReg(keys, key, def) {
  var all = [], i, j, rs;
  for (i = 0; i < keys.length; i++) { rs = sxMod(keys[i]); for (j = 0; j < rs.length; j++) all.push(rs[j]); }
  var head = sxHead(key, def, sxA(all.length) + ' سجل');
  if (!all.length) return sxEmpty(head, 'مفيش سجلات مسجلة.');
  var st = sxGroup(all, function (r) { return r.status || 'مسجل'; }, function () { return 1; });
  var rows = all.slice(0, 8).map(function (r) {
    var sub = String(r.role || r.phone || sxLab(r.status) || '');
    /* السجل مالهوش حالة ولا دور؟ بنعرض فلوسه أو المتاح بدل «—» */
    if (!sub) {
      if (sxN(r.cost) && sxN(r.price)) sub = 'تكلفة ' + sxM(sxN(r.cost)) + ' · سعر ' + sxM(sxN(r.price)) + ' جنيه';
      else if (sxN(r.price)) sub = sxM(sxN(r.price)) + ' جنيه';
      else if (sxN(r.qty || r.stock)) sub = 'متاح ' + sxA(sxN(r.qty || r.stock));
      else if (r.parts) sub = String(r.parts);
      else if (r.name && r[sxCfg().planField || 'plan']) sub = String(r[sxCfg().planField || 'plan']);
      else sub = '—';
    }
    return [sxName(r), sub];
  });
  return '<div class="sec">' + head + sxStats([
    ['عدد السجلات', sxA(all.length)],
    ['أنواع الحالات', sxA(st.length)]
  ]) + sxBars(st.slice(0, 6), 'سجل') + sxKv(rows) + '</div>';
}

/* ١٣) أعلى العملاء */
/* اسم صاحب السجل الأساسي لو الموديول بيشاور عليه بـr (ترتيب السجل) */
function sxRefName(r) {
  try {
    var base = sxRecs(), i = (r && r.r != null) ? Number(r.r) : -1;
    if (i >= 0 && base[i]) return String(base[i][(typeof titleKey === 'function' ? titleKey() : 'name')] || base[i].name || '');
  } catch (e) { }
  return '';
}

function sxCust(keys, key, def) {
  var all = [], i, j, rs;
  for (i = 0; i < keys.length; i++) { rs = sxMod(keys[i]); for (j = 0; j < rs.length; j++) all.push(rs[j]); }
  var head = sxHead(key, def, sxA(all.length) + ' سجل');
  if (!all.length) return sxEmpty(head, 'مفيش عملاء مسجلين.');
  var list = sxGroup(all, function (r) { return r.cust || r.cname || r.client || r.clinic || r.name || r.customer || r.patient || r.student || r.guest || r.buyer || r.supplier || sxRefName(r); }, sxVal);
  return '<div class="sec">' + head + sxStats([
    ['عدد العملاء', sxA(list.length)],
    ['إجمالي القيمة', sxM(list.reduce(function (a, b) { return a + b.v; }, 0)) + ' جنيه']
  ]) + sxBars(list.slice(0, 8).map(function (x) { return { n: x.n, v: x.v, t: sxM(x.v) + ' جنيه · ' + sxA(x.c) + ' مرة' }; }), 'جنيه') + '</div>';
}

/* ١٤) أداء الفريق */
function sxStaff(keys, key, def) {
  var all = [], i, j, rs;
  for (i = 0; i < keys.length; i++) { rs = sxMod(keys[i]); for (j = 0; j < rs.length; j++) all.push(rs[j]); }
  var head = sxHead(key, def, sxA(all.length) + ' سجل');
  if (!all.length) return sxEmpty(head, 'مفيش سجلات للفريق.');
  var list = sxGroup(all, function (r) { return r.doctor || r.therapist || r.tech || r.nurse || r.ref || r.sheikh || r.mohafez || r.staff || r.engineer || r.barber || r.lawyer || r.translator || r.trainer || r.teacher || r.specialist || r.driver || r.agent || r.role || 'من غير مسؤول'; }, sxVal);
  return '<div class="sec">' + head + sxBars(list.slice(0, 8).map(function (x) { return { n: x.n, v: x.v, t: sxM(x.v) + ' جنيه · ' + sxA(x.c) + ' حالة' }; }), 'جنيه') + '</div>';
}

/* ١٥) أعلى الأصناف مبيعًا */
function sxSalesTop(key, def) {
  var sl = sxSales(), head = sxHead(key, def, sxA(sl.length) + ' حركة بيع');
  if (!sl.length) return sxEmpty(head, 'مفيش مبيعات مسجلة.');
  var list = sxGroup(sl, function (r) { return r.recName || r.name || ''; }, function (r) { return sxN(r.total); });
  var tot = sl.reduce(function (a, b) { return a + sxN(b.total); }, 0);
  return '<div class="sec">' + head + sxStats([
    ['عدد الحركات', sxA(sl.length)],
    ['إجمالي البيع', sxM(tot) + ' جنيه'],
    ['عدد الأصناف', sxA(list.length)]
  ]) + sxBars(list.slice(0, 8).map(function (x) { return { n: x.n, v: x.v, t: sxM(x.v) + ' جنيه · ' + sxA(x.c) + ' مرة' }; }), 'جنيه') + '</div>';
}

/* ١٦) بيع آخر ٦ شهور */
function sxSalesMonthly(key, def) {
  var sl = sxSales(), head = sxHead(key, def, 'آخر ٦ شهور');
  if (!sl.length) return sxEmpty(head, 'مفيش مبيعات مسجلة.');
  var now = new Date(), out = [], i, j, cnt, val;
  for (i = 5; i >= 0; i--) {
    var st = new Date(now.getFullYear(), now.getMonth() - i, 1), en = new Date(now.getFullYear(), now.getMonth() - i + 1, 1);
    cnt = 0; val = 0;
    for (j = 0; j < sl.length; j++) {
      var d = sl[j].at || sl[j].date;
      if (!d) continue;
      var t = new Date(String(d).length <= 10 ? String(d) + 'T12:00:00' : d).getTime();
      if (t >= st.getTime() && t < en.getTime()) { cnt++; val += sxN(sl[j].total); }
    }
    out.push({ n: String(st.getMonth() + 1) + '/' + String(st.getFullYear()).slice(2), v: val, t: sxA(cnt) + ' حركة · ' + sxM(val) + ' جنيه' });
  }
  return '<div class="sec">' + head + sxBars(out, 'جنيه') + '</div>';
}

/* ١٧) المخزون وقيمته */
function sxStock(key, def) {
  var rs = sxRecs(), qty = 0, sale = 0, cost = 0, i, r;
  for (i = 0; i < rs.length; i++) {
    r = rs[i];
    var q = sxN(r.qty || r.stock || r.count), p = sxN(r.price), c = sxN(r.cost);
    qty += q; sale += q * p; cost += q * c;
  }
  var head = sxHead(key, def, sxA(rs.length) + ' صنف');
  if (!rs.length) return sxEmpty(head, 'مفيش أصناف مسجلة.');
  var gain = sale - cost;
  return '<div class="sec">' + head + sxStats([
    ['عدد الأصناف', sxA(rs.length)],
    ['إجمالي الكمية', sxA(qty)],
    ['قيمة المخزون بيع', sxM(sale) + ' جنيه'],
    ['الربح المتوقع', sxM(gain) + ' جنيه']
  ]) + sxKv([['تكلفة المخزون', sxM(cost) + ' جنيه'], ['نسبة الربح المتوقعة', sxPc(sale ? (gain / sale) * 100 : 0)]]) + '</div>';
}

/* ١٨) أصناف تحت الحد */
function sxLow(key, def) {
  var rs = sxRecs(), out = [], i, r, q, m;
  for (i = 0; i < rs.length; i++) {
    r = rs[i]; q = sxN(r.qty || r.stock); m = sxN(r.min || r.reorder);
    if (m && q <= m) out.push({ n: sxName(r), v: m - q + 1, t: 'باقي ' + sxA(q) + ' · الحد ' + sxA(m) });
  }
  var head = sxHead(key, def, sxA(out.length) + ' صنف');
  if (!rs.length) return sxEmpty(head, 'مفيش أصناف مسجلة.');
  if (!out.length) return '<div class="sec">' + head + '<div class="card"><div class="tiny muted">كل الأصناف فوق الحد الأدنى.</div></div></div>';
  out.sort(function (a, b) { return b.v - a.v; });
  return '<div class="sec">' + head + sxBars(out.slice(0, 10), 'صنف') + '</div>';
}

/* ١٩) الصلاحية */
function sxExpiry(key, def) {
  var rs = sxRecs(), all = rs.slice(), i, j, mods = ['batches'], extra;
  for (i = 0; i < mods.length; i++) {
    extra = sxMod(mods[i]);
    for (j = 0; j < extra.length; j++) all.push(extra[j]);
  }
  var head = sxHead(key, def, sxA(all.length) + ' صنف');
  if (!all.length) return sxEmpty(head, 'مفيش أصناف مسجلة.');
  var expired = [], soon = [], ok = 0, nod = 0, d;
  for (i = 0; i < all.length; i++) {
    var dt = all[i].exp || all[i].expiry || '';
    if (!dt) { nod++; continue; }
    d = sxDays(dt);
    if (d == null) { nod++; continue; }
    if (d > 0) expired.push({ n: sxName(all[i]), v: 1, t: 'منتهي قبل ' + sxA(d) + ' يوم' });
    else if (-d <= 90) soon.push({ n: sxName(all[i]), v: 1, t: 'بعد ' + sxA(-d) + ' يوم · ' + sxDate(dt) });
    else ok++;
  }
  return '<div class="sec">' + head + sxStats([
    ['منتهي', sxA(expired.length)],
    ['خلال ٩٠ يوم', sxA(soon.length)],
    ['سليم', sxA(ok)],
    ['من غير تاريخ', sxA(nod)]
  ]) + sxBars(expired.concat(soon).slice(0, 8), 'صنف') + '</div>';
}

/* ٢٠) هامش الربح */
function sxMargin(key, def) {
  var rs = sxRecs(), out = [], i, r, p, c;
  for (i = 0; i < rs.length; i++) {
    r = rs[i]; p = sxN(r.price); c = sxN(r.cost);
    if (!p) continue;
    out.push({ n: sxName(r), v: p - c, t: sxM(p - c) + ' جنيه · ' + sxPc(((p - c) / p) * 100) });
  }
  var head = sxHead(key, def, sxA(out.length) + ' صنف');
  if (!rs.length) return sxEmpty(head, 'مفيش أصناف مسجلة.');
  if (!out.length) return sxEmpty(head, 'مفيش أسعار شراء مسجلة.');
  var tp = 0, tc = 0;
  for (i = 0; i < rs.length; i++) { tp += sxN(rs[i].price); tc += sxN(rs[i].cost); }
  out.sort(function (a, b) { return b.v - a.v; });
  return '<div class="sec">' + head + sxStats([
    ['متوسط هامش الصنف', sxM(out.reduce(function (a, b) { return a + b.v; }, 0) / out.length) + ' جنيه'],
    ['إجمالي البيع', sxM(tp) + ' جنيه'],
    ['إجمالي التكلفة', sxM(tc) + ' جنيه'],
    ['نسبة الهامش', sxPc(tp ? ((tp - tc) / tp) * 100 : 0)]
  ]) + sxBars(out.slice(0, 8), 'جنيه') + '</div>';
}

/* ٢١) أعلى الأصناف سعرًا */
function sxTopItems(key, def) {
  var rs = sxRecs(), head = sxHead(key, def, sxA(rs.length) + ' صنف');
  if (!rs.length) return sxEmpty(head, 'مفيش أصناف مسجلة.');
  var list = rs.slice().sort(function (a, b) { return sxVal(b) - sxVal(a); }).slice(0, 8).map(function (r) {
    return { n: sxName(r), v: sxVal(r), t: sxM(sxVal(r)) + ' جنيه · ' + sxA(sxN(r.qty || r.stock)) + ' في المخزن' };
  });
  return '<div class="sec">' + head + sxBars(list, 'جنيه') + '</div>';
}

/* ٢٢) سعة المجموعات والامتلاء */
function sxCapacity(keys, key, def) {
  var all = [], i, j, rs;
  for (i = 0; i < keys.length; i++) { rs = sxMod(keys[i]); for (j = 0; j < rs.length; j++) all.push(rs[j]); }
  var st = sxRecs(), head = sxHead(key, def, sxA(all.length) + ' مجموعة');
  if (!all.length) return sxEmpty(head, 'مفيش مجموعات مسجلة.');
  var flds = ['group', 'course', 'halaqa', 'class'], f = '', k;
  for (i = 0; i < flds.length; i++) { for (j = 0; j < st.length; j++) if (st[j] && st[j][flds[i]]) { f = flds[i]; break; } if (f) break; }
  var by = {}, nm, cap = 0, tot = 0;
  for (i = 0; i < all.length; i++) {
    nm = sxName(all[i]);
    by[nm] = { n: nm, c: 0, cap: sxN(all[i].capacity), v: 0 };
    cap += sxN(all[i].capacity);
  }
  for (i = 0; i < st.length; i++) {
    if (!f) break;
    k = String(st[i][f] || '').trim();
    if (k && by[k]) by[k].c++;
  }
  var list = Object.keys(by).map(function (x) { return by[x]; });
  for (i = 0; i < list.length; i++) { list[i].v = list[i].cap ? (list[i].c / list[i].cap) * 100 : list[i].c; tot += list[i].c; }
  list.sort(function (a, b) { return b.v - a.v; });
  return '<div class="sec">' + head + sxStats([
    ['عدد المجموعات', sxA(all.length)],
    ['المسجلين', sxA(tot)],
    ['السعة', sxA(cap)],
    ['نسبة الامتلاء', sxPc(cap ? (tot / cap) * 100 : 0)]
  ]) + sxBars(list.slice(0, 10).map(function (x) {
    return { n: x.n, v: x.v, t: sxA(x.c) + (x.cap ? ' من ' + sxA(x.cap) : ' مسجل') + (x.cap ? ' · ' + sxPc(x.v) : '') };
  }), '') + '</div>';
}

/* ٢٣) التحصيل والمتبقي */
function sxPay(key, def) {
  var rs = sxRecs(), due = 0, paid = 0, pays = [], i;
  for (i = 0; i < rs.length; i++) due += sxVal(rs[i]);
  try { pays = (typeof DB !== 'undefined' && DB && Array.isArray(DB.payments)) ? DB.payments : []; } catch (e) { pays = []; }
  for (i = 0; i < pays.length; i++) paid += sxN(pays[i].amount);
  var head = sxHead(key, def, sxA(pays.length) + ' دفعة');
  if (!rs.length) return sxEmpty(head, 'مفيش مستحقات مسجلة.');
  var left = due - paid, pc = due ? (paid / due) * 100 : 0;
  return '<div class="sec">' + head + sxStats([
    ['إجمالي المستحق', sxM(due) + ' جنيه'],
    ['المتحصل', sxM(paid) + ' جنيه'],
    ['المتبقي', sxM(left > 0 ? left : 0) + ' جنيه'],
    ['نسبة التحصيل', sxPc(pc)]
  ]) + '<div class="card"><div style="height:8px;background:#eee;border-radius:4px"><div style="height:8px;width:' + Math.max(1, Math.min(100, Math.round(pc))) + '%;background:var(--brand);border-radius:4px"></div></div>' +
    '<div class="tiny muted mt8">' + (pc >= 85 ? 'التحصيل كويس.' : 'في متبقي محتاج متابعة مع أولياء الأمور.') + '</div></div>' +
    sxBars(rs.slice().sort(function (a, b) { return sxVal(b) - sxVal(a); }).slice(0, 6).map(function (r) {
      return { n: sxName(r), v: sxVal(r), t: sxM(sxVal(r)) + ' جنيه' };
    }), 'جنيه') + '</div>';
}

/* ٢٤) حضور وغياب من حالات سجلات التطبيق نفسه */
function sxAttOwn(key, def) {
  var rs = sxRecs(), head = sxHead(key, def, sxA(rs.length) + ' سجل');
  if (!rs.length) return sxEmpty(head, 'مفيش سجلات مسجلة.');
  var done = 0, no = 0, open = 0, i, st;
  for (i = 0; i < rs.length; i++) {
    st = String(rs[i].status || '');
    if (sxCls(st) === 'cancel') no++;
    else if (/done|paid|حضر|خلص|تم|مكتمل|active|اتدفع|ساري/i.test(st)) done++;
    else open++;
  }
  var pc = rs.length ? (no / rs.length) * 100 : 0;
  return '<div class="sec">' + head + sxStats([
    ['كل السجلات', sxA(rs.length)],
    ['خلص / مدفوع', sxA(done)],
    ['ملغي / غاب', sxA(no)],
    ['نسبة الإلغاء', sxPc(pc)]
  ]) + sxBars(sxGroup(rs, function (r) { return r.status || 'من غير حالة'; }, function () { return 1; }).slice(0, 6), 'سجل') +
    '<div class="card"><div class="tiny muted">لسه ' + sxA(open) + ' سجل مفتوح · ' + (pc >= 20 ? 'نسبة الإلغاء عالية — راجع المواعيد.' : 'النسبة تحت السيطرة.') + '</div></div></div>';
}

function viewSx_cases() { return sxCases("cases", "الفواتير وقيمتها"); }
function viewSx_topcases() { return sxTopCases("topcases", "أعلى الفواتير"); }
/* مسار الفواتير — بالحالات العربية اللي في إعدادات موديول الفواتير */
function sxInvStatuses() {
  var ms = [], i;
  try { ms = (typeof D === 'function' && D() && D().modules) || []; } catch (e) { ms = []; }
  for (i = 0; i < ms.length; i++) if (ms[i] && ms[i].k === 'invoices' && ms[i].statuses) return ms[i].statuses;
  return [];
}
function sxInvPipe(key, def) {
  var all = sxMod('invoices'), sts = sxInvStatuses(), i, by = {}, label = {}, tone = {};
  var head = sxHead(key, def, sxA(all.length) + ' فاتورة');
  if (!all.length) return sxEmpty(head, 'مفيش فواتير مسجلة.');
  for (i = 0; i < sts.length; i++) { label[sts[i].k] = sts[i].label || sts[i].k; tone[sts[i].k] = sts[i].tone || ''; }
  for (i = 0; i < all.length; i++) {
    var k = String(all[i].status || 'unpaid'), v = sxVal(all[i]);
    by[k] = by[k] || { c: 0, v: 0 };
    by[k].c++; by[k].v += v;
  }
  var keys = Object.keys(by);
  var list = keys.map(function (k) {
    return { n: label[k] || k, v: by[k].v, t: sxM(by[k].v) + ' جنيه · ' + sxA(by[k].c) + ' فاتورة' };
  }).sort(function (a, b) { return b.v - a.v; });
  var paid = 0, paidC = 0, openV = 0, openC = 0;
  for (i = 0; i < keys.length; i++) {
    if (tone[keys[i]] === 'done') { paid += by[keys[i]].v; paidC += by[keys[i]].c; }
    else { openV += by[keys[i]].v; openC += by[keys[i]].c; }
  }
  return '<div class="sec">' + head + sxStats([
    ['مدفوعة', sxM(paid) + ' جنيه'],
    ['عدد المدفوعة', sxA(paidC)],
    ['مفتوح (متأخر وجزئي)', sxM(openV) + ' جنيه'],
    ['عدد المفتوح', sxA(openC)]
  ]) + sxBars(list, 'جنيه') + '</div>';
}

function viewSx_reg_invoices() { return sxReg(["invoices"], "reg_invoices", "سجل الفواتير"); }
function viewSx_pipe_invoices() { return sxInvPipe("pipe_invoices", "مسار الفواتير"); }
function viewSx_monthly() { return sxMonthly("monthly", "حركة آخر ٦ شهور"); }
function viewSx_aging() { return sxAging("aging", "فواتير قديمة"); }
/* المدفوع والمتأخر — مبالغ من حالات موديول الفواتير + متأخر فوق ٣٠ يوم */
function sxInvPaid(key, def) {
  var all = sxMod('invoices'), sts = sxInvStatuses(), i, tone = {};
  var head = sxHead(key, def, sxA(all.length) + ' فاتورة');
  if (!all.length) return sxEmpty(head, 'مفيش فواتير مسجلة.');
  for (i = 0; i < sts.length; i++) tone[sts[i].k] = sts[i].tone || '';
  var paid = 0, part = 0, un = 0, over = 0, overC = 0, partC = 0, unC = 0;
  for (i = 0; i < all.length; i++) {
    var r = all[i], v = sxVal(r), k = String(r.status || 'unpaid'), tn = tone[k] || '';
    if (tn === 'done') { paid += v; }
    else {
      if (tn === 'active') { part += v; partC++; } else { un += v; unC++; }
      var d = sxDays(r.date);
      if (d != null && d > 30) { over += v; overC++; }
    }
  }
  var list = [
    { n: 'مدفوعة', v: paid, t: sxM(paid) + ' جنيه' },
    { n: 'مدفوعة جزئيًا', v: part, t: sxM(part) + ' جنيه · ' + sxA(partC) + ' فاتورة' },
    { n: 'غير مدفوعة', v: un, t: sxM(un) + ' جنيه · ' + sxA(unC) + ' فاتورة' },
    { n: 'متأخر فوق ٣٠ يوم', v: over, t: sxM(over) + ' جنيه · ' + sxA(overC) + ' فاتورة' }
  ];
  var tot = paid + part + un;
  return '<div class="sec">' + head + sxStats([
    ['المتحصل', sxM(paid) + ' جنيه'],
    ['المتبقي', sxM(part + un) + ' جنيه'],
    ['متأخر فوق ٣٠ يوم', sxM(over) + ' جنيه'],
    ['نسبة التحصيل', sxPc(tot ? (paid / tot) * 100 : 0)]
  ]) + sxBars(list, 'جنيه') + '</div>';
}

function viewSx_attown() { return sxInvPaid("attown", "المدفوع والمتأخر"); }
function viewSx_cust_invoices() { return sxCust(["invoices"], "cust_invoices", "أعلى العملاء"); }
function viewSx_reg_customers() { return sxReg(["customers"], "reg_customers", "سجل العملاء"); }
function viewSx_pay() { return sxPay("pay", "التحصيل والمتبقي"); }
var SX_VIEWS = { cases: viewSx_cases, topcases: viewSx_topcases, reg_invoices: viewSx_reg_invoices, pipe_invoices: viewSx_pipe_invoices, monthly: viewSx_monthly, aging: viewSx_aging, attown: viewSx_attown, cust_invoices: viewSx_cust_invoices, reg_customers: viewSx_reg_customers, pay: viewSx_pay };

function viewSx() {
  /* الديمو: قبل ما نرسم، نتأكد إن السجلات موزعة على ٦ شهور (مرة واحدة لكل فتح) */
  try { if (typeof DEMO !== 'undefined' && DEMO && typeof demoSpreadDates === 'function') demoSpreadDates(); } catch (eD0) { }
  var c = sxCfg(), parts = [];
  var _scr = (c.screens || []).slice();
  _scr.forEach(function (k) { if (SX_VIEWS[k]) parts.push(SX_VIEWS[k]()); });
  /* المكوّن موحّد: شرايط الشهور جزء ثابت من تاب التقارير في كل التطبيقات */
  if (_scr.indexOf('monthly') < 0 && typeof sxMonthly === 'function') {
    try { parts.splice(Math.min(1, parts.length), 0, sxMonthly('monthly', 'آخر ٦ شهور')); } catch (eMo) { }
  }
  return '<div class="sec"><div class="sec-head"><h2>' + sxE(sxT('title', 'تقارير')) + '</h2><span class="hint">من بيانات التطبيق</span></div>' +
    '<div class="btn-row mt8"><button class="btn" data-a="sx-refresh" type="button">تحديث الأرقام</button></div></div>' + parts.join('');
}
function sxAbout() {
  var f = sxCfg().features || [];
  if (!f.length) return '';
  return '<div class="sec"><div class="sec-head"><h2>الجديد في التحديث</h2><span class="hint">مزايا شغالة على الجهاز</span></div>' +
    '<div class="card">' + f.map(function (x) { return '<div class="kv"><span class="k" style="flex:1">' + sxE(x) + '</span><span class="v">✓</span></div>'; }).join('') + '</div></div>';
}
