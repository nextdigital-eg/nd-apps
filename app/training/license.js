/* التفعيل — توقيع رقمي ECDSA P-256 + ربط بالجهاز عن طريق سيرفر الأكواد.
   - الكود نفسه موقّع بالمفتاح السري عندنا؛ التطبيق بيتحقق منه بالمفتاح العام ده.
   - التفعيل بيتبعت للسيرفر (كود + بصمة جهاز + المنتج) والسيرفر بيرجّع توكن موقّع
     فيه الكود + أول ١٦ حرف من بصمة الجهاز + المنتج + تاريخ الانتهاء.
   - التوكن بيتحقق منه أوفلاين بنفس المفتاح العام، فالعميل الدافع بيكمّل من غير نت.
   - لو السيرفر مش متظبط (LIC_API فاضي) التطبيق بيعتمد على توقيع الكود بس. */
/* مفتاحين: القديم (كل كود اتباع قبله لازم يفضل شغال) + مفتاح الشركة الجديد (2026-12-30).
   التحقق بيجرّب الاتنين — أي كود موقّع بأي واحد فيهم بيتقبل. */
var LIC_PUBS = [
  'MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAExn-g-TYcv7sNEQna_y5RYfxXUHJ5LGN7QTAKkquV3fclwZlpyrqDJHRYcQiv8ssJFyY25JrL4agSPhrWnmSPYg',
  'MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEeWSJi8KHeMRNJg1vVzk-tdtxp8HcvK42A826eNe-DDHN0kBuLgUwCd7sVVOL6MeEqzOgAkVQ7qWhCnETfJF06Q'
];
var LIC_PUB = LIC_PUBS[0];
/* مفيش سيرفر افتراضي: التفعيل بيتحقق منه أوفلاين بالتوقيع بس.
   الاستضافة المجانية محجوبة في مصر، وأي نداء شبكة مش لازم أصلًا. لو حبيت تفعّل سيرفر
   اختياري (زي فحص الإلغاء) حطّه في DOMAIN.licApi — والفشل مش بيمنع الفتح. */
var LIC_API = (window.DOMAIN && DOMAIN.licApi) || '';
var LIC_PRODUCT = (window.DOMAIN && DOMAIN.slug) || 'app';
var LIC_TRIAL_DAYS = 7;
function licAr(v) { return String(v == null ? '' : v); }
var LIC_WA = 'واتساب';
var LIC_WA_URL = 'https://wa.me/201041665487';
/* ---------- السعر: المكان الوحيد اللي بيتغير فيه ---------- */
/* السعر من المصدر الوحيد prices.js — لو الصفحة مش حاملة الملف بيرجع 750 كأمان. */
var PRICE = { once: (function () {
  try { if (typeof ND_price === 'function') { var v = ND_price(LIC_PRODUCT); if (v) return v; } } catch (e) { }
  return null;   /* مفيش رقم مكتوب هنا — السعر من prices.js بس */
})(), currency: 'جنيه', note: 'اشتراك — بيتجدد بكود من واتساب' };
function priceLine() {
  if (PRICE.once == null) return (typeof enNow === 'function' && enNow()) ? 'Price on request — activation code on WhatsApp' : ('السعر من العرض الرسمي — كود التفعيل بيوصلك على واتساب');
  return (typeof enNow === 'function' && enNow()) ? ('EGP ' + fmtNum(PRICE.once) + ' subscription — renews with a code') : (arNum(PRICE.once) + '\u00a0' + PRICE.currency + ' ' + PRICE.note);
}
function licWaBtn(label) { return '<a class="btn block" style="text-align:center;text-decoration:none" href="' + LIC_WA_URL + '" target="_blank" rel="noopener">' + (label || 'كلّمنا على واتساب') + '</a>'; }

function licStore() { DB.meta = DB.meta || {}; return DB.meta.lic || null; }
/* licActive بيقرا نتيجة فحص التوكن اللي بتتحسب مرة عند الفتح (مش بيعمل تشفير متزامن) */
function licActive() { var l = licStore(); if (!l || !l.c) return false; return l.ok !== false && !licExpired(); }
/* تاريخ انتهاء الاشتراك — جاي موقّع جوه الكود (payload.e) وبنحفظه وقت التفعيل */
function licExpISO() {
  var l = licStore() || {};
  var v = String(l.exp || '').slice(0, 10);
  if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
  return '';
}
function licExpired() {
  var e = licExpISO();
  if (!e) return false;                       /* كود قديم من غير مدة — بنسيبه يشتغل زي الأول */
  return e < new Date().toISOString().slice(0, 10);
}
function licDaysToExp() {
  var e = licExpISO();
  if (!e) return null;
  var d = Math.round((Date.parse(e + 'T00:00:00') - Date.now()) / 86400000);
  return d;
}
function licUsed() { return (typeof mrecs === 'function') ? mrecs((D().record || {}).key).length : 0; }

