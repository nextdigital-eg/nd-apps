/* ============================================================
   status.js — «لينك الحالة»: صفحة للعميل بحالة أمر الشغل
   ------------------------------------------------------------
   بيتفعّل من الـdomain:
     ext: { status: { mod: 'jobs', car: 'carId', date: 'dateIn',
                      promise: 'promised', price: 'price', items: 'parts' } }
   اللينك: status.html?s=<base64url JSON> — الصفحة بتقرا ?s وبتعرض الحالة بس.
   مفيش أي بيانات شخصية ولا إرسال: اللينك بيتنسخ أو يتبعت بواتساب بإيد المستخدم.
   ============================================================ */
function statusCfg() { var e = D().ext || {}; return e.status || null; }
function statusOn() { return !!statusCfg(); }
function statusB64u(str) {
  var bytes = new TextEncoder().encode(str), bin = '';
  for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function statusShopName() { return String((DB.settings || {}).name || D().name || ''); }
function statusCarLabel(r, c) {
  if (!c.car || !r[c.car]) return '';
  var f = null;
  var fs2 = (statusCfg().mod ? (modOf(statusCfg().mod) || {}).fields : null) || [];
  for (var i = 0; i < fs2.length; i++) if (fs2[i].k === c.car) { f = fs2[i]; break; }
  try { return refLabel(f || { type: 'ref' }, r[c.car]) || ''; } catch (e) { return String(r[c.car]); }
}
function statusPayload(r, m) {
  var c = statusCfg() || {}, st = statusOf(m, r) || {};
  var stk = st.k || 'received';
  if (stk === 'cancel') stk = 'cancelled';
  var no = c.no && r[c.no] ? String(r[c.no]) : String(r.id || '').replace(/[^0-9A-Za-z]/g, '').slice(-5).toUpperCase();
  var items = c.items && r[c.items] ? String(r[c.items]).split(/\n|،|,/).filter(function (x) { return String(x).trim(); }).length : 0;
  return {
    n: no,
    s: stk,
    w: statusShopName(),
    m: statusCarLabel(r, c) || String(r.title || '').slice(0, 40),
    d: c.date ? String(r[c.date] || '').slice(0, 10) : '',
    pr: c.promise ? String(r[c.promise] || '').slice(0, 10) : '',
    ic: items,
    t: c.price ? num(r[c.price]) : 0
  };
}
function statusUrl(r, m) {
  var p = statusPayload(r, m || modOf((statusCfg() || {}).mod) || MODS()[0]);
  var base = location.href.split('?')[0].split('#')[0].replace(/index\.html$/, '');
  return base + 'status.html?s=' + statusB64u(JSON.stringify(p));
}
