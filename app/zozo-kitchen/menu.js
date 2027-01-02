/* ===== منيو زوزو كيتشن الحقيقي (من صورة المنيو) =====
   بيستبدل بيانات الديمو في تطبيق زوزو بس. الأصناف اللي ليها حجمين بتتحط صنفين:
   «(وسط)» و«(كبير)». التكلفة مش موجودة في المنيو، فمتسجلة ٥٥٪ تقدير لحد ما صاحب المطعم يدخلها. */
(function () {
  var CATS = [
    ['صواني', [
      ['جلاش/رقاق', 135, 235],
      ['بطاطس بالفراخ', 210, 350],
      ['بشاميل كوسة/مكرونة', 200, 310],
      ['بطاطس باللحمة', 270, 480],
      ['لزانيا', 220, 400],
      ['جربسكو', 200, 310],
      ['مكرونة لحمة مفرومة', 170, 250]
    ]],
    ['طعم الجبن', [
      ['خضار مشكل', 65, 85],
      ['كوسة/مكرونة بشاميل', 130, 150],
      ['بامية باللحمة', 140, 275],
      ['طواجن خضار لحمة', 110, 200],
      ['سجق بالبطاطس', 100, 200],
      ['ورق عنب وكوارع', 230, null],
      ['طواجن فريك لحمة', 110, 200],
      ['رز معمّر', 65, 120],
      ['رز معمّر لحمة', 120, 200]
    ]],
    ['لحوم', [
      ['كفتة مشوية', 380, null],
      ['كفتة رز', 300, null],
      ['لحمة محمرة (ك)', 420, null],
      ['كباب حلة (ك)', 430, null]
    ]],
    ['شوربة', [
      ['لسان عصفور', 30, null],
      ['شوربة خضار', 35, null],
      ['كريمة بالفراخ', 85, null]
    ]],
    ['سلطات', [
      ['سمسوقة (ك)', 210, null],
      ['مسقعة سادة', 60, null],
      ['طماطم مشوية', 20, null],
      ['سلطة خضر', 20, null]
    ]],
    ['الفراخ', [
      ['فراخ مشوية مع رز', 320, null],
      ['فراخ محشية رز', 330, null],
      ['جوز حمام', 330, null],
      ['فراخ كريبسي مع رز بسمتي', 350, null],
      ['شيش طاووق مع رز (ك)', 350, null],
      ['بانية مع رز (ك)', 350, null]
    ]],
    ['محاشي بالبذنجان', [
      ['كرنب', 130, null],
      ['ورق عنب', 150, null],
      ['مشكل', 130, null],
      ['مبار', 240, null],
      ['كوسة/بطاطس محشي لحمة', 190, null]
    ]],
    ['أكل فلاحي', [
      ['رقاق لحمة ومشططة', 230, null],
      ['رز معمر مشططة', 130, null],
      ['رز لحمة ونص بطاطس', 170, null]
    ]]
  ];

  function build() {
    var out = [], i, j, c, it;
    for (i = 0; i < CATS.length; i++) {
      c = CATS[i];
      for (j = 0; j < c[1].length; j++) {
        it = c[1][j];
        if (it[2] == null) {
          out.push({ name: it[0], cat: c[0], price: it[1] });
        } else {
          out.push({ name: it[0] + ' (وسط)', cat: c[0], price: it[1] });
          out.push({ name: it[0] + ' (كبير)', cat: c[0], price: it[2] });
        }
      }
    }
    return out;
  }

  /* صور حقيقية للأطباق اللي صورتها موجودة فعلاً — غير كده مفيش صورة */
  var PHOTO = {
    'رز معمّر (وسط)': 'img/z1.jpg', 'رز معمّر (كبير)': 'img/z1.jpg',
    'رز معمّر لحمة (وسط)': 'img/z4.jpg', 'رز معمّر لحمة (كبير)': 'img/z4.jpg',
    'بامية باللحمة (وسط)': 'img/z2.jpg', 'بامية باللحمة (كبير)': 'img/z2.jpg',
    'طواجن فريك لحمة (وسط)': 'img/z6.jpg', 'طواجن فريك لحمة (كبير)': 'img/z6.jpg'
  };
  var API = 'https://nd-menu-api.wageb-eg.workers.dev';
  var SLUG = 'zozo-kitchen';

  function rowToDish(x) {
    return {
      id: 'dz-' + Math.abs(hash(x.name + x.price)).toString(36),
      name: x.name,
      cat: x.cat,
      price: x.price,
      photo: x.photo || PHOTO[x.name] || '',
      cost: Math.round(x.price * 0.55)
    };
  }

  function apply() {
    try {
      if (typeof DB === 'undefined' || !DB) return;
      DB.data = DB.data || {};
      var list = build().map(function (x) { return rowToDish(x); });
      /* الثابت ده fallback لأول فتحة بس — لو فيه أصناف متخزنة من قبل مانلمسهاش */
      var hadStore = Array.isArray(DB.data.dishes) && DB.data.dishes.length > 0;
      if (!hadStore) DB.data.dishes = list;
      DB.settings = DB.settings || {};
      DB.settings.name = 'زوزو كيتشن — الأكل البيتي';
      DB.settings.phone = '01226976536';
      DB.settings.phone2 = '01093459086';
      DB.settings.address = 'طوسون بجوار معهد أبو قير — الإسكندرية';
      /* منيو النهاردة القديم كان مربوط بأصناف ديمو اتشالت — بنعيد بناءه من المنيو الحقيقي */
      try {
        if (!hadStore && DB.zozo && typeof DB.zozo === 'object') {
          DB.zozo.menu = {};
          var t = todayISO();
          /* منيو النهاردة: أول الأصناف + الأصناف اللي ليها صور حقيقية (عشان تبان) */
          var pick = [], seen = {};
          function take(x) { if (!x || seen[x.id]) return; seen[x.id] = 1; pick.push(x); }
          list.forEach(function (x) { if (x.photo) take(x); });
          list.forEach(function (x) { if (pick.length < 14) take(x); });
          DB.zozo.menu[t] = pick.slice(0, 14).map(function (x, i) { return { itemId: x.id, qty: 8 + (i % 4) * 4 }; });
        }
      } catch (e1) { }
      /* ===== المصدر الحقيقي: الوركر — كل فتحة، والثابت fallback بس ===== */
      function seedFrom(items, cats) {
        var byId = {};
        (cats || []).forEach(function (c) { byId[c.id] = c.name || c.short || ''; });
        var live = (items || []).filter(function (x) { return x && !x.deleted && x.name; }).map(function (x) {
          return rowToDish({
            name: x.name,
            price: Number(x.price) || 0,
            cat: byId[x.cat] || '',
            photo: x.img ? (String(x.img).indexOf('http') === 0 ? x.img : API + x.img) : ''
          });
        });
        if (!live.length) return;
        DB.data.dishes = live;
        /* منيو النهاردة: نحدّثه بس لو كان فيه أصناف مش موجودة خلاص — من غير ما نمسح أوردرات */
        try {
          if (DB.zozo && typeof DB.zozo === 'object') {
            var have = {};
            live.forEach(function (x) { have[x.id] = 1; });
            var t = todayISO();
            var cur = (DB.zozo.menu && DB.zozo.menu[t]) || [];
            var broken = cur.some(function (m) { return m && !have[m.itemId]; });
            if (!cur.length || broken) {
              var pick = [], seen = {};
              function take(x) { if (!x || seen[x.id]) return; seen[x.id] = 1; pick.push(x); }
              live.forEach(function (x) { if (x.photo) take(x); });
              live.forEach(function (x) { if (pick.length < 14) take(x); });
              DB.zozo.menu = DB.zozo.menu || {};
              DB.zozo.menu[t] = pick.slice(0, 14).map(function (x, i) { return { itemId: x.id, qty: 8 + (i % 4) * 4 }; });
            }
          }
        } catch (e3) { }
        try { if (typeof render === 'function') render(true); } catch (e4) { }
      }
      try {
        fetch(API + '/menu?slug=' + SLUG + '&_=' + Date.now(), { cache: 'no-store' })
          .then(function (r) { return r.json(); })
          .then(function (j) { if (j && Array.isArray(j.items)) seedFrom(j.items, j.categories); })
          .catch(function () { /* النت وقع: نسيب اللي في المخزن زي ما هو */ });
      } catch (e5) { }

      /* الملاحظة على شاشة الأطباق: التكلفة تقديرية */
      try {
        if (typeof DOMAIN !== 'undefined' && DOMAIN) DOMAIN.hero = 'img/z9.jpg';   /* صورة حقيقية من مطبخ زوزو بدل صورة عامة */
        if (typeof DOMAIN !== 'undefined' && DOMAIN) DOMAIN.costNote = 'التكلفة تقديرية (٥٥٪ من السعر) — ادخل تكلفة كل طبق من هنا عشان الربح يبقى حقيقي.';
        if (typeof MODS === 'function') {
          MODS().forEach(function (mm) { if (mm && mm.k === 'dishes') mm.costNote = (typeof DOMAIN !== 'undefined' && DOMAIN.costNote) || ''; });
        }
      } catch (e3) { }
      try { if (typeof save === 'function') save({ quiet: true }); } catch (e0) { }
    } catch (e) { }
  }
  function hash(s) {
    var h = 0, i;
    for (i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
    return h;
  }
  /* بعد زرع الديمو (أو تحميل بيانات محفوظة) بنستبدل المنيو */
  var _seed = window.seed;
  if (typeof _seed === 'function') {
    window.seed = function () { var r = _seed.apply(this, arguments); apply(); return r; };
  }
  /* ===== صور الأقسام: صور حقيقية من مطبخ زوزو بس =====
     اللي ملهاش صورة حقيقية بياخد أيقونة ذهبية — ممنوع صورة من مطعم تاني. */
  var CAT_IMG = {
    'صواني': 'img/z1.jpg',
    'لحوم': 'img/z2.jpg'
  };
  function catStrip() {
    try {
      var v = document.getElementById('view');
      if (!v || v.querySelector('.zz-cats')) return;
      if (!/منيو (النهاردة|بكرة)/.test(v.textContent || '')) return;
      var cats = [];
      try { (DB.data.dishes || []).forEach(function (d) { if (d.cat && cats.indexOf(d.cat) < 0) cats.push(d.cat); }); } catch (e) { }
      if (!cats.length) return;
      var strip = '<div class="zz-cats" style="display:flex;gap:10px;overflow-x:auto;padding:2px 0 10px">' +
        cats.map(function (c) {
          var img = CAT_IMG[c];
          return '<div style="flex:0 0 auto;width:104px;text-align:center">' +
            (img
              ? '<img src="' + img + '" alt="' + c + '" loading="lazy" style="width:104px;height:78px;border-radius:14px;object-fit:cover;border:1px solid var(--line);display:block">'
              : '<div style="width:104px;height:78px;border-radius:14px;border:1px solid var(--line);display:flex;align-items:center;justify-content:center;background:linear-gradient(160deg,var(--card),#221f19)">' +
                '<span style="font-size:24px;font-weight:800;color:rgba(212,175,55,.5)">' + c.charAt(0) + '</span></div>') +
            '<div style="font-size:11.5px;color:var(--ink);margin-top:4px;font-weight:700">' + c + '</div></div>';
        }).join('') + '</div>';
      var first = v.querySelector('.sec');
      if (first && first.parentNode) first.parentNode.insertBefore((function () { var d = document.createElement('div'); d.innerHTML = strip; return d.firstChild; })(), first);
    } catch (e) { }
  }
  /* ملاحظة التكلفة التقديرية تظهر فوق شاشة الأطباق نفسها (مش في تقرير) */
  function injectNote() {
    try {
      var v = document.getElementById('view');
      if (!v || v.querySelector('.zz-costnote')) return;
      if (!/سعر البيع/.test(v.textContent || '')) return;
      var d = document.createElement('div');
      d.className = 'hintline mb8 zz-costnote';
      d.setAttribute('role', 'note');
      d.textContent = 'التكلفة تقديرية (٥٥٪ من السعر) — ادخل تكلفة كل طبق عشان رقم الربح يبقى حقيقي.';
      v.insertBefore(d, v.firstChild);
    } catch (e) { }
  }
  try { new MutationObserver(function () { injectNote(); catStrip(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) { }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(function () { apply(); injectNote(); catStrip(); }, 0); });
  else setTimeout(function () { apply(); injectNote(); catStrip(); }, 0);
})();