/* ---------- التجربة ---------- */
function licTrial() {
  DB.meta = DB.meta || {};
  var t = DB.meta.trial;
  if (!t || !t.s) {
    t = { s: new Date().toISOString(), l: new Date().toISOString(), x: 0 };
    DB.meta.trial = t;
    if (typeof save === 'function') save({ quiet: true });
  }
  return t;
}
function licTouch() {
  var t = licTrial(), now = Date.now(), last = Date.parse(t.l || t.s);
  if (isFinite(last) && now < last - 3600000) { t.x = 1; if (typeof save === 'function') save({ quiet: true }); }
  else if (!t.x && now > last) { t.l = new Date(now).toISOString(); if (typeof save === 'function') save({ quiet: true }); }
  return t;
}
function licTampered() { return !!licTouch().x; }
function licDaysLeft() {
  var t = licTouch();
  if (t.x) return 0;
  var start = Date.parse(t.s);
  if (!isFinite(start)) return 0;
  return Math.max(0, LIC_TRIAL_DAYS - Math.floor((Date.now() - start) / 86400000));
}
function licLeft() { return licDaysLeft(); }
function licCanAdd() { return licActive() || licDaysLeft() > 0; }
/* بعد ما التجربة تخلص: قراءة وتصدير ونسخة احتياطية شغالين، وأي حفظ جديد أو تعديل مقفول */
function licCanWrite() {
  /* اشتراك خلص: مفيش كتابة حتى لو فيه أيام تجربة متبقية — وضع قراءة لحد التجديد */
  var l = licStore();
  if (l && l.c && licExpired()) return false;
  return licActive() || licDaysLeft() > 0;
}

/* ---------- بوابة واحدة لكل مسار بيكتب بيانات ----------
   التجربة المنتهية = قراءة وطباعة وتصدير ونسخ احتياطي، ومفيش أي كتابة.
   أي زرار جديد بيكتب لازم يتضاف هنا، وإلا يبقى بيسرّب قيمة بعد انتهاء التجربة. */
/* قاعدة القفل بعد انتهاء التجربة:
   - الترخيص الساري: كل حاجة مسموحة (licCanWrite).
   - الترخيص المنتهي: مسموح بس اللي في اللستة دي (قراءة/تنقل/تصدير/طباعة/إعدادات التطبيق/دخول الكود).
   - أي أكشن تاني — وأي أكشن جديد يتضاف بعد كده — مقفول افتراضيًا. */
var LIC_OPEN_AFTER_TRIAL = {
  'app-row-act':1, 'app-sheet':1, 'approve-copy':1, 'approve-open':1, 'approve-wa':1, 'back':1,
  'backup':1, 'bell-open':1, 'book-copy':1, 'book-open':1, 'book-print':1, 'branch-pick':1,
  'branches-open':1, 'camp-csv':1, 'camp-open':1, 'camp-seg':1, 'camp-show':1, 'camp-tpl':1,
  'camp-visit':1, 'camp-wa':1, 'close-sheet':1, 'contract-visit':1, 'csv':1, 'day-prices':1,
  'day-wa':1, 'debt-wa':1, 'dues-open':1, 'dues-wa':1, 'exp-open':1, 'export':1,
  'export-csv':1, 'export-pdf':1, 'export-xlsx':1, 'filter':1, 'fnb-back':1, 'fnb-bill':1,
  'fnb-bom':1, 'fnb-kds':1, 'fnb-menu':1, 'fnb-pick':1, 'fnb-print':1, 'fnb-recipes':1,
  'fnb-size':1, 'fnb-split':1, 'fnb-split-print':1, 'fnb-tab':1, 'fnb-table':1, 'fnb-takeaway':1,
  'freeze-do':1, 'freeze-off':1, 'freeze-open':1, 'freeze-quick':1, 'gate-card':1, 'gate-cards':1,
  'gate-code':1, 'gate-open':1, 'gate-print':1, 'gate-print-one':1, 'gate-verdict':1, 'hc-calc':1,
  'invoice-print':1, 'issue-part':1, 'lang-open':1, 'lic-card':1, 'lic-copy':1, 'lic-now':1,
  'lic-open':1, 'lic-save':1, 'lic-wa':1, 'list-csv':1, 'list-print':1, 'lock-open':1,
  'log-open':1, 'logo-clear':1, 'logo-pick':1, 'make-invoice':1, 'mod':1, 'month-prev':1,
  'more-rows':1, 'open-rec':1, 'pin-off':1, 'pin-open':1, 'pin-save':1, 'pkg-open':1,
  'pkg-take':1, 'print':1, 'print-a4':1, 'print-job':1, 'print-report':1, 'rec-wa':1,
  'receipt':1, 'recv-batch':1, 'remind-open':1, 'remind-wa':1, 'rep-kind':1, 'restore':1,
  'risk-wa':1, 'search-open':1, 'search-open-rec':1, 'sell':1, 'sell-pick':1, 'shift-close':1,
  'shift-do-close':1, 'shift-do-open':1, 'shift-open':1, 'shift-wa':1, 'status-copy':1, 'status-link':1,
  'status-open':1, 'status-wa':1, 'store-copy':1, 'store-open':1, 'store-sheet':1, 'tab':1,
  'theme-color':1, 'theme-dark':1, 'theme-open':1, 'tooth':1, 'user-enter':1, 'user-pick':1,
  'users-open':1, 'wa-tpl':1, 'wa-tpl-open':1, 'week-wa':1, 'wipe':1, 'z-back':1,
  'z-kdate':1, 'z-mdate':1, 'z-menu-link':1, 'z-odate':1, 'z-ofilter':1, 'z-order':1,
  'z-pick':1, 'z-print':1, 'z-q':1, 'z-wa':1,
};
function licGate(a) {
  if (licCanWrite()) return true;
  if (a && LIC_OPEN_AFTER_TRIAL[a]) return true;
  var bar = (typeof licTrialBanner === 'function') ? licTrialBanner() : '';
  if (bar) {
    if (typeof toast === 'function') toast('الحفظ مقفول بعد التجربة — كود التفعيل فوق', true);
    try { var sb = document.getElementById('sysbar'); if (sb && sb.scrollIntoView) sb.scrollIntoView({ block: 'nearest' }); } catch (e) { }
  } else if (typeof toast === 'function') toast(licBlockedMsg(), true);
  return false;
}
function licBlockedMsg() {
  if (licTampered()) return (typeof enNow === 'function' && enNow() ? 'Trial locked because the device date changed. Your data is intact and can still be exported. Your activation code arrives on WhatsApp after payment.' : 'التجربة اتقفلت لأن تاريخ الجهاز اتغيّر. بياناتك زي ما هي وتقدر تنزّلها. كود التفعيل بيوصلك على واتساب بعد الدفع.');
  return (typeof enNow === 'function' && enNow() ? ('Trial ended after ' + LIC_TRIAL_DAYS + ' days. Your data is intact: you can view and export it, but no new saves. Activation code is on WhatsApp.') : ('التجربة خلصت (' + licAr(LIC_TRIAL_DAYS) + ' أيام). بياناتك زي ما هي وتقدر تشوفها وتنزّلها، بس مفيش حفظ جديد. كود التفعيل بيوصلك على واتساب بعد الدفع.'));
}
function licTrialBanner() {
  if (licActive()) return '';
  if (licTampered() || licDaysLeft() <= 0) return licBlockedMsg();
  if (licDaysLeft() <= 2) return (typeof enNow === 'function' && enNow() ? (licDaysLeft() + ' days left in your trial. Activation code is on WhatsApp.') : ('فاضل ' + licAr(licDaysLeft()) + ' يوم في التجربة. كود التفعيل بيوصلك على واتساب بعد الدفع.'));
  return '';
}

