/* واجهة «بكام أبيع؟» — ربط المدخلات بالحساب */
(function () {
  'use strict';
  var PR = window.PR;
  var KEY = 'bkam.v1';
  var $ = function (id) { return document.getElementById(id); };
  var CUR = 'ج.م';

  var state = { returnFactor: 2, saves: [] };

  function readInputs() {
    return {
      cost: $('i-cost').value,
      ship: $('i-ship').value,
      feePct: $('i-fee').value,
      returnPct: $('i-ret').value,
      adCost: $('i-ad').value,
      target: $('i-target').value,
      returnFactor: state.returnFactor
    };
  }

  function money(v) { return PR.money(v) + ' ' + CUR; }

  function paint() {
    var inp = readInputs();
    var c = PR.clean(inp);
    var price = PR.suggestPrice(c);
    var be = PR.breakEvenPrice(c);

    if (price == null) {
      $('r-price').textContent = '—';
      $('r-round').textContent = 'النسبة أو الرسوم مش منطقية، ظبط الأرقام.';
      return;
    }

    $('r-price').textContent = money(price);
    $('r-round').textContent = 'مقرّب لأقرب 5 جنيه فوق';
    $('r-delivered').textContent = money(PR.deliveredProfit(price, c));
    $('r-expected').textContent = money(PR.expectedProfit(price, c));
    $('r-be').textContent = money(be);
    $('r-loss').textContent = '-' + money(c.ship * c.returnFactor + c.adCost);

    var exp = PR.expectedProfit(price, c);
    var hint = '';
    if (exp < 0) hint = 'بالأرقام دي مفيش سعر يطلّع ربح غير لو خفّضت التكلفة أو الشحن أو الإعلان.';
    else if (c.returnPct >= 25) hint = 'نسبة المرتجع ' + PR.pct(c.returnPct) + ' عالية. كل نقطة مرتجع بتاكل من ربحك، فراجع وصف المنتج والصور قبل ما ترفع السعر.';
    else hint = 'لو بعت ' + money(price) + '، كل أوردر مسلّم يطلّع ' + money(PR.deliveredProfit(price, c)) + '، وكل أوردر مرتجع يخسّرك ' + money(c.ship * c.returnFactor + c.adCost) + '.';
    $('r-hint').textContent = hint;

    /* جدول المرتجع */
    var rates = [5, 10, 15, 20, 25, 30];
    var rows = PR.returnTable(price, c, rates).map(function (x) {
      var good = x.profit >= c.target * 0.7;
      var ok = x.profit > 0;
      return '<tr><td>' + PR.pct(x.rate) + '</td><td>' + money(x.profit) + '</td><td>' +
        (good ? '<span class="tag ok">تمام</span>' : ok ? '<span class="tag warn">مقبول</span>' : '<span class="tag bad">خسارة</span>') +
        '</td></tr>';
    }).join('');
    $('ret-table').querySelector('tbody').innerHTML = rows;

    /* السعر السوقي */
    var market = PR.n($('i-market').value);
    if (market > 0) {
      var rev = PR.reverse(market, c);
      $('v-delivered').textContent = money(rev.profitPerDelivered);
      $('v-expected').textContent = money(rev.profitPerShipped);
      $('v-maxret').textContent = rev.maxReturnPct == null ? '—' : PR.pct(rev.maxReturnPct);
      var gap = market - price;
      $('v-gap').textContent = (gap >= 0 ? '+' : '') + money(gap);
      var h = '';
      if (rev.profitPerShipped < 0) h = 'بالسعر ده بتخسر مع كل أوردر. لازم تخفّض التكلفة أو ترفع السعر أو تحسّن نسبة التسليم.';
      else if (rev.maxReturnPct != null && rev.maxReturnPct < c.returnPct) h = 'السعر ده بيستحمل مرتجع لحد ' + PR.pct(rev.maxReturnPct) + ' بس، وأنت متوقع ' + PR.pct(c.returnPct) + '. يعني ممكن يطلع خسارة.';
      else h = 'السعر ده شغال طالما المرتجع تحت ' + PR.pct(rev.maxReturnPct == null ? 0 : rev.maxReturnPct) + '.';
      $('v-hint').textContent = h;
    }
  }

  function renderSaves() {
    var box = $('saves');
    if (!state.saves.length) {
      box.innerHTML = '<p class="mini">لسه محفظتش سيناريو. ظبط الأرقام واضغط «احفظ السيناريو».</p>';
      return;
    }
    box.innerHTML = state.saves.map(function (s, i) {
      return '<div class="save-row"><div><b>' + esc(s.name) + '</b><span>' + money(s.price) + ' · ربح ' + money(s.expected) + '</span></div>' +
        '<div class="save-actions"><button class="btn sm ghost" data-load="' + i + '">افتح</button>' +
        '<button class="btn sm bad" data-del="' + i + '">حذف</button></div></div>';
    }).join('');
  }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function load() {
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (raw && Array.isArray(raw.saves)) state.saves = raw.saves;
      if (raw && raw.inputs) {
        ['cost', 'ship', 'feePct', 'returnPct', 'adCost', 'target'].forEach(function (k) {
          var map = { cost: 'i-cost', ship: 'i-ship', feePct: 'i-fee', returnPct: 'i-ret', adCost: 'i-ad', target: 'i-target' };
          if (raw.inputs[k] != null) $(map[k]).value = raw.inputs[k];
        });
        if (raw.inputs.returnFactor) state.returnFactor = raw.inputs.returnFactor;
      }
    } catch (e) { }
    document.querySelectorAll('[data-rf]').forEach(function (b) {
      b.classList.toggle('on', PR.n(b.getAttribute('data-rf')) === state.returnFactor);
    });
  }

  function save() {
    var inp = readInputs();
    localStorage.setItem(KEY, JSON.stringify({ inputs: inp, saves: state.saves }));
  }

  function bind() {
    document.querySelectorAll('input').forEach(function (el) {
      el.addEventListener('input', function () { paint(); save(); });
    });
    document.querySelectorAll('[data-rf]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.returnFactor = PR.n(b.getAttribute('data-rf')) === 1 ? 1 : 2;
        document.querySelectorAll('[data-rf]').forEach(function (x) { x.classList.toggle('on', x === b); });
        paint(); save();
      });
    });

    $('btn-save').addEventListener('click', function () {
      var inp = readInputs();
      var c = PR.clean(inp);
      var price = PR.suggestPrice(c);
      if (price == null) { alert('ظبط الأرقام الأول'); return; }
      var name = prompt('اسم السيناريو (مثال: تيشيرت قطن)', 'منتج ' + (state.saves.length + 1));
      if (name == null) return;
      state.saves.unshift({ name: name || ('منتج ' + (state.saves.length + 1)), price: price, expected: PR.expectedProfit(price, c), inputs: inp });
      save(); renderSaves();
    });

    $('saves').addEventListener('click', function (e) {
      var l = e.target.closest('[data-load]'), d = e.target.closest('[data-del]');
      if (l) {
        var s = state.saves[+l.getAttribute('data-load')];
        if (!s) return;
        $('i-cost').value = s.inputs.cost; $('i-ship').value = s.inputs.ship;
        $('i-fee').value = s.inputs.feePct; $('i-ret').value = s.inputs.returnPct;
        $('i-ad').value = s.inputs.adCost; $('i-target').value = s.inputs.target;
        state.returnFactor = s.inputs.returnFactor || 2;
        document.querySelectorAll('[data-rf]').forEach(function (x) { x.classList.toggle('on', PR.n(x.getAttribute('data-rf')) === state.returnFactor); });
        paint(); save();
      }
      if (d) {
        state.saves.splice(+d.getAttribute('data-del'), 1);
        save(); renderSaves();
      }
    });

    $('btn-print').addEventListener('click', function () {
      var inp = readInputs(), c = PR.clean(inp);
      var price = PR.suggestPrice(c);
      if (price == null) return;
      var area = document.getElementById('printArea');
      area.innerHTML = '<div class="p-doc">' +
        '<h1>ملخص التسعير</h1>' +
        '<table>' +
        '<tr><td>تكلفة المنتج</td><td>' + money(c.cost) + '</td></tr>' +
        '<tr><td>الشحن عليك</td><td>' + money(c.ship) + '</td></tr>' +
        '<tr><td>نسبة شركة الشحن</td><td>' + PR.pct(c.feePct) + '</td></tr>' +
        '<tr><td>نسبة المرتجع المتوقعة</td><td>' + PR.pct(c.returnPct) + '</td></tr>' +
        '<tr><td>مصروف الإعلان لكل أوردر</td><td>' + money(c.adCost) + '</td></tr>' +
        '<tr><td>شحن المرتجع</td><td>' + (c.returnFactor === 2 ? 'رايح جاي (×2)' : 'مرة واحدة') + '</td></tr>' +
        '<tr class="t"><td>السعر المقترح</td><td>' + money(price) + '</td></tr>' +
        '<tr><td>ربح الأوردر المسلّم</td><td>' + money(PR.deliveredProfit(price, c)) + '</td></tr>' +
        '<tr><td>الربح المتوقع لكل أوردر مشحون</td><td>' + money(PR.expectedProfit(price, c)) + '</td></tr>' +
        '<tr><td>سعر التعادل</td><td>' + money(PR.breakEvenPrice(c)) + '</td></tr>' +
        '</table>' +
        '<p class="tiny">بكام أبيع؟ — الحساب مبني على أرقامك أنت.</p></div>';
      area.hidden = false;
      setTimeout(function () {
        try { window.print(); } catch (e) { }
        setTimeout(function () { area.hidden = true; }, 600);
      }, 60);
    });
  }

  load(); bind(); paint(); renderSaves();
})();
