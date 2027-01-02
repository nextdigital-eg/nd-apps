/* welcome.js — كارت أول فتح + زرار «ابدأ ببياناتك» في شريط الديمو.
   قواعد صارمة:
   - الكارت يظهر بس لو التطبيق فاضي فعلاً، ومش ديمو، ومش متسجل إنه اتشاف قبل كده.
   - مسح الديمو مسموح بس لو البيانات الحالية ديمو (DB.demo===true). أي بيانات حقيقية = رفض.
   - بعد اختيار المستخدم مرة، الكارت مبيظهرش تاني (localStorage).
   - عنوان الصفحة بيتنضف من ?demo=1 بعد التحميل.
*/
(function () {
  var SLUG = (function () {
    var p = location.pathname.replace(/\/+$/, '').split('/');
    return p[p.length - 1] || 'app';
  })();
  var KEY = 'nd_welcome_' + SLUG;
  var isDemo = /(?:^|[?&])demo=1(?:&|$)/.test(location.search);
  var cleanUrl = location.pathname;

  function store() { try { return window.localStorage; } catch (e) { return null; } }
  function done() { var s = store(); return !!(s && s.getItem(KEY) === '1'); }
  function markDone() { var s = store(); try { if (s) s.setItem(KEY, '1'); } catch (e) {} }
  function db() { try { return (typeof DB !== 'undefined' && DB) ? DB : null; } catch (e) { return null; } }

  function realCount() {
    var d = db();
    if (!d) return 0;
    var n = 0, i;
    try {
      var data = d.data || {};
      for (i in data) if (Object.prototype.hasOwnProperty.call(data, i) && Array.isArray(data[i])) n += data[i].length;
      ['payments', 'sales', 'att', 'customers', 'shifts'].forEach(function (k) {
        if (Array.isArray(d[k])) n += d[k].length;
      });
    } catch (e) {}
    return n;
  }

  function clearDemoOnly() {
    var d = db();
    if (!d) return false;
    if (d.demo !== true) return false;            /* بيانات حقيقية؟ ممنوع */
    d.data = {}; d.payments = []; d.sales = []; d.att = []; d.customers = []; d.shifts = [];
    d.demo = false;
    try { if (typeof MODS === 'function') MODS().forEach(function (m) { d.data[m.k] = []; }); } catch (e) {}
    try { if (typeof save === 'function') save(); } catch (e) {}
    return true;
  }

  /* ---------- ١) زرار «ابدأ ببياناتك» في شريط الديمو ---------- */
  function addStripButton() {
    var f = document.getElementById('nd-demo-flag');
    if (!f || f.getAttribute('data-btn') === '1') return;
    f.setAttribute('data-btn', '1');
    f.style.gap = '10px';
    f.style.flexWrap = 'nowrap';
    f.style.padding = 'calc(7px + env(safe-area-inset-top,0px)) 10px 7px';
    f.innerHTML = '<span style="opacity:.9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">بيانات تجريبية</span>';
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = 'ابدأ ببياناتك';
    b.style.cssText = 'flex:0 0 auto;background:#fff;color:#0f172a;border:0;border-radius:999px;padding:3px 9px;font:700 11.5px system-ui,sans-serif;cursor:pointer;white-space:nowrap';
    b.onclick = function (ev) {
      ev.stopPropagation();
      var d = db();
      if (d && d.demo !== true && realCount() > 0) { alert('عندك بيانات مسجلة — الزرار ده بيمسح بيانات الديمو بس.'); return; }
      if (!confirm('هنمسح بيانات الديمو ونبدأ ببياناتك؟')) return;
      if (!clearDemoOnly()) { alert('مش قادر أمسح — البيانات مش ديمو.'); return; }
      markDone();
      location.replace(cleanUrl);
    };
    f.appendChild(b);
  }


  /* ---------- ٣) زرار «شوف ديمو» بيفضل موجود لو التطبيق فاضي ---------- */
  function addDemoChip() {
    if (isDemo) return;
    if (document.getElementById('nd-demo-chip')) return;
    var d = db();
    if (d && d.demo === true) return;
    if (realCount() > 0) return;
    var b = document.createElement('button');
    b.id = 'nd-demo-chip';
    b.type = 'button';
    b.textContent = 'شوف ديمو ببيانات نموذجية';
    b.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:calc(72px + env(safe-area-inset-bottom,0px));z-index:800;border:0;border-radius:999px;padding:9px 16px;font:700 12.5px system-ui,sans-serif;color:#fff;background:var(--brand,#0d9488);box-shadow:0 6px 18px rgba(15,23,42,.25);cursor:pointer;direction:rtl';
    b.onclick = function (ev) {
      ev.stopPropagation();
      location.href = cleanUrl + '?demo=1';
    };
    document.body.appendChild(b);
  }

  /* ---------- ٢) كارت أول فتح ---------- */
  function showWelcome() {
    if (document.getElementById('nd-welcome')) return;
    var brand = '#0d9488';
    try {
      var cs = getComputedStyle(document.documentElement).getPropertyValue('--brand');
      if (cs && cs.trim()) brand = cs.trim();
    } catch (e) {}
    var wrap = document.createElement('div');
    wrap.id = 'nd-welcome';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.style.cssText = 'position:fixed;inset:0;z-index:9000;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:18px;box-sizing:border-box;direction:rtl';
    var name = (document.querySelector('.brand-name, header h1, .app-name') || {}).textContent || 'التطبيق';
    wrap.innerHTML =
      '<div style="background:#fff;border-radius:18px;max-width:420px;width:100%;padding:22px 18px;box-shadow:0 18px 50px rgba(15,23,42,.28);font-family:system-ui,-apple-system,\'Segoe UI\',sans-serif">' +
      '<div style="font:800 17px/1.5 system-ui,sans-serif;color:#0f172a;margin-bottom:6px">أهلاً بيك في ' + String(name).trim().slice(0, 40) + '</div>' +
      '<div style="font:400 13.5px/1.7 system-ui,sans-serif;color:#475569;margin-bottom:16px">التطبيق لسه فاضي. تحب تشوفه شغال ببيانات نموذجية الأول، ولا تبدأ ببيانات محلك؟</div>' +
      '<button id="ndw-demo" type="button" style="width:100%;border:0;border-radius:12px;padding:13px;font:800 14px system-ui,sans-serif;color:#fff;background:' + brand + ';cursor:pointer;margin-bottom:9px">شوف ديمو ببيانات نموذجية</button>' +
      '<button id="ndw-start" type="button" style="width:100%;border:1.5px solid #cbd5e1;border-radius:12px;padding:13px;font:800 14px system-ui,sans-serif;color:#0f172a;background:#fff;cursor:pointer">ابدأ ببياناتي</button>' +
      '<div style="font:400 11.5px/1.6 system-ui,sans-serif;color:#94a3b8;margin-top:12px;text-align:center">بياناتك بتتخزن على جهازك — مفيش تسجيل ولا اشتراك</div>' +
      '</div>';
    document.body.appendChild(wrap);
    document.getElementById('ndw-demo').onclick = function () {
      markDone();
      location.href = cleanUrl + '?demo=1';
    };
    document.getElementById('ndw-start').onclick = function () {
      markDone();
      wrap.remove();
      addDemoChip();
    };
  }

  function boot() {
    if (isDemo) {
      addStripButton();
      /* ٣) تنضيف العنوان بعد ما الكارت موجود (الكارت مش بيظهر في الديمو أصلاً) */
      try { history.replaceState({}, '', cleanUrl); } catch (e) {}
      return;
    }
    var d = db();
    if (d && d.demo === true) return;         /* داتا ديمو موجودة: مفيش كارت */
    if (realCount() > 0) return;              /* عندها بيانات: مفيش كارت */
    if (done()) { addDemoChip(); return; }    /* اختار قبل كده: الزرار بس */
    showWelcome();
    addDemoChip();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 350); });
  else setTimeout(boot, 350);
})();
