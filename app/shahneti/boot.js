/* شحنتي برو — التشغيل */
(function (g) {
  'use strict';
  var SH = g.SH, UI = g.UI, VIEWS = g.VIEWS;

  function isDemoURL() { return /(?:^|[?&])demo=1(?:&|$)/.test(location.search); }

  function paintDemoFlag() {
    var on = !!(SH.db().meta && SH.db().meta.demo);
    var f = document.getElementById('nd-demo-flag');
    if (f) f.className = on ? 'on' : '';
    document.body.classList.toggle('nd-demo-on', on);
  }

  function onboarding() {
    var d = SH.db();
    if (d.orders.length || d.shop.name) return;
    UI.openSheet('أهلاً في شحنتي برو 👋',
      '<p style="font-size:14px;margin:0 0 10px">التطبيق ده بيمسك لك حاجتين بيعقدوا أي حد بيبيع أونلاين:</p>' +
      '<ul style="font-size:13.5px;margin:0 0 12px;padding-inline-start:18px;line-height:1.9">' +
      '<li>كل شركة شحن عليها كام بالظبط، وإيه اللي وصل وإيه اللي لسه.</li>' +
      '<li>ربحك الحقيقي بعد التكلفة والشحن والمرتجعات — مش إجمالي المبيعات.</li></ul>' +
      '<p class="mini" style="margin:0 0 12px">البيانات بتتخزن على جهازك بس. مفيش تسجيل ولا اشتراك.</p>' +
      '<button class="btn block" type="button" data-a="onboard-start">يلا نبدأ — أضف متجرك</button>' +
      '<button class="btn ghost block" type="button" data-a="onboard-demo" style="margin-top:8px">شوف مثال ببيانات وهمية</button>',
      null, null);
  }

  function bindOnboard() {
    document.addEventListener('click', function (ev) {
      var el = ev.target.closest('[data-a]');
      if (!el) return;
      var a = el.getAttribute('data-a');
      if (a === 'onboard-start') {
        UI.closeSheet();
        var nameEl = document.getElementById('s-name');
        if (!nameEl) { VIEWS.render(); }
        var btn = document.querySelector('[data-a="settings"]');
        if (btn) btn.click();
      } else if (a === 'onboard-demo') {
        SH.replaceDB(SH.demo()); UI.closeSheet(); paintDemoFlag(); VIEWS.render(); UI.toast('ده مثال — بيانات وهمية');
      }
    });
  }

  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
    navigator.serviceWorker.register('sw.js').catch(function () { });
  }

  function start() {
    SH.load();
    if (isDemoURL() && !SH.db().orders.length) {
      var demo = SH.demo(); SH.replaceDB(demo);
    }
    paintDemoFlag();
    VIEWS.bind();
    bindOnboard();
    VIEWS.render();
    onboarding();
    registerSW();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})(window);
