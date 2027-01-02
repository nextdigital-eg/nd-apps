/* ===== محرّك المصنع v2 — النواة =====
   كل تطبيق = نفس الملفات + domain.js خاص بالمجال.
   v2: تخزين آمن (نسخ تلقائية + استرجاع من تلف)، فهرس للسرعة، شيتات بإتاحة،
   شريط حالة للنظام، أدوات تصدير. */
'use strict';
var DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
var MONTHS_EN = ['January','February','March','April','May','June','July','August','September','October','November','December'];
var DAYS_EN = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function enNow() { return (typeof langNow === 'function') && langNow() === 'en'; }
function monthName(i) { return enNow() ? (MONTHS_EN[i] || '') : (MONTHS[i] || ''); }
function dayName(i) { return enNow() ? (DAYS_EN[i] || '') : (DAYS[i] || ''); }
var APP_VER = 2, APP_REL = '3.6', BUILD_ID = 'dev';
var DB = null;
var UI = { tab: 'home', q: '', filter: 'all', rec: null, mod: '', month: '', locked: false, campSeg: null, campShow: false, more: '' };
var SAVE_STATE = { at: 0, ok: true, msg: '' };

function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function uid(p) { return p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function pad(n) { return String(n).padStart(2, '0'); }
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function attr(s) { return esc(s).replace(/\n/g, ' '); }
function normDigits(v) {
  return String(v == null ? '' : v)
    .replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 0x0660); })
    .replace(/[\u06F0-\u06F9]/g, function (c) { return String(c.charCodeAt(0) - 0x06F0); })
    .replace(/[\u066B]/g, '.').replace(/[\u066C]/g, '');
}
function num(v) { var n = Number(normDigits(v).replace(/[^\d.-]/g, '')); return isFinite(n) ? n : 0; }
/* تحقق صارم من حقل رقمي: {ok,value} أو {ok:false,err} — مفيش حفظ صامت لقيمة غلط */
function numField(el, label, opts) {
  opts = opts || {};
  var raw = String((el && el.value) != null ? el.value : '').trim();
  if (raw === '') {
    if (opts.def != null) return { ok: true, value: opts.def };
    return { ok: false, err: 'اكتب ' + label };
  }
  var s = normDigits(raw).replace(/[\s\u00A0]/g, '');
  if (!/^\d*\.?\d+$/.test(s)) return { ok: false, err: label + ': اكتب رقم بس (أرقام عربية أو إنجليزية)، من غير حروف أو رموز' };
  var n = Number(s);
  if (!isFinite(n)) return { ok: false, err: label + ': الرقم مش مفهوم' };
  if (opts.min != null && n < opts.min) return { ok: false, err: label + ': لازم ' + opts.min + ' أو أكتر' };
  return { ok: true, value: Math.round(n * 100) / 100 };
}

/* تحويل الأرقام العربية/الفارسية لإنجليزي وانت بتكتب */
document.addEventListener('input', function (e) {
  var t = e.target;
  if (!t || (t.tagName !== 'INPUT' && t.tagName !== 'TEXTAREA')) return;
  /* خانات الفلوس والكمية بتفضل عربي — القاعدة: اللي بيتعرض للعميل عربي */
  if (t.id === 'f-qty' || t.id === 'f-price' || t.id === 'f-amount' || t.id === 'f-fee') return;
  var v = t.value;
  if (typeof v !== 'string' || !/[\u0660-\u0669\u06F0-\u06F9\u066B\u066C]/.test(v)) return;
  var pos = t.selectionStart, before = v.length;
  t.value = normDigits(v);
  try { var d = t.value.length - before; t.setSelectionRange(pos + d, pos + d); } catch (err) { }
});

/* أول ما تدخل خانة رقمية فيها رقم جاهز، الرقم بيتحدد كله */
var _selPending = null;
document.addEventListener('focusin', function (e) {
  var t = e.target;
  if (!t || t.tagName !== 'INPUT') return;
  var im = (t.getAttribute('inputmode') || '').toLowerCase();
  if (im !== 'numeric' && im !== 'decimal' && t.type !== 'number') return;
  try { t.select(); } catch (err) { }
  _selPending = t;
}, true);
document.addEventListener('pointerup', function () {
  if (_selPending) { try { _selPending.select(); } catch (err) { } _selPending = null; }
}, true);
document.addEventListener('input', function (e) {
  if (_selPending && e.target === _selPending) _selPending = null;
}, true);

/* ---------- أرقام وتواريخ ---------- */
/* كل الأرقام اللي بتظهر في واجهة التطبيقات لاتينية (0-9).
   السبب: ٥ العربية-هندية بتتكتب دايرة فبتتقري صفر — لبس حقيقي على المحل.
   النقطة الواحدة دي هي اللي بتمر منها كل الأرقام المعروضة. */

/* ============================================================
   أيقونات SVG مرسومة جوّه الكود — مش إيموجي ومش رموز خطوط
   (الإيموجي بيتحوّل مربع فاضي على أجهزة كتير، وخصوصًا أندرويد قديم)
   كل أيقونة بتاخد currentColor فبتشتغل في الوضعين.
   ============================================================ */
var SVG_ICON = {
  search: '<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M16.5 16.5 21 21" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  bell: '<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><path d="M12 3a6 6 0 0 0-6 6v4l-2 4h16l-2-4V9a6 6 0 0 0-6-6Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10 20a2 2 0 0 0 4 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  close: '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M20 6 9 17l-5-5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

/* الأرقام المعروضة: عربية-هندية (٠١٢٣) — المخزّن والمدخل والتصدير بيفضلوا لاتيني */
var AR_DIGITS = ['\u0660', '\u0661', '\u0662', '\u0663', '\u0664', '\u0665', '\u0666', '\u0667', '\u0668', '\u0669'];
/* الأرقام لاتينية في الواجهة كلها — الأرقام الهندية بتطلع مربعات/شرط
   على أجهزة كتير من غير خط عربي كامل، والتطبيق كله فلوس وعدادات.
   التصدير والطباعة لاتيني أصلاً، فبقى الشكل واحد في كل حاجة. */
function arDigits(str) {
  return String(str == null ? '' : str);
}
function arNum(v) { return arDigits(String(v == null ? '' : v)); }

/* تنسيق رقم بفاصلة الآلاف من غير toLocaleString (أسرع بكتير على الموبايلات الضعيفة) */
/* تجميع لاتيني داخلي (للمطبوع والتصدير) */
function latGroup(v) {
  var n = Math.round(num(v) * 100) / 100;
  var neg = n < 0; n = Math.abs(n);
  var s = String(n), p = s.split('.');
  var i = p[0], out = '';
  while (i.length > 3) { out = ',' + i.slice(-3) + out; i = i.slice(0, -3); }
  out = i + out + (p[1] ? '.' + p[1] : '');
  return (neg ? '-' : '') + out;
}
/* العرض الافتراضي: عربي-هندي — أي شاشة بتنادي groupNum بتاخد أرقام عربية */
function groupNum(v) { return arDigits(latGroup(v)).replace(/,/g, '\u066c'); }
/* ===== التنسيق المركزي للأرقام =====
   أي رقم بيتعرض للمستخدم لازم يعدّي من هنا: أرقام عربية-هندية + فاصل آلاف عربي (٬).
   التصدير (Excel/CSV) بيفضل لاتيني عشان الملفات تفتح صح في أي برنامج. */
/* ===== أساس اللينكات: من إعداد البناء (window.ND_BASE) — مفيش دومين مكتوب في الكود =====
   أي لينك بيتشارك مع حد (حالة أمر شغل، مشاركة تطبيق) بيتبني من هنا. */
function appBase() {
  var b = (typeof window !== 'undefined' && window.ND_BASE) ? String(window.ND_BASE) : '';
  if (b) return b.replace(/\/?$/, '/');
  return location.origin + location.pathname.replace(/index\.html$/, '').replace(/[^/]*$/, '');
}
function appUrl() { return appBase(); }
/* لينك «من نكست ديجيتال»: موقع الشركة من إعداد البناء، وإلا لأب التطبيق — مفيش "/" مطلق */
function creditHref() {
  var s = (typeof window !== 'undefined' && window.ND_SITE) ? String(window.ND_SITE) : '';
  if (s) return s.replace(/\/?$/, '/');
  var b = appBase();
  return b.replace(/app\/[^/]+\/?$/, '');
}
function fmtNum(v) {
  var n = num(v);
  if (v === '' || v === null || v === undefined || !isFinite(n)) return arNum(String(v == null ? '' : v));
  return groupNum(n);
}

/* أرقام عربية ولفظ العدد الصح: ١ عربية · ٢ عربيتين · ٣–١٠ عربيات · ١١+ عربية */
function arDigits(x) {
  return String(x == null ? '' : x).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.charAt(+d); });
}
function unitWord(n, m) {
  var u = (m && m.units) || (typeof D === 'function' && D() && D().units) || {};
  var one = u.one || (m && m.one) || '';
  var two = u.two || one;
  var many = u.many || one;
  var k = Math.abs(num(n)) % 100;
  if (k === 1) return one;
  if (k === 2) return two;
  if (k >= 3 && k <= 10) return many;
  return one;
}
function countLabel(n, m) { return arNum(n) + ' ' + unitWord(n, m); }


/* أكواد دفعات/تشغيلات تتعرض عربي وقت العرض بس.
   أكواد الموديلات وأسماء المنتجات (R410 · A52 · B-221 · G-108) بتفضل زي ما هي. */
function prettyCode(v) {
  var s = String(v == null ? '' : v).trim();
  if (!s) return s;
  var m1 = s.match(/^B-(\d{4})-(\d{1,5})$/i);
  if (m1) return 'دفعة ' + arNum(parseInt(m1[2], 10));
  var m2 = s.match(/^L-(\d{1,5})$/i);
  if (m2) return 'تشغيلة ' + arNum(parseInt(m2[1], 10));
  return s;
}


