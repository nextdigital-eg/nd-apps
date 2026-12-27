/* واجهة «وصف المنتج اللي بيبيع» */
(function () {
  'use strict';
  var WF = window.WF;
  var KEY = 'wasf.v1';
  var $ = function (id) { return document.getElementById(id); };
  var variant = 0;
  var last = null;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function readForm() {
    return {
      name: $('f-name').value,
      cat: $('f-cat').value,
      aud: $('f-aud').value,
      tone: document.querySelector('.tone.on') ? document.querySelector('.tone.on').getAttribute('data-tone') : 'friendly',
      feats: [$('f-f1').value, $('f-f2').value, $('f-f3').value],
      variant: variant
    };
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(readForm())); } catch (e) { }
  }
  function load() {
    try {
      var d = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!d) return;
      $('f-name').value = d.name || '';
      if (d.cat) $('f-cat').value = d.cat;
      if (d.aud) $('f-aud').value = d.aud;
      if (d.tone) setTone(d.tone);
      ['f-f1', 'f-f2', 'f-f3'].forEach(function (id, i) { $(id).value = (d.feats && d.feats[i]) || ''; });
      variant = d.variant || 0;
    } catch (e) { }
  }

  function setTone(k) {
    document.querySelectorAll('.tone').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-tone') === k); });
  }

  function render(out) {
    last = out;
    $('o-title').innerHTML = out.title.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
    $('o-desc').innerHTML = out.desc.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
    $('o-bullets').innerHTML = out.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('');
    $('o-wa').textContent = out.wa;
    $('o-tags').textContent = out.tags.join(' ');
    $('out').hidden = false;
    $('hint').hidden = true;
    $('out').setAttribute('data-ready', '1');
  }

  function generate() {
    var f = readForm();
    if (!String(f.name).trim()) {
      $('hint').hidden = false;
      $('hint').textContent = 'اكتب اسم المنتج الأول، وبعدها نكتب الوصف.';
      $('out').hidden = true;
      $('f-name').focus();
      return;
    }
    render(WF.generate(f));
    save();
  }

  function copyText(text, btn) {
    var label = btn.getAttribute('data-label') || btn.textContent;
    btn.setAttribute('data-label', label);
    var done = function () {
      btn.textContent = 'اتنسخ ✓';
      btn.classList.add('copied');
      setTimeout(function () { btn.textContent = label; btn.classList.remove('copied'); }, 1600);
    };
    var fallback = function () {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e) { }
      document.body.removeChild(ta);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); done(); });
    } else { fallback(); done(); }
  }

  function blockText(kind) {
    if (!last) return '';
    if (kind === 'title') return last.title.join('\n');
    if (kind === 'desc') return last.desc.join('\n\n');
    if (kind === 'bullets') return last.bullets.map(function (b) { return '✓ ' + b; }).join('\n');
    if (kind === 'wa') return last.wa;
    if (kind === 'tags') return last.tags.join(' ');
    if (kind === 'all') return last.all;
    return '';
  }

  function report() {
    if (!last) { generate(); if (!last) return; }
    var f = readForm();
    var html = '<div><h1>' + esc(f.name) + '</h1>' +
      '<p>النوع: ' + esc($('f-cat').selectedOptions[0].textContent) + ' · الجمهور: ' + esc($('f-aud').selectedOptions[0].textContent) + '</p>' +
      '<h2>العنوان</h2><ul>' + last.title.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
      '<h2>الوصف</h2>' + last.desc.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
      '<h2>النقاط</h2><ul>' + last.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' +
      '<h2>نسخة واتساب</h2><p>' + esc(last.wa).replace(/\n/g, '<br>') + '</p>' +
      '<h2>هاشتاجات</h2><p>' + esc(last.tags.join(' ')) + '</p>' +
      '<p>راجع أي سطر فيه وعد (استبدال/ضمان/ميعاد) وعدّله على سياستك قبل النشر.</p></div>';
    var a = $('printArea');
    a.innerHTML = html; a.hidden = false;
    setTimeout(function () {
      try { window.print(); } catch (e) { }
      setTimeout(function () { a.hidden = true; }, 600);
    }, 60);
  }

  document.addEventListener('click', function (e) {
    var tone = e.target.closest('.tone');
    if (tone) { setTone(tone.getAttribute('data-tone')); save(); if (last) generate(); return; }

    if (e.target.closest('#btn-gen')) { generate(); return; }
    if (e.target.closest('#btn-again')) { variant = (variant + 1) % 7; generate(); return; }
    if (e.target.closest('#btn-print')) { report(); return; }
    if (e.target.closest('#btn-reset')) {
      $('f-name').value = ''; $('f-f1').value = ''; $('f-f2').value = ''; $('f-f3').value = '';
      setTone('friendly'); variant = 0; last = null;
      $('out').hidden = true; $('hint').hidden = true;
      try { localStorage.removeItem(KEY); } catch (er) { }
      return;
    }
    var cp = e.target.closest('[data-copy]');
    if (cp) { copyText(blockText(cp.getAttribute('data-copy')), cp); }
  });

  ['f-name', 'f-cat', 'f-aud', 'f-f1', 'f-f2', 'f-f3'].forEach(function (id) {
    var el = $(id);
    if (!el) return;
    el.addEventListener('input', save);
    el.addEventListener('change', save);
  });

  load();
  $('out').hidden = true;
})();