/* ---------- قائمة الإلغاء (اختياري، مابيمنعش الفتح لو فشلت) ---------- */
function licRevokedCheck() {
  var l = licStore();
  if (!LIC_API || !l || !l.c) return;
  fetch(licApiUrl('/api/revoked'), { method: 'GET' })
    .then(function (r) { return r.json(); })
    .then(function (j) {
      var list = Array.isArray(j) ? j : (j && (j.revoked || j.codes)) || [];
      DB.meta = DB.meta || {};
      DB.meta.revoked = list.map(String);
      DB.meta.revokedAt = new Date().toISOString();
      if (DB.meta.revoked.indexOf(String(l.c)) >= 0 || (l.code && DB.meta.revoked.indexOf(String(l.code)) >= 0)) {
        l.ok = false;
        if (typeof save === 'function') save({ quiet: true });
        toast('الكود ده اتلغى. كلّمنا ' + LIC_WA, true);
        if (typeof render === 'function') render();
      }
    })
    .catch(function () { });   /* الفشل مش بيمنع الفتح */
}

/* ---------- ترميز ---------- */
function licBytesToB64u(bytes) {
  var bin = '';
  for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function licB64uToBytes(s) {
  var b = String(s || '').replace(/-/g, '+').replace(/_/g, '/');
  while (b.length % 4) b += '=';
  var bin = atob(b);
  var out = new Uint8Array(bin.length);
  for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function licKeyAt(pub) {
  return crypto.subtle.importKey('spki', licB64uToBytes(pub), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
}
function licKey() { return licKeyAt(LIC_PUBS[0]); }
function licVerifySigned(token) {
  /* token = b64u(payload).b64u(sig) — بيرجع {ok, payload} */
  var raw = String(token || '').replace(/\s+/g, '');
  var parts = raw.split('.');
  if (parts.length !== 2) return Promise.resolve({ ok: false, err: 'الصيغة غلط' });
  var pb, sig, payload;
  try { pb = licB64uToBytes(parts[0]); sig = licB64uToBytes(parts[1]); } catch (e) { return Promise.resolve({ ok: false, err: 'مش مقروء' }); }
  try { payload = JSON.parse(new TextDecoder().decode(pb)); } catch (e) { return Promise.resolve({ ok: false, err: 'مش مقروء' }); }
  /* بنجرّب كل مفتاح في القايمة — القديم والجديد */
  return Promise.all(LIC_PUBS.map(function (pub) {
    return licKeyAt(pub)
      .then(function (key) { return crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, sig, pb); })
      .catch(function () { return false; });
  }))
    .then(function (results) {
      return results.some(Boolean) ? { ok: true, payload: payload } : { ok: false, err: 'توقيع غلط' };
    })
    .catch(function () { return { ok: false, err: 'مش قادر أتحقق في المتصفح ده' }; });
}

/* ---------- كود الاشتراك ND1 (مواصفة الوكيل التاني) ----------
   ND1.<b64u(payload)>.<b64u(sig)> — توقيع ES256 على بايتات الـpayload زي ما هي.
   payload: {v:1, s:shop-slug, m:months, u:"YYYY-MM-DD" (الانتهاء الجديد), x:issuedAt} */
var LIC_SUB_JWK = {
  kty: 'EC', crv: 'P-256',
  x: 'rt4--4HEVrmOffcGR5usRwLbiVo4EvRqVCBc48Vseoc',
  y: 'C2NUbhYbvoRXromVu3nz1tuusYzufzcux9rceCOcK5U'
};

/* التفعيل أونلاين مرة واحدة على الوركر — وبعدها التطبيق شغال أوفلاين بالتاريخ المحفوظ */
var LIC_SUB_API = (window.DOMAIN && DOMAIN.subApi) || 'https://nd-shops.pages.dev';
function licSubRenew(code) {
  var slug = String(LIC_PRODUCT || '');
  if (!LIC_SUB_API || !slug) return Promise.resolve({ ok: true, skipped: true });
  return fetch(String(LIC_SUB_API).replace(/\/$/, '') + '/api/renew', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ t: slug, code: String(code || '').trim() })
  }).then(function (r) {
    return r.json().then(function (j) { return { status: r.status, body: j || {} }; })
      .catch(function () { return { status: r.status, body: {} }; });
  }).then(function (res) {
    var b = res.body || {};
    if (res.status === 200 && (b.ok || b.until)) return { ok: true, until: String(b.until || '').slice(0, 10) };
    if (res.status === 403) return { ok: false, err: 'الكود ده لمحل تاني' };
    if (res.status === 409) return { ok: false, err: 'الكود ده اتستخدم قبل كده' };
    if (res.status === 400 || res.status === 404 || res.status === 422) {
      return { ok: false, err: String(b.error || 'الكود مش صح — اتأكد إنك نسخته كامل') };
    }
    return { ok: true, offline: true };   /* الوركر مش متاح؟ منقفلش العميل — التوقيع أوفلاين كفاية */
  }).catch(function () { return { ok: true, offline: true }; });
}