/* أرقام عربية في النصوص الحرة — مع ترك أي رقم ملتصق بحرف لاتيني (كود منتج) زي ما هو */
function arNumText(v) {
  var t = String(v == null ? '' : v), out = '', i = 0;
  function isTok(c) { return /[A-Za-z0-9\-_.\/]/.test(c); }
  while (i < t.length) {
    var ch = t.charAt(i);
    if (ch >= '0' && ch <= '9') {
      var j = i;
      while (j < t.length && ((t.charAt(j) >= '0' && t.charAt(j) <= '9') || (t.charAt(j) === '.' && t.charAt(j + 1) >= '0' && t.charAt(j + 1) <= '9'))) j++;
      /* الكلمة كلها: لو فيها أي حرف لاتيني تبقى كود منتج (B-221 · R410 · 5W-30 · A52) ومسّيهاش */
      var a = i; while (a > 0 && isTok(t.charAt(a - 1))) a--;
      var b = j; while (b < t.length && isTok(t.charAt(b))) b++;
      var tok = t.slice(a, b);
      var run = t.slice(i, j);
      if (!/[A-Za-z]/.test(tok)) {
        var o = '';
        for (var k = 0; k < run.length; k++) { var c = run.charAt(k); o += (c >= '0' && c <= '9') ? '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'.charAt(+c) : c; }
        run = o;
      }
      out += run; i = j;
    } else { out += ch; i++; }
  }
  /* كود فيه حروف لاتينية وأرقام عربية مع بعض (5W-٣٠) ← نرجّع أرقامه لاتيني عشان الكود يبقى شكل واحد */
  return out.replace(/[A-Za-z0-9\u0660-\u0669\-_.\/]+/g, function (tok) {
    if (!/[A-Za-z]/.test(tok) || !/[\u0660-\u0669]/.test(tok)) return tok;
    return tok.replace(/[\u0660-\u0669]/g, function (d) { return String('\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'.indexOf(d)); });
  });
}
/* رقم الدفعة لوحده: B-2026-105 ← ١٠٥ · L-102 ← ١٠٢ (العرض جنب كلمة «تشغيلة/دفعة») */
function batchNoText(v) {
  var s = String(v == null ? '' : v).trim();
  var m = s.match(/^B-\d{4}-(\d{1,5})$/i);
  if (m) return arNum(parseInt(m[1], 10));
  var m2 = s.match(/^L-(\d{1,5})$/i);
  if (m2) return arNum(parseInt(m2[1], 10));
  return s;
}
/* أكواد الدفعات جوه نص حر: «تشغيلة B-2026-105» ← «تشغيلة ١٠٥» · و«B-2026-101» لوحده ← «دفعة ١٠١» */
function codeText(v) {
  var s = String(v == null ? '' : v);
  s = s.replace(/B-(\d{4})-(\d{1,5})/g, function (all, y, n, off, str) {
    var before = str.slice(Math.max(0, off - 12), off);
    var hasWord = /(دفعة|تشغيلة)\s*$/.test(before);
    return (hasWord ? '' : 'دفعة ') + arNum(parseInt(n, 10));
  });
  s = s.replace(/(دفعة|تشغيلة)\s*L-(\d{1,5})/g, function (all, w, n) { return w + ' ' + arNum(parseInt(n, 10)); });
  if (!(typeof enNow === 'function' && enNow())) s = s.replace(/\bA4\b/g, '\u0623\u0664');
  return s;
}
function money(v) {
  /* الجنيه مش بيتقسم بالقرش في واجهة محل — بنعرض أعداد صحيحة.
     السعر رقم بيتقري بدقة → أرقام لاتينية (٥٥ كانت بتتقري ٠٠ في ١٣px). */
  var n = Math.round(num(v));
  var s = String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  if (n < 0) s = '-' + s;
  return s + (enNow() ? '\u00a0EGP' : '\u00a0جنيه');
}
function todayISO(d) { var x = d ? new Date(d) : new Date(); return x.getFullYear() + '-' + pad(x.getMonth() + 1) + '-' + pad(x.getDate()); }
function monthOf(iso) { return String(iso || '').slice(0, 7); }
function monthLabel(m) { var p = String(m).split('-'); return (monthName(Number(p[1]) - 1) || '') + ' ' + arNum(p[0]); }
function initials(n) { return String(n || '').trim().split(/\s+/).slice(0, 2).map(function (w) { return w[0] || ''; }).join(''); }
function shiftISO(iso, n) { var d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return todayISO(d); }
function shiftMonth(m, n) { var p = String(m).split('-').map(Number); var d = new Date(p[0], p[1] - 1 + n, 1); return d.getFullYear() + '-' + pad(d.getMonth() + 1); }
function fullDate(iso) {
  if (!iso) return '';
  var d = new Date(String(iso).slice(0, 10) + 'T12:00:00');
  if (isNaN(d.getTime())) return String(iso);
  return (enNow() ? d.getDate() : arNum(d.getDate())) + ' ' + monthName(d.getMonth()) + ' ' + (enNow() ? d.getFullYear() : arNum(d.getFullYear()));
}
function longDate(iso) {
  if (!iso) return '';
  var d = new Date(iso + 'T12:00:00');
  return dayName(d.getDay()) + ' ' + fullDate(iso);
}
function dateBtn(iso) {
  if (!iso) return '';
  var d = new Date(String(iso).slice(0, 10) + 'T12:00:00');
  if (isNaN(d.getTime())) return String(iso);
  var s = dayName(d.getDay()) + ' ' + (enNow() ? d.getDate() : arNum(d.getDate())) + ' ' + monthName(d.getMonth());
  if (d.getFullYear() !== new Date().getFullYear()) s += ' ' + arNum(d.getFullYear());
  return s;
}
function prettyDate(iso) {
  if (!iso) return '';
  var t = todayISO();
  if (iso === t) return enNow() ? 'Today' : 'النهاردة';
  if (iso === shiftISO(t, -1)) return enNow() ? 'Yesterday' : 'امبارح';
  if (iso === shiftISO(t, 1)) return enNow() ? 'Tomorrow' : 'بكرة';
  var d = new Date(iso + 'T12:00:00');
  return dayName(d.getDay()) + ' ' + (enNow() ? d.getDate() : arNum(d.getDate())) + ' ' + monthName(d.getMonth());
}
/* ساعة من ISO بالتوقيت المحلي — بدل String(x).slice(11,16) اللي بياخد ساعة UTC */
function isoHM(iso) {
  if (!iso) return '';
  var d = new Date(iso);
  if (isNaN(d.getTime())) return String(iso).slice(11, 16);
  return pad(d.getHours()) + ':' + pad(d.getMinutes());
}
/* تاريخ ووقت بصيغة عربية من ISO — بيتحوّل لوقت الجهاز (مش UTC زي ما هو) */
function arDateTime(iso) {
  if (!iso) return '';
  var d = new Date(iso);
  if (isNaN(d.getTime())) return String(iso);
  return dayName(d.getDay()) + (enNow() ? ', ' : '، ') + (enNow() ? d.getDate() : arNum(d.getDate())) + ' ' + monthName(d.getMonth()) + ' ' + (enNow() ? d.getFullYear() : arNum(d.getFullYear())) +
    (enNow() ? ' at ' : ' في ') + (function () { var h = d.getHours(), m = d.getMinutes(); return (enNow() ? pad(h % 12 === 0 ? 12 : h % 12) + ':' + pad(m) : arNum(pad(h % 12 === 0 ? 12 : h % 12) + ':' + pad(m))) + ' ' + (enNow() ? (h < 12 ? 'AM' : 'PM') : (h < 12 ? 'ص' : 'م')); })();
}
function fmtTime(t) {
  var p = String(t || '0:0').split(':').map(Number);
  var h = p[0], m = p[1] || 0;
  var ap = enNow() ? (h < 12 ? 'AM' : 'PM') : (h < 12 ? 'ص' : 'م');
  var hh = h % 12; if (hh === 0) hh = 12;
  return arNum(hh + ':' + pad(m) + ' ' + ap);
}
function minutesOf(t) { var p = String(t).split(':').map(Number); return (p[0] || 0) * 60 + (p[1] || 0); }
function timeOf(mins) { var m = ((mins % 1440) + 1440) % 1440; return pad(Math.floor(m / 60)) + ':' + pad(m % 60); }
function daysTo(iso) {
  if (!iso) return null;
  var d = new Date(String(iso).slice(0, 10) + 'T12:00:00');
  if (isNaN(d.getTime())) return null;
  return Math.round((d - new Date(todayISO() + 'T12:00:00')) / 86400000);
}
function sum(arr, f) { var s = 0; for (var i = 0; i < arr.length; i++) s += num(f(arr[i])); return s; }
function visitsWord(n) {
  if (n === 1) return 'زيارة واحدة';
  if (n === 2) return 'زيارتين';
  if (n >= 3 && n <= 10) return n + ' زيارات';
  return n + ' زيارة';
}
function clientsWord(n) {
  if (n === 1) return 'عميل واحد';
  if (n === 2) return 'عميلين';
  if (n >= 3 && n <= 10) return n + ' عملاء';
  return n + ' عميل';
}
function debounce(fn, ms) {
  var t = null;
  return function () {
    var args = arguments, self = this;
    clearTimeout(t);
    t = setTimeout(function () { fn.apply(self, args); }, ms || 120);
  };
}

/* ---------- تعريف المجال ---------- */
function D() { return window.DOMAIN || {}; }

/* ---------- حارس التصدير ----------
   في الديمو أو في التجربة قبل التفعيل: مفيش تصدير ولا كشوف أرقام.
   الداتا بتتخزن على جهاز صاحب المحل، بس مش بتطلع منه قبل ما يفعّل. */
function exAllowed() {
  /* الديمو بيسمح بالتصدير: العميل بيجرّب قبل ما يدفع، والتصدير جزء من المنتج.
     (قبل كده كان مقفول في الديمو فكان بيبان «زرار ميت» — مفيش ملف ومفيش رسالة) */
  try { if (typeof DEMO !== 'undefined' && DEMO) return true; } catch (e) { }
  try { if (typeof licActive === 'function' && !licActive()) return false; } catch (e) { }
  return true;
}
/* تقنيع أرقام العملاء في القوايم وقت الديمو/التجربة — على مستوى القيمة نفسها */
function maskVal(v) {
  var s = String(v == null ? '' : v);
  try { if (typeof exAllowed === 'function' && exAllowed()) return s; } catch (e) { }
  var d = s.replace(/\D/g, '');
  if (d.length < 7) return s.replace(/[\u0660-\u0669\d]/g, '*');
  var head = d.slice(0, 3), tail = d.slice(-2);
  return s.replace(/[\u0660-\u0669\d]/g, function (ch, i) { return i < 3 ? ch : (i >= s.length - 2 ? ch : '*'); }) + '';
}
/* شاشة خطأ مفهومة لو بناء الديمو وقع — أحسن من صفحة بيضا */
function seedFailed(e) {
  try { if (window.console && console.error) console.error('seed', e); } catch (e0) { }
  try { if (typeof sysbar === 'function') { sysbar('الديمو مش قادر يجهّز بيانات العرض على الجهاز ده. جرّب تحديث الصفحة أو متصفح تاني.', 'warn', null, true); return; } } catch (e1) { }
  try { var el = document.getElementById('view'); if (el) el.innerHTML = '<div class="card tight"><div class="l-title">الديمو مش قادر يجهّز بيانات العرض</div><div class="l-sub">جرّب تحديث الصفحة أو متصفح تاني.</div></div>'; } catch (e2) { }
}
function exBlocked() {
  try {
    if (typeof toast === 'function') { toast('التصدير بيفتح بعد التفعيل — بياناتك بتفضل على جهازك ومفيش حاجة ضايعة'); return; }
  } catch (e) { }
  try { alert('التصدير بيفتح بعد التفعيل — بياناتك بتفضل على جهازك ومفيش حاجة ضايعة'); } catch (e) { }
}
var DEMO = /(?:^|[?&])demo=1(?:&|$)/.test(location.search);
/* الديمو بيحمل اسم نشاط محايد — اسم المنتج بتاعنا مش بيظهر جوه الديمو */
if (DEMO) { try {
  /* لو التطبيق مالوش demoName (زي nd — منتجنا نفسه) بيفضل اسمه الحقيقي، مش «ديمو» */
  if (window.DOMAIN) DOMAIN.name = DOMAIN.demoName || DOMAIN.name || 'ديمو';
  document.title = (window.DOMAIN && DOMAIN.name) || 'ديمو';
} catch (e0) { } }
function KEY() { return 'factory.' + D().slug + '.v1' + (DEMO ? '.demo' : ''); }
function SNAPS() { var k = KEY(); return [k + '.s1', k + '.s2']; }
function recs() { if (!DB.data[(D().record || {}).key]) DB.data[(D().record || {}).key] = []; return DB.data[(D().record || {}).key]; }
function rec(id) {
  var hit = recs().filter(function (x) { return x && x.id === id; })[0];
  if (hit) return hit;
  /* شاشة البيع ممكن تبيع من موديول تاني غير السجل الأساسي (زي الخلطات في العطارة)
     — من غير البحث ده الصف بيفتح «بدون اسم — المتاح ٠» والسعر فاضي */
  try {
    var _ms = (typeof MODS === 'function') ? (MODS() || []) : [];
    for (var _i = 0; _i < _ms.length; _i++) {
      var _arr = DB.data[_ms[_i].k] || [];
      for (var _j = 0; _j < _arr.length; _j++) { if (_arr[_j] && _arr[_j].id === id) return _arr[_j]; }
    }
  } catch (e) { }
  return { id: id };
}
function fields() {
  var r = D().record || {};
  if (r.fields && r.fields.length) return r.fields;
  /* v2: الموديول الأول هو المرجع لو مفيش record.fields */
  if (typeof MODS === 'function' && MODS().length) return MODS()[0].fields || [];
  return [];
}
function feeField() { return fields().filter(function (f) { return f.money; })[0] || null; }
function hasStock() { return !!(D().stock && D().stock.enabled); }
/* ---------- صيانة مستحقة: أي موديول عنده تاريخ تذكير ---------- */
function maintCfg() { var e = D().ext || {}; return e.maintenance || null; }
function maintOn() { return !!maintCfg(); }
function maintList(days) {
  var c = maintCfg();
  if (!c) return [];
  /* أكتر من موديول (عميل + أمر شغل): بنجمعهم وبنشيل التكرار */
  var mods = Array.isArray(c.mods) ? c.mods : null;
  if (mods && mods.length) {
    var lim0 = days == null ? 14 : days, seen = {}, out0 = [];
    mods.forEach(function (mc) {
      if (!mc || !mc.mod || !mc.field) return;
      mrecs(mc.mod).forEach(function (r) {
        if (!r[mc.field]) return;
        var d0 = daysTo(r[mc.field]);
        if (d0 == null || d0 > lim0) return;
        var key = mc.mod + ':' + r.id;
        if (seen[key]) return;
        seen[key] = 1;
        out0.push(Object.assign({}, r, { __mod: mc.mod, __field: mc.field }));
      });
    });
    return out0.sort(function (a, b) {
      return String(a[a.__field]).localeCompare(String(b[b.__field]));
    });
  }
  if (!c.mod || !c.field) return [];
  var lim = days == null ? 14 : days;
  return mrecs(c.mod).filter(function (r) {
    if (!r[c.field]) return false;
    var d = daysTo(r[c.field]);
    return d != null && d <= lim;
  }).sort(function (a, b) { return String(a[c.field]).localeCompare(String(b[c.field])); });
}
function hasAtt() { return !!(D().attendance && D().attendance.enabled); }
function hasPay() { return !!(D().payments && D().payments.enabled); }
function hasSales() { return !!(D().sales && D().sales.enabled); }
function hasShift() { return !!(D().shift !== false && (hasSales() || hasPay())); }
function st() { return D().stock || {}; }
/* موديول المخزون هو اللي بيعرض «المتاح» — مش أي سجل في تطبيق فيه مخزون */
function isStockMod(m) {
  var mm = m || (typeof curMod === 'function' ? curMod() : null);
  if (!mm) return false;
  if (mm.t === 'part' || mm.t === 'stock') return true;
  return (mm.fields || []).some(function (f) { return f.k === (st().qty || 'qty'); });
}
function titleKey() { return (D().record || {}).title || (typeof MODS === 'function' && MODS().length ? MODS()[0].title : '') || (fields()[0] || {}).k || 'name'; }
function subKey() { return (D().record || {}).sub || ''; }

