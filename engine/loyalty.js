/* كرت النقاط/الأختام بـباركود — لكل التطبيقات، وكل حاجة على الجهاز.
   الفكرة:
   - المحل بيعمل كرت للعميل (اسم + موبايل اختياري) → الكرت ليه كود قصير LC-XXXX-XXXX وQR.
   - العميل بيوري الـباركود (من موبايله: اللينك ?card=CODE) → المحل بيمسحه بالكاميرا أو بيلزق الكود → ختم/نقطة.
   - لما الكرت يكمل العدد المطلوب، بيبقى «جاهز للمكافأة»؛ المحل بيدّي المكافأة ويصفّر الأختام.
   كل الختمات بتتسجل في تاريخ الكرت (إمتى وعلى إيد مين)، ومفيش أي شبكة.
   التشغيل من الدومين:  loyalty: { enabled: true, label: 'كرت النقاط', target: 10, reward: 'قهوة مجانية' } */
(function () {
  var TAB = 'loyalty';
  function cfg() {
    var c = {};
    try { c = (D() || {}).loyalty || {}; } catch (e) { c = {}; }
    return {
      enabled: c.enabled !== false,
      label: c.label || 'كرت النقاط',
      target: Math.max(1, Number(c.target) || 10),
      reward: c.reward || 'مكافأة',
      kind: c.kind === 'points' ? 'points' : 'stamps'
    };
  }
  function cards() { if (!Array.isArray(DB.data.loyalty)) DB.data.loyalty = []; return DB.data.loyalty; }
  function byCode(code) {
    var c = normCode(code);
    return cards().filter(function (x) { return x.code === c; })[0] || null;
  }
  function normCode(s) {
    var t = String(s == null ? '' : s).toUpperCase().replace(/\s+/g, '');
    var m = t.match(/LC-[A-Z0-9]{4}-[A-Z0-9]{4}/);
    if (m) return m[0];
    var m2 = t.match(/([A-Z0-9]{4})-?([A-Z0-9]{4})/);
    return m2 ? ('LC-' + m2[1] + '-' + m2[2]) : t;
  }
  function newCode() {
    var a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', out = '';
    var buf = new Uint32Array(8);
    try { crypto.getRandomValues(buf); } catch (e) { for (var k = 0; k < 8; k++) buf[k] = Math.floor(Math.random() * 1e9); }
    for (var i = 0; i < 8; i++) out += a[(buf[i] || 0) % a.length];
    return 'LC-' + out.slice(0, 4) + '-' + out.slice(4);
  }
  function cardURL(code) {
    var base = '';
    try { base = appBase(); } catch (e) { base = location.origin + location.pathname; }
    return base + '?card=' + encodeURIComponent(code);
  }
  function loyQrCSS() {
    if (document.getElementById('loy-qr-css')) return;
    var st = document.createElement('style');
    st.id = 'loy-qr-css';
    st.textContent = '.loy-qr svg,.loy-qr canvas{width:100%!important;height:auto!important;display:block}';
    (document.head || document.documentElement).appendChild(st);
  }
  function qr(text, size) {
    try {
      var svg = (typeof qrSvg === 'function') ? qrSvg(text, size || 4) : '';
      if (!svg) return '';
      /* الـsvg بييجي بـwidth:100% وstyle جواه — فبنلفّه في حاوية بمقاس ثابت ونفرض المقاس بـ!important */
      loyQrCSS();
      return '<div class="loy-qr" style="width:220px;max-width:100%;margin:0 auto">' + svg + '</div>';
    } catch (e) { return ''; }
  }

  /* ---------- عمليات ---------- */
  function addStamp(code, by) {
    var c = byCode(code);
    if (!c) return { ok: false, err: 'الكود مش موجود — اتأكد من الحروف' };
    if (c.ready) return { ok: false, err: 'الكرت جاهز للمكافأة — سلّمها وصفّر الأختام' };
    c.stamps = Number(c.stamps || 0) + 1;
    c.history = c.history || [];
    c.history.push({ at: new Date().toISOString(), by: by || '', n: c.stamps });
    if (c.stamps >= cfg().target) { c.ready = true; c.readyAt = new Date().toISOString(); }
    try { save(); } catch (e) { }
    return { ok: true, card: c };
  }
  function redeem(code) {
    var c = byCode(code);
    if (!c) return { ok: false, err: 'الكود مش موجود' };
    if (!c.ready) return { ok: false, err: 'الكرت لسه ماكملش' };
    c.stamps = 0; c.ready = false;
    c.rewards = (c.rewards || 0) + 1;
    c.lastReward = new Date().toISOString();
    try { save(); } catch (e) { }
    return { ok: true, card: c };
  }
  function newCard(name, phone) {
    var c = { id: 'loy-' + Date.now().toString(36), code: newCode(), name: String(name || '').trim() || 'عميل', phone: String(phone || '').replace(/\D/g, ''), stamps: 0, rewards: 0, history: [], at: new Date().toISOString() };
    cards().push(c);
    try { save(); } catch (e) { }
    return c;
  }

  /* ---------- الشاشات ---------- */
  function cardRow(c) {
    var t = cfg().target;
    var full = c.ready;
    return '<div class="list-row"><div class="l-main" data-a="loy-open" data-code="' + attr(c.code) + '">' +
      '<div class="l-title">' + esc(c.name) + '</div>' +
      '<div class="l-sub mono" dir="ltr" style="text-align:right">' + esc(c.code) + '</div></div>' +
      '<span class="st ' + (full ? 'done' : 'active') + '">' + (full ? 'جاهز للمكافأة' : arNum(c.stamps) + ' من ' + arNum(t)) + '</span>' +
      '<button class="btn sm" data-a="loy-add" data-code="' + attr(c.code) + '" type="button">+ ' + (cfg().kind === 'points' ? 'نقطة' : 'ختم') + '</button></div>';
  }
  function viewLoyalty() {
    var c = cfg(), all = cards();
    var ready = all.filter(function (x) { return x.ready; }).length;
    return '<div class="sec"><div class="sec-head"><h2>' + esc(c.label) + '</h2><span class="hint">' + arNum(all.length) + ' كرت</span></div>' +
      '<div class="stat-grid">' +
      '<div class="stat"><div class="k">كرتات</div><div class="v mono">' + arNum(all.length) + '</div></div>' +
      '<div class="stat"><div class="k">جاهز للمكافأة</div><div class="v mono">' + arNum(ready) + '</div></div>' +
      '</div>' +
      '<div class="btn-row mt8"><button class="btn primary block" data-a="loy-scan" type="button">امسح كود العميل</button>' +
      '<button class="btn block" data-a="loy-paste" type="button">الصق كود</button></div>' +
      '<div class="btn-row mt8"><button class="btn block" data-a="loy-new" type="button">+ كرت جديد لعميل</button></div>' +
      '</div>' +
      '<div class="sec"><div class="sec-head"><h2>الكرتات</h2><span class="hint">' + (c.kind === 'points' ? 'نقاط' : 'أختام') + ' · الهدف ' + arNum(c.target) + '</span></div>' +
      '<div class="card tight">' + (all.length ? all.slice().reverse().map(cardRow).join('') : '<div class="empty">مفيش كرتات لسه — اعمل أول كرت من الزرار اللي فوق</div>') + '</div></div>';
  }
  function cardSheet(code) {
    var c = byCode(code);
    if (!c) { toast('الكرت مش موجود', true); return; }
    var t = cfg().target, dots = '';
    for (var i = 0; i < t; i++) {
      dots += '<span title="' + (i < c.stamps ? 'ختم ' + arNum(i + 1) : '') + '" style="display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;font-size:11.5px;font-weight:800;' +
        (i < c.stamps ? 'background:var(--brand);color:#fff;box-shadow:inset 0 0 0 2px rgba(255,255,255,.45)' : 'background:var(--brand-soft);color:var(--brand-d);opacity:.75') + '">' + arNum(i + 1) + '</span>';
    }
    var body = '<div class="card"><div class="kv"><span class="k">العميل</span><span class="v">' + esc(c.name) + '</span></div>' +
      (c.phone ? '<div class="kv"><span class="k">الموبايل</span><span class="v mono" dir="ltr">' + esc(c.phone) + '</span></div>' : '') +
      '<div class="kv"><span class="k">الكود</span><span class="v mono" dir="ltr">' + esc(c.code) + '</span></div>' +
      '<div class="kv"><span class="k">الرصيد</span><span class="v mono">' + arNum(c.stamps) + ' من ' + arNum(t) + '</span></div>' +
      (c.rewards ? '<div class="kv"><span class="k">مكافآت اتاخدت</span><span class="v mono">' + arNum(c.rewards) + '</span></div>' : '') +
      '</div>' +
      '<div class="card mt8"><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;justify-items:center">' + dots + '</div></div>' +
      '<div class="card mt8" style="text-align:center"><div style="max-width:240px;margin:0 auto">' + (qr(cardURL(c.code), 4) || '<div class="hintline bad">تعذر توليد الكود</div>') + '</div>' +
      '<div class="hintline mt8">العميل يفتح اللينك ده على موبايله ويوري الكود للمحل.</div></div>' +
      '<div class="btn-row mt12">' +
      (c.ready
        ? '<button class="btn primary block" data-a="loy-redeem" data-code="' + attr(c.code) + '" type="button">سلّم «' + esc(cfg().reward) + '» وصفّر الأختام</button>'
        : '<button class="btn primary block" data-a="loy-add" data-code="' + attr(c.code) + '" type="button">+ ' + (cfg().kind === 'points' ? 'نقطة' : 'ختم') + ' للعميل ده</button>') +
      '<button class="btn block" data-a="loy-print" data-code="' + attr(c.code) + '" type="button">طباعة الكرت</button>' +
      '<button class="btn block" data-a="loy-wa" data-code="' + attr(c.code) + '" type="button">ابعت الكرت واتساب</button>' +
      '<button class="btn soft block" data-a="close-sheet" type="button">إغلاق</button></div>';
    openSheet(sheetHead(cfg().label) + body, cfg().label);
  }
  function printCard(code) {
    var c = byCode(code); if (!c) return;
    var t = cfg().target, dots = '';
    for (var i = 0; i < t; i++) dots += '<span style="display:inline-block;width:26px;height:26px;border-radius:50%;margin:2px;border:1px solid #999;' + (i < c.stamps ? 'background:#0e7490' : '') + '"></span>';
    printHTML('<div class="receipt" dir="rtl" style="text-align:center;font:14px/1.8 Tahoma,sans-serif">' +
      '<div style="font-size:17px;font-weight:800">' + esc(((DB.settings || {}).name) || cfg().label) + '</div>' +
      '<div style="font-size:12px;color:#666;margin-bottom:6px">' + esc(cfg().label) + ' — ' + esc(cfg().reward) + '</div>' +
      '<div style="font-weight:700;margin:6px 0">' + esc(c.name) + '</div>' +
      '<div style="margin:6px 0">' + dots + '</div>' +
      '<div style="margin:8px 0">' + (qr(cardURL(c.code), 4) || '') + '</div>' +
      '<div class="mono" dir="ltr" style="font-size:12px">' + esc(c.code) + '</div></div>');
  }

  /* ---------- المسح ---------- */
  function scanSheet() {
    var supported = ('BarcodeDetector' in window);
    openSheet(sheetHead('امسح كود العميل') +
      '<div class="note mb8">خلّي العميل يفتح كرته على موبايله ويوريك الـباركود — صوّبه في الكاميرا.</div>' +
      '<div id="loy-scan-box" class="scan-box">' + (supported ? '<div class="hintline">بنشغّل الكاميرا…</div>' : '') + '</div>' +
      '<div id="loy-scan-msg" class="hintline" role="status" aria-live="polite">' + (supported ? '' : 'المتصفح ده مابيدعمش المسح بالكاميرا — استخدم «الصق كود».') + '</div>' +
      '<div class="btn-row mt12"><button class="btn block" data-a="loy-paste" type="button">الصق كود</button>' +
      '<button class="btn soft block" data-a="close-sheet" type="button">إلغاء</button></div>', 'امسح كود العميل');
    if (!supported) return;
    var box = document.getElementById('loy-scan-box'), msg = document.getElementById('loy-scan-msg');
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }).then(function (stream) {
      if (!box) { stream.getTracks().forEach(function (t) { t.stop(); }); return; }
      var v = document.createElement('video'); v.setAttribute('playsinline', ''); v.muted = true;
      v.srcObject = stream; v.style.width = '100%'; v.style.borderRadius = '12px';
      box.innerHTML = ''; box.appendChild(v); v.play();
      var det = new window.BarcodeDetector({ formats: ['qr_code'] }), done = false;
      function stop() { done = true; stream.getTracks().forEach(function (t) { t.stop(); }); }
      (function tick() {
        if (done) return;
        det.detect(v).then(function (codes) {
          if (codes && codes.length && codes[0].rawValue) {
            var txt = String(codes[0].rawValue);
            if (/LC-[A-Z0-9]{4}-[A-Z0-9]{4}/i.test(txt)) {
              stop();
              var r = addStamp(normCode(txt), 'كاميرا');
              if (msg) { msg.textContent = r.ok ? ('اتحسب — ' + r.card.stamps + ' من ' + cfg().target) : r.err; msg.className = 'hintline ' + (r.ok ? 'good' : 'bad'); }
              if (r.ok) setTimeout(function () { closeSheet(); render(); cardSheet(r.card.code); }, 600);
              return;
            }
          }
          setTimeout(tick, 350);
        }).catch(function () { setTimeout(tick, 500); });
      })();
    }).catch(function () { if (msg) { msg.textContent = 'مش قادر أشغّل الكاميرا — استخدم «الصق كود».'; msg.className = 'hintline bad'; } });
  }
  function pasteSheet() {
    openSheet(sheetHead('الصق كود الكرت') +
      '<div class="field"><label for="loy-code">كود الكرت (LC-XXXX-XXXX)</label>' +
      '<input id="loy-code" dir="ltr" placeholder="LC-XXXX-XXXX" autocomplete="off"></div>' +
      '<div id="loy-paste-msg" class="hintline" role="status" aria-live="polite"></div>' +
      '<div class="btn-row mt12"><button class="btn primary block" data-a="loy-paste-go" type="button">احسب</button>' +
      '<button class="btn soft block" data-a="close-sheet" type="button">إلغاء</button></div>', 'الصق كود الكرت');
  }
  function newSheet() {
    openSheet(sheetHead('كرت جديد') +
      '<div class="field"><label for="loy-name">اسم العميل</label><input id="loy-name" placeholder="مثال: أحمد"></div>' +
      '<div class="field"><label for="loy-phone">الموبايل (اختياري — عشان تبعته واتساب)</label><input id="loy-phone" inputmode="tel" dir="ltr"></div>' +
      '<div class="btn-row mt12"><button class="btn primary block" data-a="loy-new-save" type="button">اعمل الكرت</button>' +
      '<button class="btn soft block" data-a="close-sheet" type="button">إلغاء</button></div>', 'كرت جديد');
  }

  /* ---------- شاشة العميل (?card=CODE) ---------- */
  function customerCard(code) {
    var c = byCode(code);
    var t = cfg().target, dots = '';
    for (var i = 0; i < t; i++) {
      dots += '<span style="display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;font-size:12px;font-weight:800;' +
        (i < (c ? c.stamps : 0) ? 'background:var(--brand);color:#fff' : 'background:var(--brand-soft);color:var(--brand-d);opacity:.75') + '">' + arNum(i + 1) + '</span>';
    }
    return '<div class="sec"><div class="sec-head"><h2>' + esc(cfg().label) + '</h2></div>' +
      (c ? '<div class="card" style="text-align:center">' +
        '<div style="font-size:17px;font-weight:800;margin-bottom:4px">' + esc(c.name) + '</div>' +
        '<div class="hintline">' + (c.ready ? 'كرتك كامل — المكافأة: ' + esc(cfg().reward) : arNum(c.stamps) + ' من ' + arNum(t) + ' · الباقي ' + arNum(Math.max(0, t - c.stamps))) + '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;justify-items:center;margin:10px 0">' + dots + '</div>' +
        '<div style="margin:10px auto;max-width:240px">' + (qr(cardURL(c.code), 4) || '') + '</div>' +
        '<div class="mono" dir="ltr" style="font-size:13px">' + esc(c.code) + '</div>' +
        '<div class="hintline mt8">ورّي الكود ده للمحل عشان يحسبلك ' + (cfg().kind === 'points' ? 'نقطة' : 'ختم') + '.</div></div>'
        : '<div class="empty">الكرت مش موجود على الجهاز ده.</div>') + '</div>';
  }
  function bootCardParam() {
    var m = String(location.search).match(/[?&]card=([^&]+)/);
    if (!m) return false;
    var code = decodeURIComponent(m[1]);
    setTimeout(function () {
      var v = document.getElementById('view');
      if (v) v.innerHTML = customerCard(code);
    }, 600);
    return true;
  }

  /* ---------- الأزرار ---------- */
  function act(a, code, el) {
    if (a === 'loy-tab') { UI.tab = TAB; UI.rec = null; render(); return true; }
    if (a === 'loy-new') { newSheet(); return true; }
    if (a === 'loy-new-save') {
      var nm = document.getElementById('loy-name'), ph = document.getElementById('loy-phone');
      if (!nm || !String(nm.value || '').trim()) { toast('اكتب اسم العميل', true); return true; }
      var c = newCard(nm.value, ph ? ph.value : '');
      closeSheet(); render(); cardSheet(c.code); toast('اتعمل كرت ' + c.code);
      return true;
    }
    if (a === 'loy-scan') { scanSheet(); return true; }
    if (a === 'loy-paste') { pasteSheet(); return true; }
    if (a === 'loy-paste-go') {
      var el2 = document.getElementById('loy-code'), msg = document.getElementById('loy-paste-msg');
      var r = addStamp(normCode(el2 ? el2.value : ''), 'لصق');
      if (msg) { msg.textContent = r.ok ? ('اتحسب — ' + r.card.stamps + ' من ' + cfg().target) : r.err; msg.className = 'hintline ' + (r.ok ? 'good' : 'bad'); }
      if (r.ok) setTimeout(function () { closeSheet(); render(); cardSheet(r.card.code); }, 500);
      return true;
    }
    if (a === 'loy-add') { var r2 = addStamp(code, 'يدوي'); if (!r2.ok) toast(r2.err, true); else { render(); cardSheet(code); } return true; }
    if (a === 'loy-redeem') { var r3 = redeem(code); if (!r3.ok) toast(r3.err, true); else { render(); toast('اتسلمت المكافأة'); closeSheet(); } return true; }
    if (a === 'loy-open') { cardSheet(code); return true; }
    if (a === 'loy-print') { printCard(code); return true; }
    if (a === 'loy-wa') {
      var c2 = byCode(code);
      if (!c2) return true;
      if (!c2.phone) { toast('مفيش رقم للعميل — ضيفه في الكرت', true); return true; }
      var link = (typeof waLink === 'function') ? waLink(c2.phone, 'كرتك في ' + (((DB.settings || {}).name) || '') + ':\n' + cardURL(c2.code) + '\nرصيدك ' + c2.stamps + ' من ' + cfg().target) : '';
      if (link) window.open(link, '_blank');
      return true;
    }
    return false;
  }

  function hook() {
    if (window.__loyHooked) return;
    window.__loyHooked = true;
    document.addEventListener('click', function (e) {
      var el = e.target && e.target.closest ? e.target.closest('[data-a]') : null;
      if (!el) return;
      var a = el.getAttribute('data-a') || '';
      if (a.indexOf('loy-') !== 0) return;
      if (act(a, el.getAttribute('data-code') || '', el)) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    var _r = window.render;
    if (typeof _r === 'function') {
      window.render = function () {
        var out = _r.apply(this, arguments);
        try { if (typeof UI !== 'undefined' && UI.tab === TAB && !UI.rec) { var v = document.getElementById('view'); if (v) v.innerHTML = viewLoyalty(); } } catch (e) { }
        return out;
      };
    }
    var _more = window.appMoreButtons;
    window.appMoreButtons = function () {
      var base = '';
      try { base = (typeof _more === 'function') ? _more() : ''; } catch (e) { base = ''; }
      if (!cfg().enabled) return base;
      return base + '<div class="btn-row mt8"><button class="btn block" data-a="loy-tab" type="button">' + esc(cfg().label) + ' (QR)</button></div>';
    };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(hook, 320); });
  else setTimeout(hook, 320);
  setTimeout(function () { try { bootCardParam(); } catch (e) { } }, 700);

  window.loyAddStamp = addStamp; window.loyNewCard = newCard; window.loyCards = cards;
})();
