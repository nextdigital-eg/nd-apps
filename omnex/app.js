/* OMNEX — language switch, mobile nav, scroll reveal, WhatsApp links */
(function () {
  'use strict';

  var root = document.documentElement;
  var body = document.body;
  var params = new URLSearchParams(location.search);

  var langBtn = document.getElementById('langBtn');
  var langLabel = document.getElementById('langLabel');
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('siteNav');
  var diagram = document.getElementById('diagram');
  var dgToggle = document.getElementById('dgToggle');
  var chipsList = document.getElementById('chips');
  var chipsToggle = document.getElementById('chipsToggle');
  var statNums = Array.prototype.slice.call(document.querySelectorAll('b[data-count]'));
  var i18nNodes = Array.prototype.slice.call(document.querySelectorAll('[data-en]'));

  /* ---------------- language ---------------- */

  function fmtNum(n, suffix, lang) {
    var s = String(n);
    if (lang !== 'en') s = s.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
    return s + (suffix || '');
  }

  function setStatsFinal(lang) {
    statNums.forEach(function (el) {
      var target = el.getAttribute('data-count');
      if (target != null) el.textContent = fmtNum(+target, el.getAttribute('data-suffix'), lang);
    });
  }

  function setWhatsApp(lang) {
    var text = (lang === 'en' ? body.getAttribute('data-wa-en') : body.getAttribute('data-wa-ar')) ||
      (lang === 'en' ? 'Hello OMNEX, I would like to know more about your systems.'
                     : 'السلام عليكم أومنكس، عايز أعرف أكتر عن الأنظمة.');
    var links = document.querySelectorAll('a[href^="https://wa.me/201041665487"]');
    for (var i = 0; i < links.length; i++) {
      var base = links[i].getAttribute('data-wa-base') || 'https://wa.me/201041665487';
      links[i].setAttribute('data-wa-base', base);
      links[i].setAttribute('href', base + '?text=' + encodeURIComponent(text));
    }
  }

  function applyLanguage(lang) {
    var isEn = lang === 'en';
    root.setAttribute('lang', isEn ? 'en' : 'ar');
    root.setAttribute('dir', isEn ? 'ltr' : 'rtl');

    i18nNodes.forEach(function (el) {
      if (el.getAttribute('data-count') != null) return;
      if (el.getAttribute('data-ar') == null) el.setAttribute('data-ar', el.innerHTML);
      var en = el.getAttribute('data-en');
      el.innerHTML = isEn && en != null ? en : el.getAttribute('data-ar');
    });

    /* placeholders and aria labels */
    Array.prototype.forEach.call(document.querySelectorAll('[data-en-placeholder]'), function (el) {
      if (el.getAttribute('data-ar-placeholder') == null) el.setAttribute('data-ar-placeholder', el.getAttribute('placeholder') || '');
      el.setAttribute('placeholder', isEn ? el.getAttribute('data-en-placeholder') : el.getAttribute('data-ar-placeholder'));
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-en-label]'), function (el) {
      if (el.getAttribute('data-ar-label') == null) el.setAttribute('data-ar-label', el.getAttribute('aria-label') || '');
      el.setAttribute('aria-label', isEn ? el.getAttribute('data-en-label') : el.getAttribute('data-ar-label'));
    });

    setStatsFinal(isEn ? 'en' : 'ar');

    var t = isEn ? root.getAttribute('data-en-title') : root.getAttribute('data-ar-title');
    if (t) document.title = t;
    var d = isEn ? root.getAttribute('data-en-desc') : root.getAttribute('data-ar-desc');
    var desc = document.querySelector('meta[name="description"]');
    if (d && desc) desc.setAttribute('content', d);
    var og = document.querySelector('meta[property="og:locale"]');
    if (og) og.setAttribute('content', isEn ? 'en_US' : 'ar_EG');

    if (langLabel) langLabel.textContent = isEn ? 'AR' : 'EN';
    if (langBtn) {
      var lbl = isEn ? 'Switch to Arabic' : 'Switch to English';
      langBtn.setAttribute('aria-label', lbl);
      langBtn.setAttribute('data-ar-label', lbl);
    }
    setWhatsApp(isEn ? 'en' : 'ar');

    try { localStorage.setItem('omnex-lang', isEn ? 'en' : 'ar'); } catch (e) {}
  }

  if (root.getAttribute('data-ar-title') == null) {
    root.setAttribute('data-ar-title', document.title);
  }

  var saved = null;
  try { saved = localStorage.getItem('omnex-lang'); } catch (e) {}
  var initial = params.get('lang') || saved;
  if (initial === 'en') applyLanguage('en');

  if (langBtn) {
    langBtn.addEventListener('click', function () {
      applyLanguage(root.getAttribute('lang') === 'en' ? 'ar' : 'en');
    });
  }

  /* ---------------- mobile nav ---------------- */

  function closeNav() {
    if (!nav) return;
    nav.classList.remove('open');
    body.classList.remove('nav-open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = !nav.classList.contains('open');
      nav.classList.toggle('open', open);
      body.classList.toggle('nav-open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) {
      a.addEventListener('click', closeNav);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 900) closeNav();
    });
  }

  /* ---------------- sectors: 12 on a phone, the rest on tap ---------------- */

  if (chipsList && chipsToggle) {
    chipsToggle.hidden = false;
    chipsList.classList.add('collapsed');
    chipsToggle.addEventListener('click', function () {
      var expanded = !chipsList.classList.toggle('collapsed');
      chipsToggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
  }

  /* ---------------- stats count-up ---------------- */

  function countUp(el) {
    if (el.getAttribute('data-counted') === '1') return;
    el.setAttribute('data-counted', '1');
    var target = +el.getAttribute('data-count');
    var suffix = el.getAttribute('data-suffix');
    var lang = root.getAttribute('lang');
    var dur = 1150;
    var start = (window.performance && performance.now) ? performance.now() : Date.now();
    function tick(now) {
      var p = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(2, -10 * p);
      el.textContent = fmtNum(Math.round(target * eased), suffix, lang);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = fmtNum(target, suffix, lang);
    }
    requestAnimationFrame(tick);
  }

  /* ---------------- static mode for screenshots ---------------- */

  var shot = params.get('shot') === '1';
  if (shot) {
    root.classList.add('nofx');
    if (params.get('chips') === 'open' && chipsList) {
      chipsList.classList.remove('collapsed');
      if (chipsToggle) chipsToggle.setAttribute('aria-expanded', 'true');
    }
    if (params.get('dg') === 'open' && diagram) {
      diagram.classList.add('expanded');
      if (dgToggle) dgToggle.setAttribute('aria-expanded', 'true');
    }
    if (params.get('state') === 'end' && diagram) {
      root.classList.add('fx');
      diagram.classList.add('draw', 'noanim');
      Array.prototype.forEach.call(diagram.querySelectorAll('.dg-dot, .dg-node'), function (n) {
        n.classList.add('lit');
      });
    }
    Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) { el.classList.add('in'); });
    setStatsFinal(root.getAttribute('lang') === 'en' ? 'en' : 'ar');
    setTimeout(function () {
      document.body.setAttribute('data-overflow', String(root.scrollWidth > window.innerWidth + 1));
      document.body.setAttribute('data-sw', root.scrollWidth + '/' + window.innerWidth);
      document.body.setAttribute('data-h', String(document.body.scrollHeight));
    }, 800);
    return;
  }

  /* ---------------- the one motion moment: the pipeline draws once ---------------- */

  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function lightDiagram() {
    if (!diagram) return;
    Array.prototype.forEach.call(diagram.querySelectorAll('.dg-dot, .dg-node'), function (n) {
      n.classList.add('lit');
    });
  }

  function playDiagram() {
    if (!diagram || diagram.getAttribute('data-played') === '1') return;
    diagram.setAttribute('data-played', '1');
    diagram.classList.add('draw');
    var dots = diagram.querySelectorAll('.dg-dot');
    var nodes = diagram.querySelectorAll('.dg-node');
    for (var i = 0; i < dots.length; i++) {
      (function (d, k) { setTimeout(function () { d.classList.add('lit'); }, 220 + k * 240); })(dots[i], i);
    }
    for (var j = 0; j < nodes.length; j++) {
      (function (n, k) { setTimeout(function () { n.classList.add('lit'); }, 240 + k * 230); })(nodes[j], j);
    }
    setTimeout(lightDiagram, 1700);
  }

  if (diagram && !reduceMotion && 'IntersectionObserver' in window) {
    root.classList.add('fx');
    var dgIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { playDiagram(); dgIO.disconnect(); }
      });
    }, { threshold: 0.2 });
    dgIO.observe(diagram);
    setTimeout(playDiagram, 4500);
  }

  if (dgToggle && diagram) {
    dgToggle.addEventListener('click', function () {
      var open = diagram.classList.toggle('expanded');
      dgToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* ---------------- reveal on scroll ---------------- */

  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          var b = entry.target.querySelector ? entry.target.querySelector('b[data-count]') : null;
          if (b) countUp(b);
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 4, 3) * 60 + 'ms';
      io.observe(el);
    });
  }
})();