function licSubVerify(code) {
  var raw = String(code || '').trim().replace(/\s+/g, '');
  var parts = raw.split('.');
  if (parts.length !== 3 || parts[0] !== 'ND1') return Promise.resolve({ ok: false, err: 'صيغة الكود غلط — الكود بيبدأ بـ ND1' });
  var pb, sig, payload;
  try { pb = licB64uToBytes(parts[1]); sig = licB64uToBytes(parts[2]); } catch (e) { return Promise.resolve({ ok: false, err: 'الكود مش مقروء' }); }
  try { payload = JSON.parse(new TextDecoder().decode(pb)); } catch (e) { return Promise.resolve({ ok: false, err: 'الكود مش مقروء' }); }
  return crypto.subtle.importKey('jwk', LIC_SUB_JWK, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify'])
    .then(function (k) { return crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, k, sig, pb); })
    .then(function (ok) {
      if (!ok) return { ok: false, err: 'توقيع الكود غلط' };
      var u = String(payload.u || '').slice(0, 10);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(u)) return { ok: false, err: 'الكود مفيهوش تاريخ انتهاء' };
      var sh = String(payload.s || '');
      if (sh && sh !== String(LIC_PRODUCT)) return { ok: false, err: 'الكود ده لمحل تاني (' + sh + ')' };
      var used = (licStore() || {}).used || [];
      if (used.indexOf(raw) >= 0) return { ok: false, err: 'الكود ده اتستخدم قبل كده' };
      return { ok: true, sub: true, payload: payload, raw: raw };
    })
    .catch(function () { return { ok: false, err: 'مش قادر أتحقق في المتصفح ده' }; });
}

function licVerify(code) {
  if (String(code || '').trim().indexOf('ND1.') === 0) {
    return licSubVerify(code).then(function (r) {
      if (!r.ok) return r;
      var p = r.payload || {};
      /* بنحوّل الـpayload للشكل اللي licApply بيفهمه: الكود + المحل + الشهور + الانتهاء */
      var pl = { c: r.raw, s: String(p.s || ''), m: num(p.m), e: String(p.u || '').slice(0, 10), n: '' };
      return licSubRenew(r.raw).then(function (rv) {
        if (rv && rv.ok === false) return { ok: false, err: rv.err };
        if (rv && rv.until) pl.e = rv.until;
        return { ok: true, sub: true, payload: pl };
      });
    });
  }
  return licVerifySigned(code).then(function (r) {
    if (!r.ok) return r;
    var p = r.payload || {};
    if (!p.c) return { ok: false, err: 'الكود مش مقروء' };
    /* التوكن الموقّع من السيرفر فيه بصمة جهاز/منتج — ممنوع يتحسب كود تفعيل،
       وإلا أي حد يجيب توكن من الـendpoint ويفعّل ببلاش */
    var kind = String(p.type || p.typ || '').toLowerCase();
    if (kind.indexOf('token') >= 0) {
      return { ok: false, err: 'ده توكن جهاز مش كود تفعيل. حط كود التفعيل اللي وصلك بعد الدفع.' };
    }
    if (p.a && String(p.a).toLowerCase() !== String(LIC_PRODUCT).toLowerCase()) {
      return { ok: false, err: 'الكود ده بتاع منتج تاني' };
    }
    if (p.d && String(p.d).toUpperCase() !== licDevice()) {
      return { ok: false, err: 'الكود ده لجهاز تاني (' + String(p.d).toUpperCase() + '). كود جهازك إنت ' + licDevice() + ' — اطلب كود عليه.' };
    }
    /* كود قديم من غير كود جهاز جواه: لازم يتقفل على الجهاز عن طريق السيرفر مرة واحدة،
       وإلا أي كود يشتغل على أي جهاز */
    var needsServer = !p.d;
    if (p.e && String(p.e).slice(0, 10) < new Date().toISOString().slice(0, 10)) {
      return { ok: false, err: 'الكود ده انتهت صلاحيته — محتاج تجديد' };
    }
    r.needsServer = needsServer;
    return r;
  });
}

/* ---------- كود الجهاز ----------
   نفس نظام ND_LIC: رقم عشوائي ثابت شكله D-XXXX-XXXX-XXXX، بيتحفظ في المخزن وفي بيانات
   التطبيق (فيرجع بعد مسح بيانات المتصفح عن طريق ملف النسخة). ده الرقم اللي بيتعرض للعميل
   واللي أكواد التفعيل بتتشتق منه، وهو نفسه اللي بيتبعت للسيرفر. */