/* ---------- تخزين آمن ----------
   v2: مفيش seed فوق بيانات موجودة. لو المخزن اتلف بنرجّع نسخة احتياطية أوتوماتيك،
   وبنحفظ نسخة قبل أي عملية مدمّرة. لو الحفظ فشل (مساحة) بنقول للمستخدم صراحة. */
function blank() {
  return { v: APP_VER, demo: false, meta: {}, settings: { name: D().name, phone: '', address: '' }, data: {}, payments: [], sales: [], att: [], customers: [], shifts: [] };
}
function normalizeDB(db) {
  if (!db || typeof db !== 'object' || !db.data || typeof db.data !== 'object') return null;
  db.meta = db.meta || {}; db.settings = db.settings || {}; db.data = db.data || {};
  db.payments = Array.isArray(db.payments) ? db.payments : [];
  db.sales = Array.isArray(db.sales) ? db.sales : [];
  db.att = Array.isArray(db.att) ? db.att : [];
  db.customers = Array.isArray(db.customers) ? db.customers : [];
  db.shifts = Array.isArray(db.shifts) ? db.shifts : [];
  if (!db.settings.name) db.settings.name = D().name;
  return db;
}
function save(opts) {
  opts = opts || {};
  /* الفهرس بيتبطل فورًا — حتى في الديمو، وإلا شاشة المستحق تفضل على الرقم القديم */
  bump();
  if (DEMO) { try { DB.meta = DB.meta || {}; DB.meta.savedAt = new Date().toISOString(); } catch (e0) {} return true; }  /* الديمو مش بيتحفظ — بس بنسجل وقت آخر حفظ */
  if (!DB) return false;
  try {
    DB.meta = DB.meta || {};
    DB.meta.savedAt = new Date().toISOString();
    DB.v = APP_VER;
    var json = JSON.stringify(DB);
    try { localStorage.setItem(KEY(), json); }
    catch (e1) {
      /* مساحة اتنفدت: بنمسح الملفات التالفة المحفوظة بس — النسخ الاحتياطية عمرها ما تتمسح
         عشان مساحة، لأنها آخر شبكة أمان لبيانات المحل. لو المساحة لسه مش كفاية بنقول للمستخدم ينزّل نسخة. */
      try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf(KEY() + '.corrupt.') === 0) localStorage.removeItem(k); }); } catch (e2) { }
      try { localStorage.setItem(KEY(), json); }
      catch (e3) {
        SAVE_STATE = { at: Date.now(), ok: false, msg: 'المتصفح رافض يحفظ — المساحة مليانة. نزّل نسخة احتياطية دلوقتي.' };
        if (!opts.quiet) toast('الحفظ فشل — المساحة مليانة. نزّل نسخة احتياطية', true);
        sysbar(SAVE_STATE.msg, 'bad');
        return false;
      }
    }
    SAVE_STATE = { at: Date.now(), ok: true, msg: '' };
    sysbar('', '');
    bump();
    return true;
  } catch (e) {
    SAVE_STATE = { at: Date.now(), ok: false, msg: 'الحفظ فشل' };
    if (!opts.quiet) toast('الحفظ فشل', true);
    sysbar('الحفظ فشل — البيانات في الذاكرة بس. نزّل نسخة احتياطية دلوقتي.', 'bad');
    return false;
  }
}
/* نسخة احتياطية دوّارة (اتنين) — بتتكتب مرة كل ساعة وقبل أي عملية مدمّرة */
function snapshot(force) {
  if (DEMO || !DB) return;
  try {
    var keys = SNAPS(), last = 0;
    try { last = Number(localStorage.getItem(keys[0] + '.at') || 0); } catch (e) { }
    if (!force && Date.now() - last < 3600000) return;
    var json = JSON.stringify(DB);
    try { localStorage.setItem(keys[1], localStorage.getItem(keys[0]) || ''); localStorage.setItem(keys[1] + '.at', localStorage.getItem(keys[0] + '.at') || '0'); } catch (e) { }
    localStorage.setItem(keys[0], json);
    localStorage.setItem(keys[0] + '.at', String(Date.now()));
  } catch (e) { }
}
/* load: بيرجع {ok, db, from} — ومابيعملش seed لو فيه بيانات تالفة */
function load() {
  if (DEMO) return { ok: false, db: null, from: 'demo' };
  var raw = null;
  try { raw = localStorage.getItem(KEY()); } catch (e) {
    return { ok: false, db: null, from: 'blocked', err: 'المتصفح مش بيسمح بالوصول للمخزن — افتح الموقع في وضع عادي (مش تصفح خفي).' };
  }
  if (!raw) {
    var snap = readSnap();
    if (snap) return { ok: true, db: snap, from: 'snap' };
    /* ترحيل من نسخة قديمة: بيانات العميل في مفتاح تاني وشكل تاني */
    var leg = legacyLoad();
    if (leg) return { ok: true, db: leg, from: 'legacy' };
    return { ok: false, db: null, from: 'none' };
  }
  var db = null;
  try { db = normalizeDB(JSON.parse(raw)); } catch (e) { db = null; }
  if (db) return { ok: true, db: db, from: 'main' };
  /* المخزن تالف: نحتفظ بنسخة منه ونرجّع آخر snapshot */
  try { localStorage.setItem(KEY() + '.corrupt.' + Date.now(), raw); } catch (e) { }
  var s = readSnap();
  if (s) return { ok: true, db: s, from: 'snap', corrupt: true };
  return { ok: false, db: null, from: 'corrupt' };
}
function legacyLoad() {
  var L = D().legacy;
  if (!L || !L.key || typeof D().migrate !== 'function') return null;
  var raw = null;
  try { raw = localStorage.getItem(L.key + (DEMO ? '.demo' : '')); } catch (e) { return null; }
  if (!raw) return null;
  var old = null;
  try { old = JSON.parse(raw); } catch (e) { return null; }
  if (!old || typeof old !== 'object') return null;
  var db = null;
  try { db = D().migrate(old); } catch (e) { return null; }
  db = normalizeDB(db);
  if (!db) return null;
  DB = db;
  save({ quiet: true });
  /* بنسيب نسخة من القديم زي ما هو — مش بنمسح بيانات حد */
  try { localStorage.setItem(L.key + '.backup', raw); } catch (e) { }
  return db;
}
function readSnap() {
  var keys = SNAPS();
  for (var i = 0; i < keys.length; i++) {
    try {
      var raw = localStorage.getItem(keys[i]);
      if (!raw) continue;
      var db = normalizeDB(JSON.parse(raw));
      if (db) return db;
    } catch (e) { }
  }
  return null;
}
function migrate() {
  DB = normalizeDB(DB) || blank();
  if (!('pin' in DB.meta)) DB.meta.pin = null;
  save({ quiet: true });
}

/* ===== توزيع تواريخ الديمو على آخر ٦ شهور =====
   بيتنادى بعد زرع السجلات وبعد زرع الموديولات (لأن التانية بتكتب فوق الأولى).
   أول سجلين النهاردة، والباقي موزع، وأي شهر فاضي بناخد نسخة من سجل ونحطها فيه. */

/* ===== ديمو مليان: أي موديول فاضي في الديمو بنزرعله سجلات من أسماء نفس التطبيق =====
   كل تطبيق بياخد بيانات من أسمائه هو (مرضى/عملاء/أصناف) — مش نسخة واحدة للكل. */
