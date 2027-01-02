/* ===== هوية زوزو كيتشن: أسود + ذهبي (زي المنيو المطبوع) =====
   القيم دي بتتحقن في متغيّرات الواجهة من المحرك (applyShopTheme) — مش ألوان مكتوبة في الستايل. */
(function () {
  function set() {
    try {
      if (typeof DOMAIN === 'undefined' || !DOMAIN) return;
      DOMAIN.theme = DOMAIN.theme || {
        bg: '#0d0c0a',
        card: '#191713',
        text: '#f6efe0',
        text2: '#e4d8bf',
        muted: '#b3a487',
        line: '#2e2a22',
        accent: '#d4af37',
        accentDark: '#a8842a',
        accentSoft: '#2a2413'
      };
      if (typeof applyShopTheme === 'function') applyShopTheme();
    } catch (e) { }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', set);
  else set();
  var _seed = window.seed;
  if (typeof _seed === 'function') window.seed = function () { var r = _seed.apply(this, arguments); set(); return r; };
})();
