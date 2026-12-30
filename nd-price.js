/* nd-price.js — بيرندر أي سعر من prices.js (المصدر الوحيد).
   الاستخدام: <span data-nd-price>750 ج.م</span> — والنص اللي جوه fallback لو الجافاسكريبت مقفول. */
(function () {
  function ndPrice(slug) {
    var P = (typeof window !== 'undefined' && window.ND_PRICES) ? window.ND_PRICES : null;
    if (!P) return null;
    if (slug && P.apps && P.apps[slug] != null) return P.apps[slug];
    return P.def != null ? P.def : null;
  }
  function render() {
    var nodes = document.querySelectorAll('[data-nd-price]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var v = ndPrice(el.getAttribute('data-nd-price'));
      if (v == null) continue;
      el.textContent = String(v) + ' ج.م';
    }
  }
  window.ND_price = ndPrice;
  window.ND_priceRender = render;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
