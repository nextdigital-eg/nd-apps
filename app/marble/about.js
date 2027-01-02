/* وصف التطبيق ومميزاته — بيتولد من portal/copy.json */
(function () {
  var C = {"what": "متر الرخام بسعره ونوعه وسُمكه، وعينات للعميل، وأوامر شغل بحالة، وتركيب مجدول.", "feats": ["متر الرخام بسعره", "عينات وأوامر شغل", "تركيب مجدول"], "who": "لمحلات الرخام والجرانيت ومقاولي التركيب.", "price": 750, "order": "https://nextdigital-eg.github.io/nd-apps/portal/sector/retail/", "what_en": "Marble by the metre with price, type and thickness, samples for customers, work orders by status, and scheduled fitting.", "feats_en": ["Metre price by type", "Samples and work orders", "Scheduled fitting"], "who_en": "For marble and granite shops and fitters."};
  window.appAbout = function () {
    var _en = (typeof langNow === 'function') && langNow() === 'en' && C.what_en;
    var _what = _en ? C.what_en : C.what;
    var _feats = (_en && C.feats_en && C.feats_en.length) ? C.feats_en : C.feats;
    var _who = _en ? C.who_en : C.who;
    var h = '<div class="sec"><div class="sec-head"><h2>' + (_en ? 'What this app does' : 'التطبيق ده بيعمل إيه') + '</h2></div><div class="card">' +
      '<div style="font-size:14px;line-height:1.8">' + _what + '</div>' +
      '<div style="margin-top:10px">' + _feats.map(function (f) {
        return '<div class="kv"><span class="k" style="flex:1">' + f + '</span><span class="v" style="color:#15803d">✓</span></div>';
      }).join('') + '</div>' +
      '<div class="hintline mt8"><b>' + (_en ? 'For:' : 'لمين:') + '</b> ' + _who + '</div></div></div>' +
      '<div class="sec"><div class="card"><div class="kv"><span class="k">السعر</span><span class="v mono">' + (typeof arNum === 'function' ? arNum(C.price) : C.price) + ' جنيه مرة واحدة</span></div>' +
      '<div class="kv"><span class="k">التجربة</span><span class="v">مجانًا</span></div>' +
      '<div class="btn-row mt12"><a class="btn primary block" href="' + C.order + '" target="_blank" rel="noopener">اطلب النسخة الكاملة</a></div>' +
      '<div class="hintline mt8">التطبيق شغال على جهازك من غير إنترنت. بياناتك مش بتطلع لأي سيرفر.</div></div></div>';
    return h;
  };
})();
