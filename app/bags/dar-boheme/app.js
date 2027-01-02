(function () {
  'use strict';

  var app = document.getElementById('app');
  var cartBtn = document.getElementById('cartBtn');
  var cartCount = document.getElementById('cartCount');
  var drawer = document.getElementById('drawer');
  var scrim = document.getElementById('scrim');
  var cartBody = document.getElementById('cartBody');
  var cartFoot = document.getElementById('cartFoot');
  var cartTotalEl = document.getElementById('cartTotal');
  var cartSend = document.getElementById('cartSend');
  var closeCart = document.getElementById('closeCart');

  var CART_KEY = 'dh_cart_v1';

  /* ---------- store data (يتحدّث من لوحة التحكم لو الـAPI متاح) ---------- */
  var SET = { name: STORE_NAME, latin: STORE_LATIN, sub: STORE_SUB, whatsapp: WA_NUMBER, currency: CURRENCY };
  var PRODS = PRODUCTS.slice();

  /* ---------- helpers ---------- */
  function fmt(n) { return Number(n).toLocaleString('en-US'); }
  function money(n) { return fmt(n) + ' ' + SET.currency; }

  function waLink(text) {
    return 'https://wa.me/' + SET.whatsapp + '?text=' + encodeURIComponent(text);
  }
  function waOn() { return !!SET.whatsapp; }
  function waBtn(label, text, cls) {
    if (!waOn()) return '';
    return '<a class="' + cls + '" href="' + waLink(text) + '" target="_blank" rel="noopener">' + label + '</a>';
  }
  function logOrder(items) {
    if (!API_BASE) return;
    var total = 0, lines = items.map(function (it) {
      var p = byId(it.id);
      if (!p) return null;
      total += p.price * it.qty;
      return { id: p.id, name: p.name, price: p.price, qty: it.qty, size: it.size, color: p.color };
    }).filter(Boolean);
    if (!lines.length) return;
    try {
      fetch(API_BASE + '/api/' + API_SLUG + '/order', {
        method: 'POST', keepalive: true,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ items: lines, total: total, mode: 'whatsapp' })
      }).catch(function () {});
    } catch (e) {}
  }

  function orderOne(p, size) {
    return 'مرحبًا 👋 أرغب بطلب من ' + SET.name + ':\n• ' +
      p.name + ' — ' + p.color + ' — ' + size + ' — ' + money(p.price);
  }

  function orderCart(items) {
    var lines = ['مرحبًا 👋 أرغب بطلب من ' + SET.name + ':'];
    var total = 0;
    items.forEach(function (it, i) {
      var p = byId(it.id);
      if (!p) return;
      var line = (i + 1) + ') ' + p.name + ' — ' + p.color + ' — ' + it.size;
      if (it.qty > 1) line += ' ×' + it.qty;
      line += ' — ' + money(p.price * it.qty);
      total += p.price * it.qty;
      lines.push(line);
    });
    lines.push('الإجمالي: ' + money(total));
    return lines.join('\n');
  }

  function byId(id) {
    for (var i = 0; i < PRODS.length; i++) if (PRODS[i].id === id) return PRODS[i];
    return null;
  }

  /* ---------- cart state ---------- */
  function readCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); } catch (e) { return []; }
  }
  function writeCart(items) {
    try { localStorage.setItem(CART_KEY, JSON.stringify(items)); } catch (e) {}
    paintCount();
    paintCart();
  }
  function addToCart(id, size) {
    var items = readCart();
    var hit = null;
    for (var i = 0; i < items.length; i++) {
      if (items[i].id === id && items[i].size === size) hit = items[i];
    }
    if (hit) hit.qty += 1;
    else items.push({ id: id, size: size, qty: 1 });
    writeCart(items);
  }
  function setQty(id, size, delta) {
    var items = readCart();
    items.forEach(function (it) {
      if (it.id === id && it.size === size) it.qty = Math.max(0, it.qty + delta);
    });
    writeCart(items.filter(function (it) { return it.qty > 0; }));
  }
  function removeItem(id, size) {
    writeCart(readCart().filter(function (it) { return !(it.id === id && it.size === size); }));
  }
  function cartTotal(items) {
    return items.reduce(function (s, it) {
      var p = byId(it.id);
      return s + (p ? p.price * it.qty : 0);
    }, 0);
  }
  function cartUnits(items) {
    return items.reduce(function (s, it) { return s + it.qty; }, 0);
  }

  function paintCount() {
    var n = cartUnits(readCart());
    cartCount.textContent = n;
    cartCount.setAttribute('data-empty', n ? '0' : '1');
  }

  function paintCart() {
    var items = readCart();
    if (!items.length) {
      cartBody.innerHTML = '<p class="empty">السلة فارغة.<br>اختاري حقيبة وأضيفيها، ثم أرسلي الطلب كاملًا في رسالة واحدة.</p>';
      cartFoot.hidden = true;
      if (waOn()) cartSend.setAttribute('href', 'https://wa.me/' + SET.whatsapp);
      return;
    }
    var html = '';
    items.forEach(function (it) {
      var p = byId(it.id);
      if (!p) return;
      html += '<div class="ci">' +
        '<img src="' + p.img + '" alt="' + p.name + '">' +
        '<div class="ci-main">' +
          '<div class="ci-name">' + p.name + '</div>' +
          '<div class="ci-meta">' + p.color + ' · ' + it.size + '</div>' +
          '<div class="ci-row">' +
            '<div class="qty">' +
              '<button type="button" data-act="minus" data-id="' + p.id + '" data-size="' + it.size + '" aria-label="تقليل الكمية">−</button>' +
              '<span>' + it.qty + '</span>' +
              '<button type="button" data-act="plus" data-id="' + p.id + '" data-size="' + it.size + '" aria-label="زيادة الكمية">+</button>' +
            '</div>' +
            '<span class="ci-price">' + money(p.price * it.qty) + '</span>' +
          '</div>' +
          '<div style="margin-top:6px"><button class="ci-del" type="button" data-act="del" data-id="' + p.id + '" data-size="' + it.size + '">إزالة</button></div>' +
        '</div>' +
      '</div>';
    });
    cartBody.innerHTML = html;
    cartTotalEl.textContent = money(cartTotal(items));
    cartSend.setAttribute('href', waLink(orderCart(items)));
    cartFoot.hidden = false;
  }

  cartBody.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-act]');
    if (!b) return;
    var id = b.getAttribute('data-id');
    var size = b.getAttribute('data-size');
    var act = b.getAttribute('data-act');
    if (act === 'plus') setQty(id, size, 1);
    if (act === 'minus') setQty(id, size, -1);
    if (act === 'del') removeItem(id, size);
  });

  /* ---------- drawer ---------- */
  function openDrawer() {
    paintCart();
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    scrim.hidden = false;
    requestAnimationFrame(function () { scrim.classList.add('on'); });
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    scrim.classList.remove('on');
    document.body.style.overflow = '';
    setTimeout(function () { scrim.hidden = true; }, 300);
  }
  cartBtn.addEventListener('click', openDrawer);
  closeCart.addEventListener('click', closeDrawer);
  scrim.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDrawer(); });

  cartSend.addEventListener('click', function (e) {
    var items = readCart();
    if (!items.length || !waOn()) { e.preventDefault(); return; }
    cartSend.setAttribute('href', waLink(orderCart(items)));
    logOrder(items.map(function (it) { return { id: it.id, size: it.size, qty: it.qty }; }));
  });

  /* ---------- views ---------- */
  function cardHTML(p) {
    return '<a class="card" href="#/b/' + p.id + '">' +
      '<div class="card-img"><img src="' + p.img + '" alt="حقيبة ' + p.name + ' — ' + p.color + '" loading="lazy"></div>' +
      '<div class="card-meta">' +
        '<span><span class="card-name">' + p.name + '</span><span class="card-color">' + p.color + '</span></span>' +
        '<span class="card-price">' + money(p.price) + '</span>' +
      '</div>' +
    '</a>';
  }

  function viewHome() {
    document.title = SET.name + ' — حقائب يد، طلب عبر واتساب';
    var grid = PRODS.map(cardHTML).join('');
    app.innerHTML =
      '<div class="wrap">' +
        '<section class="hero">' +
          '<div class="hero-copy">' +
            '<span class="eyebrow">' + SET.name + '</span>' +
            '<h1>حقائب مختارة بعناية</h1>' +
            '<p>قطع محدودة، كل حقيبة مصوّرة على حدة. اختاري الحقيبة والمقاس، وأرسلي طلبك عبر واتساب في رسالة واحدة — دون تسجيل أو دفع إلكتروني.</p>' +
            '<div class="hero-cta">' +
              '<a class="btn-dark" href="#bags">تصفّحي الحقائب</a>' +
              waBtn('تواصلي معنا عبر واتساب', 'مرحبًا 👋 عندي سؤال عن حقائب ' + SET.name, 'btn-line') +
            '</div>' +
          '</div>' +
          '<div class="hero-media"><img src="' + HERO.img + '" alt="' + HERO.alt + '"></div>' +
        '</section>' +

        '<div class="sec-head" id="bags">' +
          '<h2>الحقائب</h2>' +
          '<span>' + PRODS.length + ' قطع</span>' +
        '</div>' +
        '<div class="grid">' + grid + '</div>' +

        '<section class="steps">' +
          '<div class="step"><span class="step-num">١</span><div><h3>اختاري الحقيبة</h3><p>اضغطي على أي حقيبة لعرض المقاس واللون والوصف.</p></div></div>' +
          '<div class="step"><span class="step-num">٢</span><div><h3>أرسلي الطلب</h3><p>زر واتساب يفتح رسالة جاهزة باسم الحقيبة والسعر، دون كتابة أي شيء.</p></div></div>' +
          '<div class="step"><span class="step-num">٣</span><div><h3>نتفق على الباقي</h3><p>التوصيل والدفع نتفق عليهما في المحادثة نفسها.</p></div></div>' +
        '</section>' +
      '</div>';
    document.body.classList.remove('has-buybar');
  }

  function viewProduct(p) {
    document.title = p.name + ' — ' + money(p.price) + ' | ' + SET.name;
    var size = p.sizes[0];
    var others = PRODS.filter(function (x) { return x.id !== p.id; }).slice(0, 3).map(cardHTML).join('');

    app.innerHTML =
      '<div class="wrap">' +
        '<div class="pdp">' +
          '<div class="pdp-media"><img src="' + p.img + '" alt="حقيبة ' + p.name + ' — ' + p.color + '"></div>' +
          '<div class="pdp-info">' +
            '<a class="back" href="#/">→ كل الحقائب</a>' +
            '<h1>' + p.name + '</h1>' +
            '<div class="pdp-price">' + money(p.price) + '</div>' +
            '<p class="pdp-desc">' + p.desc + '</p>' +
            '<div class="opt"><span class="opt-label">اللون</span><div class="chips"><span class="chip static" aria-pressed="true">' + p.color + '</span></div></div>' +
            '<div class="opt"><span class="opt-label">المقاس</span><div class="chips" id="sizes">' +
              p.sizes.map(function (s, i) {
                return '<button type="button" class="chip" data-size="' + s + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '">' + s + '</button>';
              }).join('') +
            '</div></div>' +
            '<div class="stock">متوفر</div>' +
            '<div class="pdp-buy">' +
              '<a class="wa-btn" id="orderBtn" href="' + (waOn() ? waLink(orderOne(p, size)) : '#') + '" target="_blank" rel="noopener"' + (waOn() ? '' : ' hidden') + '>' +
                '<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.94.54 3.75 1.49 5.3L2 22l4.98-1.63a9.8 9.8 0 0 0 5.06 1.4h.01c5.43 0 9.84-4.4 9.84-9.84C21.89 6.4 17.48 2 12.04 2Zm5.75 13.93c-.24.68-1.4 1.31-1.93 1.36-.53.05-1.02.24-3.45-.72-2.92-1.15-4.74-4.2-4.88-4.4-.15-.2-1.15-1.53-1.15-2.92 0-1.38.73-2.06 1-2.35.26-.29.57-.36.76-.36l.55.01c.18 0 .41-.07.64.48.24.58.8 1.98.87 2.12.07.15.12.32.02.51-.1.2-.15.32-.29.49-.15.17-.31.39-.44.52-.15.15-.3.31-.13.6.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.15.46.13.63-.08.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.14.26.09 1.66.78 1.95.92.29.15.48.22.55.34.07.13.07.73-.17 1.41Z"/></svg>' +
                'اطلبي على واتساب' +
              '</a>' +
              '<button class="ghost-btn" id="addBtn" type="button">أضيفيها إلى السلة</button>' +
              '<p class="note">التوصيل والدفع نتفق عليهما عبر واتساب. لا يوجد دفع إلكتروني.</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<section class="more">' +
          '<div class="sec-head" style="border:0;padding-top:0;margin-bottom:18px"><h2>حقائب أخرى</h2></div>' +
          '<div class="grid">' + others + '</div>' +
        '</section>' +
      '</div>' +
      '<div class="buybar">' +
        '<span class="bar-price">' + money(p.price) + '</span>' +
        '<a class="wa-btn" id="orderBtnBar" href="' + (waOn() ? waLink(orderOne(p, size)) : '#') + '" target="_blank" rel="noopener"' + (waOn() ? '' : ' hidden') + '>اطلبي على واتساب</a>' +
      '</div>';

    document.body.classList.add('has-buybar');

    function currentSize() {
      var on = app.querySelector('#sizes .chip[aria-pressed="true"]');
      return on ? on.getAttribute('data-size') : p.sizes[0];
    }
    app.querySelector('#sizes').addEventListener('click', function (e) {
      var b = e.target.closest('.chip');
      if (!b) return;
      app.querySelectorAll('#sizes .chip').forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true');
      var link = waLink(orderOne(p, currentSize()));
      var a1 = app.querySelector('#orderBtn');
      var a2 = app.querySelector('#orderBtnBar');
      if (a1) a1.setAttribute('href', link);
      if (a2) a2.setAttribute('href', link);
    });

    var ob = app.querySelector('#orderBtn');
    if (ob) ob.addEventListener('click', function () { logOrder([{ id: p.id, size: currentSize(), qty: 1 }]); });
    var obb = app.querySelector('#orderBtnBar');
    if (obb) obb.addEventListener('click', function () { logOrder([{ id: p.id, size: currentSize(), qty: 1 }]); });
    app.querySelector('#addBtn').addEventListener('click', function () {
      addToCart(p.id, currentSize());
      openDrawer();
    });
  }

  /* ---------- router ---------- */
  function route() {
    var h = location.hash || '#/';
    var m = h.match(/^#\/b\/([a-z0-9-]+)$/i);
    if (m) {
      var p = byId(m[1]);
      if (p) { viewProduct(p); window.scrollTo(0, 0); return; }
    }
    if (h === '#bags') { /* keep home, then jump */ }
    viewHome();
    if (h === '#bags') {
      var el = document.getElementById('bags');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo(0, 0);
    }
  }

  window.addEventListener('hashchange', route);
  paintCount();
  paintCart();

  function syncChrome() {
    var cs = document.getElementById('cartSend');
    if (cs) cs.hidden = !waOn();
    var note = document.querySelector('.drawer-foot .note');
    if (note) note.hidden = !waOn();
    var wrap = document.querySelector('.foot-wa');
    if (wrap) wrap.hidden = !waOn();
    var foot = document.querySelector('.foot-wa a');
    if (foot && waOn()) { foot.setAttribute('href', waLink('مرحبًا 👋 عندي سؤال عن حقائب ' + SET.name)); foot.textContent = '+' + SET.whatsapp; }
  }

  function boot() {
    syncChrome();
    if (!API_BASE) { route(); return; }
    fetch(API_BASE + '/api/' + API_SLUG + '/store', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d) return;
        if (d.name) SET.name = d.name;
        if (d.tagline) SET.sub = d.tagline;
        if (typeof d.whatsapp === 'string') SET.whatsapp = d.whatsapp;
        if (d.currency) SET.currency = d.currency;
        if (Array.isArray(d.products) && d.products.length) {
          PRODS = d.products.filter(function (p) { return !p.hidden; }).map(function (p) {
            var m = /اللون:\s*([^·]+)/.exec(p.desc || '');
            var sizes = (p.sizes || []).map(function (s) { return s.label || s; }).filter(Boolean);
            return {
              id: p.id, name: p.name, price: p.price,
              color: m ? m[1].trim() : '',
              sizes: sizes.length ? sizes : ['مقاس واحد'],
              img: p.img && p.img.charAt(0) === '/' ? API_BASE + p.img : (p.img || ''),
              desc: (p.desc || '').split(' — اللون:')[0],
              available: true
            };
          });
        }
      })
      .catch(function () {})
      .then(function () { syncChrome(); route(); });
  }

  boot();
})();
