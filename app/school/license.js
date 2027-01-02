/* مدرسة برو — بوابة الترخيص (محرّك المدرسة مختلف عن الـ٩٢ تطبيق، فالبوابة دي مكتوبة لمحرّكه).
   - تجربة ٧ أيام من أول تشغيل.
   - بعدها: القراءة والطباعة والتصدير شغالين، والكتابة (save) مقفولة لحد كود تفعيل موقّع.
   - الكود بيتحقق منه أوفلاين بنفس مفاتيح الشركة. */
'use strict';
var LIC_PUBS = [
  'MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAExn-g-TYcv7sNEQna_y5RYfxXUHJ5LGN7QTAKkquV3fclwZlpyrqDJHRYcQiv8ssJFyY25JrL4agSPhrWnmSPYg',
  'MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEeWSJi8KHeMRNJg1vVzk-tdtxp8HcvK42A826eNe-DDHN0kBuLgUwCd7sVVOL6MeEqzOgAkVQ7qWhCnETfJF06Q'
];
var LIC_PUB = LIC_PUBS[0];
var LIC_PRODUCT = 'school';
var LIC_TRIAL_DAYS = 7;
var LIC_DEV_KEY = 'school.lic.dev';
var LIC_DEV_RE = /^[A-Z0-9-]{6,40}$/;
var LIC_WA_URL = 'https://wa.me/201041665487';

function licNum(n) { try { return String(n == null ? '' : n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); } catch (e) { return String(n); } }
function licStore() { if (typeof DB !== 'object' || !DB) return null; DB.meta = DB.meta || {}; return DB.meta.lic || null; }
function licPersist() { try { if (typeof KEY === 'string' && DB) localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) { } }
function licExpISO() { var l = licStore(); return (l && l.exp) || ''; }
function licExpired() { var e = licExpISO(); if (!e) return false; var t = Date.parse(e + 'T23:59:59'); return !isNaN(t) && t < Date.now(); }
function licActive() { var l = licStore(); if (!l || !l.c) return false; return l.ok !== false && !licExpired(); }
function licTrial() {
  DB.meta = DB.meta || {};
  var t = DB.meta.trial;
  if (!t || !t.s) { t = { s: new Date().toISOString(), l: new Date().toISOString() }; DB.meta.trial = t; licPersist(); }
  return t;
}
function licTouch() {
  var t = licTrial(), now = Date.now(), last = Date.parse(t.l || t.s);
  if (now < last - 86400000) { t.x = true; DB.meta.trial = t; licPersist(); }
  else if (!t.x && now > last) { t.l = new Date(now).toISOString(); licPersist(); }
  return t;
}
function licTampered() { return !!licTouch().x; }
function licDaysLeft() {
  var t = licTrial(); var start = Date.parse(t.s);
  if (isNaN(start)) return LIC_TRIAL_DAYS;
  return Math.max(0, LIC_TRIAL_DAYS - Math.floor((Date.now() - start) / 86400000));
}
function licCanWrite() { return licActive() || (licDaysLeft() > 0 && !licTampered()); }
function licBlockedMsg() {
  if (licTampered()) return 'التجربة اتقفلت لأن تاريخ الجهاز اتغيّر. بياناتك زي ما هي وتقدر تطبعها وتنزّلها. كود التفعيل بيوصلك على واتساب.';
  return 'التجربة خلصت (٧ أيام). بياناتك زي ما هي وتقدر تشوفها وتطبعها، بس مفيش حفظ جديد. كود التفعيل بيوصلك على واتساب بعد الدفع.';
}
function licTrialBanner() {
  if (licActive()) return '';
  if (licTampered() || licDaysLeft() <= 0) return licBlockedMsg();
  if (licDaysLeft() <= 2) return 'فاضل ' + licNum(licDaysLeft()) + ' يوم في التجربة. كود التفعيل بيوصلك على واتساب.';
  return '';
}
function licSave() {
  DB.meta = DB.meta || {};
  DB.meta.lic = DB.meta.lic || {};
  licPersist();
}
function licApply(p, code) {
  DB.meta = DB.meta || {};
  var prev = DB.meta.lic || {};
  DB.meta.lic = { c: String(code || prev.c || ''), exp: (p && p.exp) || '', ok: true, at: new Date().toISOString(), dev: (p && p.dev) || '' };
  licSave();
  return { ok: true };
}
function licOpenSheet() {
  var l = licStore();
  var st = licActive() ? ('مفعّل' + (licExpISO() ? ' لحد ' + licExpISO() : '')) : (l && l.c ? 'اشتراك منتهي — وضع قراءة' : 'تجربة');
  var html = '<h3>الترخيص</h3>'
    + '<div style="padding:8px 0">الحالة: <b>' + st + '</b></div>'
    + (licActive() ? '' : '<div style="padding:8px 0">باقي من التجربة: <b>' + licNum(licDaysLeft()) + '</b> من ' + licNum(LIC_TRIAL_DAYS) + ' أيام</div>')
    + '<input id="lic-code" placeholder="الصق كود التفعيل" style="width:100%;padding:10px;margin:8px 0;border:1px solid #cbd5e1;border-radius:10px">'
    + '<button onclick="licDoActivate()" style="width:100%;padding:12px;border:0;border-radius:10px;background:#0f766e;color:#fff;font-weight:700">تفعيل</button>'
    + '<div style="margin-top:10px"><a href="' + LIC_WA_URL + '" target="_blank" rel="noopener">كلّمنا على واتساب</a></div>';
  var v = document.getElementById('sheet');
  if (v) { v.innerHTML = html; v.classList.add('on'); v.style.display = 'block'; }
}
function licDoActivate() {
  var el = document.getElementById('lic-code');
  var code = el ? String(el.value || '').trim() : '';
  if (!code) return;
  licVerify(code).then(function (r) {
    if (r && r.ok) { licApply(r.payload || {}, code); if (typeof toast === 'function') toast('اتفعّل — شغال بالكامل'); try { document.getElementById('sheet').classList.remove('on'); } catch (e) { } if (typeof render === 'function') render(); }
    else if (typeof toast === 'function') toast((r && r.err) || 'الكود مش مقبول', true);
  });
}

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
function licPaintBanner() {
  var v = document.getElementById('view'); if (!v) return;
  var old = document.getElementById('lic-bar'); if (old && old.parentNode) old.parentNode.removeChild(old);
  var b = licTrialBanner(); if (!b) return;
  var d = document.createElement('div');
  d.id = 'lic-bar';
  d.style.cssText = 'background:#fef3c7;border:1px solid #f59e0b;border-radius:10px;padding:10px;margin:8px 0;font:600 13px/1.6 system-ui;color:#78350f';
  d.innerHTML = b + ' <a href="#" onclick="licOpenSheet();return false" style="color:#b45309;font-weight:800">تفعيل</a>';
  v.insertBefore(d, v.firstChild);
}
document.addEventListener('DOMContentLoaded', function () {
  try {
    if (typeof render === 'function' && !window.__licWrapped) {
      var _r = render;
      window.render = function () { var out = _r.apply(this, arguments); try { licPaintBanner(); } catch (e) { } return out; };
      window.__licWrapped = true;
      try { render(); } catch (e) { }
    }
  } catch (e) { }
});
