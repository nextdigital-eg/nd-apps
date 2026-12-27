/* واجهة «رسائل المتابعة» */
(function () {
  'use strict';
  var FL = window.FL;
  var KEY = 'follow.v1';
  var $ = function (id) { return document.getElementById(id); };
  var variant = 0, last = null;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function readForm() {
    return {
      store: $('f-store').value,
      product: $('f-product').value,
      days: $('f-days').value,
      ship: $('f-ship').value,
      policy: $('f-policy').value,
      tone: document.querySelector('.tone.on') ? document.querySelector('.tone.on').getAttribute('data-tone') : 'friendly',
      variant: variant
    };
  }

  function save() { try { localStorage.setItem(KEY, JSON.stringify(readForm())); } catch (e) { } }

  function load() {
    try {
      var d = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!d) return;
      $('f-store').value = d.store || '';
      $('f-product').value = d.product || '';
      if (d.days) $('f-days').value = d.days;
      if (d.ship) $('f-ship').value = d.ship;
      if (d.policy) $('f-policy').value = d.policy;
      if (d.tone) setTone(d.tone);
      variant = d.variant || 0;
    } catch (e) { }
  }

  function setTone(k) {
    document.querySelectorAll('.tone').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-tone') === k); });
  }

  function render(o) {
    last = o;
    $('list').innerHTML = o.stages.map(function (s, i) {
      return '<article class="card msg" data-k="' + s.key + '">' +
        '<div class="msg-head"><span class="num">' + (i + 1) + '</span><h2>' + esc(s.label) + '</h2>' +
        '<button class="mini-btn" type="button" data-copy="' + i + '" data-label="انسخ">انسخ</button></div>' +
        '<p class="when">' + esc(s.when) + '</p>' +
        '<pre class="txt">' + esc(s.text) + '</pre>' +
        '<p class="why"><b>ليه:</b> ' + esc(s.why) + '</p>' +
        '</article>';
    }).join('');
    $('out').hidden = false;
    $('out').setAttribute('data-ready', '1');
    $('meta').textContent = 'التسلسل معمول لـ ' + o.product + ' — ' + o.store + ' · توصيل ' + o.days + ' · ' + o.ship + ' · استبدال ' + o.policy;
  }

  function build() {
    variant = variant || 0;
    render(FL.build(readForm()));
    save();
  }

  function copyText(text, btn) {
    var label = btn.getAttribute('data-label') || btn.textContent;
    btn.setAttribute('data-label', label);
    var done = function () {
      btn.textContent = 'اتنسخ ✓'; btn.classList.add('copied');
      setTimeout(function () { btn.textContent = label; btn.classList.remove('copied'); }, 1600);
    };
    var fallback = function () {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e) { }
      document.body.removeChild(ta);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); done(); });
    } else { fallback(); done(); }
  }

  function report() {
    if (!last) { build(); if (!last) return; }
    var o = last;
    var html = '<div><h1>تسلسل رسائل المتابعة</h1>' +
      '<p>' + esc(o.product) + ' — ' + esc(o.store) + '</p>' +
      '<p>توصيل: ' + esc(o.days) + ' · الشحن: ' + esc(o.ship) + ' · الاستبدال: ' + esc(o.policy) + '</p>' +
      o.stages.map(function (s, i) {
        return '<h2>' + (i + 1) + '. ' + esc(s.label) + ' — ' + esc(s.when) + '</h2>' +
          '<p>' + esc(s.text).replace(/\n/g, '<br>') + '</p>' +
          '<p><b>ليه:</b> ' + esc(s.why) + '</p>';
      }).join('') +
      '<p>عدّل أي رسالة فيها وعد (استبدال/ترجيع/ميعاد) على سياستك قبل ما تبعتها.</p></div>';
    var a = $('printArea');
    a.innerHTML = html; a.hidden = false;
    setTimeout(function () {
      try { window.print(); } catch (e) { }
      setTimeout(function () { a.hidden = true; }, 600);
    }, 60);
  }

  document.addEventListener('click', function (e) {
    var tone = e.target.closest('.tone');
    if (tone) { setTone(tone.getAttribute('data-tone')); save(); if (last) build(); return; }
    if (e.target.closest('#btn-build')) { build(); return; }
    if (e.target.closest('#btn-again')) { variant = (variant + 1) % 5; build(); return; }
    if (e.target.closest('#btn-print')) { report(); return; }
    if (e.target.closest('#btn-reset')) {
      $('f-store').value = ''; $('f-product').value = '';
      $('f-days').value = '1-2'; $('f-ship').value = 'company'; $('f-policy').value = '3';
      setTone('friendly'); variant = 0; last = null;
      $('out').hidden = true;
      try { localStorage.removeItem(KEY); } catch (er) { }
      return;
    }
    var cp = e.target.closest('[data-copy]');
    if (cp) {
      var k = cp.getAttribute('data-copy');
      if (k === 'all') { copyText(last ? last.all : '', cp); return; }
      if (last && last.stages[+k]) copyText(last.stages[+k].text, cp);
    }
  });

  ['f-store', 'f-product', 'f-days', 'f-ship', 'f-policy'].forEach(function (id) {
    var el = $(id);
    if (!el) return;
    el.addEventListener('input', save);
    el.addEventListener('change', save);
  });

  load();
  $('out').hidden = true;
})();