var LIC_DEV_KEY = 'nd.lic.id';
var LIC_DEV_RE = /^D-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
function licNewDeviceId() {
  var a = new Uint8Array(6);
  try { crypto.getRandomValues(a); } catch (e) { for (var i = 0; i < 6; i++) a[i] = Math.floor(Math.random() * 256); }
  var hex = '';
  for (var j = 0; j < a.length; j++) hex += ('0' + a[j].toString(16)).slice(-2);
  return 'D-' + hex.slice(0, 4).toUpperCase() + '-' + hex.slice(4, 8).toUpperCase() + '-' + hex.slice(8, 12).toUpperCase();
}
function licDevice() {
  DB.meta = DB.meta || {};
  var stored = '';
  try { stored = String(localStorage.getItem(LIC_DEV_KEY) || '').toUpperCase(); } catch (e) { }
  if (LIC_DEV_RE.test(stored)) {
    if (DB.meta.dev !== stored) { DB.meta.dev = stored; if (typeof save === 'function') save({ quiet: true }); }
    return stored;
  }
  var fromData = String(DB.meta.dev || '').toUpperCase();
  if (LIC_DEV_RE.test(fromData)) {
    try { localStorage.setItem(LIC_DEV_KEY, fromData); } catch (e) { }
    return fromData;
  }
  var id = licNewDeviceId();
  try { localStorage.setItem(LIC_DEV_KEY, id); } catch (e) { }
  DB.meta.dev = id;
  if (typeof save === 'function') save({ quiet: true });
  return id;
}

/* ---------- السيرفر ---------- */
function licApiUrl(p) { return LIC_API.replace(/\/+$/, '') + p; }
function licServerActivate(code, payload) {
  var clean = String(code).replace(/\s+/g, '');
  var unbound = !(payload && (payload.d || payload.device));
  if (!LIC_API) {
    if (unbound) return Promise.resolve({ ok: false, err: 'الكود ده مش مربوط بجهاز. ابعتلنا كود جهازك (' + licDevice() + ') على ' + LIC_WA + ' ونبعتلك كود جديد عليه.' });
    return Promise.resolve({ ok: true, offline: true, signed: true });
  }
  return new Promise(function (resolve) {
    (function () {
      var dev = licDevice();
      fetch(licApiUrl('/api/verify'), {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ code: clean, device: dev, product: LIC_PRODUCT })
      }).then(function (r) { return r.json().then(function (j) { return { status: r.status, j: j }; }); })
        .then(function (x) {
          var j = x.j || {};
          if (j.ok && j.token) { licSaveToken(j.token); resolve({ ok: true, token: j.token }); return; }
          if (x.status === 409 || j.error === 'device_mismatch') {
            resolve({ ok: false, err: 'الكود ده متفعّل على جهاز تاني. لو غيّرت الموبايل كلّمنا ' + LIC_WA + ' ونعملك كود جديد.' });
            return;
          }
          if (x.status === 400 || j.error === 'missing') { resolve({ ok: false, err: 'الكود ناقص أو مش مظبوط' }); return; }
          if (j.ok === false && j.error) { resolve({ ok: false, err: 'السيرفر رفض الكود: ' + j.error }); return; }
          resolve({ ok: false, err: 'مش قادر أأكد التفعيل دلوقتي. جرّب تاني بعد شوية.' });
        })
        .catch(function () {
          /* الشبكة وقعت: الكود المربوط بكود جهاز بنكمّل بيه أوفلاين،
             والكود القديم غير المربوط لأ — لازم يتقفل على جهاز أول مرة */
          if (unbound) { resolve({ ok: false, err: 'الكود ده محتاج نت أول مرة عشان يتربط بالجهاز. وصّل النت وجرّب تاني.' }); return; }
          resolve({ ok: true, offline: true, signed: true, warn: 'مفيش نت دلوقتي — التفعيل اتسجل على الجهاز. لما النت يرجع بنأكده مع السيرفر.' });
        });
    })();
  });
}
function licSaveToken(tok) {
  DB.meta = DB.meta || {};
  var l = DB.meta.lic || {};
  l.token = String(tok);
  l.at = new Date().toISOString();
  DB.meta.lic = l;
  if (typeof save === 'function') save({ quiet: true });
}
/* فحص التوكن أوفلاين: التوقيع + الكود + الجهاز + المنتج + الصلاحية */
function licCheckToken() {
  var l = licStore();
  if (!l || !l.c) return Promise.resolve(false);
  if (!l.token) { l.ok = true; return Promise.resolve(true); }   /* عميل قديم اتفعّل قبل السيرفر — بنسيبه يشتغل */
  return new Promise(function (resolve) {
    (function () {
      var dev = licDevice();
      licVerifySigned(l.token).then(function (r) {
        if (!r.ok) { l.ok = false; resolve(false); return; }
        var p = r.payload || {};
        var code = p.c || p.code || '';
        var dev2 = String(p.d || p.device || '').toUpperCase();
        var prod = p.p || p.product || '';
        var rawExp = Number(p.e || p.exp || p.t || 0);
        var expOk = !rawExp || rawExp > (rawExp > 1e12 ? Date.now() : Date.now() / 1000);
        /* السيرفر ممكن يوقّع كود العميل أو الكود الكامل — بنقبل الاتنين */
        var codeOk = !code || code === l.c || code === l.code;
        var ok = codeOk && (!dev2 || dev2 === dev) && (!prod || String(prod).toLowerCase() === String(LIC_PRODUCT).toLowerCase()) && expOk;
        l.ok = ok;
        if (!ok) l.err = 'التوكن مش مطابق للجهاز أو انتهت صلاحيته';
        resolve(ok);
      });
    })();
  });
}
/* إعادة تأكيد مع السيرفر عند الفتح — بس لو النت شغال ومفيش توكن */
function licRecheck() {
  var l = licStore();
  if (!LIC_API || !l || !l.c || !l.code) return;
  (function () {
    var dev = licDevice();
    fetch(licApiUrl('/api/verify'), {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ code: l.code, device: dev, product: LIC_PRODUCT })
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (j && j.token) { licSaveToken(j.token); }
      else if (j && j.error === 'device_mismatch') {
        l.ok = false; if (typeof save === 'function') save({ quiet: true });
        toast('الكود ده مسجل على جهاز تاني. كلّمنا ' + LIC_WA, true);
        if (typeof render === 'function') render();
      }
    }).catch(function () { });
  })();
}