function demoFillModules() {
  if (typeof DB === 'undefined' || !DB || !DB.demo || !DB.data) return;
  var ms = (typeof MODS === 'function') ? (MODS() || []) : [];
  if (!ms.length) return;
  var mainKey = (typeof D === 'function' && D().record) ? (D().record.key || '') : '';
  var mainRecs = mainKey ? (mrecs(mainKey) || []) : [];
  var names = mainRecs.map(function (r) {
    return String(r.name || r.cname || r.title || r.patient || r.client || r.customer || r.item || r.worker || '').trim();
  }).filter(Boolean);
  var t = todayISO();
  ms.forEach(function (m) {
    if (!m || !m.k || m.k === mainKey) return;
    var arr = DB.data[m.k] || (DB.data[m.k] = []);
    if (arr.length) return;
    if (!m.fields || !m.fields.length) {
      /* موديولات بتتبني في domain.js عن طريق migrate (عقود · قطع · مواعيد · فنيين)
         مالهاش fields صريحة، فكانت بتفضل فاضية والكارت بيطلع صفر.
         بنولّد لها حقول عامة حسب نوعها عشان تعبئة الديمو تشتغل. */
      var gk = String(m.t || '').toLowerCase();
      if (gk === 'staff') m.fields = [{ k: 'name', label: 'الاسم', type: 'text', req: true }, { k: 'phone', label: 'الموبايل', type: 'tel' }, { k: 'role', label: 'التخصص' }];
      else if (gk === 'customer') m.fields = [{ k: 'name', label: 'الاسم', type: 'text', req: true }, { k: 'phone', label: 'الموبايل', type: 'tel' }];
      else if (gk === 'part') m.fields = [{ k: 'name', label: 'الصنف', type: 'text', req: true }, { k: 'qty', label: 'الكمية', type: 'num' }, { k: 'price', label: 'السعر', type: 'num', money: true }];
      else if (gk === 'appt' || gk === 'sched') m.fields = [{ k: 'name', label: 'الاسم', type: 'text', req: true }, { k: 'date', label: 'التاريخ', type: 'date' }, { k: 'time', label: 'الساعة', type: 'time' }];
      else if (gk === 'contract') m.fields = [{ k: 'name', label: 'العميل', type: 'text', req: true }, { k: 'since', label: 'من', type: 'date' }, { k: 'end', label: 'لحد', type: 'date' }, { k: 'amount', label: 'القيمة', type: 'num', money: true }];
      else m.fields = [{ k: 'name', label: 'الاسم', type: 'text', req: true }, { k: 'note', label: 'ملاحظات' }];
    }
    var titleK = m.title || 'name';
    for (var i = 0; i < 6; i++) {
      var r = { id: uid('rc') };
      (m.fields || []).forEach(function (f) {
        if (!f || !f.k) return;
        if (f.k === titleK) { r[f.k] = names.length ? names[i % names.length] : ('سجل ' + (i + 1)); return; }
        if (f.type === 'ref') return;
        if (f.type === 'date') { r[f.k] = shiftISO(t, -(3 + i * 29)); return; }
        if (f.type === 'time') { r[f.k] = (9 + i) + ':00'; return; }
        if (f.type === 'status') { var stt = (m.statuses || [])[i % Math.max(1, (m.statuses || []).length)]; r[f.k] = stt ? stt.k : ''; return; }
        if (f.type === 'select') { var op = f.options || []; r[f.k] = op.length ? op[i % op.length] : ''; return; }
        if (f.type === 'num' || f.money) { r[f.k] = f.money ? (150 + i * 75) : (1 + i % 4); return; }
        r[f.k] = names.length ? names[i % names.length] : ('سجل ' + (i + 1));
      });
      arr.push(r);
    }
  });
}

/* ===== ألوان المحل من مستند المحل: theme:{bg,card,text,text2,muted,line,accent,accentDark,accentSoft}
   مش مكتوبة في الكود — كل محل بيحط ألوانه، واللي مش موجود بيفضل زي ما هو. ===== */
function applyShopTheme() {
  try {
    var th = (typeof D === 'function' && D() && D().theme) ? D().theme : null;
    if (!th) return;
    var r = document.documentElement, MAP = {
      bg: '--bg', card: '--card', text: '--ink', text2: '--ink2', muted: '--muted', line: '--line',
      accent: '--brand', accentDark: '--brand-d', accentSoft: '--brand-soft'
    };
    Object.keys(MAP).forEach(function (k) { if (th[k]) r.style.setProperty(MAP[k], String(th[k])); });
    if (th.bg || th.card) {
      try { document.body.style.background = th.bg || ''; } catch (e0) { }
      var m = document.querySelector('meta[name="theme-color"]');
      if (m && th.bg) m.setAttribute('content', String(th.bg));
    }
  } catch (e) { }
}
function demoSpreadDates() {
  if (typeof DB === 'undefined' || !DB || !DB.demo || !DB.data) return;
  var t = todayISO();
  function spreadArr(arr, dk, mk) {
    if (!Array.isArray(arr) || !arr.length) return;
    arr.forEach(function (r, i) {
      if (!r || typeof r !== 'object') return;
      if (i < 2) { r[dk] = t; if (dk !== 'since' && r.since) r.since = t; return; }
      var s = String(r.status || r.state || r.stage || '');
      if (/جديد|منتظر|مفتوح|شغال|open|new|wait|pending|booked|working/i.test(s)) return;
      var back = Math.round(30 + ((i - 1) % 6) * 29.5) + (i % 4);
      var d = shiftISO(t, -back);
      r[dk] = d; if (dk !== 'since') r.since = d;
    });
    if (arr.length < 60 && isMovement(modOf(mk || ''), mk || '')) {
      for (var mi = 0; mi < 6; mi++) {
        var md = new Date(); md.setDate(1); md.setMonth(md.getMonth() - mi);
        var ym = md.getFullYear() + '-' + pad(md.getMonth() + 1);
        var has = arr.some(function (r) { var dd = r[dk] || r.since; return dd && String(dd).slice(0, 7) === ym; });
        if (has) continue;
        var src = arr[mi % arr.length];
        if (!src) continue;
        var cp = {};
        for (var k in src) if (Object.prototype.hasOwnProperty.call(src, k)) cp[k] = src[k];
        cp.id = uid('rc');
        var day = 3 + (mi * 5) % 22;
        var ds = ym + '-' + (String(day).length < 2 ? '0' + day : String(day));
        cp[dk] = ds; if (dk !== 'since') cp.since = ds;
        /* مش نسخة متكررة: اسم تاني، ومبلغ تاني، وصنف تاني، وحالة منتهية —
           عشان اللستة والرسم يحكوا نفس الحكاية، والعميل يشوف محل شغال من شهور. */
        try {
          var mm = (typeof modOf === 'function') ? modOf(mk || '') : null;
          var ttl = (mm && mm.title) || 'name';
          var pool = [];
          try {
            Object.keys(DB.data).forEach(function (k2) {
              var m2 = (typeof modOf === 'function') ? modOf(k2) : null;
              var tk2 = (m2 && m2.title) || 'name';
              var isP = m2 && (/^(customer|client|patient|student|member|staff)$/.test(String(m2.t || '').toLowerCase()) || /(customer|client|patient|student|member|guest)/.test(String(k2 || '').toLowerCase()));
              if (!isP) return;
              (DB.data[k2] || []).forEach(function (r2) {
                var v = r2 && (r2[tk2] || r2.name || r2.cname);
                v = String(v == null ? '' : v).trim();
                if (v && v.length < 40 && pool.indexOf(v) < 0) pool.push(v);
              });
            });
            if (!pool.length) arr.forEach(function (r2) { var v = String(r2[ttl] == null ? '' : r2[ttl]).trim(); if (v && pool.indexOf(v) < 0) pool.push(v); });
          } catch (ePool) { }
          if (pool.length > 1) {
            for (var pi = 0; pi < pool.length; pi++) {
              var cand = pool[(mi * 3 + 1 + pi) % pool.length];
              if (cand && cand !== String(cp[ttl] == null ? '' : cp[ttl])) { cp[ttl] = cand; break; }
            }
          }
          var flds = (mm && mm.fields) || [];
          flds.forEach(function (f, fi) {
            if (!f || !f.k || f.k === ttl || f.type === 'ref') return;
            if (f.money || f.type === 'num') {
              var base = num(cp[f.k]);
              if (base > 0) {
                var fac = 0.72 + (((mi + fi) % 5) * 0.14);
                var nv = Math.round(base * fac);
                cp[f.k] = f.money ? (nv < 15 ? 15 : nv) : (nv < 1 ? 1 : nv);
              }
              return;
            }
            if (f.type === 'text' || (!f.type && typeof cp[f.k] === 'string')) {
              var vals = [];
              arr.forEach(function (r3) { var v3 = String(r3[f.k] == null ? '' : r3[f.k]).trim(); if (v3 && vals.indexOf(v3) < 0) vals.push(v3); });
              if (vals.length > 1) {
                for (var vi = 0; vi < vals.length; vi++) {
                  var cv = vals[(mi + fi + vi) % vals.length];
                  if (cv !== String(cp[f.k] == null ? '' : cp[f.k])) { cp[f.k] = cv; break; }
                }
              }
            }
          });
          var doneSt = null;
          (mm && mm.statuses || []).forEach(function (s3) { if (!doneSt && s3 && (s3.tone === 'done' || s3.tone === 'cancel')) doneSt = s3.k; });
          var stKey = (mm && mm.status) || 'status';
          if (doneSt) cp[stKey] = doneSt;
        } catch (eVar) { }
        cp.demoExtra = 1;
        arr.push(cp);
      }
    }
  }
  try {
    var keys = Object.keys(DB.data);
    keys.forEach(function (k) {
      var m = (typeof modOf === 'function') ? modOf(k) : null;
      var dk = (m && m.date) || 'since';
      spreadArr(DB.data[k], dk, k);
    });
    /* سجل بلا اسم وبلا قيمة = يتشال (صف بتاريخ وأصفار في «المزيد» بيضر أكتر من أي حاجة) */
    try {
      keys.forEach(function (k) {
        var m2 = (typeof modOf === 'function') ? modOf(k) : null;
        if (!m2 || !Array.isArray(DB.data[k])) return;
        DB.data[k] = DB.data[k].filter(function (r) {
          if (!r || typeof r !== 'object') return false;
          if (!r.demoExtra) return true;   /* سجلات الـseed الأصلية متتشالش */
          var any = false;
          (m2.fields || []).forEach(function (f) {
            if (any || !f || !f.k) return;
            var x = r[f.k];
            if (x !== undefined && x !== null && String(x).trim() !== '' && String(x).trim() !== '0') any = true;
          });
          if (!any) { (m2.statuses || []).forEach(function (s2) { if (s2 && r.status === s2.k) any = true; }); }
          return any;
        });
      });
    } catch (eEmpty) { }
    try { demoFillModules(); } catch (eFM) { }
  } catch (e) { }
}


/* النسخ في الديمو للحركات بس (أوردر · فاتورة · دفعة · حضور · وردية · موعد).
   أي موديول نوعه list / master / stock / part / customer / staff / asset / contract
   أو هو الموديول الأساسي = ممنوع يتنسخ (بيطلع أصناف وعملاء وهميين مكررين). */
function isMovement(m, k) {
  var key = String(k || (m && m.k) || '').toLowerCase();
  var t = String((m && m.t) || '').toLowerCase();
  if (['flow', 'orders', 'sales', 'payments', 'attendance', 'shift', 'job', 'appt', 'sched', 'recur', 'pickup', 'install'].indexOf(t) >= 0) return true;
  if (/(order|sale|pay|invoice|attend|visit|booking|shift|receipt|job|purchase)/.test(key)) return true;
  return false;
}
function isBaseModule(m, k) { return !isMovement(m, k); }

