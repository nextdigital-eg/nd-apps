/* واجهة «جاهز تنزل؟» */
(function () {
  'use strict';
  var RD = window.RD;
  var KEY = 'ready.v1';
  var $ = function (id) { return document.getElementById(id); };
  var answers = new Array(RD.QUESTIONS.length).fill(null);

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function answeredCount() { return answers.filter(function (a) { return a === true || a === false; }).length; }
  function asBools() { return answers.map(function (a) { return a === true; }); }

  function buildAreas() {
    $('areas').innerHTML = RD.AREAS.map(function (a) {
      var qs = RD.QUESTIONS.map(function (q, i) { return { q: q, i: i }; }).filter(function (x) { return x.q.a === a.key; });
      return '<section class="card area" data-area="' + a.key + '">' +
        '<div class="area-head"><h2>' + esc(a.label) + '</h2><span class="area-pct" id="pct-' + a.key + '">—</span></div>' +
        '<p class="mini">' + esc(a.hint) + '</p>' +
        qs.map(function (x) {
          return '<div class="q" data-i="' + x.i + '">' +
            '<p class="q-text">' + esc(x.q.q) + '</p>' +
            '<div class="q-actions">' +
            '<button type="button" class="ans yes" data-ans="1" data-i="' + x.i + '">أيوه</button>' +
            '<button type="button" class="ans no" data-ans="0" data-i="' + x.i + '">لأ</button>' +
            '</div></div>';
        }).join('') +
        '</section>';
    }).join('');
  }

  function paint() {
    var bools = asBools();
    var s = RD.score(bools);
    var g = RD.grade(s.pct);
    var done = answeredCount();

    $('s-pct').textContent = done ? s.pct : 0;
    $('s-grade').textContent = done ? g.label : '—';
    $('s-grade').className = 'grade ' + (done ? g.key : '');
    $('s-note').textContent = done ? (g.note + ' (' + done + ' من ' + RD.QUESTIONS.length + ' سؤال متجاوب)') : 'لسه مجاوبتش. ابدأ من تحت.';

    $('bars').innerHTML = RD.AREAS.map(function (a) {
      var x = s.byArea[a.key];
      return '<div class="bar"><div class="bl"><span>' + esc(a.label) + '</span><span>' + x.pct + '%</span></div>' +
        '<div class="bt"><div class="bf ' + (x.pct >= 80 ? 'ok' : x.pct >= 50 ? 'warn' : 'bad') + '" style="width:' + x.pct + '%"></div></div></div>';
    }).join('');

    RD.AREAS.forEach(function (a) {
      var el = $('pct-' + a.key);
      if (el) el.textContent = s.byArea[a.key].pct + '%';
    });

    var fixes = RD.topFixes(bools, 5);
    if (!done) {
      $('fixes').innerHTML = '<li class="mini">جاوب الأول عشان نطلعلك القائمة.</li>';
    } else if (!fixes.length) {
      $('fixes').innerHTML = '<li>كل حاجة تمام. نزّل وقيس بعد أول 20 أوردر.</li>';
    } else {
      $('fixes').innerHTML = fixes.map(function (f) {
        return '<li><b>' + esc(f.q) + '</b><span class="mini">' + esc(f.areaLabel) + ' · وزن ' + f.w + ' من 3</span></li>';
      }).join('');
    }

    document.querySelectorAll('.q').forEach(function (row) {
      var i = +row.getAttribute('data-i');
      var a = answers[i];
      row.classList.toggle('done', a === true || a === false);
      row.querySelectorAll('.ans').forEach(function (b) {
        var v = b.getAttribute('data-ans') === '1';
        b.classList.toggle('on', a === v);
      });
    });
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ answers: answers, at: new Date().toISOString() })); } catch (e) { }
  }
  function load() {
    try {
      var d = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (d && Array.isArray(d.answers) && d.answers.length === answers.length) answers = d.answers;
    } catch (e) { }
  }

  function report() {
    var s = RD.score(asBools());
    var g = RD.grade(s.pct);
    var fixes = RD.topFixes(asBools(), 8);
    var html = '<div class="p-doc"><h1>تقرير جاهزية المنتج</h1>' +
      '<p class="tiny">النتيجة: <b>' + s.pct + ' من 100</b> — ' + esc(g.label) + '</p>' +
      '<table><tr><td>المجال</td><td>النسبة</td></tr>' +
      RD.AREAS.map(function (a) { return '<tr><td>' + esc(a.label) + '</td><td>' + s.byArea[a.key].pct + '%</td></tr>'; }).join('') +
      '</table>' +
      '<h2>اللي محتاج تصلحه</h2>' +
      (fixes.length ? '<ol>' + fixes.map(function (f) { return '<li>' + esc(f.q) + ' <span class="tiny">(' + esc(f.areaLabel) + ')</span></li>'; }).join('') + '</ol>' : '<p>مفيش حاجة ناقصة.</p>') +
      '<p class="tiny">جاهز تنزل؟ — التقييم مبني على إجاباتك.</p></div>';
    var area = document.getElementById('printArea');
    area.innerHTML = html; area.hidden = false;
    setTimeout(function () {
      try { window.print(); } catch (e) { }
      setTimeout(function () { area.hidden = true; }, 600);
    }, 60);
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ans]');
    if (b) {
      var i = +b.getAttribute('data-i');
      var v = b.getAttribute('data-ans') === '1';
      answers[i] = (answers[i] === v) ? null : v;   // ضغط تاني بيشيل الإجابة
      paint(); save();
      return;
    }
    if (e.target.closest('#btn-print')) { report(); return; }
    if (e.target.closest('#btn-reset')) {
      answers = new Array(RD.QUESTIONS.length).fill(null);
      paint(); save();
    }
  });

  buildAreas(); load(); paint();
})();