/* ---------- الشاشات ---------- */
function licCard() {
  var l = licStore();
  var active = licActive();
  return '<div class="sec"><div class="sec-head"><h2>التفعيل</h2></div><div class="card">' +
    '<div class="kv"><span class="k">الحالة</span><span class="v">' + (active ? 'مفعّل بالكامل' : (l && l.c ? 'اشتراك منتهي — وضع قراءة' : 'تجربة')) + '</span></div>' +
    (l && l.c
      ? '<div class="kv"><span class="k">كود العميل</span><span class="v mono" dir="ltr">' + esc(String(l.c).indexOf('ND1.') === 0 ? ('ND1…' + String(l.c).slice(-6)) : l.c) + '</span></div>' +
        licSubLine() +
        (l.n ? '<div class="kv"><span class="k">الاسم</span><span class="v">' + esc(l.n) + '</span></div>' : '')
      : '<div class="kv"><span class="k">' + ((typeof enNow === 'function' && enNow()) ? 'Trial remaining' : 'باقي من التجربة') + '</span><span class="v mono">' + ((typeof enNow === 'function' && enNow()) ? (licDaysLeft() + ' of ' + LIC_TRIAL_DAYS + ' days') : (arNum(licDaysLeft()) + ' من ' + arNum(LIC_TRIAL_DAYS) + ' أيام')) + '</span></div>' +
        '<div class="hintline">' + ((typeof enNow === 'function' && enNow()) ? (LIC_TRIAL_DAYS + '-day trial from first launch. Your activation code arrives on WhatsApp after payment.') : ('التجربة ' + arNum(LIC_TRIAL_DAYS) + ' أيام من أول فتح للتطبيق. كود التفعيل بيوصلك على واتساب بعد الدفع.')) + '</div>') +
    '<div class="kv"><span class="k">السعر</span><span class="v mono">' + priceLine() + '</span></div>' +
    '<div class="btn-row mt12"><button class="btn primary block" data-a="lic-open" type="button">' + (active ? 'تغيير كود التفعيل' : 'إدخال كود التفعيل') + '</button></div>' +
    licRenewBtn() +
    '<div class="btn-row mt8">' + licWaBtn('اطلب كود التفعيل على واتساب ') + '</div></div></div>';
}
function licSheet() {
  openSheet(sheetHead('كود التفعيل') +
    '<div class="note mb8">الصق كود التفعيل اللي وصلك بعد الدفع. التفعيل بيتسجل على الجهاز ده، والكود بيشتغل على جهاز واحد.</div>' +
    '<div class="kv"><span class="k">كود جهازك</span><span class="v mono" dir="ltr" id="lic-dev">' + esc(licDevice()) + '</span><button class="btn sm" data-a="lic-copy" type="button">انسخ</button></div>' +
    '<div class="kv"><span class="k">السعر</span><span class="v mono">' + priceLine() + '</span></div>' +
    '<div class="hintline mb8">لو طلبت كود تفعيل، ابعتهوملنا مع كود الجهاز ده.</div>' +
    '<div class="field"><label for="lic-code">الكود</label><textarea id="lic-code" style="min-height:110px;direction:ltr;font-size:12px" placeholder="..."></textarea></div>' +
    '<div id="lic-msg" class="hintline" role="alert" aria-live="polite"></div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="lic-save" type="button">تفعيل</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">إغلاق</button></div>' +
    '<div class="btn-row mt8">' + licWaBtn('مش عندك كود؟ كلّمنا على واتساب ') + '</div>', 'كود التفعيل');
}
function licApply(code, payload) {
  DB.meta = DB.meta || {};
  var prev = DB.meta.lic || {};
  var exp = String(payload.e || payload.exp || '').slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(exp)) exp = '';
  /* التجديد من تاريخ الانتهاء: الكود الجاي بيحمل تاريخ الانتهاء الجديد الموقّع،
     ولو الكود أقدم من الاشتراك الحالي مش بنقصّ المدة */
  var prevExp = String(prev.exp || '').slice(0, 10);
  if (exp && prevExp && exp < prevExp) exp = prevExp;
  DB.meta.lic = {
    c: payload.c, n: payload.n || '', at: payload.t || '',
    code: String(code).replace(/\s+/g, ''), token: prev.token || '', ok: true,
    exp: exp, shop: String(payload.s || payload.shop || ''), months: num(payload.m) || 0
  };
  /* الكود الموقّع بيتسجل كـ«مستخدم» — منع إعادة استخدامه أوفلاين */
  if (String(payload.c || '').indexOf('ND1.') === 0) {
    var used = (prev.used || []).slice();
    if (used.indexOf(payload.c) < 0) used.push(payload.c);
    DB.meta.lic.used = used.slice(-40);
  }
  save();
}
document.addEventListener('DOMContentLoaded', function () {
  setTimeout(function () {
    try {
      if (!licStore() || !licStore().c) return;
      licRevokedCheck();
      licCheckToken().then(function (ok) {
        if (!ok) {
          if (typeof render === 'function') render();
          toast('التفعيل مش مطابق للجهاز ده أو انتهت صلاحيته. كلّمنا ' + LIC_WA, true);
        } else if (!licStore().token) licRecheck();
      });
    } catch (e) { }
  }, 2000);
});