function seed() {
  var t = todayISO(), sd = D().seed || {};
  DB = blank();
  DB.demo = true;
  /* الديمو: وردية مفتوحة عشان الرئيسية تبان شغالة من أول لحظة */
  DB.shifts = [{ id: uid('sh'), at: new Date().toISOString(), date: todayISO(), opening: 500, closed: false }];
  if (DB.settings && !DB.settings.phone) DB.settings.phone = '01001234567';   /* رقم ديمو عشان أزرار الاتصال تبان */
  function mk(list, kind, mod) {
    var dk = (mod && mod.date) || 'since';
    return (list || []).map(function (o) {
      var r = Object.assign({}, o);
      r.id = uid(kind);
      if (o.daysAgo != null) { r.since = shiftISO(t, -o.daysAgo); if (dk !== 'since' && !r[dk]) r[dk] = shiftISO(t, -o.daysAgo); delete r.daysAgo; }
      if (o.inDays != null) { r[st().exp || 'exp'] = shiftISO(t, o.inDays); delete r.inDays; }
      /* تواريخ زيادة بالاسم: ago: { promised: -2 } يعني بعد يومين، ago: { date: 5 } يعني من ٥ أيام */
      if (o.ago && typeof o.ago === 'object') {
        Object.keys(o.ago).forEach(function (k) { r[k] = shiftISO(t, -Number(o.ago[k]) || 0); });
        delete r.ago;
      }
      return r;
    });
  }
  var RK0 = (D().record || {}).key || 'records';   /* حارس: الموديول الأساسي مش مسجّل وقت بناء الديمو */
  var rs = mk(sd.records, 'rc', (typeof modOf === 'function') ? modOf(RK0) : null);
  /* الديمو: نوزّع السجلات القديمة على آخر ٦ شهور عشان شرايط الشهور في التقارير تبان فيها حركة.
     بنسيب أول سجلين النهاردة (عشان «النهاردة» يفضل فيه شغل) وبنسيب أي موعد بساعة أو حالة مفتوحة. */
  try {
    var _m0 = (typeof modOf === 'function') ? modOf(RK0) : null;
    var _dk = (_m0 && _m0.date) || 'since';
    if (rs.length > 2) {
      rs.forEach(function (r, i) {
        if (i < 2) { r[_dk] = t; if (_dk !== 'since') r.since = t; return; }
        var _s = String(r.status || r.state || r.stage || '');
        if (/جديد|منتظر|مفتوح|شغال|open|new|wait|pending|active/i.test(_s)) return;
        var back = Math.round(30 + ((i - 1) % 5) * 29.5) + (i % 4);
        if (!back) return;
        var d = shiftISO(t, -back);
        r[_dk] = d;
        if (_dk !== 'since') r.since = d;
      });
    }
    /* الديمو لازم يبان مليان: أي شهر من الستة فاضي بنكرر سجل منه بنفس القيمة بتاريخ في الشهر ده */
    try {
      if (rs.length && rs.length < 14 && isMovement(modOf(RK0), RK0)) {
        for (var _mi = 0; _mi < 6; _mi++) {
          var _md = new Date(); _md.setDate(1); _md.setMonth(_md.getMonth() - _mi);
          var _ym = _md.getFullYear() + '-' + pad(_md.getMonth() + 1);
          var _has = rs.some(function (r) { var dd = r[_dk] || r.since; return dd && String(dd).slice(0, 7) === _ym; });
          if (_has) continue;
          var _srcR = rs[_mi % rs.length];
          if (!_srcR) continue;
          var _cp = {};
          for (var _k in _srcR) if (Object.prototype.hasOwnProperty.call(_srcR, _k)) _cp[_k] = _srcR[_k];
          _cp.id = uid('rc');
          var _day = 3 + (_mi * 5) % 22;
          var _dstr = _ym + '-' + (String(_day).length < 2 ? '0' + _day : String(_day));
          _cp[_dk] = _dstr; if (_dk !== 'since') _cp.since = _dstr;
          _cp.demoExtra = 1;
          rs.push(_cp);
        }
      }
    } catch (eFill) { }
  } catch (eSpread) { }
  /* الديمو: لو الموديول الأساسي نفسه جه فاضي (زي «عقود وتأمين» في تأجير السيارات)
     بنولّد ٤ سجلات من حقوله، بدل ما التطبيق يفتح على صفر. */
  try {
    if (!rs.length) {
      var _mR = (typeof modOf === 'function') ? modOf(RK0) : null;
      var _fR = (_mR && _mR.fields) || [];
      var _tR = (_mR && _mR.title) || 'name';
      var _names = ['أحمد فتحي', 'منى عبد الله', 'شريف كامل', 'نورهان سامي'];
      for (var _i = 0; _i < 4; _i++) {
        var _r = { id: uid('rc') };
        _fR.forEach(function (f) {
          if (!f || !f.k) return;
          if (f.k === _tR) { _r[f.k] = _names[_i % _names.length]; return; }
          if (f.type === 'date') { _r[f.k] = shiftISO(t, -(_i * 40 + 10)); return; }
          if (f.type === 'num' || f.money) { _r[f.k] = f.money ? (1500 + _i * 750) : (1 + _i); return; }
          if (f.type === 'select') { var op = f.options || []; _r[f.k] = op.length ? op[_i % op.length] : ''; return; }
          if (f.type === 'ref') return;
          _r[f.k] = ['شامل', 'طرف أول', 'سنوي', 'تجديد'][_i % 4];
        });
        _r.demoExtra = 1;
        rs.push(_r);
      }
    }
  } catch (eMain) { }
  DB.data[RK0] = rs;
  function idx(n) { return rs[n] ? rs[n].id : ''; }
  DB.payments = (sd.payments || []).map(function (p) {
    /* الديمو لازم يبان محصّل في الشهر الحالي: لو الدفعة «من كام يوم» طلعت الشهر اللي فات
       (زي أول الشهر)، بنسندها على أول يوم في الشهر الحالي. p.month === false بتلغي ده. */
    var d = shiftISO(t, -(p.daysAgo || 0));
    if (p.thisMonth) d = t;
    else if (p.month !== false && d.slice(0, 7) !== t.slice(0, 7)) d = t.slice(0, 8) + '01';
    return { id: uid('py'), recId: idx(p.r), amount: p.amount, date: d, note: p.note || '' };
  });
  DB.sales = (sd.sales || []).map(function (s) {
    var r = rs[s.r] || {};
    var price = num(s.price != null ? s.price : r[st().price || 'price']);
    var cost = num(s.cost != null ? s.cost : r[st().cost || 'cost']);
    var at = new Date(); at.setDate(at.getDate() - (s.daysAgo || 0)); at.setHours(12, 0, 0, 0);
    return { id: uid('sl'), at: at.toISOString(), date: todayISO(at), recId: idx(s.r), recName: r[titleKey()] || '', qty: s.qty || 1, price: price, cost: cost, total: Math.round(price * (s.qty || 1) * 100) / 100, pay: s.pay || 'cash' };
  });
  /* الديمو: مبيعات موزّعة على آخر 30 يوم + مصروفات معقولة، عشان التقارير
     والرسم يبقوا حيّين والصافي يطلع موجب (ديمو بيوري خسارة = أسوأ انطباع) */
  /* الديمو: لازم يبان «نواقص» — صنفين تحت الحد الأدنى عشان الكارت ما يبقاش صفر */
  try {
    if (DB.demo && rs.length) {
      var _minK = 'min', _qtyK = st().qty || 'qty';
      var _low = 0;
      rs.forEach(function (r) {
        if (_low >= 2) return;
        var mn = num(r[_minK]), q = num(r[_qtyK]);
        if (mn > 0 && q > mn) { r[_qtyK] = Math.max(0, mn - 1); _low++; }
      });
    }
  } catch (eLow) { }
  if (!DB.sales.length && hasSales()) {
    var priceK = st().price || 'price';
    var pool = rs.filter(function (r) { return num(r[priceK]) > 0; });
    if (pool.length) {
      var DAYS_BACK = 170, N = Math.max(30, Math.min(48, pool.length * 6));
      for (var i2 = 0; i2 < N; i2++) {
        var rr2 = pool[i2 % pool.length];
        var back = Math.floor((i2 * 7) % DAYS_BACK);
        var at3 = new Date(); at3.setDate(at3.getDate() - back); at3.setHours(11 + (i2 % 8), 0, 0, 0);
        var pv2 = num(rr2[priceK]) * (i2 % 5 === 0 ? 2 : 1);
        DB.sales.push({
          id: uid('sl'), at: at3.toISOString(), date: todayISO(at3), recId: rr2.id,
          recName: rr2[titleKey()] || '', qty: i2 % 5 === 0 ? 2 : 1,
          price: num(rr2[priceK]), cost: Math.round(num(rr2[priceK]) * 0.42 * 100) / 100,
          total: pv2, pay: 'cash'
        });
      }
      /* مصروفات شهرية واقعية (حوالي 30% من الإيراد) */
      if (!DB.expenses || !DB.expenses.length) {
        var rev0 = sum(DB.sales, function (x) { return x.total; });
        var expTotal = Math.round(rev0 * 0.3 / 100) * 100;
        var parts = [['إيجار', 0.55], ['كهربا ومياه', 0.2], ['بضاعة ومستلزمات', 0.25]];
        DB.expenses = parts.map(function (pp, ix) {
          var d0 = new Date(); d0.setDate(d0.getDate() - (2 + ix * 6));
          return { id: uid('ex'), label: pp[0], amount: Math.round(expTotal * pp[1]), date: todayISO(d0) };
        });
      }
    }
  }
  DB.att = (sd.att || []).map(function (a) { var o = { id: uid('at'), recId: idx(a.r), date: a.daysAgo ? shiftISO(t, -a.daysAgo) : t }; if (a.s) o.s = a.s; return o; });
  seedModules();
  /* مراجع السجلات: customerId: {ref:0} أو '#0' أو {mod:'customers', i:0} */
  var byMod = {};
  function refTarget(v, ownMod) {
    if (!v) return null;
    var mod = ownMod, i = null;
    if (typeof v === 'object') { mod = v.mod || ownMod; i = v.ref != null ? v.ref : v.i; }
    else if (typeof v === 'string' && v.charAt(0) === '#') { i = Number(v.slice(1)); }
    if (i == null || isNaN(i)) return null;
    var list = (mod === (D().record || {}).key) ? rs : mrecs(mod);
    var hit = list[i];
    return hit ? hit.id : '';
  }
  if (typeof mfields === 'function') {
    mfields(modOf((D().record || {}).key)).forEach(function (f) {
      if (f.type !== 'ref') return;
      rs.forEach(function (r) {
        var v = r[f.k];
        if (v == null || v === '') return;
        var id2 = refTarget(v, f.mod || (D().record || {}).key);
        if (id2 !== null) r[f.k] = id2;
      });
    });
  }
  /* الأرقام والحسابات بتتولد بنفس دوال المحرّك — الـseed مابيكتبهاش بإيده */
  if (typeof fillComputed === 'function') { try { fillComputed(); } catch (e3) {} }
  migrate();
  try { resolveRefsAll(); } catch (e5) { }
}
/* حل المراجع المتأخر: أي حقل ref لسه فيه علامة '#N' بيتحول لـid بعد ما كل السجلات اتزرعت */
/* كل السجلات اللي بتشاور على سجل معيّن — بتمنع المسح وبتخلي المراجع id مش نص */
function recordsLinkingTo(modKey, id) {
  var out = [];
  if (!id || typeof MODS !== 'function') return out;
  /* السجل الرئيسي كمان */
  if (modKey && (D().record || {}).key === modKey) {
    MODS().forEach(function (m) {
      var refs = mfields(m).filter(function (f) { return f.type === 'ref' && f.mod === modKey; });
      if (!refs.length) return;
      var n = mrecs(m.k).filter(function (r) { return refs.some(function (f) { return String(r[f.k] || '') === String(id); }); }).length;
      if (n) out.push({ mod: m.k, label: m.one || m.label, count: n });
    });
    return out;
  }
  MODS().forEach(function (m) {
    var refs = mfields(m).filter(function (f) { return f.type === 'ref' && f.mod === modKey; });
    if (!refs.length) return;
    var n = mrecs(m.k).filter(function (r) {
      return refs.some(function (f) { return String(r[f.k] || '') === String(id); });
    }).length;
    if (n) out.push({ mod: m.k, label: m.one || m.label, count: n });
  });
  return out;
}
function resolveRefsAll() {
  if (typeof MODS !== 'function' || typeof mfields !== 'function') return;
  var mainKey = (D().record || {}).key;
  MODS().forEach(function (m) {
    mfields(m).forEach(function (f) {
      if (f.type !== 'ref') return;
      mrecs(m.k).forEach(function (r) {
        var v = r[f.k];
        if (typeof v !== 'string' || v.charAt(0) !== '#') return;
        var src = (f.mod === mainKey) ? mrecs(mainKey) : mrecs(f.mod);
        var hit = src[Number(v.slice(1))];
        if (hit && hit.id) r[f.k] = hit.id;
      });
    });
  });
}
/* بذر الموديولات: كل موديول ممكن يكون ليه seed، والمراجع بتتكتب '#2' = تالت سجل في الموديول */
function seedModules() {
  if (typeof MODS !== 'function') return;
  var made = {};
  var modSeeds = (D().seed && D().seed.mods) || {};
  MODS().forEach(function (m) {
    var list = Array.isArray(m.seed) ? m.seed : (Array.isArray(modSeeds[m.k]) ? modSeeds[m.k] : null);
    if (!list || !list.length) return;
    if (m.k === (D().record || {}).key && mrecs(m.k).length) return;
    made[m.k] = list.map(function (o) {
      var r = Object.assign({}, o);
      r.id = uid('rc');
      if (r.daysAgo != null) { r.since = shiftISO(todayISO(), -r.daysAgo); delete r.daysAgo; }
      if (r.inDays != null) { r.due = shiftISO(todayISO(), r.inDays); delete r.inDays; }
      if (r.ago && typeof r.ago === 'object') {
        Object.keys(r.ago).forEach(function (k2) { r[k2] = shiftISO(todayISO(), -Number(r.ago[k2]) || 0); });
        delete r.ago;
      }
      return r;
    });
    DB.data[m.k] = made[m.k];
  });
  /* المراجع بعد ما كل الموديولات اتزرعت */
  Object.keys(made).forEach(function (k) {
    var m = MODS().filter(function (x) { return x.k === k; })[0];
    if (!m) return;
    made[k].forEach(function (r) {
      mfields(m).forEach(function (f) {
        if (f.type !== 'ref') return;
        var v = r[f.k];
        if (typeof v !== 'string' || v.charAt(0) !== '#') return;
        var src = made[f.mod] || mrecs(f.mod);
        var hit = src[Number(v.slice(1))];
        r[f.k] = hit ? hit.id : v;
      });
    });
  });
  try { demoSpreadDates(); } catch (eDS) { }
}

