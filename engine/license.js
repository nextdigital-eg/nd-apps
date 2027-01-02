/* ميت — كل تطبيق بيحمّل نسخته في app/<slug>/license.js. التعديل هنا مش بيوصل لأي تطبيق. */
/* التفعيل — توقيع رقمي ECDSA P-256 + ربط بالجهاز عن طريق سيرفر الأكواد.
   - الكود نفسه موقّع بالمفتاح السري عندنا؛ التطبيق بيتحقق منه بالمفتاح العام ده.
   - التفعيل بيتبعت للسيرفر (كود + بصمة جهاز + المنتج) والسيرفر بيرجّع توكن موقّع
     فيه الكود + أول ١٦ حرف من بصمة الجهاز + المنتج + تاريخ الانتهاء.
   - التوكن بيتحقق منه أوفلاين بنفس المفتاح العام، فالعميل الدافع بيكمّل من غير نت.
   - لو السيرفر مش متظبط (LIC_API فاضي) التطبيق بيعتمد على توقيع الكود بس. */
var LIC_PUB = 'MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAExn-g-TYcv7sNEQna_y5RYfxXUHJ5LGN7QTAKkquV3fclwZlpyrqDJHRYcQiv8ssJFyY25JrL4agSPhrWnmSPYg';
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
})(), currency: 'جنيه', note: 'مرة واحدة — مفيش اشتراك شهري' };
function priceLine() {
  if (PRICE.once == null) return (typeof enNow === 'function' && enNow()) ? 'Price on request — activation code on WhatsApp' : ('السعر من العرض الرسمي — كود التفعيل بيوصلك على واتساب');
  return (typeof enNow === 'function' && enNow()) ? ('EGP ' + fmtNum(PRICE.once) + ' one-time, no monthly subscription') : (fmtNum(PRICE.once) + '\u00a0' + PRICE.currency + ' ' + PRICE.note);
}
function licWaBtn(label) { return '<a class="btn block" style="text-align:center;text-decoration:none" href="' + LIC_WA_URL + '" target="_blank" rel="noopener">' + (label || 'كلّمنا على واتساب') + '</a>'; }

function licStore() { DB.meta = DB.meta || {}; return DB.meta.lic || null; }
/* licActive بيقرا نتيجة فحص التوكن اللي بتتحسب مرة عند الفتح (مش بيعمل تشفير متزامن) */
function licActive() { var l = licStore(); if (!l || !l.c) return false; return l.ok !== false; }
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
function licCanWrite() { return licActive() || licDaysLeft() > 0; }

/* ---------- بوابة واحدة لكل مسار بيكتب بيانات ----------
   التجربة المنتهية = قراءة وطباعة وتصدير ونسخ احتياطي، ومفيش أي كتابة.
   أي زرار جديد بيكتب لازم يتضاف هنا، وإلا يبقى بيسرّب قيمة بعد انتهاء التجربة. */
/* قاعدة القفل بعد انتهاء التجربة:
   - الترخيص الساري: كل حاجة مسموحة (licCanWrite).
   - الترخيص المنتهي: مسموح بس اللي في اللستة دي (قراءة/تنقل/تصدير/طباعة/إعدادات التطبيق/دخول الكود).
   - أي أكشن تاني — بما فيهم أي أكشن جديد يتضاف بعد كده — مقفول افتراضيًا. */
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
function licKey() {
  return crypto.subtle.importKey('spki', licB64uToBytes(LIC_PUB), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
}
function licVerifySigned(token) {
  /* token = b64u(payload).b64u(sig) — بيرجع {ok, payload} */
  var raw = String(token || '').replace(/\s+/g, '');
  var parts = raw.split('.');
  if (parts.length !== 2) return Promise.resolve({ ok: false, err: 'الصيغة غلط' });
  var pb, sig, payload;
  try { pb = licB64uToBytes(parts[0]); sig = licB64uToBytes(parts[1]); } catch (e) { return Promise.resolve({ ok: false, err: 'مش مقروء' }); }
  try { payload = JSON.parse(new TextDecoder().decode(pb)); } catch (e) { return Promise.resolve({ ok: false, err: 'مش مقروء' }); }
  return licKey()
    .then(function (key) { return crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, sig, pb); })
    .then(function (ok) { return ok ? { ok: true, payload: payload } : { ok: false, err: 'توقيع غلط' }; })
    .catch(function () { return { ok: false, err: 'مش قادر أتحقق في المتصفح ده' }; });
}
function licVerify(code) {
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
    '<div class="kv"><span class="k">الحالة</span><span class="v">' + (active ? 'مفعّل بالكامل' : 'تجربة') + '</span></div>' +
    (active
      ? '<div class="kv"><span class="k">كود العميل</span><span class="v mono">' + esc(l.c) + '</span></div>' +
        (l.n ? '<div class="kv"><span class="k">الاسم</span><span class="v">' + esc(l.n) + '</span></div>' : '')
      : '<div class="kv"><span class="k">' + ((typeof enNow === 'function' && enNow()) ? 'Trial remaining' : 'باقي من التجربة') + '</span><span class="v mono">' + ((typeof enNow === 'function' && enNow()) ? (licDaysLeft() + ' of ' + LIC_TRIAL_DAYS + ' days') : (licAr(licDaysLeft()) + ' من ' + licAr(LIC_TRIAL_DAYS) + ' أيام')) + '</span></div>' +
        '<div class="hintline">' + ((typeof enNow === 'function' && enNow()) ? (LIC_TRIAL_DAYS + '-day trial from first launch. Your activation code arrives on WhatsApp after payment.') : ('التجربة ' + licAr(LIC_TRIAL_DAYS) + ' أيام من أول فتح للتطبيق. كود التفعيل بيوصلك على واتساب بعد الدفع.')) + '</div>') +
    '<div class="kv"><span class="k">السعر</span><span class="v mono">' + priceLine() + '</span></div>' +
    '<div class="btn-row mt12"><button class="btn primary block" data-a="lic-open" type="button">' + (active ? 'تغيير كود التفعيل' : 'إدخال كود التفعيل') + '</button></div>' +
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
  DB.meta.lic = { c: payload.c, n: payload.n || '', at: payload.t || '', code: String(code).replace(/\s+/g, ''), token: prev.token || '', ok: true };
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