/* ---------- القفل الكامل بعد التجربة (موديل هيام — ٣٠ ديسمبر) ----------
   بعد ٧ أيام التطبيق كله بيتقفل: المنيو والشاشات والكتابة — مش الحفظ بس.
   شاشة القفل بتحمل رقم صاحب المحل من DB.settings.phone (مش رقمنا)، والتفعيل
   بيتعمل من الشاشة نفسها، لأن بعد القفل مفيش طريق تاني للتفعيل.
   الديمو مبيتقفلش أبدًا. */
function licShopPhone() {
  try { return String((DB.settings || {}).phone || '').replace(/\D/g, ''); } catch (e) { return ''; }
}
function licShopName() {
  try { return String((DB.settings || {}).name || (D() || {}).name || ''); } catch (e) { return ''; }
}
function licFullLocked() {
  if (typeof DEMO !== 'undefined' && DEMO) return false;
  if (licActive()) return false;
  /* اشتراك خلص: وضع قراءة مش قفل — الشاشات بتتفتح والتعديل مقفول، والبيانات زي ما هي */
  var l = licStore();
  if (l && l.c) return false;
  return licDaysLeft() <= 0;
}
/* سطر «اشتراكك ساري لحد …» + زرار التجديد */
function licSubLine() {
  var l = licStore();
  if (!l || !l.c) return '';
  var e = licExpISO();
  if (!e) return '';
  var d = licDaysToExp();
  var when = arDigits((typeof fullDate === 'function') ? fullDate(e) : e);
  var tone = d < 0 ? 'color:#b42318;font-weight:800' : (d <= 7 ? 'color:#b45309;font-weight:800' : '');
  var txt = d < 0 ? ('اشتراكك خلص في ' + when + ' — التطبيق في وضع قراءة، وبياناتك زي ما هي')
                  : ('اشتراكك ساري لحد ' + when + (d <= 7 ? ' — باقي ' + arNum(d) + ' يوم' : ''));
  return '<div class="kv" style="' + tone + '"><span class="k">الاشتراك</span><span class="v">' + esc(txt) + '</span></div>';
}
function licRenewBtn() {
  var l = licStore();
  if (!l || !l.c) return '';
  return '<div class="btn-row mt8"><a class="btn block" style="text-align:center;text-decoration:none" href="' + LIC_WA_URL + '?text=' +
    encodeURIComponent('عايز أجدّد اشتراك ' + ((window.DOMAIN && DOMAIN.name) || '') + ' — كود العميل ' + l.c) +
    '" target="_blank" rel="noopener">جدّد الاشتراك</a></div>';
}
/* رابط صفحة المنتج — الباب اللي صاحب المحل بيدفع منه بعد ما التجربة تخلص. */
function licProductUrl() {
  var slug = '';
  try { slug = String((window.DOMAIN && DOMAIN.slug) || ''); } catch (e) { }
  return slug ? ('https://nextdigital-eg.github.io/nd-apps/app-' + slug + '.html')
              : 'https://nextdigital-eg.github.io/nd-apps/catalog.html';
}
/* كود الجهاز في ٤ خانات منفصلة — الشرطة بين الخانات بدل ما تتكتب، فالفراغات بقت
   مقصودة وشكلها مفهوم (شكل أكواد التفعيل). النسخ بياخد الكود كامل بشرطاته. */
