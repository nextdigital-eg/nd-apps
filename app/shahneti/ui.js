/* شحنتي برو — أدوات الواجهة: عناصر، أيقونات، رسايل، شيتات، تابات */
(function (g) {
  'use strict';

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function attr(s) { return esc(s); }

  /* ---------- أيقونات SVG (بتظهر زي ما هي على كل جهاز، مش إيموجي) ---------- */
  var P = {
    home: '<path d="M4 10.5 12 4l8 6.5"/><path d="M6 10v10h12V10"/>',
    box: '<path d="M3 7.5 12 3l9 4.5-9 4.5-9-4.5Z"/><path d="M3 7.5V16l9 5 9-5V7.5"/><path d="M12 12v9"/>',
    wallet: '<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18"/><circle cx="17" cy="14.5" r="1.4"/>',
    chart: '<path d="M4 20V11"/><path d="M10 20V4"/><path d="M16 20v-6"/><path d="M22 20H2"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    paste: '<path d="M9 4h6v3H9z"/><path d="M9 5.5H6.5A1.5 1.5 0 0 0 5 7v12a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V7a1.5 1.5 0 0 0-1.5-1.5H15"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    print: '<path d="M7 8V4h10v4"/><rect x="4" y="8" width="16" height="8" rx="2"/><path d="M7 16h10v5H7z"/>',
    down: '<path d="M12 4v11"/><path d="m7.5 10.5 4.5 4.5 4.5-4.5"/><path d="M4 20h16"/>',
    up: '<path d="M12 20V9"/><path d="m7.5 13.5 4.5-4.5 4.5 4.5"/><path d="M4 4h16"/>',
    gear: '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="8" cy="17" r="2"/>',
    check: '<path d="m4 12.5 5 5L20 6.5"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    back: '<path d="M4 12h11"/><path d="m11 8-4 4 4 4"/><path d="M19 5v14"/>',
    truck: '<path d="M3 7h11v9H3z"/><path d="M14 10.5h3.5l3 3V16H14z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>',
    chat: '<path d="M4 5.5h16v10H9l-5 4z"/>',
    x: '<path d="M6 6l12 12"/><path d="M18 6 6 18"/>',
    alert: '<path d="M12 4 3 20h18L12 4Z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.2" r=".9"/>',
    trash: '<path d="M4 7h16"/><path d="M9 7V4.5h6V7"/><path d="M6.5 7 8 20h8l1.5-13"/>'
  };
  function icon(name, size) {
    var d = P[name] || P.box;
    var s = size || 18;
    return '<svg class="i" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" ' +
      'stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  }

  var toastTimer = null;
  function toast(msg, bad) {
    var t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.className = 'toast' + (bad ? ' bad' : '');
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }

  /* ---------- الشيت (bottom sheet) ---------- */
  var sheetOnClose = null;
  function openSheet(title, bodyHTML, onMount, onClose) {
    var w = $('#sheet');
    w.innerHTML = '<div class="sheet" role="dialog" aria-modal="true" aria-label="' + attr(title) + '">' +
      '<div class="sh"><b>' + esc(title) + '</b><button type="button" data-x="close" aria-label="قفل">' + icon('x', 17) + '</button></div>' +
      '<div class="body">' + bodyHTML + '</div></div>';
    w.hidden = false;
    sheetOnClose = onClose || null;
    document.body.style.overflow = 'hidden';
    if (typeof onMount === 'function') onMount(w);
  }
  function closeSheet() {
    var w = $('#sheet');
    if (!w || w.hidden) return;
    w.hidden = true; w.innerHTML = '';
    document.body.style.overflow = '';
    var cb = sheetOnClose; sheetOnClose = null;
    if (typeof cb === 'function') cb();
  }
  function isSheetOpen() { var w = $('#sheet'); return !!(w && !w.hidden); }

  /* ---------- تأكيد ---------- */
  function confirmBox(msg, onYes, yesLabel) {
    openSheet('تأكيد', '<p style="font-size:14px;margin:0 0 14px">' + msg + '</p>' +
      '<div class="row-actions"><button class="btn bad" type="button" data-yes="1" style="flex:1">' + esc(yesLabel || 'أيوه، كمّل') + '</button>' +
      '<button class="btn ghost" type="button" data-x="close" style="flex:1">إلغاء</button></div>', function (w) {
        w.querySelector('[data-yes]').addEventListener('click', function () { closeSheet(); onYes(); });
      });
  }

  /* ---------- الشريط العلوي والتابات ---------- */
  var TABS = [
    { id: 'home', label: 'الرئيسية', icon: 'home' },
    { id: 'orders', label: 'الأوردرات', icon: 'box' },
    { id: 'collect', label: 'التحصيل', icon: 'wallet' },
    { id: 'reports', label: 'التقارير', icon: 'chart' }
  ];

  function renderTopbar(state) {
    var db = g.SH.db();
    var name = db.shop.name || 'شحنتي برو';
    var el = $('#topbar');
    el.innerHTML =
      '<div class="brandmark">' + icon('box', 20) + '</div>' +
      '<div class="tt"><b>' + esc(name) + '</b><span>' + (db.shop.phone ? esc(db.shop.phone) : 'شحنتي برو — شحن وتحصيل') + '</span></div>' +
      '<button class="ico" type="button" data-a="settings" aria-label="الإعدادات">' + icon('gear', 19) + '</button>';
  }

  function renderTabbar(state) {
    var el = $('#tabbar');
    el.innerHTML = TABS.map(function (t) {
      return '<button type="button" data-a="go" data-tab="' + t.id + '"' + (state.tab === t.id ? ' class="on"' : '') +
        ' aria-label="' + attr(t.label) + '">' + icon(t.icon, 21) + '<span>' + t.label + '</span></button>';
    }).join('');
  }

  function setTitle(t) { try { document.title = t; } catch (e) { } }

  g.UI = {
    $: $, $$: $$, esc: esc, attr: attr, icon: icon, toast: toast,
    openSheet: openSheet, closeSheet: closeSheet, isSheetOpen: isSheetOpen, confirmBox: confirmBox,
    renderTopbar: renderTopbar, renderTabbar: renderTabbar, setTitle: setTitle, TABS: TABS
  };
})(window);