/* ---------- فهرس للسرعة ----------
   من غير فهرس، كل صف في القائمة بيلف على كل الدفعات والمبيعات → بطء حقيقي
   على تابلت قديم أو محل فيه آلاف العمليات. الفهرس بيتبني مرة وبيتبطل عند أي حفظ. */
var IDX = null;
function bump() { IDX = null; }
function index() {
  if (IDX) return IDX;
  var ix = { paysBy: {}, salesBy: {}, attBy: {}, attToday: {}, lastBy: {}, tot: {} };
  var i, x;
  for (i = 0; i < DB.payments.length; i++) { x = DB.payments[i]; (ix.paysBy[x.recId] = ix.paysBy[x.recId] || []).push(x); }
  for (i = 0; i < DB.sales.length; i++) {
    x = DB.sales[i];
    (ix.salesBy[x.recId] = ix.salesBy[x.recId] || []).push(x);
    var l = ix.lastBy[x.recId];
    if (!l || String(x.date) > l) ix.lastBy[x.recId] = String(x.date);
  }
  for (i = 0; i < DB.att.length; i++) {
    x = DB.att[i];
    (ix.attBy[x.recId] = ix.attBy[x.recId] || []).push(x);
    if (x.date === todayISO() && (!x.s || x.s === 'present')) ix.attToday[x.recId] = 1;
    var l2 = ix.lastBy[x.recId];
    if (!l2 || String(x.date) > l2) ix.lastBy[x.recId] = String(x.date);
  }
  for (i = 0; i < DB.payments.length; i++) {
    x = DB.payments[i];
    var l3 = ix.lastBy[x.recId];
    if (!l3 || String(x.date) > l3) ix.lastBy[x.recId] = String(x.date);
  }
  IDX = ix;
  return ix;
}

/* ---------- استعلامات ---------- */
function monthsActive(r) {
  var since = r.since || todayISO();
  var a = new Date(String(since).slice(0, 10) + 'T12:00:00');
  var b = new Date(todayISO() + 'T12:00:00');
  var m = (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth()) + 1;
  return Math.max(1, m);
}
/* مقارنة شرط chargesFrom: بتفهم true/false كنصوص ومفقود = مش مدفوع */
function chargeWhere(v, want) {
  var sv = (v === undefined || v === null) ? '' : String(v).trim().toLowerCase();
  if (want === false || want === 'false' || want === 0 || want === '0') {
    return sv === '' || sv === 'false' || sv === '0' || sv === 'لا' || sv === 'مش متدفع' || sv === 'غير مدفوع';
  }
  if (want === true || want === 'true' || want === 1 || want === '1') {
    return sv === 'true' || sv === '1' || sv === 'أيوه' || sv === 'مدفوع' || sv === 'ايوه';
  }
  return sv === String(want).trim().toLowerCase();
}
function charges(r) {
  if (hasStock()) return sum(DB.sales.filter(function (s) { return s.recId === r.id && s.pay === 'credit'; }), function (s) { return s.total; });
  /* مجال بيحسب المستحق من سجلات تانية (زي جلسات العلاج على المريض) */
  var cf = D().chargesFrom;
  if (cf && cf.mod && cf.field) {
    var refK = cf.ref || 'patientId';
    var src = (typeof mrecs === 'function') ? mrecs(cf.mod) : (DB.data[cf.mod] || []);
    return sum(src.filter(function (x) {
      if (String(x[refK]) !== String(r.id)) return false;
      if (cf.where && cf.where.field) return chargeWhere(x[cf.where.field], cf.where.value);
      return true;
    }), function (x) {
      var v = num(x[cf.field]);
      /* خصم من المستحق: حصة تأمين/تغطية متسجلة في حقل تاني (زي insAmt) */
      if (cf.minus) v -= num(x[cf.minus]);
      if (cf.mult) v = v * num(cf.mult);
      return Math.max(0, Math.round(v * 100) / 100);
    });
  }
  var f = feeField();
  return f ? num(r[f.k]) * monthsActive(r) : 0;
}
/* الموديول اللي بيملك الفلوس: لو chargesFrom موجودة، فهي الموديول اللي فيها حقل المرجع */
function chargeOwnerKey() {
  var cf = D().chargesFrom;
  /* صاحب الفلوس = الموديول اللي حقل المرجع بيشاور عليه (زي customers) */
  if (cf && cf.ref && cf.mod && typeof modOf === 'function') {
    var m = modOf(cf.mod), fs2 = (m && m.fields) || [];
    for (var j = 0; j < fs2.length; j++) if (fs2[j].k === cf.ref && fs2[j].mod) return fs2[j].mod;
  }
  return (D().record || {}).key;
}
function paidOf(r) {
  var list = index().paysBy[r.id] || [];
  return sum(list, function (p) { return p.amount; });
}
function totals(r) {
  if (!r || !r.id) return { charge: 0, paid: 0, due: 0 };
  var ix = index();
  if (ix.tot[r.id]) return ix.tot[r.id];
  var c = charges(r), p = paidOf(r);
  var t = { charge: c, paid: p, due: Math.max(0, Math.round((c - p) * 100) / 100) };
  ix.tot[r.id] = t;
  return t;
}
function debtTotal() { return Math.round(recs().reduce(function (s, r) { return s + totals(r).due; }, 0) * 100) / 100; }
function paysOf(id) { return (index().paysBy[id] || []).slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); }); }
function salesOf(id) { return (index().salesBy[id] || []).slice().sort(function (a, b) { return String(b.at).localeCompare(String(a.at)); }); }
function attToday() { return DB.att.filter(function (a) { return a.date === todayISO() && (!a.s || a.s === 'present'); }); }
function attSummary(id) {
  var rows = index().attBy[id] || [], present = 0, absent = 0;
  rows.forEach(function (a) { if (!a.s || a.s === 'present') present++; else if (a.s === 'absent') absent++; });
  return { present: present, absent: absent };
}
function isHere(id) { return !!index().attToday[id]; }
function attTodayAll() { return DB.att.filter(function (a) { return a.date === todayISO(); }); }
function attRec(id) { return DB.att.filter(function (a) { return a.recId === id && a.date === todayISO(); })[0] || null; }
function attSt(id) { var a = attRec(id); return a ? (a.s || 'present') : ''; }
function qtyOf(r) { return num(r[st().qty || 'qty']); }
function isLow(r) { return hasStock() && qtyOf(r) <= num(r[st().min || 'min']); }
/* خلص خالص ≠ قرب يخلص: الكمية صفر ليها تسمية مختلفة */
function isOut(r) { return hasStock() && qtyOf(r) === 0; }
function expOf(r) { var k = st().exp; return k && r[k] ? daysTo(r[k]) : null; }
function isExpired(r) { var d = expOf(r); return d !== null && d < 0; }
function isNearExp(r) { var d = expOf(r); return d !== null && d >= 0 && d <= 60; }/* تنبيه الصلاحية — بيظهر أول ما التطبيق يفتح */
function expiredList() { return recs().filter(isExpired).sort(function (a, b) { return String(a[st().exp]).localeCompare(String(b[st().exp])); }); }
function expAlertHTML() {
  var ex = expiredList().length, nr = nearExpList().length;
  if (!ex && !nr) return '';
  var bits = [];
  if (ex) bits.push('<b>' + arNum(ex) + '</b> منتهي الصلاحية');
  if (nr) bits.push('<b>' + arNum(nr) + '</b> قرب ينتهي');
  return '<button class="exp-alert" data-a="exp-open" type="button"><span>⚠</span><span>' + bits.join(' · ') + ' — اعرضهم</span></button>';
}
/* استلام تشغيلة: بيزود المخزون ويسجّل التشغيلة والصلاحية */
function recvSheet(r) {
  var k = st() || {};
  var expv = String(r[k.exp] || '').slice(0, 10);
  var html = sheetHead('استلام تشغيلة — ' + recTitle(r)) +
    '<div class="fld"><label for="rv-qty">الكمية المستلمة</label><input class="inp" id="rv-qty" type="number" inputmode="numeric" step="1" value="1"></div>' +
    '<div class="hint" id="rv-qty-txt">الكمية الافتراضية ١ — غيّرها بالكمية اللي وصلت فعلًا</div>' +
    '<div class="fld"><label for="rv-batch">رقم التشغيلة</label><input class="inp" id="rv-batch" type="text" value="' + attr(r.batch || '') + '"></div>' +
    '<div class="fld"><label for="rv-exp">الصلاحية</label><input class="inp" id="rv-exp" type="date" lang="ar-EG" value="' + attr(expv) + '"></div>' +
    '<div class="hint" id="rv-exp-txt">' + (expv ? 'الصلاحية: ' + fullDate(expv) : 'من غير صلاحية — اكتب التاريخ') + '</div>' +
    '<div class="fld"><label for="rv-sup">المورد</label><input class="inp" id="rv-sup" type="text" value="' + attr(r.supplier || '') + '"></div>' +
    '<div class="hint mt8">المخزون الحالي: ' + arNum(qtyOf(r)) + ' · هيزيد بالكمية اللي بتكتبها</div>' +
    '<div class="btn-row mt12"><button class="btn ok block" data-a="recv-save" data-id="' + attr(r.id) + '" type="button">سجّل التشغيلة</button>' +
    '<button class="btn soft block" data-a="close-sheet" type="button">إلغاء</button></div>';
  openSheet(html, 'استلام تشغيلة');
}
function recvDo(id) {
  var k = st() || {};
  var r = mrec((D().record || {}).key, id);
  if (!r || !r.id) return { ok: false, err: 'الصنف مش موجود' };
  var qEl = document.getElementById('rv-qty');
  var qty = num(qEl ? qEl.value : 0);
  if (!(qty > 0)) return { ok: false, err: 'الكمية لازم تكون أكبر من صفر' };
  var exp = (document.getElementById('rv-exp') || {}).value || '';
  var batch = (document.getElementById('rv-batch') || {}).value || '';
  var sup = (document.getElementById('rv-sup') || {}).value || '';
  var qk = k.qty || 'qty';
  r[qk] = num(r[qk]) + qty;
  if (exp) { var cur = String(r[k.exp] || '').slice(0, 10); if (!cur || exp < cur) r[k.exp] = exp; }
  if (batch) r.batch = batch;
  if (sup) r.supplier = sup;
  if (!Array.isArray(r.batches)) r.batches = [];
  r.batches.push({ at: todayISO(), qty: qty, batch: batch, exp: exp });
  save();
  return { ok: true, qty: qty, exp: exp };
}
function expSheetHTML() {
  var ex = expiredList(), nr = nearExpList();
  var key = (D().record || {}).key || '';
  function rows(list, tone, label) {
    return list.map(function (r) {
      return '<div class="list-row" data-a="open-rec" data-id="' + attr(r.id) + '" data-mod="' + attr(key) + '">' +
        '<div class="l-main"><div class="l-title">' + esc(recTitle(r)) + '</div>' +
        '<div class="l-sub">' + label + ' ' + esc(fullDate(r[st().exp])) + ' · متاح ' + arNum(qtyOf(r)) + '</div></div>' +
        '<span class="st ' + tone + '">' + label + '</span></div>';
    }).join('');
  }
  var h = '';
  if (ex.length) h += '<div class="sec"><div class="sec-head"><h2>منتهي — متباعش</h2><span class="hint">' + arNum(ex.length) + '</span></div><div class="card tight">' + rows(ex, 'late', 'منتهي') + '</div></div>';
  if (nr.length) h += '<div class="sec"><div class="sec-head"><h2>قرب ينتهي (' + arNum(60) + ' يوم)</h2><span class="hint">' + arNum(nr.length) + '</span></div><div class="card tight">' + rows(nr, 'booked', 'قرب ينتهي') + '</div></div>';
  if (!h) h = '<div class="empty">مفيش حاجة قرب تنتهي</div>';
  return h;
}
function lowList() { return recs().filter(isLow); }
function nearExpList() { return recs().filter(isNearExp).sort(function (a, b) { return String(a[st().exp]).localeCompare(String(b[st().exp])); }); }
function stockValue() { return sum(recs(), function (r) { return qtyOf(r) * num(r[st().cost || 'cost']); }); }
function salesOn(date) { return DB.sales.filter(function (s) { return s.date === date; }); }
function dayStats(date) {
  var list = salesOn(date), pays = DB.payments.filter(function (p) { return p.date === date; });
  return { sales: sum(list, function (s) { return s.total; }), count: list.length, collected: sum(pays, function (p) { return p.amount; }), att: DB.att.filter(function (a) { return a.date === date && (!a.s || a.s === 'present'); }).length };
}
function weekStats(endDate) {
  var end = String(endDate || todayISO()).slice(0, 10), start = shiftISO(end, -6);
  function inRange(d) { d = String(d || '').slice(0, 10); return d >= start && d <= end; }
  var sl = DB.sales.filter(function (s) { return inRange(s.date); });
  var pays = DB.payments.filter(function (p) { return inRange(p.date); });
  var byRec = {};
  sl.forEach(function (s) { var k = s.recName || '—'; byRec[k] = (byRec[k] || 0) + num(s.qty); });
  var top = Object.keys(byRec).map(function (k) { return { name: k, qty: byRec[k] }; })
    .sort(function (a, b) { return b.qty - a.qty || String(a.name).localeCompare(String(b.name), 'ar'); }).slice(0, 3);
  var news = recs().filter(function (r) { return inRange(r.since); });
  return {
    start: start, end: end,
    sales: Math.round(sum(sl, function (s) { return s.total; }) * 100) / 100,
    salesCount: sl.length,
    collected: Math.round(sum(pays, function (p) { return p.amount; }) * 100) / 100,
    payCount: pays.length,
    ops: sl.length + pays.length,
    top: top,
    debt: debtTotal(),
    newCount: news.length
  };
}
function weekText(w) {
  var s = DB.settings || {};
  var lines = [];
  lines.push('تقرير الأسبوع — ' + (s.name || D().name));
  lines.push('من ' + fullDate(w.start) + ' إلى ' + fullDate(w.end));
  if (hasSales()) lines.push('• المبيعات: ' + money(w.sales) + ' في ' + arNum(w.salesCount) + ' فاتورة');
  if (hasPay()) lines.push('• المحصّل: ' + money(w.collected) + ' في ' + arNum(w.payCount) + ' دفعة');
  lines.push('• عدد العمليات: ' + arNum(w.ops));
  if (w.top.length) lines.push('• أكتر ٣ حاجات: ' + w.top.map(function (x) { return x.name + ' (' + arNum(x.qty) + ')'; }).join(' · '));
  lines.push('• إجمالي المستحق على العملاء: ' + money(w.debt));
  lines.push('• جداد الأسبوع: ' + arNum(w.newCount) + ' ' + ((D().record || {}).one || 'سجل'));
  lines.push('— ' + D().name + ' · البيانات على جهازك');
  return lines.join('\n');
}
function monthStats(m) {
  var list = DB.sales.filter(function (s) { return monthOf(s.date) === m; });
  var pays = DB.payments.filter(function (p) { return monthOf(p.date) === m; });
  var profit = 0;
  list.forEach(function (s) { profit += (num(s.price) - num(s.cost)) * num(s.qty); });
  var byRec = {};
  list.forEach(function (s) { byRec[s.recName] = (byRec[s.recName] || 0) + num(s.qty); });
  var top = Object.keys(byRec).map(function (k) { return { name: k, qty: byRec[k] }; }).sort(function (a, b) { return b.qty - a.qty; }).slice(0, 3);
  var byPay = {};
  pays.forEach(function (p) { var r = rec(p.recId); byPay[r[titleKey()] || '—'] = (byPay[r[titleKey()] || '—'] || 0) + num(p.amount); });
  var topPay = Object.keys(byPay).map(function (k) { return { name: k, amount: byPay[k] }; }).sort(function (a, b) { return b.amount - a.amount; }).slice(0, 3);
  return {
    sales: sum(list, function (s) { return s.total; }), salesCount: list.length,
    profit: Math.round(profit * 100) / 100, collected: sum(pays, function (p) { return p.amount; }), payCount: pays.length,
    top: top, topPay: topPay, debt: debtTotal()
  };
}