function licDevBoxes() {
  var parts = String(licDevice() || '').split('-');
  var st = 'flex:1;background:#f7f4ec;border:1px solid #d9d2c5;border-radius:10px;padding:11px 2px;text-align:center;' +
    'font-size:16px;direction:ltr;unicode-bidi:plaintext;white-space:nowrap;font-family:ui-monospace,Menlo,Consolas,monospace';
  var out = [];
  for (var i = 0; i < parts.length; i++) {
    if (i) out.push('<span style="color:#b8ae9c;font-size:14px">-</span>');
    out.push('<span style="' + st + '">' + esc(parts[i]) + '</span>');
  }
  return out.join('');
}
function licLockMarkup() {
  var ph = licShopPhone();
  var shop = licShopName();
  var wa = ph ? ('https://wa.me/20' + ph.replace(/^0+/, '')) : '';
  var card = 'max-width:430px;width:100%;background:#fffdf8;border:1px solid #d9d2c5;border-radius:18px;padding:22px;text-align:right';
  var h = '<div class="lic-lock-all" dir="rtl" style="position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:#efe9dd;font-family:\'Noto Sans Arabic\',Tahoma,sans-serif;padding:16px;overflow:auto">' +
    '<div style="' + card + '">' +
    '<h2 style="margin:0 0 6px;font-size:20px;font-weight:800">التجربة خلصت</h2>' +
    '<p style="margin:0 0 14px;font-size:13.5px;line-height:1.95;color:#6b6459">التطبيق اتقفل بعد ' + licAr(LIC_TRIAL_DAYS) + ' أيام تجربة. بياناتك كلها محفوظة زي ما هي — مفيش حاجة اتمسحت.</p>' +
    (shop ? '<div style="font-size:13.5px;font-weight:700;margin:0 0 4px">' + esc(shop) + '</div>' : '') +
    (ph
      ? '<div style="font-size:13px;color:#6b6459;margin:0 0 10px">صاحب المحل: <span dir="ltr" style="font-weight:700;color:#1c1a17">' + esc(ph) + '</span></div>' +
        '<div style="display:flex;gap:8px;margin:0 0 14px"><a href="tel:' + esc(ph) + '" style="flex:1;text-align:center;text-decoration:none;background:#f1ece1;color:#1c1a17;border-radius:11px;padding:11px;font-size:13px;font-weight:700">اتصل بالمحل</a>' +
        '<a href="' + wa + '" target="_blank" rel="noopener" style="flex:1;text-align:center;text-decoration:none;background:#0f6b52;color:#fff;border-radius:11px;padding:11px;font-size:13px;font-weight:700">واتساب المحل</a></div>'
      : '<div style="font-size:12.5px;color:#8a3b2e;margin:0 0 12px">رقم المحل مش متسجّل في التطبيق.</div>') +
    '<div style="border-top:1px solid #e7e0d3;padding-top:12px">' +
    '<div style="font-size:12.5px;color:#6b6459;margin-bottom:6px">كود الجهاز</div>' +
    '<div style="display:flex;gap:8px;align-items:center;margin-bottom:12px">' +
    '<div id="liclock-dev" dir="ltr" style="flex:1;display:flex;gap:5px">' + licDevBoxes() + '</div>' +
    '<button type="button" id="liclock-copy" style="border:0;border-radius:10px;padding:11px 13px;background:#f1ece1;font:inherit;font-size:13px;cursor:pointer">انسخ</button></div>' +
    '<div style="font-size:12.5px;color:#6b6459;margin-bottom:6px">معاك كود تفعيل؟ الصقه هنا</div>' +
    '<input id="liclock-code" dir="ltr" placeholder="..." style="width:100%;box-sizing:border-box;padding:12px;border:1px solid #d9d2c5;border-radius:10px;font:inherit;font-size:13px;margin-bottom:10px">' +
    '<button type="button" id="liclock-go" style="width:100%;border:0;border-radius:11px;padding:13px;background:#0f6b52;color:#fff;font:inherit;font-size:14.5px;font-weight:800;cursor:pointer">فعّل التطبيق</button>' +
    '<p id="liclock-msg" role="alert" aria-live="polite" style="min-height:20px;margin:9px 0 0;font-size:12.5px;color:#8a3b2e"></p>' +
    '</div>' +
    '<div style="border-top:1px solid #e7e0d3;margin-top:10px;padding-top:10px;font-size:12px;color:#6b6459">' +
    'بياناتك ملكك: <button type="button" data-a="backup" style="border:0;background:none;color:#0f6b52;font:inherit;font-weight:700;cursor:pointer;padding:0">نزّل نسخة احتياطية</button>' +
    '</div>' +
    '<div style="margin-top:8px;font-size:11.5px;color:#8b8478">لتفعيل التطبيق: ' +
    '<a href="' + licProductUrl() + '" target="_blank" rel="noopener" style="color:#0f6b52;font-weight:700;text-decoration:none">صفحة المنتج</a></div>' +
    '</div></div>';
  return h;
}
function licLockActivate() {
  var el = document.getElementById('liclock-code');
  var msg = document.getElementById('liclock-msg');
  var code = String((el && el.value) || '').trim();
  var say = function (t) { if (msg) msg.textContent = t; };
  if (!code) { say('الصق الكود الأول'); return; }
  say('بنفحص الكود…');
  licVerify(code).then(function (r) {
    if (!r.ok) { say(r.err || 'الكود مش مظبوط'); return; }
    licServerActivate(code, r.payload).then(function (sv) {
      if (!sv.ok) { say(sv.err || 'مش قادر أفعّل دلوقتي'); return; }
      licApply(code, r.payload);
      licCheckToken().then(function (tokOk) {
        if (!tokOk) {
          DB.meta.lic = null; try { save(); } catch (e) { }
          say('التفعيل مش مطابق للكود أو الجهاز.');
          return;
        }
        licUnlockScreen();
        try { if (typeof render === 'function') render(); } catch (e) { }
        try { if (typeof toast === 'function') toast('اتفعّل — كود العميل ' + r.payload.c); } catch (e) { }
      });
    });
  });
}
function licUnlockScreen() {
  var d = document.querySelector('.lic-lock-all');
  if (d && d.parentNode) d.parentNode.removeChild(d);
  try { document.body.style.overflow = ''; } catch (e) { }
}
function licShowFullLock() {
  if (typeof document === 'undefined' || !document.body) return false;
  if (!licFullLocked()) return false;
  if (document.querySelector('.lic-lock-all')) return true;
  var wrap = document.createElement('div');
  wrap.innerHTML = licLockMarkup();
  var node = wrap.firstChild;
  document.body.appendChild(node);
  var go = document.getElementById('liclock-go'); if (go) go.onclick = licLockActivate;
  var cp = document.getElementById('liclock-copy');
  if (cp) cp.onclick = function () {
    var dv = licDevice();
    var done = function () { try { if (typeof toast === 'function') toast('اتنسخ كود الجهاز: ' + dv); } catch (e) { } };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(dv).then(done).catch(done);
      else done();
    } catch (e) { done(); }
  };
  try { document.body.style.overflow = 'hidden'; } catch (e) { }
  return true;
}
(function () {
  function go() { try { licShowFullLock(); } catch (e) { } }
  try {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(go, 500); setTimeout(go, 2500); });
    else { setTimeout(go, 500); setTimeout(go, 2500); }
    document.addEventListener('click', function () { if (document.querySelector('.lic-lock-all')) return; setTimeout(go, 60); }, true);
  } catch (e) { }
})();
