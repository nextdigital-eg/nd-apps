/* ============================================================
   store-ui.js — متجر العميل: محرك واحد لكل التطبيقات
   ------------------------------------------------------------
   كل store.html في التطبيقات بيبقى قشرة صغيرة بتحمّل الملف ده.
   البيانات بتيجي من اللينك نفسه (#d=) — مفيش سيرفر لازمة للعرض.
   الميزات: بحث عربي · صفحة صنف · بدائل أرخص · رسوم توصيل وحد أدنى ·
   مخزون متوفر/خلص · بيانات منظمة لجوجل.
   ============================================================ */
(function () {
  'use strict';
  var V = '1.0';
  var D = null, CART = {}, CAT = 'all', Q = '', VIEW = 'grid', CUR = -1;

  /* ---------- قراءة البيانات ---------- */
  function b64dec(s) {
    s = String(s).replace(/-/g, '+').replace(/_/g, '/');
    var pad = s.length % 4 ? '===='.slice(s.length % 4) : '';
    var bin = atob(s + pad), by = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) by[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(by);
  }
  function loadData() {
    var h = location.hash || '';
    if (h.indexOf('d=') > -1) { try { return JSON.parse(b64dec(h.split('d=')[1].split('&')[0])); } catch (e) { return null; } }
    return window.__STORE_DEMO || null;
  }

  /* ---------- بحث عربي ---------- */
  function norm(s) {
    return String(s == null ? '' : s).toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')   /* تشكيل وتطويل */
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();
  }
  function lev(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    var prev = [], i, j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      var cur = [i];
      for (j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[n];
  }
  function matches(it, q) {
    if (!q) return true;
    var hay = norm(it.n + ' ' + (it.d || '') + ' ' + (it.c || '') + ' ' + (it.b || ''));
    if (hay.indexOf(q) > -1) return true;
    /* تسامح خطأ حرف في الكلمات الطويلة */
    var words = hay.split(' ');
    for (var i = 0; i < words.length; i++) {
      if (words[i].length >= 4 && q.length >= 4 && lev(words[i], q) <= 1) return true;
    }
    return false;
  }


  /* رسمة خطية للفئة بدل حرف — مفيش صورة = رسمة، مش حرف */
  var ICON = [
    [/كرسي|كنب|صالون|chair|sofa/i, 'M7 12V8a2 2 0 012-2h6a2 2 0 012 2v4M5 12h14v5a2 2 0 01-2 2H7a2 2 0 01-2-2v-5zM8 19v2M16 19v2'],
    [/مكتب|طاولة|desk|table/i, 'M3 9h18M5 9v9M19 9v9M5 13h14'],
    [/درج|خزانة|دولاب|drawer|cabinet/i, 'M4 5h16v14H4zM4 12h16M12 8v2M12 15v2'],
    [/سرير|مرتبة|bed/i, 'M3 18v-6h18v6M3 12V7M7 12V9h6v3'],
    [/زجاجة|سائل|مياه|bottle/i, 'M10 3h4v4l2 3v10a2 2 0 01-2 2h-4a2 2 0 01-2-2V10l2-3V3zM8 14h8'],
    [/علبة|كرتونة|box|pack/i, 'M12 3l9 5v8l-9 5-9-5V8l9-5zM3 8l9 5 9-5M12 13v8'],
    [/قرص|أقراص|كبسول|دواء|pill/i, 'M8 16a5 5 0 010-7l5-5a5 5 0 017 7l-5 5a5 5 0 01-7-7M9 9l6 6'],
    [/طبق|أكل|food|dish/i, 'M4 12a8 8 0 0116 0zM2 12h20M6 16h12'],
    [/كوب|قهوة|مشروب|cup/i, 'M6 8h10v7a4 4 0 01-4 4h-2a4 4 0 01-4-4V8zM16 10h2a2 2 0 010 4h-2M5 21h12'],
    [/قميص|تيشيرت|هدوم|shirt/i, 'M8 4l4 2 4-2 4 4-3 2v10H7V10L4 8z'],
    [/حذاء|shoe/i, 'M3 17h13a4 4 0 004-4l-6-1-4-3-4 2H3z'],
    [/موبايل|هاتف|phone/i, 'M8 3h8v18H8zM11 18h2'],
    [/كتاب|book/i, 'M5 4h6v16H5zM13 4h6v16h-6'],
    [/زيت|oil/i, 'M9 3h6v3l2 3v9a3 3 0 01-3 3h-4a3 3 0 01-3-3V9l2-3z']
  ];
  function iconFor(it) {
    var hay = (it && (it.c || '') + ' ' + (it.n || '')) || '';
    for (var i = 0; i < ICON.length; i++) if (ICON[i][0].test(hay)) return ICON[i][1];
    return 'M12 3l9 5v8l-9 5-9-5V8l9-5zM3 8l9 5 9-5M12 13v8';
  }
  function stockLine(it) {
    if (out(it)) return '<span class="stk bad">خلص</span>';
    var q = Number(it.q);
    if (isFinite(q) && q > 0 && q <= 3) return '<span class="stk low">آخر ' + q + '</span>';
    return '<span class="stk ok">متوفر</span>';
  }

  /* ---------- أدوات ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function money(n) { return String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function out(it) { return it && it.q != null && Number(it.q) <= 0; }
  function askL() { return D.askLabel || 'السعر في المتجر'; }
  function waLink(txt) { return 'https://wa.me/' + String(D.w || '').replace(/[^0-9]/g, '') + '?text=' + encodeURIComponent(txt); }
  function priceCell(it) { return it.ask ? '<span class="price ask">' + esc(askL()) + '</span>' : '<span class="price">' + money(it.p) + ' جنيه</span>'; }
  function cartCount() { var n = 0; Object.keys(CART).forEach(function (k) { n += CART[k]; }); return n; }
  function subtotal() { var t = 0; D.items.forEach(function (it, i) { t += (CART[i] || 0) * (Number(it.p) || 0); }); return t; }
  function fee() {
    var f = Number(D.fee || 0), free = Number(D.free || 0), s = subtotal();
    if (!f) return 0;
    if (free && s >= free) return 0;
    return f;
  }
  function minOrder() { return Number(D.min || 0); }
  function cartKey() { return 'store.cart.' + (D.n || ''); }
  function saveCart() { try { localStorage.setItem(cartKey(), JSON.stringify(CART)); } catch (e) { } }
  function loadCart() { try { CART = JSON.parse(localStorage.getItem(cartKey()) || '{}') || {}; } catch (e) { CART = {}; } }

  /* ---------- رأس الصفحة + جوجل ---------- */
  function applyHead() {
    var name = D.n || 'المتجر';
    document.title = name + (D.s ? ' — ' + D.s : '');
    function meta(attr, key, val) {
      var m = document.querySelector('meta[' + attr + '="' + key + '"]');
      if (!m) { m = document.createElement('meta'); m.setAttribute(attr, key); document.head.appendChild(m); }
      m.setAttribute('content', val);
    }
    var desc = (D.s || '') + ' — اطلب من ' + name + ' على واتساب. ' + (D.items || []).length + ' صنف، الدفع عند الاستلام.';
    meta('name', 'description', desc);
    meta('property', 'og:title', name);
    meta('property', 'og:description', desc);
    if (D.img) meta('property', 'og:image', D.img);
    var rob = document.querySelector('meta[name="robots"]');
    if (rob) rob.setAttribute('content', 'index,follow');
    var ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Store', name: name,
      description: D.s || '', image: D.img || undefined,
      telephone: D.w ? '+' + String(D.w).replace(/[^0-9]/g, '') : undefined,
      makesOffer: (D.items || []).filter(function (it) { return !it.ask; }).slice(0, 30).map(function (it) {
        return { '@type': 'Offer', priceCurrency: 'EGP', price: Number(it.p) || 0, itemOffered: { '@type': 'Product', name: it.n } };
      })
    });
    document.head.appendChild(ld);
  }

  /* ---------- واجهة ---------- */
  function card(it, i) {
    var q = CART[i] || 0, off = out(it);
    var img = (it.i && (it.i.indexOf('/') > -1 || it.i.indexOf('.') > -1)) ? it.i : '';
    return '<div class="item" data-open="' + i + '">' +
      '<div class="thumb">' + (img ? '<img src="' + esc(img) + '" alt="' + esc(it.n) + '" loading="lazy">' : '<svg class="ph-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="' + iconFor(it) + '"/></svg>') +
      (off ? '<div class="off">خلص</div>' : '') + '</div>' +
      '<div class="ibody"><div class="iname">' + esc(it.n) + '</div>' +
      '<div class="idesc">' + stockLine(it) + '</div>' +
      '<div class="irow">' + priceCell(it) +
      (off ? '<span class="idesc">خلص</span>' :
        (it.ask ? '<button class="add ask" data-askq="' + i + '">اسأل</button>' :
        (q > 0 ? '<div class="step"><button data-dec="' + i + '">−</button><span>' + q + '</span><button data-inc="' + i + '">+</button></div>'
               : '<button class="add" data-inc="' + i + '">أضف</button>'))) +
      '</div></div></div>';
  }

  function productPage(i) {
    var it = D.items[i]; if (!it) return gridPage();
    var img = (it.i && (it.i.indexOf('/') > -1 || it.i.indexOf('.') > -1)) ? it.i : '';
    var alts = D.items.map(function (x, ix) { return { x: x, ix: ix }; })
      .filter(function (o) { return o.ix !== i && (o.x.c || '') === (it.c || '') && !o.x.ask && !it.ask && Number(o.x.p) < Number(it.p) && !out(o.x); })
      .sort(function (a, b) { return a.x.p - b.x.p; }).slice(0, 4);
    var h = (D.notice ? '<div class="notice">' + esc(D.notice) + '</div>' : '') + '<div class="pback"><button class="lnk" data-back="1">‹ رجوع للمتجر</button></div>' +
      '<div class="phead">' + (img ? '<img src="' + esc(img) + '" alt="' + esc(it.n) + '">' : '<div class="pimg-ph"><svg class="ph-ic big" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="' + iconFor(it) + '"/></svg></div>') + '</div>' +
      '<h1 class="pttl">' + esc(it.n) + '</h1>' +
      (it.b ? '<div class="pbrand">' + esc(it.b) + '</div>' : '') +
      (it.ask ? '<div class="pprice ask">' + esc(askL()) + '</div>' : '<div class="pprice">' + money(it.p) + ' جنيه</div>') +
      (it.d ? '<p class="pdesc">' + esc(it.d) + '</p>' : '') +
      '<div class="pmeta">' + (it.c ? '<span>' + esc(it.c) + '</span>' : '') + (out(it) ? '<span class="bad">خلص</span>' : '<span class="ok">متوفر</span>') + '</div>' +
      (out(it) ? '' : (it.ask ? '<button class="add big ask" data-askq="' + i + '">اسأل عن السعر</button>' : '<button class="add big" data-inc="' + i + '">أضف للسلة</button>'));
    if (alts.length) {
      h += '<h2 class="alt-h">بدائل أرخص</h2><div class="alt">' + alts.map(function (o) {
        return '<div class="alt-i" data-open="' + o.ix + '">' + esc(o.x.n) + '<b>' + money(o.x.p) + ' جنيه</b></div>';
      }).join('') + '</div>';
    }
    return h;
  }

  function gridPage() {
    var list = D.items.map(function (it, i) { return { it: it, i: i }; }).filter(function (o) {
      if (CAT !== 'all' && (o.it.c || '') !== CAT) return false;
      return matches(o.it, Q);
    });
    var cats = []; D.items.forEach(function (it) { var c = it.c || ''; if (c && cats.indexOf(c) < 0) cats.push(c); });
    var h = '';
    if (!D.flat) h += '<div class="head"><div class="shop">متجر</div><h1>' + esc(D.n || '') + '</h1>' +
      (D.s ? '<div class="sub">' + esc(D.s) + '</div>' : '') +
      (D.notice ? '<div class="notice">' + esc(D.notice) + '</div>' : '') +
      (D.w ? '<a class="wa" href="https://wa.me/' + esc(String(D.w).replace(/[^0-9]/g, '')) + '" target="_blank" rel="noopener">واتساب المحل</a>' : '') + '</div>';
    h += '<div class="search"><input id="q" type="search" placeholder="ابحث عن صنف" value="' + esc(Q) + '"></div>';
    if (cats.length > 1) h += '<div class="chips"><button class="chip' + (CAT === 'all' ? ' on' : '') + '" data-cat="all">الكل</button>' +
      cats.map(function (c) { return '<button class="chip' + (CAT === c ? ' on' : '') + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>'; }).join('') + '</div>';
    h += list.length ? '<div class="grid">' + list.map(function (o) { return card(o.it, o.i); }).join('') + '</div>'
      : '<div class="empty">مفيش نتايج للبحث ده</div>';
    h += '<div class="note">الأسعار نهائية · الدفع عند الاستلام' +
      (minOrder() ? ' · أقل قيمة أوردر ' + money(minOrder()) + ' جنيه' : '') +
      (Number(D.fee) ? ' · التوصيل ' + money(D.fee) + ' جنيه' + (Number(D.free) ? ' (ببلاش فوق ' + money(D.free) + ')' : '') : '') + '</div>';
    return h;
  }

  function bar() {
    var n = cartCount(), s = subtotal(), f = fee(), total = s + f;
    var b = '<div class="bar"><div class="in"><div class="tot">' + (n ? n + ' صنف · ' + (f ? 'توصيل ' + money(f) + ' · ' : '') + '<b>' + money(total) + ' جنيه</b>' : 'السلة فاضية') + '</div>' +
      '<button id="go"' + (n ? '' : ' disabled') + '>اطلب</button></div></div>';
    return b;
  }

  function render() {
    var app = document.getElementById('app');
    app.innerHTML = (VIEW === 'product' ? productPage(CUR) : gridPage()) + bar();
    var q = document.getElementById('q');
    if (q) q.addEventListener('input', function () {
      Q = norm(q.value); var pos = q.selectionStart; render();
      var n2 = document.getElementById('q'); if (n2) { n2.focus(); try { n2.setSelectionRange(pos, pos); } catch (e) { } }
    });
    app.querySelectorAll('[data-cat]').forEach(function (b) { b.addEventListener('click', function () { CAT = b.getAttribute('data-cat'); render(); }); });
    app.querySelectorAll('[data-open]').forEach(function (b) { b.addEventListener('click', function (e) { if (e.target.closest('[data-inc],[data-dec]')) return; CUR = +b.getAttribute('data-open'); VIEW = 'product'; render(); window.scrollTo(0, 0); }); });
    app.querySelectorAll('[data-back]').forEach(function (b) { b.addEventListener('click', function () { VIEW = 'grid'; render(); }); });
    app.querySelectorAll('[data-inc]').forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); var i = b.getAttribute('data-inc'); CART[i] = (CART[i] || 0) + 1; saveCart(); render(); }); });
    app.querySelectorAll('[data-askq]').forEach(function (b) { b.addEventListener('click', function (e) {
      e.stopPropagation(); var it = D.items[+b.getAttribute('data-askq')]; if (!it) return;
      window.open(waLink('استفسار عن: ' + it.n), '_blank');
    }); });
    app.querySelectorAll('[data-dec]').forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); var i = b.getAttribute('data-dec'); CART[i] = (CART[i] || 0) - 1; if (CART[i] <= 0) delete CART[i]; saveCart(); render(); }); });
    var go = document.getElementById('go');
    if (go) go.addEventListener('click', checkout);
  }

  function checkout() {
    var s = subtotal(), f = fee(), mn = minOrder();
    if (mn && s < mn) { alert('أقل قيمة أوردر ' + money(mn) + ' جنيه — ناقص ' + money(mn - s) + ' جنيه'); return; }
    var lines = [];
    D.items.forEach(function (it, i) { var q = CART[i] || 0; if (q > 0) lines.push('• ' + it.n + ' × ' + q + ' = ' + money(q * it.p) + ' جنيه'); });
    var msg = 'طلب من ' + (D.n || '') + '\n' + lines.join('\n') + '\nالمجموع: ' + money(s) + ' جنيه' + (f ? '\nالتوصيل: ' + money(f) + ' جنيه' : '') + '\nالإجمالي: ' + money(s + f) + ' جنيه';
    var w = String(D.w || '').replace(/[^0-9]/g, '');
    window.open('https://wa.me/' + w + '?text=' + encodeURIComponent(msg), '_blank');
  }

  function boot() {
    D = loadData();
    if (!D || !D.items || !D.items.length) { document.getElementById('app').innerHTML = '<div class="empty">المتجر مش جاهز — صاحبه لسه ما نزّلش المنتجات.</div>'; return; }
    loadCart(); applyHead(); render();
  }
  window.STORE_UI = { boot: boot, _ver: V };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