/* ---------- سعر اليوم ----------
   محلات اللحمة/السمك/الفراخ بتغيّر السعر كل يوم. بنحفظ سعر النهاردة لكل صنف،
   وشاشة البيع بتستخدمه لو موجود. */
function dayPrices() {
  DB.meta = DB.meta || {};
  if (!DB.meta.dayPrice || typeof DB.meta.dayPrice !== 'object') DB.meta.dayPrice = {};
  return DB.meta.dayPrice;
}
function dayPriceOf(id) {
  var all = dayPrices(), day = all[todayISO()];
  return day && day[id] != null ? num(day[id]) : null;
}
function dayPriceSet(id, price) {
  var all = dayPrices();
  var d = all[todayISO()] || (all[todayISO()] = {});
  if (price === '' || price == null) delete d[id];
  else d[id] = Math.round(num(price) * 100) / 100;
  save();
}
function hasDailyPrice() { return !!D().dailyPrice; }
/* ---------- باركود الميزان ----------
   الميزان بيطبع باركود فيه الوزن أو السعر. الشكل الشائع في مصر: ١٣ رقم يبدأ بـ٢،
   فيه ٥ أرقام كود الصنف و٥ أرقام الوزن (جرام) أو السعر (قرش). بنقبل الشكل ده
   وكمان لو الكاشير كتب الوزن بإيده (١.٢٥٠ = كيلو وربع). */
function scaleCfg() { return D().scale || {}; }
function parseScaleBarcode(raw) {
  var s = normDigits(String(raw || '')).replace(/[^0-9.]/g, '');
  if (!s) return null;
  var cfg = scaleCfg();
  /* وزن مكتوب بإيد: 1.250 أو 0.75 */
  if (s.indexOf('.') > 0 && s.length <= 7) {
    var w = Number(s);
    return isFinite(w) && w > 0 ? { weight: Math.round(w * 1000) / 1000, itemCode: '', from: 'typed' } : null;
  }
  if (s.length !== 13) return null;
  var prefix = s.slice(0, 2);
  if (cfg.prefix && String(cfg.prefix).indexOf(prefix.charAt(0)) < 0) return null;
  /* الشكل الشائع: بادئة رقمين (٢٠–٢٩) + ٥ كود الصنف + ٥ الوزن/السعر + رقم تحقق
     لو ميزانك بيحط البادئة رقم واحد، حط layout:'A' */
  var itemCode, value;
  if (cfg.layout === 'A') { itemCode = s.slice(1, 6); value = Number(s.slice(6, 11)); }
  else { itemCode = s.slice(2, 7); value = Number(s.slice(7, 12)); }
  if (!isFinite(value) || value <= 0) return null;
  if (cfg.mode === 'price') return { price: Math.round(value) / 100, itemCode: itemCode, from: 'barcode' };
  return { weight: Math.round(value) / 1000, itemCode: itemCode, from: 'barcode' };
}
/* ---------- أدوات مشتركة ---------- */
var toastTimer = null;
function toast(msg, bad) {
  /* شريط تنبيه بعرض الشاشة جوّه الصفحة تحت الهيدر — بيزحزح المحتوى،
     مش بابل عايم فوق الزراير ولا فوق عنوان الصفحة. */
  try {
    var bar = document.getElementById('nd-toastbar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'nd-toastbar';
      bar.setAttribute('role', 'status');
      bar.setAttribute('aria-live', 'polite');
      var hd = document.getElementById('topbar');
      if (hd && hd.parentNode) hd.parentNode.insertBefore(bar, hd.nextSibling);
      else document.body.insertBefore(bar, document.body.firstChild);
    }
    bar.className = 'nd-toastbar' + (bad ? ' bad' : '');
    bar.textContent = String(msg == null ? '' : msg);
    bar.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { try { bar.hidden = true; } catch (e0) { } }, bad ? 4200 : 2600);
    return;
  } catch (e1) { }
  var el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.className = 'toast' + (bad ? ' bad' : '');
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { el.hidden = true; }, bad ? 4200 : 2600);
}
/* شريط حالة ثابت فوق: أوفلاين / حفظ فشل / نسخة قديمة */
var SYSB = { msg: '', sticky: false };
function sysbar(msg, kind, action, sticky) {
  var el = document.getElementById('sysbar');
  if (!msg) {
    if (SYSB.sticky) return;              /* تنبيه مهم مايتشالش بحفظ عادي */
    if (el) { el.hidden = true; el.innerHTML = ''; }
    try { document.documentElement.style.setProperty('--sysbar-h', '0px'); } catch (e0) { }
    return;
  }
  SYSB = { msg: msg, sticky: !!sticky };
  if (!el) {
    el = document.createElement('div');
    el.id = 'sysbar';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    document.body.insertBefore(el, document.body.firstChild);
  }
  el.className = 'sysbar' + (kind ? ' ' + kind : '');
  el.hidden = false;
  /* طول الشريط كمتغير: الهيدر بيلزق تحته بدل ما يتدفن.
     بنقيس بعد الرسم كذا مرة + ResizeObserver، لأن أول قياس بيكون قبل ما النص يلف. */
  var syncBarH = function () {
    try {
      var h = Math.round(el.getBoundingClientRect().height);
      if (h > 0) document.documentElement.style.setProperty('--sysbar-h', h + 'px');
    } catch (e1) { }
  };
  syncBarH();
  try { requestAnimationFrame(syncBarH); } catch (e2) { }
  setTimeout(syncBarH, 150);
  setTimeout(syncBarH, 700);
  try { if (typeof ResizeObserver === 'function' && !el.__roH) { el.__roH = new ResizeObserver(syncBarH); el.__roH.observe(el); } } catch (e3) { }
  el.innerHTML = '<span>' + esc(msg) + '</span>' + (action ? '<button type="button" class="sysbar-btn" data-a="' + attr(action.a) + '">' + esc(action.label) + '</button>' : '');
}

