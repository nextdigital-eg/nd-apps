/* فهرس الدليل + تتبع الفصل الحالي */
(function () {
  'use strict';
  var secs = Array.prototype.slice.call(document.querySelectorAll('.ch'));
  var toc = document.getElementById('toc');
  if (toc && secs.length) {
    toc.innerHTML = secs.map(function (s, i) {
      var t = s.querySelector('h2');
      var label = t ? t.textContent.replace(/^\s*\d+\s*/, '').trim() : 'فصل ' + (i + 1);
      return '<a href="#' + s.id + '" data-i="' + i + '">' + label + '</a>';
    }).join('');
  }
  var links = toc ? Array.prototype.slice.call(toc.querySelectorAll('a')) : [];
  function sync() {
    var best = 0;
    secs.forEach(function (s, i) {
      if (s.getBoundingClientRect().top <= 120) best = i;
    });
    links.forEach(function (a, i) { a.classList.toggle('on', i === best); });
    if (links[best] && toc) {
      var a = links[best];
      var left = a.offsetLeft - 40;
      if (left > 0) toc.scrollTo({ left: left, behavior: 'smooth' });
    }
  }
  var raf = null;
  window.addEventListener('scroll', function () {
    if (raf) return;
    raf = requestAnimationFrame(function () { raf = null; sync(); });
  }, { passive: true });
  sync();
})();
