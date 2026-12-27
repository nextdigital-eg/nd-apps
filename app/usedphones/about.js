/* وصف التطبيق ومميزاته — بيتولد من portal/copy.json */
(function () {
  var C = {"what": "مخزون مستعمل بسعر شرائه وتكلفته، وسجل صيانة لكل جهاز، ومتابعة الأجهزة اللي في التصليح.", "feats": ["تكلفة شراء لكل جهاز", "سجل صيانة الجهاز", "متابعة أجهزة العملاء"], "who": "لتجار الموبايلات المستعملة اللي بيشتروا ويبيعوا.", "price": 750, "order": "https://nextdigital-eg.github.io/nd-apps/portal/sector/retail/"};
  window.appAbout = function () {
    var h = '<div class="sec"><div class="sec-head"><h2>التطبيق ده بيعمل إيه</h2></div><div class="card">' +
      '<div style="font-size:14px;line-height:1.8">' + C.what + '</div>' +
      '<div style="margin-top:10px">' + C.feats.map(function (f) {
        return '<div class="kv"><span class="k" style="flex:1">' + f + '</span><span class="v" style="color:#15803d">✓</span></div>';
      }).join('') + '</div>' +
      '<div class="hintline mt8"><b>لمين:</b> ' + C.who + '</div></div></div>' +
      '<div class="sec"><div class="card"><div class="kv"><span class="k">السعر</span><span class="v mono">' + C.price + ' ج.م مرة واحدة</span></div>' +
      '<div class="kv"><span class="k">التجربة</span><span class="v">مجانًا</span></div>' +
      '<div class="btn-row mt12"><a class="btn primary block" href="' + C.order + '" target="_blank" rel="noopener">اطلب النسخة الكاملة</a></div>' +
      '<div class="hintline mt8">التطبيق شغال على جهازك من غير إنترنت. بياناتك مش بتطلع لأي سيرفر.</div></div></div>';
    return h;
  };
})();