/* ---------- شيتات: إتاحة حقيقية ----------
   focus trap + Escape + رجوع التركيز + aria-labelledby */
var SHEET = { open: false, returnFocus: null, onKey: null };
function openSheet(html, label) {
  var w = $('#sheet');
  if (!w) return;
  SHEET.returnFocus = document.activeElement;
  w.innerHTML = '<div class="sheet" role="dialog" aria-modal="true" tabindex="-1"' + (label ? ' aria-label="' + attr(label) + '"' : '') + '>' + html + '</div>';
  w.hidden = false;
  document.body.style.overflow = 'hidden';
  SHEET.open = true;
  if (typeof translateDOM === 'function') { try { translateDOM(w); } catch (e) {} }
  var sc = $('.sheet');
  if (sc) {
    sc.scrollTop = 0;
    var f = sc.querySelector('input:not([type=hidden]),select,textarea,button');
    setTimeout(function () { try { (f || sc).focus({ preventScroll: true }); } catch (e) { } }, 40);
  }
  document.addEventListener('keydown', sheetKeys, true);
}
function closeSheet() {
  var w = $('#sheet');
  if (w) { w.hidden = true; w.innerHTML = ''; }
  document.body.style.overflow = '';
  SHEET.open = false;
  document.removeEventListener('keydown', sheetKeys, true);
  if (SHEET.returnFocus && SHEET.returnFocus.focus) { try { SHEET.returnFocus.focus({ preventScroll: true }); } catch (e) { } }
  SHEET.returnFocus = null;
}
function sheetKeys(e) {
  if (!SHEET.open) return;
  if (e.key === 'Escape') { e.preventDefault(); closeSheet(); return; }
  if (e.key !== 'Tab') return;
  var sc = $('.sheet');
  if (!sc) return;
  var f = $$('a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])', sc)
    .filter(function (el) { return el.offsetParent !== null; });
  if (!f.length) return;
  var first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}
function sheetHead(t) {
  return '<h3 id="sheet-title">' + esc(t) + '<button class="x" data-a="close-sheet" type="button" aria-label="إغلاق">' + SVG_ICON.close + '</button></h3>';
}
function waPhone(phone) {
  var d = normDigits(phone).replace(/\D/g, '');
  if (!d) return '';
  if (d.indexOf('00') === 0) d = d.slice(2);
  if (d.indexOf('20') === 0 && d.length >= 12) return d;
  if (d.charAt(0) === '0') d = d.slice(1);
  return d.length >= 10 ? '20' + d : '';
}
function waLink(phone, msg) {
  var p = waPhone(phone);
  if (!p) return '';
  return 'https://wa.me/' + p + '?text=' + encodeURIComponent(msg);
}
function printHTML(html) {
  var pa = $('#printArea');
  if (!pa) return;
  pa.innerHTML = html;
  pa.hidden = false;
  try { window.print(); } catch (e) { toast('الطباعة مش متاحة هنا', true); }
  setTimeout(function () { pa.hidden = true; pa.innerHTML = ''; }, 1500);
}
function hex(buf) { return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); }
function fallbackHash(str) {
  var h1 = 5381, h2 = 52711;
  for (var i = 0; i < str.length; i++) { var ch = str.charCodeAt(i); h1 = (h1 * 33) ^ ch; h2 = (h2 * 33) ^ ch; }
  return ((h1 >>> 0).toString(16) + (h2 >>> 0).toString(16));
}
function hashText(str) {
  if (window.crypto && crypto.subtle && crypto.subtle.digest) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(str))
      .then(function (b) { return hex(b); }).catch(function () { return fallbackHash(str); });
  }
  return Promise.resolve(fallbackHash(str));
}
function randCode(len) {
  var a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', out = '', buf = new Uint32Array(len);
  if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(buf);
  for (var i = 0; i < len; i++) out += a[(buf[i] || Math.floor(Math.random() * 1e9)) % a.length];
  return out;
}
/* تنزيل ملف — مستخدم في كل التصدير */
function download(name, data, mime) {
  try {
    /* نفس الاسم مرتين في نفس الجلسة: المتصفح بيعتبره تكرار وممكن مينزّلش.
       بنضيف رقم قبل الامتداد عشان كل ضغطة تطلع ملف. */
    try {
      window.__dlSeen = window.__dlSeen || {};
      var _k = String(name), _n = window.__dlSeen[_k] || 0;
      window.__dlSeen[_k] = _n + 1;
      if (_n > 0) {
        var _dot = _k.lastIndexOf('.');
        name = _dot > 0 ? (_k.slice(0, _dot) + '-' + (_n + 1) + _k.slice(_dot)) : (_k + '-' + (_n + 1));
      }
    } catch (eD) { }
    var blob = data instanceof Blob ? data : new Blob([data], { type: mime || 'text/plain;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    a.rel = 'noopener';
    a.style.display = 'none';
    document.body.appendChild(a); a.click();
    /* ٢ ثانية كانت بتلغي الرابط قبل ما المتصفح يبدأ التنزيل على الأجهزة البطيئة
       (نفس الزرار بينزل مرة ومبيرضاش بعدها) — نسيبه دقيقة كاملة وبعدين ننضّف */
    setTimeout(function () {
      try { URL.revokeObjectURL(a.href); } catch (e2) { }
      try { a.remove(); } catch (e3) { }
    }, 60000);
    return true;
  } catch (e) { toast('التنزيل مش مسموح هنا', true); return false; }
}

/* ============================================================
   الثيم: لون المحل + شعار + وضع ليلي — محفوظ في الإعدادات
   ============================================================ */
/* ---------- هيرو بصورة حقيقية ----------
   الصورة من بيانات التطبيق (`hero`). مفيش صورة = مفيش هيرو. */

/* أقسام الرئيسية: بتفتح شاشة البيع مفلترة على القسم */
document.addEventListener('click', function (e) {
  var el = e.target && e.target.closest ? e.target.closest('[data-a="cat-go"]') : null;
  if (!el) return;
  e.preventDefault(); e.stopPropagation();
  var q = el.getAttribute('data-q') || '';
  try {
    /* لو مفيش صنف بالاسم ده، منفلترش على الفاضي — نعرض كل الأصناف */
    var rk0 = (D().record || {}).key || '';
    if (q && rk0 && typeof mrecs === 'function') {
      var hit0 = (mrecs(rk0) || []).filter(function (r) {
        return (String(r.name || r.title || '') + ' ' + String(r.car || '') + ' ' + String(r.kind || '')).indexOf(q) > -1;
      });
      if (!hit0.length) q = '';
    }
    UI.tab = 'sell'; UI.rec = null; UI.mod = '';
    UI.sellQ = q; UI.q = q;
    if (typeof render === 'function') render();
    window.scrollTo(0, 0);
  } catch (e0) { }
}, true);

function catStrip() {
  var d = (typeof D === 'function') ? (D() || {}) : {};
  var c = d.cats || [];
  if (!c.length) return '';
  var h = '<div class="cat-strip" style="display:flex;gap:10px;overflow-x:auto;padding:12px 12px 4px;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none">';
  for (var i = 0; i < c.length; i++) {
    var x = c[i];
    if (!x || !x.img) continue;
    /* القسم بيفتح شاشة البيع مفلترة على اسمه — الشريط كان صورة سايبة من غير وظيفة */
    h += '<button class="cat-c" type="button" data-a="cat-go" data-q="' + attr(x.label || x.k || '') + '" style="flex:0 0 128px;scroll-snap-align:start;border:0;background:transparent;padding:0;cursor:pointer;font:inherit;text-align:center">' +
      '<img src="' + attr(x.img) + '" alt="' + esc(x.label || '') + '" loading="lazy" style="width:128px;height:92px;object-fit:cover;border-radius:14px;display:block;background:#eef2f7">' +
      '<div style="font:600 12px/1.7 system-ui,-apple-system,"Segoe UI",sans-serif;margin-top:5px;text-align:center;color:#334155">' + esc(x.label || '') + '</div>' +
      '</button>';
  }
  h += '</div>';
  return h;
}
function heroBand() {
  var d = (typeof D === 'function') ? (D() || {}) : {};
  var s = (typeof DB !== 'undefined' && DB && DB.settings) ? DB.settings : {};
  var img = d.hero || '';
  /* لو المجال مسمّاش هيرو، بنجرّب المسار القياسي assets/hero/<slug>.jpg
     (والصورة لو مش موجودة المتصفح بيسيب الباند من غير صورة — مش بيكسر الشكل) */
  if (!img && d.slug) img = '../../assets/hero/' + d.slug + '.jpg';
  var cats = catStrip();
  if (!img) return cats;
  var name = s.name || d.demoName || d.name || '';
  return '<div class="hero-band">' +
    '<img class="hero-img" src="' + attr(img) + '" alt="" loading="eager">' +
    '<div class="hero-ov"></div>' +
    '<div class="hero-tx"><div class="hero-n">' + esc(name) + '</div><div class="hero-s">' + esc(d.sub || '') + '</div></div>' +
    '</div>' + cats;
}
function themeCfg() {
  var t = (DB && DB.settings && DB.settings.theme) || {};
  return { c: String(t.c || ''), dark: !!t.dark, logo: String(t.logo || '') };
}
function hexMix(hex, withHex, p) {
  var h = String(hex || '').replace('#', ''), w = String(withHex || '').replace('#', '');
  if (h.length === 3) h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
  if (!/^[0-9a-fA-F]{6}$/.test(h)) return hex;
  var r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  var wr = parseInt(w.slice(0, 2), 16) || 0, wg = parseInt(w.slice(2, 4), 16) || 0, wb = parseInt(w.slice(4, 6), 16) || 0;
  function m(a, c) { return Math.round(a + (c - a) * p); }
  return '#' + [m(r, wr), m(g, wg), m(b, wb)].map(function (x) { return ('0' + Math.max(0, Math.min(255, x)).toString(16)).slice(-2); }).join('');
}
function applyTheme() {
  if (typeof document === 'undefined') return;
  var t = themeCfg(), root = document.documentElement;
  root.setAttribute('data-theme', t.dark ? 'dark' : 'light');
  if (t.c) {
    root.style.setProperty('--brand', t.c);
    root.style.setProperty('--brand-d', hexMix(t.c, '#000000', 0.22));
    root.style.setProperty('--brand-soft', t.dark ? hexMix(t.c, '#000000', 0.65) : hexMix(t.c, '#ffffff', 0.86));
  } else {
    root.style.removeProperty('--brand');
    root.style.removeProperty('--brand-d');
    root.style.removeProperty('--brand-soft');
  }
}
function themeSave(patch) {
  DB.settings = DB.settings || {};
  DB.settings.theme = Object.assign(themeCfg(), DB.settings.theme || {}, patch || {});
  save({ quiet: true });
  applyTheme();
  return themeCfg();
}
