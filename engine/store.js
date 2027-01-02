/* ============================================================
   store.js — «المتجر» في المحرّك: لينك صفحة متجر لكل محل
   ------------------------------------------------------------
   بياخد أصناف المحل وأسعاره من نفس مصدر store-publish.js، ويبني
   رابط صفحة المتجر (store.html) ببيانات مضمّنة في اللينك (#d=).
   العميل يفتح اللينك، يختار، والطلب يروح واتساب المحل برسالة جاهزة.
   مفيش دفع أونلاين ومفيش سيرفر — صفحة ثابتة + لينك واتساب.
   ============================================================ */
(function () {
  'use strict';
  var VER = '1.0';

  /* إيموجي بسيط لكل نوع صنف — بديل لطيف لما مفيش صورة */
  var ART = [
    [/شاي|نعناع|أعشاب/i, 'hot'],
    [/قهوة|تركي|إسبريسو|اسبريسو|كوفي|بن\b|لاتيه|كابتشينو|موكا|فلات/i, 'hot'],
    [/مياه|ماء/i, 'bottle'],
    [/طاقة|ريد بول|ريدبول/i, 'can'],
    [/عصير|مانجو|برتقال|ليمون|جوافة|سموذي|مشروب/i, 'cold'],
    [/كرواسون|توست|ساندويتش|خبز|فطير/i, 'bread'],
    [/كيك|تشيز|تورتة|حلو|بسكويت|جاتو/i, 'sweet'],
    [/بيتزا|برجر|فراخ|دجاج|شيش|لحم|كباب|كفتة|سمك|جمبري|شوربة|سلطة|طبق/i, 'dish'],
    [/كورولا|النترا|إلنترا|سيراتو|صني|اوبترا|أوبترا|تويوتا|هيونداي|كيا|نيسان|شيفروليه|بي ?واي ?دي|عربية|سيارة|car/i, 'car']
  ];
  function art(name) {
    var s = String(name || '');
    for (var i = 0; i < ART.length; i++) if (ART[i][0].test(s)) return ART[i][1];
    return 'box';
  }

  function cfg() { try { return (window.DOMAIN && DOMAIN.store) || {}; } catch (e) { return {}; } }

  function b64enc(str) {
    var by = new TextEncoder().encode(str), bin = '';
    for (var i = 0; i < by.length; i++) bin += String.fromCharCode(by[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function base() {
    if (typeof appBase === 'function') return appBase();
    return String(location.href).replace(/[^/]*$/, '');
  }

  /* بيانات المتجر من عقد store-publish (نفس مصدر الحقيقة) */
  function payload() {
    var f = null;
    try { if (window.StorePublish && StorePublish.build) f = StorePublish.build(); } catch (e) { f = null; }
    if (!f) return null;
    var cats = {};
    (f.categories || []).forEach(function (c) { cats[c.id] = c.name; });
    var out = {
      n: (f.shop && f.shop.name) || (typeof shopName === 'function' ? shopName() : ''),
      s: (f.shop && f.shop.tagline) || '',
      w: (f.shop && f.shop.whatsapp) || '',
      cur: 'جنيه',
      askLabel: String((cfg() || {}).askLabel || ''),
      notice: String((cfg() || {}).notice || ''),
      fee: (f.shop && f.shop.deliveryFee) || 0,
      min: (f.shop && f.shop.minOrder) || 0,
      free: (f.shop && f.shop.freeDeliveryOver) || 0,
      img: (f.shop && f.shop.img) || '',
      items: (f.products || []).map(function (p) {
        return { n: p.name, p: Number(p.price) || 0, ask: !!(p.ask || !(Number(p.price) > 0)), d: p.desc || '', c: cats[p.cat] || '', i: (p.img || art(p.name)), q: p.qty };
      })
    };
    return out;
  }

  function link() {
    var p = payload();
    if (!p || !p.items.length) return '';
    return base().replace(/\/?$/, '/') + 'store.html#d=' + b64enc(JSON.stringify(p));
  }

  function open() {
    var p = payload();
    if (!p || !p.items.length) { if (typeof toast === 'function') toast('ضيف أصناف بأسعار الأول', true); return; }
    if (!p.w) { if (typeof toast === 'function') toast('اكتب رقم واتساب المحل الأول (تعديل البيانات)', true); return; }
    var u = link();
    window.open(u, '_blank');
    try { if (typeof logAct === 'function') logAct('فتح المتجر', String(p.n || '')); } catch (e) {}
  }

  function copy() {
    var u = link();
    if (!u) { if (typeof toast === 'function') toast('ضيف أصناف بأسعار الأول', true); return; }
    function ok() { if (typeof toast === 'function') toast('لينك المتجر اتنسخ — ابعته لأي حد'); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(u).then(ok, function () { fallback(); });
    } else fallback();
    function fallback() {
      var t = document.createElement('textarea');
      t.value = u; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); ok(); } catch (e) { if (typeof toast === 'function') toast('انسخ اللينك من الشاشة', true); }
      t.remove();
    }
  }

  function sheet() {
    var p = payload(), u = p ? link() : '';
    var h = '<div class="sec"><div class="sec-head"><h2>المتجر على واتساب</h2></div><div class="card">';
    if (!p || !p.items.length) {
      h += '<div class="hintline bad">مفيش أصناف بأسعار — ضيف أصنافك الأول وبعدين المتجر هيتبني لوحده.</div>';
    } else {
      h += '<div class="kv"><span class="k">الأصناف في المتجر</span><span class="v">' + (typeof arNum === 'function' ? arNum(p.items.length) : p.items.length) + '</span></div>' +
        '<div class="kv"><span class="k">واتساب الطلبات</span><span class="v mono" style="direction:ltr">' + (p.w ? '+' + p.w : 'مش متسجل') + '</span></div>' +
        '<div class="hintline mt8">الصفحة بتفتح على الموبايل بسرعة، العميل يختار ويبعت الطلب على واتساب المحل. مفيش دفع أونلاين — الدفع عند الاستلام.</div>' +
        '<div class="btn-row mt12"><button class="btn primary block" data-a="store-open" type="button">افتح المتجر</button></div>' +
        '<div class="btn-row mt8"><button class="btn block" data-a="store-copy" type="button">انسخ لينك المتجر</button></div>' +
        '<div class="hintline mono" style="direction:ltr;text-align:left;font-size:10.5px;word-break:break-all;background:#f1f5f7;border-radius:10px;padding:8px;margin-top:10px">' + esc(u.slice(0, 58)) + '…</div>';
      if (p.w) h += '<div class="btn-row mt8"><button class="btn block" data-a="store-qr" type="button">كود المتجر للمسح</button></div>';
    }
    h += '</div></div>';
    if (typeof openSheet === 'function') openSheet(h, 'المتجر');
  }

  function moreButton() {
    var p = null;
    try { p = payload(); } catch (e) { p = null; }
    if (!p || !p.items.length) return '';
    return '<div class="btn-row mt8"><button class="btn block" data-a="store-open" type="button">المتجر على واتساب</button></div>';
  }

  window.STORE = { payload: payload, link: link, open: open, copy: copy, sheet: sheet, art: art, _ver: VER };
  window.storeMoreButton = moreButton;
})();
