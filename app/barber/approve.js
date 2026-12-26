/* ============================================================
   approve.js — موافقة العميل على أمر شغل من غير سيرفر
   ------------------------------------------------------------
   التطبيق بيولّد لينك approve.html?d=<base64url JSON>.
   العميل بيفتحه على موبايله، بيشوف البنود والإجمالي، ويدوس «موافق» أو «مش موافق».
   الصفحة بتطلّع «كود رد» العميل بيبعته للمحل، والمحل بيلزقه في التطبيق.
   كله أوفلاين — مفيش باك-إند ومفيش تسجيل.
   ============================================================ */
function approveCfg() { var e = D().ext || {}; return e.approve || null; }
function approveOn(mod) {
  var c = approveCfg();
  if (!c) return false;
  return !mod || !c.mod || c.mod === mod.k;
}
function approvePayload(r, mod) {
  var f = (mod.fields || []).filter(function (x) { return x.type === 'items'; })[0] || {};
  var lines = itemLines(r, f.k), t = billTotals(lines, billCfg());
  var s = DB.settings || {};
  var noF = (mod.fields || []).filter(function (x) { return x.no; })[0];
  return {
    v: 1,
    id: r.id,
    n: noF && r[noF.k] ? String(r[noF.k]) : String(r.id || '').slice(-6),
    w: String(s.name || D().name || ''),
    ph: String(s.phone || ''),
    c: partyName(r, mod) || '',
    car: (function () { try { var m = modOf('cars'); return m && r.carId ? (refLabel({ type: 'ref', mod: 'cars' }, r.carId) || '') : ''; } catch (e) { return ''; } })(),
    it: lines.map(function (x) { return { n: String(x.name || ''), q: num(x.qty != null ? x.qty : 1), p: num(x.price) }; }),
    sub: t.sub, disc: t.disc, tax: t.tax, taxPct: t.taxPct, tot: t.total,
    at: todayISO()
  };
}
function approveLink(r, mod) {
  return appBase() + 'approve.html?d=' + statusB64u(JSON.stringify(approvePayload(r, mod)));
}
function approveOf(r) { return (r && r.approval) || null; }
function approveLabel(r) {
  var a = approveOf(r);
  if (!a) return { k: 'pending', label: 'منتظر الموافقة', cls: 'booked' };
  if (a.ok) return { k: 'yes', label: 'العميل موافق', cls: 'done' };
  return { k: 'no', label: 'العميل رفض', cls: 'noshow' };
}
function approveParse(str) {
  var s = String(str || '').trim();
  if (!s) return null;
  var m = s.match(/APV-[A-Za-z0-9_\-]+/);
  if (m) s = m[0].slice(4);
  try {
    var b = s.replace(/-/g, '+').replace(/_/g, '/');
    while (b.length % 4) b += '=';
    var bin = atob(b), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    var j = JSON.parse(new TextDecoder().decode(bytes));
    if (!j || !j.id) return null;
    return j;
  } catch (e) { return null; }
}
function approveApply(r, code) {
  var j = approveParse(code);
  if (!j) return { ok: false, err: 'الكود مش مقروء — اطلب من العميل يبعته تاني' };
  if (String(j.id) !== String(r.id)) return { ok: false, err: 'الكود ده لطلب تاني' };
  r.approval = { ok: !!j.ok, at: j.at || new Date().toISOString(), note: String(j.note || '') };
  if (typeof save === 'function') save();
  return { ok: true, approval: r.approval };
}
/* ---------- الواجهة ---------- */
function approveSheet(r, mod) {
  var a = approveOf(r), st = approveLabel(r);
  return openSheet(sheetHead('موافقة العميل') +
    '<div class="note mb8">ابعت اللينك للعميل على واتساب. هو يفتحه من موبايله، يشوف البنود والإجمالي، ويدوس موافق أو مش موافق — وبيرجعلك كود رد تلزقه هنا.</div>' +
    '<div class="kv"><span class="k">الحالة</span><span class="v"><span class="st ' + st.cls + '">' + esc(st.label) + '</span></span></div>' +
    (a ? '<div class="kv"><span class="k">وقت الرد</span><span class="v mono">' + esc(pdate(String(a.at).slice(0, 10))) + ' · ' + esc(String(a.at).slice(11, 16)) + '</span></div>' : '') +
    (a && a.note ? '<div class="kv"><span class="k">ملاحظة العميل</span><span class="v">' + esc(a.note) + '</span></div>' : '') +
    '<div class="btn-row mt12"><button class="btn primary block" data-a="approve-wa" data-id="' + attr(r.id) + '" data-mod="' + attr(mod.k) + '" type="button">ابعته للعميل على واتساب</button>' +
    '<button class="btn block" data-a="approve-copy" data-id="' + attr(r.id) + '" data-mod="' + attr(mod.k) + '" type="button">انسخ اللينك</button>' +
    '<button class="btn soft block" data-a="approve-paste" data-id="' + attr(r.id) + '" data-mod="' + attr(mod.k) + '" type="button">الصق كود رد العميل</button></div>', 'موافقة العميل');
}
function approvePasteSheet(r, mod) {
  return openSheet(sheetHead('رد العميل') +
    '<div class="note mb8">الصق الكود اللي العميل بعته (يبدأ بـAPV-).</div>' +
    '<div class="field"><label for="apv-code">كود الرد</label><textarea id="apv-code" rows="3" dir="ltr" style="font-size:12px"></textarea></div>' +
    '<div id="apv-msg" class="hintline" role="alert" aria-live="polite"></div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="approve-save" data-id="' + attr(r.id) + '" data-mod="' + attr(mod.k) + '" type="button">سجّل الرد</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">إلغاء</button></div>', 'رد العميل');
}
function approveBlockHTML(r, mod) {
  if (!approveOn(mod)) return '';
  var st = approveLabel(r), a = approveOf(r);
  return '<div class="sec"><div class="sec-head"><h2>موافقة العميل</h2><span class="st ' + st.cls + '">' + esc(st.label) + '</span></div><div class="card">' +
    (a ? '<div class="kv"><span class="k">وقت الرد</span><span class="v mono">' + esc(pdate(String(a.at).slice(0, 10))) + ' ' + esc(String(a.at).slice(11, 16)) + '</span></div>' : '<div class="hintline">لسه ماتبعتش للعميل.</div>') +
    (a && a.note ? '<div class="kv"><span class="k">ملاحظة</span><span class="v">' + esc(a.note) + '</span></div>' : '') +
    '<div class="btn-row mt12"><button class="btn block" data-a="approve-open" data-id="' + attr(r.id) + '" data-mod="' + attr(mod.k) + '" type="button">لينك الموافقة</button></div>' +
    '</div></div>';
}