/* ---------------- live demo (home) ---------------- */
(function () {
  var total = document.getElementById('demoTotal');
  if (!total) return;
  var send = document.getElementById('demoSend');
  var qty = {};
  var nums = Array.prototype.slice.call(document.querySelectorAll('.demo-btn-add'));
  nums.forEach(function (b) { qty[b.getAttribute('data-item')] = 0; });

  function isEn0() { return document.documentElement.getAttribute('lang') === 'en'; }

  function render() {
    var sum = 0, lines = [];
    nums.forEach(function (b) {
      var k = b.getAttribute('data-item');
      var price = parseInt(b.getAttribute('data-price'), 10) || 0;
      var n = qty[k] || 0;
      var q = document.querySelector('.demo-qty[data-qty="' + k + '"]');
      if (q) q.textContent = n;
      if (n > 0) {
        sum += price * n;
        var row = b.closest('li'), nm = row && row.querySelector('.demo-name');
        var label = (isEn0() && nm && nm.getAttribute('data-en')) ? nm.getAttribute('data-en') : k;
        lines.push(label + ' ×' + n);
      }
    });
    total.textContent = sum;
    if (!send) return;
    var isEn = document.documentElement.getAttribute('lang') === 'en';
    var text;
    if (sum > 0) {
      text = (isEn ? 'Demo order from the OMNEX site: ' : 'طلب تجريبي من موقع أومنكس: ') +
        lines.join('، ') + (isEn ? ' — total ' : ' — الإجمالي ') + sum + (isEn ? ' EGP' : ' جنيه');
    } else {
      text = isEn ? 'Hi, I want to know more about the systems.' : 'أهلا، عايز أعرف أكتر عن الأنظمة.';
    }
    send.setAttribute('href', 'https://wa.me/201041665487?text=' + encodeURIComponent(text));
  }

  Array.prototype.forEach.call(document.querySelectorAll('.demo-btn'), function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-item');
      var d = b.classList.contains('demo-btn-add') ? 1 : -1;
      qty[k] = Math.max(0, (qty[k] || 0) + d);
      render();
    });
  });

  if (window.MutationObserver) {
    new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  render();
})();
