/* ===== الأصناف — منيو الكافيه: قائمة وإضافة وتعديل ومسح =====
   ملف إضافة مستقل (زي welcome.js وbill.js) بيشتغل مع المحرّك من غير تعديل ملفاته:
   تاب «الأصناف» + شاشتها + زرار في «المزيد»، وموصولة بالبحث والتصدير.
   الأصناف بتتخزن في DB.data.items — وهي نفسها اللي شاشة البيع والصالة بتقرا منها. */
(function () {
  'use strict';

  function items() {
    if (!Array.isArray(DB.data.items)) DB.data.items = [];
    return DB.data.items;
  }
  function byId(id) {
    var l = items(), i;
    for (i = 0; i < l.length; i++) { if (l[i].id === id) return l[i]; }
    return null;
  }
  function fields() {
    var f = (D() && D().record && D().record.fields) || [];
    if (f.length) return f;
    return [
      { k: 'name', label: 'اسم الصنف', type: 'text', req: true },
      { k: 'price', label: 'سعر البيع', type: 'num', money: true },
      { k: 'cost', label: 'التكلفة', type: 'num', money: true },
      { k: 'qty', label: 'المتاح', type: 'num' }
    ];
  }
  function isNumField(f) { return f.type === 'num' || f.money === true; }
  function isLow(r) { return r.min !== '' && r.min != null && num(r.qty) <= num(r.min); }
  function bitsOf(r) {
    var b = [money(r.price || 0)];
    if (r.cost !== '' && r.cost != null) b.push('تكلفة ' + money(r.cost));
    if (r.qty !== '' && r.qty != null) b.push('متاح ' + (typeof arNum === 'function' ? arNum(num(r.qty)) : num(r.qty)));
    return b.join(' · ');
  }
  function label() { return (D().record || {}).label || 'الأصناف'; }

  /* ---------- صور الأصناف ---------- */
  var DEMO_IMGS = {
    'قهوة تركي': 'img/turkish.webp',
    'كابتشينو': 'img/cappuccino.webp',
    'لاتيه': 'img/latte.webp',
    'شاي بالنعناع': 'img/minttea.webp',
    'عصير مانجو': 'img/mango.webp',
    'كرواسون': 'img/croissant.webp',
    'تشيز كيك': 'img/cheesecake.webp',
    'مياه 600 مل': 'img/water.webp',
    'ساندويتش جبنة': 'img/sandwich.webp',
    'كيكة شوكولاتة': 'img/choc_cake.webp'
  };
  /* مفتاح مطبَّع: بيتجاهل فروق الهمزات والتاء المربوطة والأرقام العربي-هندي */
  function normKey(s) {
    return String(s == null ? '' : s)
      .replace(/[\u0623\u0625\u0622]/g, '\u0627')
      .replace(/\u0649/g, '\u064a')
      .replace(/\u0629/g, '\u0647')
      .replace(/[\u0640\s]/g, '')
      .replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .toLowerCase();
  }
  function applyDemoImgs() {
    if (!window.DB || !DB.data || !DB.demo) return;
    var map = {}, changed = false;
    Object.keys(DEMO_IMGS).forEach(function (k) { map[normKey(k)] = DEMO_IMGS[k]; });
    items().forEach(function (r) {
      if (r.img) return;
      var p = map[normKey(r.name)];
      if (p) { r.img = p; changed = true; }
    });
    if (changed && typeof save === 'function') save({ quiet: true });
  }
  function hueOf(s) { var h = 0; s = String(s || ''); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360; return h; }
  /* مصغّرة الصنف: صورة لو موجودة، وإلا مربع بلون وأول حرف — مش أيقونة */
  /* أول حرف بشكل محايد بلون الهيدر: الحرف الأول من «إسبريسو» كان بيطلع «!»
     (ألف بهمزة تحت) والناس بتقراه علامة خطأ — فبنشيل الهمزة والقصر. */
  function itLetter(nm) {
    var ch = String(nm || '').trim().charAt(0) || '?';
    return ch.replace(/[\u0623\u0625\u0622]/, '\u0627').replace(/\u0629/, '\u0647').replace(/\u0649/, '\u064a');
  }
  window.itemThumb = function (r, big) {
    var cls = 'it-thumb' + (big ? ' it-thumb-lg' : '');
    var nm = String((r && r.name) || '');
    if (r && r.img) return '<span class="' + cls + '" data-n="' + attr(nm) + '"><img src="' + attr(r.img) + '" alt="" loading="lazy"></span>';
    return '<span class="' + cls + ' it-letter">' + esc(itLetter(nm)) + '</span>';
  };
  /* صورة بايظة = حرف محايد، مش مربع فاضي بعلامة تحذير */
  document.addEventListener('error', function (e) {
    var im = e.target;
    if (!im || im.tagName !== 'IMG') return;
    var host = im.parentNode;
    if (!host || !host.classList || !host.classList.contains('it-thumb')) return;
    var nm = host.getAttribute('data-n') || '';
    var sp = document.createElement('span');
    sp.className = host.className + ' it-letter';
    sp.textContent = itLetter(nm);
    if (host.parentNode) host.parentNode.replaceChild(sp, host);
  }, true);
  var CSS = '.it-thumb{width:44px;height:44px;border-radius:12px;overflow:hidden;flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;background:var(--brand-soft)}' +
    '.it-thumb img{width:100%;height:100%;object-fit:cover;display:block}' +
    '.it-letter{font:800 17px/1 system-ui,sans-serif;background:var(--brand);color:#fff}' +
    '.it-photo{display:flex;align-items:center;gap:10px;flex-wrap:wrap}' +
    '.it-photo .it-thumb{width:64px;height:64px;border-radius:14px;font-size:24px}';
  function injectCSS() {
    if (document.getElementById('it-css')) return;
    var s = document.createElement('style'); s.id = 'it-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }
  var PENDING = { set: false, val: '' };
  function resizeToDataURL(file, cb) {
    var fr = new FileReader();
    fr.onload = function () {
      var im = new Image();
      im.onload = function () {
        var max = 360, w = im.width, h = im.height;
        if (w >= h && w > max) { h = Math.round(h * max / w); w = max; }
        else if (h > w && h > max) { w = Math.round(w * max / h); h = max; }
        var c = document.createElement('canvas'); c.width = w; c.height = h;
        c.getContext('2d').drawImage(im, 0, 0, w, h);
        cb(c.toDataURL('image/jpeg', 0.62));
      };
      im.onerror = function () { toast('الصورة مش مقروءة', true); };
      im.src = fr.result;
    };
    fr.onerror = function () { toast('مش قادر أقرا الصورة', true); };
    fr.readAsDataURL(file);
  }

  function rowHTML(r) {
    return '<div class="list-row">' + window.itemThumb(r) +
      '<div class="l-main"><div class="l-title">' + esc(r.name || '—') + '</div>' +
      '<div class="l-sub">' + esc(bitsOf(r)) + '</div></div>' +
      (isOut(r) ? '<span class="st noshow">خلص</span>' : (isLow(r) ? '<span class="st noshow">قرب يخلص</span>' : '')) +
      '<button class="btn sm" data-a="it-edit" data-id="' + attr(r.id) + '" type="button">تعديل</button>' +
      '</div>';
  }

  window.viewItems = function () {
    var l = items();
    var h = '<div class="sec"><div class="sec-head"><h2>' + esc(label()) + '</h2><span class="hint">' + arNum(l.length) + '</span></div>';
    h += '<div class="btn-row mb8"><button class="btn primary block" data-a="it-new" type="button">+ صنف جديد</button></div>';
    h += '<div class="card tight">' + (l.length ? l.map(rowHTML).join('') :
      '<div class="empty">لسه مفيش أصناف — ضيف أول صنف من الزرار اللي فوق</div>') + '</div></div>';
    h += '<div class="hintline">دي منيو الكافيه: الأصناف اللي بتظهر في البيع والصالة. السعر والتكلفة اللي هنا هما اللي بيتحسبوا في التقارير.</div>';
    return h;
  };

  /* ---------- نموذج الصنف ---------- */
  function formHTML(r) {
    var body = fields().map(function (f) {
      var v = r && r[f.k] != null ? r[f.k] : '';
      return '<div class="field"><label for="it-f-' + attr(f.k) + '">' + esc(f.label) + (f.req ? ' *' : '') + '</label>' +
        '<input id="it-f-' + attr(f.k) + '" data-itf="' + attr(f.k) + '" type="text"' +
        (isNumField(f) ? ' inputmode="decimal" autocomplete="off"' : '') +
        ' value="' + attr(v) + '"></div>';
    }).join('');
    var photo = '<div class="field"><label>صورة الصنف (اختياري)</label><div class="it-photo">' +
      '<span id="it-photo-prev">' + window.itemThumb(r, true) + '</span>' +
      '<input id="it-photo-file" type="file" accept="image/*" class="sr">' +
      '<button class="btn sm" data-a="it-photo-pick" type="button">اختار صورة</button>' +
      (r && r.img ? '<button class="btn sm danger" data-a="it-photo-clear" type="button">امسح الصورة</button>' : '') +
      '</div><div class="hintline">صورة واحدة، بتتصغّر لوحدها وبتتحفظ جوّه التطبيق.</div></div>';
    return sheetHead(r ? 'تعديل ' + (r.name || 'صنف') : 'صنف جديد') + photo + body +
      '<div class="btn-row mt12"><button class="btn primary block" data-a="it-save" data-id="' + attr(r ? r.id : '') + '" type="button">حفظ</button>' +
      '<button class="btn block" data-a="it-close" type="button">إلغاء</button></div>';
  }
  function openForm(r) { injectCSS(); PENDING = { set: false, val: '' }; openSheet(formHTML(r), r ? 'تعديل صنف' : 'صنف جديد'); }

  function readForm() {
    var out = {}, err = '';
    fields().forEach(function (f) {
      var el = document.querySelector('[data-itf="' + f.k + '"]');
      if (!el) return;
      var raw = String(el.value || '').trim();
      if (isNumField(f)) { out[f.k] = raw === '' ? 0 : num(raw); return; }
      out[f.k] = raw;
      if (f.req && !raw) err = err || ('اكتب ' + f.label);
    });
    return { v: out, err: err };
  }

  function saveItem(id) {
    var g = readForm();
    if (g.err) { toast(g.err, true); return; }
    var r = id ? byId(id) : null;
    if (!r) {
      r = { id: uid('rc'), since: todayISO() };
      items().push(r);
    }
    fields().forEach(function (f) { if (g.v[f.k] !== undefined) r[f.k] = g.v[f.k]; });
    if (PENDING.set) r.img = PENDING.val;
    r.updatedAt = new Date().toISOString();
    save();
    closeSheet();
    render();
    toast(id ? 'الصنف اتعدّل' : 'الصنف اتضاف');
  }

  function askDelete(id) {
    var r = byId(id);
    if (!r) return;
    openSheet(sheetHead('مسح ' + (r.name || 'الصنف')) +
      '<div class="note mb8">المبيعات القديمة بتفضل زي ما هي في التقارير حتى بعد المسح.</div>' +
      '<div class="btn-row"><button class="btn danger block" data-a="it-del" data-id="' + attr(id) + '" type="button">امسح</button>' +
      '<button class="btn block" data-a="it-close" type="button">إلغاء</button></div>', 'مسح صنف');
  }
  function delItem(id) {
    if (!byId(id)) return;
    DB.data.items = items().filter(function (x) { return x.id !== id; });
    save();
    closeSheet();
    render();
    toast('الصنف اتمسح');
  }

  /* ---------- التاب + المزيد ---------- */
  var _tabs = window.tabDefs;
  if (typeof _tabs === 'function') {
    window.tabDefs = function () {
      var t = _tabs(), i;
      for (i = 0; i < t.length; i++) { if (t[i].k === 'items') return t; }
      t.splice(t.length > 1 ? 1 : t.length, 0, { k: 'items', label: label(), icon: TAB_ICON.list });
      /* ٧ تابات على موبايل ٣٦٠ بتقصّ الأسماء الطويلة — الاسم القصير في الشريط، والكامل في عنوان الشاشة */
      /* ٧ تابات على ٣٦٠/٣٩٠ بتقصّ الأسماء الطويلة — أسماء الشريط تبقى قصيرة، والاسم الكامل في عنوان الشاشة */
      t.forEach(function (x) {
        if (x.k === 'sx' && x.label && x.label.length > 9) x.label = 'التقارير';
        if (x.k === 'mod:raw' && x.label === 'خامات البار') x.label = 'خامات';
      });
      if (t.length > 5) {
        var _keep = [], _more = null, _rep = null;
        t.forEach(function (x) { if (x.k === 'more') _more = x; else if (x.k === 'sx' || x.k === 'reports') _rep = x; });
        t.forEach(function (x) {
          if (x.k === 'more' || x.k === 'sx' || x.k === 'reports') return;
          if (_keep.length < (_rep ? 3 : 4)) _keep.push(x);
        });
        if (_rep) _keep.push(_rep);
        if (!_more) _more = { k: 'more', label: 'المزيد', icon: TAB_ICON.more };
        t = _keep.concat([_more]);
      }
      return t;
    };
  }
  var _render = window.render;
  if (typeof _render === 'function') {
    window.render = function () {
      var r = _render.apply(this, arguments);
      if (UI.tab === 'items' && !UI.rec) {
        var v = document.getElementById('view');
        if (v) v.innerHTML = window.viewItems();
      }
      return r;
    };
  }
  window.appMoreButtons = function () {
    return '<div class="btn-row mt8"><button class="btn block" data-a="it-open" type="button">' +
      esc(label()) + ' (' + arNum(items().length) + ')</button></div>';
  };

  /* ---------- البحث ---------- */
  var _search = window.searchAll;
  if (typeof _search === 'function') {
    window.searchAll = function (q, limit) {
      var out = _search(q, limit) || [], s = String(q || '').trim().toLowerCase(), lim = limit || 40;
      if (s.length >= 2) {
        items().forEach(function (r) {
          if (out.length >= lim) return;
          if (String(r.name || '').toLowerCase().indexOf(s) < 0) return;
          out.push({ mod: 'items', id: r.id, label: label(), title: r.name, sub: bitsOf(r) });
        });
      }
      return out;
    };
  }

  /* ---------- التصدير ---------- */
  var _sheets = window.exportSheets;
  if (typeof _sheets === 'function') {
    window.exportSheets = function () {
      var out = _sheets() || [];
      var fs = fields();
      var rows = [fs.map(function (f) { return f.label; })].concat(items().map(function (r) {
        return fs.map(function (f) { return r[f.k] == null ? '' : r[f.k]; });
      }));
      out.splice(out.length > 1 ? 1 : out.length, 0, { name: label(), rows: rows });
      return out;
    };
  }


  /* ---------- الرئيسية: مبيعات النهاردة + الأصناف ---------- */
  var _home = window.viewHome;
  if (typeof _home === 'function') {
    window.viewHome = function () {
      var h = _home.apply(this, arguments);
      try {
        var d = dayStats(todayISO());
        var box = '<div class="stat-grid">' +
          '<div class="stat"><div class="k">مبيعات النهاردة</div><div class="v mono">' + money(d.sales) + '</div></div>' +
          '<button class="stat stat-btn" data-a="it-open" type="button"><div class="k">' + esc(label()) + '</div><div class="v mono">' + statNum(items().length) + '</div></button>' +
          '</div>';
        return box + h;
      } catch (e) { return h; }
    };
  }

  /* ---------- الأفعال ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-a]') : null;
    if (!el) return;
    var a = el.getAttribute('data-a');
    if (a === 'it-open') { e.preventDefault(); e.stopPropagation(); UI.rec = null; UI.tab = 'items'; render(); return; }
    if (a === 'it-new') { e.preventDefault(); e.stopPropagation(); openForm(null); return; }
    if (a === 'it-edit') { e.preventDefault(); e.stopPropagation(); openForm(byId(el.getAttribute('data-id'))); return; }
    if (a === 'it-del') { e.preventDefault(); e.stopPropagation(); delItem(el.getAttribute('data-id')); return; }
    if (a === 'it-save') { e.preventDefault(); e.stopPropagation(); saveItem(el.getAttribute('data-id') || ''); return; }
    if (a === 'it-photo-pick') { e.preventDefault(); e.stopPropagation(); var fi = document.getElementById('it-photo-file'); if (fi) fi.click(); return; }
    if (a === 'it-photo-clear') {
      e.preventDefault(); e.stopPropagation();
      PENDING = { set: true, val: '' };
      var pv = document.getElementById('it-photo-prev');
      if (pv) pv.innerHTML = window.itemThumb({ name: (document.querySelector('[data-itf="name"]') || {}).value || '' }, true);
      return;
    }
    if (a === 'it-close') { e.preventDefault(); e.stopPropagation(); closeSheet(); return; }
    if (a === 'open-rec' && el.getAttribute('data-mod') === 'items') {
      e.preventDefault(); e.stopPropagation(); closeSheet();
      openForm(byId(el.getAttribute('data-id')));
      return;
    }
  }, true);

  document.addEventListener('change', function (e) {
    var el = e.target;
    if (!el || el.id !== 'it-photo-file') return;
    var f = el.files && el.files[0];
    if (!f) return;
    resizeToDataURL(f, function (data) {
      PENDING = { set: true, val: data };
      var pv = document.getElementById('it-photo-prev');
      if (pv) pv.innerHTML = window.itemThumb({ img: data, name: 'صورة' }, true);
      toast('الصورة اتظبطت — دوس حفظ');
    });
  }, false);

  /* صور الديمو بتتزرع بعد ما التطبيق يفتح (الملف بيتحمّل قبل boot) */
  function bootImgs() {
    try {
      injectCSS();
      if (!window.DB || !DB.data) return;
      applyDemoImgs();
      if (typeof render === 'function') render();
    } catch (e) { }
  }
  if (document.readyState === 'complete') setTimeout(bootImgs, 250);
  else window.addEventListener('load', function () { setTimeout(bootImgs, 250); });
})();
