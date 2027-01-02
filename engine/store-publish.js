/* ============================================================
   store-publish.js — زرار «انشر المتجر» لأي تطبيق من تطبيقات نكست ديجيتال
   ------------------------------------------------------------
   بيقرا أصناف المحل الحقيقية من DB، ويصدّر ملف JSON بعقد المتجر.
   مبيعملش أي نشر ولا إرسال — بيصدّر ملف بس.
   مبيلمسش views.js ولا sheets.js: بيدخل نفسه بعد رسم تبويب «المزيد».
   ============================================================ */
(function () {
  'use strict';

  var VER = '1.0';
  var UNITS_KEY = 'nd.store.units.v1';

  /* وحدة البيع الافتراضية لكل تطبيق — والافتراضي العام «قطعة» */
  var UNIT = {
    /* كيلو */
    sweets: 'كيلو', bakery: 'كيلو', butcher: 'كيلو', fish: 'كيلو', poultry: 'كيلو',
    attar: 'كيلو', seeds: 'كيلو', marble: 'كيلو', paints: 'كيلو',
    /* كوباية */
    cafe: 'كوباية', juices: 'كوباية',
    /* طبق */
    restaurant: 'طبق', sandwiches: 'طبق',
    /* جلسة / إجراء / اشتراك / علبة */
    salon: 'جلسة', clinic: 'إجراء', gym: 'اشتراك', pharmacy: 'علبة',
    /* تطبيقات الخدمات */
    dental: 'زيارة', physio: 'جلسة', radiology: 'إجراء', lab: 'إجراء', vet: 'زيارة',
    beauty: 'جلسة', cleaning: 'خدمة', courses: 'شهر', training: 'شهر', quran: 'شهر',
    nursery: 'شهر', translation: 'صفحة', accountant: 'شهر', law: 'خدمة', itservice: 'خدمة',
    acservice: 'خدمة', moving: 'خدمة', carwash: 'خدمة', realestate: 'خدمة'
  };

  /* اسم المصفوفة اللي فيها قايمة الأسعار + كائن بيانات المحل */
  var SOURCE = { salon: 'services', clinic: 'procs', gym: 'plans', showroom: 'cars' };
  /* تطبيقات ملهاش كاتالوج جاهز: الخدمات بتيجي من شاشة «خدمات وأسعار» (services.js) */
  var SERVICED = ('accountant acservice appliances barber beauty bike carpets carwash center cleaning courses dental ' +
    'itservice lab laundry law moving nursery physio printing quran radiology realestate training translation vet workshop').split(' ');
  var SHOPOBJ = { salon: 'salon', clinic: 'clinic', gym: 'gym', workshop: 'shop' };
  var LABEL = { salon: 'الخدمات', clinic: 'الإجراءات', gym: 'الاشتراكات' };

  var UNITS = ['قطعة', 'كيلو', 'علبة', 'كوباية', 'طبق', 'جلسة', 'إجراء', 'اشتراك', 'ساعة', 'متر', 'لتر'];

  function slug() {
    var m = location.pathname.match(/\/app\/([a-z0-9-]+)/i);
    return m ? m[1].toLowerCase() : '';
  }
  function esc(s) {
    if (typeof window.esc === 'function') return window.esc(s);
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function ar(n) {
    return String(n == null ? '' : n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; });
  }
  function db() { return (typeof window.DB !== 'undefined' && window.DB) ? window.DB : null; }

  function shop() {
    var d = db(); if (!d) return null;
    var key = SHOPOBJ[slug()] || 'settings';
    return d[key] || d.settings || d.shop || null;
  }

  function srcKey() {
    /* إعداد المتجر في الدومين هو المصدر الأول — مش السجل الأساسي */
    try {
      var c = window.DOMAIN && DOMAIN.store;
      if (c && (c.mod || c.key)) return String(c.mod || c.key);
    } catch (eCfg) { }
    var s = slug();
    if (SOURCE[s]) return SOURCE[s];
    if (SERVICED.indexOf(s) > -1) return 'services';
    return 'items';
  }
  function isServiced() { return SERVICED.indexOf(slug()) > -1; }

  var PRODUK = /^(items|products|services|menu|goods)$/i;
  function rawItems() {
    var d = db(); if (!d) return [];
    var k = srcKey();
    var cfg = null;
    try { cfg = (window.DOMAIN && DOMAIN.store) || null; } catch (eC) { cfg = null; }
    var hasCfg = !!(cfg && (cfg.mod || cfg.key || cfg.products));
    /* مفيش إعداد متجر ومفيش مصدر أصناف = مفيش متجر خالص.
       ممنوع نعرض سجل أساسي (عميل · عقد · طالب · أوردر) كأنه منتج. */
    if (!hasCfg && !PRODUK.test(String(k || ''))) return [];
    /* عائلة أ: السجلات جوه DB.data[record.key] — عائلة ب: مصفوفة على DB مباشرة */
    if (d.data && Array.isArray(d.data[k])) return d.data[k];
    if (Array.isArray(d[k])) return d[k];
    var rk = 'items';
    try { if (window.DOMAIN && DOMAIN.record && DOMAIN.record.key) rk = DOMAIN.record.key; } catch (e) {}
    if (!hasCfg && !PRODUK.test(String(rk || ''))) return [];
    if (d.data && Array.isArray(d.data[rk])) return d.data[rk];
    if (Array.isArray(d[rk])) return d[rk];
    if (typeof window.recs === 'function') { try { return window.recs() || []; } catch (e) {} }
    return [];
  }

  function units() {
    try { return JSON.parse(localStorage.getItem(UNITS_KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function setUnit(id, u) {
    /* بعد انتهاء التجربة: مفيش أي كتابة — حتى تفضيلات الوحدة */
    if (typeof licCanWrite === 'function' && !licCanWrite()) return;
    var m = units(); m[id] = u;
    try { localStorage.setItem(UNITS_KEY, JSON.stringify(m)); } catch (e) {}
  }

  /* تحويل رقم مصري محلي لدولي: 01012345678 ← 201012345678 */
  function intl(phone) {
    var p = String(phone || '').replace(/[^\d+]/g, '').replace(/^\+/, '');
    p = p.replace(/^00/, '');
    if (/^20\d{9,10}$/.test(p)) return p;
    if (/^0?1\d{9}$/.test(p)) return '20' + p.replace(/^0/, '');
    if (/^\d{10,15}$/.test(p)) return p;
    return '';
  }

  function money(n) { var x = Number(n); return isFinite(x) ? Math.round(x * 100) / 100 : 0; }

  function labelOf(slugId) {
    if (LABEL[slugId]) return LABEL[slugId];
    if (isServiced()) return 'الخدمات';
    try {
      if (typeof window.DOMAIN !== 'undefined' && DOMAIN.record && DOMAIN.record.label) return DOMAIN.record.label;
    } catch (e) {}
    return 'الأصناف';
  }

  function descOf(it) {
    var bits = [];
    if (it.minutes) bits.push(ar(it.minutes) + ' دقيقة');
    if (it.days) bits.push(ar(it.days) + ' يوم');
    if (it.desc) bits.push(it.desc);
    return bits.join(' · ');
  }

  function askCfg() { try { return (window.DOMAIN && DOMAIN.store) || {}; } catch (e) { return {}; } }

  function items() {
    var s = slug(), ov = units(), def = UNIT[s] || 'قطعة', ASK = !!askCfg().askPrice;
    return rawItems().map(function (it, i) {
      var id = String(it.id || ('p' + (i + 1)));
      var raw = it.price != null ? it.price : it.fee;
      var hasPrice = raw !== null && raw !== undefined && String(raw).trim() !== '' && isFinite(Number(raw));
      return {
        id: id,
        name: String(it.name || '').trim(),
        desc: descOf(it),
        price: money(raw),
        hasPrice: hasPrice,
        ask: !hasPrice,
        img: String(it.img || it.photo || '').trim(),
        unit: ov[id] || it.unit || def
      };
    }).filter(function (it) { return it.name && (it.hasPrice || ASK); });
  }

  function brandColor() {
    try {
      if (typeof window.DOMAIN !== 'undefined' && DOMAIN.brand) return DOMAIN.brand;
    } catch (e) {}
    var m = document.querySelector('meta[name="theme-color"]');
    return (m && m.getAttribute('content')) || '#0f172a';
  }

  function build() {
    var s = shop() || {}, list = items(), sl = slug();
    var name = String(s.name || '').trim();
    var phone = String(s.phone || '').trim();
    var wa = intl(phone);
    var catId = 'c1';
    return {
      slug: sl,
      demo: false,
      brand: { color: brandColor() },
      shop: {
        name: name,
        tagline: s.sub || '',
        area: '',
        address: String(s.address || '').trim(),
        whatsapp: wa,
        phoneLabel: phone,
        hours: String(s.hours || '').trim(),
        openNow: true,
        deliveryFee: 0,
        freeDeliveryOver: 0,
        deliveryTime: '',
        payment: 'الدفع عند الاستلام',
        currency: 'ج',
        currencyLabel: 'بالجنيه المصري'
      },
      hero: {
        kicker: '',
        title: name + '<br>على واتساب',
        sub: 'اختار من ' + labelOf(sl) + '، حط في السلة، وابعت الطلب — من غير تسجيل ومن غير تحميل تطبيق.'
      },
      categories: [{ id: catId, name: labelOf(sl) }],
      fee: Number(s.deliveryFee) || 0,
      askLabel: String(askCfg().askLabel || ''),
      notice: String(askCfg().notice || ''),
      min: Number(s.minOrder) || 0,
      free: Number(s.freeDeliveryOver) || 0,
      img: String(s.img || s.logo || '').trim(),
      products: list.map(function (it) {
        return { id: it.id, name: it.name, desc: it.desc, price: it.price, ask: !!it.ask, cat: catId, unit: it.unit, img: (it.img || it.photo || demoImg(sl, it.name) || ''), qty: it.qty };
      })
    };
  }

  /* صور تجريبية للمتجر لما الصنف نفسه ملوش صورة (معرض السيارات) */
  var DEMO_IMG = {
    showroom: [
      [/كورولا|corolla/i, 'img/corolla.jpg'],
      [/النترا|إلنترا|elantra/i, 'img/elantra.jpg'],
      [/سيراتو|cerato/i, 'img/cerato.jpg'],
      [/صني|sunny/i, 'img/sunny.jpg'],
      [/وبترا|أوبترا|اوبترا|optra/i, 'img/optra.jpg'],
      [/بي ?واي ?دي|byd/i, 'img/byd.jpg']
    ]
  };
  function demoImg(sl, name) {
    var a = DEMO_IMG[sl] || [], i;
    for (i = 0; i < a.length; i++) if (a[i][0].test(String(name || ''))) return a[i][1];
    return '';
  }

  function check(f) {
    var miss = [];
    if (!f.products.length) {
      miss.push(isServiced()
        ? 'ضيف خدماتك وأسعارها الأول — مفيش خدمة بسعر'
        : 'ضيف أصنافك الأول — مفيش صنف واحد بسعر');
    }
    if (!f.shop.whatsapp) miss.push('اكتب رقم واتساب محلك الأول (من «تعديل البيانات» فوق)');
    if (!f.shop.name) miss.push('اكتب اسم المحل');
    return miss;
  }

  function say(msg, bad) {
    if (typeof window.toast === 'function') { try { return window.toast(msg, bad); } catch (e) {} }
    var t = document.getElementById('sp-toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'sp-toast';
      t.style.cssText = 'position:fixed;inset-inline:16px;bottom:88px;z-index:9999;background:' + (bad ? '#b91c1c' : '#0f172a') +
        ';color:#fff;padding:12px 14px;border-radius:14px;font:700 13px/1.6 system-ui,sans-serif;box-shadow:0 10px 30px -12px #000';
      document.body.appendChild(t);
    }
    t.textContent = msg; t.style.background = bad ? '#b91c1c' : '#0f172a';
    clearTimeout(t._h); t._h = setTimeout(function () { t.remove(); }, bad ? 4200 : 3200);
  }

  function download(f) {
    var nm = 'متجر-' + (f.shop.name || f.slug || 'محل').replace(/[\\/:*?"<>|]/g, '') + '.json';
    var blob = new Blob([JSON.stringify(f, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = nm;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1500);
    return nm;
  }

  function run() {
    var f = build(), miss = check(f);
    if (miss.length) { say(miss.join(' · '), true); return null; }
    download(f);
    say('نزل ملف متجرك — ابعتهولنا على واتساب ونطلعلك صفحة المتجر');
    return f;
  }

  /* ---------------- الواجهة ---------------- */
  function sectionHTML() {
    var f = build(), list = items(), s = shop() || {};
    var ok = !check(f).length;
    var rows = list.map(function (it) {
      var opts = UNITS.map(function (u) {
        return '<option value="' + esc(u) + '"' + (u === it.unit ? ' selected' : '') + '>' + esc(u) + '</option>';
      }).join('');
      return '<div class="sp-row"><span class="sp-nm">' + esc(it.name) + '</span>' +
        '<span class="sp-pr">' + ar(it.price) + '</span>' +
        '<select class="sp-sel" data-sp-unit="' + esc(it.id) + '" aria-label="وحدة ' + esc(it.name) + '">' + opts + '</select></div>';
    }).join('');
    return '<div class="sec" id="sp-sec"><div class="sec-head"><h2>متجر على واتساب</h2></div>' +
      '<div class="card">' +
      '<div class="kv"><span class="k">' + esc(labelOf(slug())) + ' في المتجر</span><span class="v mono">' + ar(list.length) + '</span></div>' +
      '<div class="kv"><span class="k">رقم الطلبات</span><span class="v mono">' + esc(s.phone || '—') + '</span></div>' +
      (list.length ? '<details class="sp-det"><summary>غيّر وحدة أي صنف</summary>' + rows + '</details>' : '') +
      (isServiced() && window.Services ? '<div class="btn-row mt12"><button class="btn block" data-sv-add type="button">ضيف / عدّل الخدمات والأسعار</button></div>' : '') +
      '<div class="btn-row mt12"><button class="btn block" data-sp-publish type="button">انشر المتجر</button></div>' +
      '<div class="hintline mt8">' + ((typeof enNow === 'function' && enNow()) ? 'Downloads a file with your items, prices and units. Nothing is published or sent automatically — you send it yourself.' : 'بينزل ملف فيه أصنافك وأسعارك ووحداتها. مفيش نشر تلقائي ومفيش إرسال — إنت اللي تبعته.') + '</div>' +
      (ok ? '' : '<div class="hintline mt8" style="color:#b45309">ناقص: ' + esc(check(f).join(' · ')) + '</div>') +
      '</div></div>';
  }

  function style() {
    if (document.getElementById('sp-style')) return;
    var st = document.createElement('style');
    st.id = 'sp-style';
    st.textContent =
      '.sp-det{margin-top:8px}.sp-det summary{cursor:pointer;font:700 13px/1.6 system-ui;color:#64748b;padding:6px 0}' +
      '.sp-row{display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px solid #eef2f7}' +
      '.sp-nm{flex:1 1 auto;min-width:40px;font:700 13px/1.4 system-ui;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '.sp-pr{font:700 12px/1 system-ui;color:#64748b;white-space:nowrap}' +
      '.sp-sel{flex:0 0 auto;width:auto;max-width:96px;font:700 12px/1 system-ui;padding:6px 8px;border-radius:9px;border:1px solid #dbe3ec;background:var(--card);color:#0f172a}';
    document.head.appendChild(st);
  }

  function inject() {
    if (typeof window.UI === 'undefined' || UI.tab !== 'more' || UI.rec) return;
    var v = document.getElementById('view');
    if (!v || !v.querySelector('.sec')) return;
    if (document.getElementById('sp-sec')) return;
    style();
    v.insertAdjacentHTML('beforeend', sectionHTML());
  }

  function wrapRender() {
    if (typeof window.render !== 'function' || window.render.__sp) return;
    var orig = window.render;
    var wrapped = function () {
      var r = orig.apply(this, arguments);
      try { inject(); } catch (e) {}
      return r;
    };
    wrapped.__sp = true;
    window.render = wrapped;
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-sp-publish]');
    if (!b) return;
    e.preventDefault();
    run();
  }, true);

  document.addEventListener('change', function (e) {
    var s = e.target.closest && e.target.closest('[data-sp-unit]');
    if (!s) return;
    setUnit(s.getAttribute('data-sp-unit'), s.value);
    var sec = document.getElementById('sp-sec');
    if (sec) { var h = sec.outerHTML; sec.remove(); var v = document.getElementById('view'); if (v) v.insertAdjacentHTML('beforeend', sectionHTML()); }
  }, true);

  function boot() {
    wrapRender();
    try { inject(); } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 60); });
  else setTimeout(boot, 60);

  window.StorePublish = { build: build, check: check, run: run, items: items, _ver: VER };
})();
