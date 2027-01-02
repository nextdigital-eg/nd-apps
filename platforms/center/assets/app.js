/* app.js — واجهة نسخة المكان (حضانة/سنتر): مجموعات · مدرسين · حجز · حجوزاتي.
   كل البيانات من window.CENTER + اللي المستخدم بيحجزه على جهازه. */
(function () {
  var C = window.CENTER || {};
  var UI = { tab: 'home', q: '' };

  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function toast(msg) {
    var el = $('#toast'); if (!el) return;
    el.textContent = msg; el.classList.add('on');
    clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('on'); }, 2400);
  }
  function money(n) { return window.num(Math.round(Number(n) || 0)) + ' ' + (window.langNow() === 'en' ? 'EGP' : 'جنيه'); }

  /* ---------- الهوية ---------- */
  function paintBrand() {
    var b = C.brand || '#0f766e', b2 = C.brand2 || b;
    document.documentElement.style.setProperty('--brand', b);
    document.documentElement.style.setProperty('--brand2', b2);
    var tc = $('#themeColor'); if (tc) tc.setAttribute('content', b);
    var lg = $('#logo'); if (lg) { lg.textContent = C.letter || 'م'; lg.style.background = b; }
    var n = $('#centerName'); if (n) n.textContent = S.name();
    var g = $('#centerTag'); if (g) g.textContent = S.tag();
    var lb = $('#langBtn'); if (lb) lb.textContent = window.langNow() === 'en' ? 'ع' : 'EN';
    document.documentElement.lang = window.langNow() === 'en' ? 'en' : 'ar';
    document.documentElement.dir = window.langNow() === 'en' ? 'ltr' : 'rtl';
  }

  /* ---------- كروت ---------- */
  function groupCard(g) {
    var t = S.tname(g.teacherId);
    var booked = S.bookingsOf(g.id).length;
    return '<div class="card" data-g="' + esc(g.id) + '">' +
      '<div class="hstack" style="justify-content:space-between;align-items:flex-start;gap:8px">' +
        '<div><strong>' + esc(S.gname(g)) + '</strong>' +
        '<div class="muted">' + esc(t) + (t ? ' · ' : '') + esc(S.daysText(g.days)) + '</div></div>' +
        '<span class="pill">' + esc(window.num(g.time || '')) + '</span>' +
      '</div>' +
      '<div class="hstack" style="justify-content:space-between;margin-top:8px;align-items:center">' +
        '<span class="muted">' + esc(window.t('duration')) + ' ' + window.num(g.duration || 0) + ' · ' + money(g.fee) + ' / ' + esc(window.t('per_month')) + '</span>' +
        '<button class="btn sm" data-a="book" data-g="' + esc(g.id) + '" type="button">' + esc(window.t('book')) + '</button>' +
      '</div>' +
      (booked ? '<div class="hint">' + window.num(booked) + ' ' + esc(window.t('booked')) + '</div>' : '') +
    '</div>';
  }

  function viewHome() {
    var gs = S.groups(), ts = S.teachers();
    var h = '<div class="card">' +
      '<strong>' + esc(S.name()) + '</strong>' +
      '<div class="muted">' + esc(S.tag()) + '</div>' +
      (C.addressAr ? '<div class="muted">' + esc(window.langNow() === 'en' ? (C.addressEn || C.addressAr) : C.addressAr) + '</div>' : '') +
      '<div class="hstack" style="margin-top:10px;gap:8px">' +
        '<a class="btn sm" href="' + esc(S.waLink(window.t('whatsapp'))) + '" target="_blank" rel="noopener">' + esc(window.t('whatsapp')) + '</a>' +
        '<a class="btn sm ghost" href="tel:' + esc(S.phone()) + '">' + esc(window.t('call')) + '</a>' +
      '</div></div>';
    h += '<div class="hstack" style="gap:8px;margin:10px 0">' +
      '<div class="card" style="flex:1;text-align:center"><div class="muted">' + esc(window.t('groups')) + '</div><strong>' + window.num(gs.length) + '</strong></div>' +
      '<div class="card" style="flex:1;text-align:center"><div class="muted">' + esc(window.t('teachers')) + '</div><strong>' + window.num(ts.length) + '</strong></div>' +
      '<div class="card" style="flex:1;text-align:center"><div class="muted">' + esc(window.t('bookings')) + '</div><strong>' + window.num(S.data.bookings.length) + '</strong></div>' +
    '</div>';
    h += '<div class="section-title">' + esc(window.t('groups_avail')) + '</div>';
    h += gs.length ? gs.slice(0, 3).map(groupCard).join('') : '<div class="empty">' + esc(window.t('groups_avail')) + ' — 0</div>';
    return h;
  }

  function viewGroups() {
    var gs = S.groups(), q = (UI.q || '').trim();
    if (q) gs = gs.filter(function (g) { return (S.gname(g) + ' ' + S.tname(g.teacherId)).indexOf(q) > -1; });
    var h = '<div class="searchbox"><input id="q" type="search" placeholder="' + esc(window.t('groups')) + '" value="' + esc(UI.q) + '"></div>';
    h += gs.length ? gs.map(groupCard).join('') : '<div class="empty">' + esc(window.t('groups_avail')) + ' — 0</div>';
    return h;
  }

  function viewTeachers() {
    var ts = S.teachers();
    if (!ts.length) return '<div class="empty">' + esc(window.t('teachers_team')) + ' — 0</div>';
    return ts.map(function (t) {
      var groups = S.groups().filter(function (g) { return g.teacherId === t.id; }).length;
      return '<div class="card"><div class="hstack" style="justify-content:space-between">' +
        '<div><strong>' + esc(window.langNow() === 'en' ? (t.nameEn || t.nameAr) : t.nameAr) + '</strong>' +
        '<div class="muted">' + esc(S.tsubject(t)) + '</div></div>' +
        '<span class="pill">' + window.num(groups) + ' ' + esc(window.t('groups')) + '</span></div></div>';
    }).join('');
  }

  function viewBookings() {
    var bs = S.data.bookings;
    if (!bs.length) return '<div class="empty">' + esc(window.t('no_bookings')) + '</div>';
    return bs.map(function (b) {
      var g = S.groups().filter(function (x) { return x.id === b.groupId; })[0];
      return '<div class="card"><div class="hstack" style="justify-content:space-between;align-items:flex-start">' +
        '<div><strong>' + esc(g ? S.gname(g) : '') + '</strong>' +
        '<div class="muted">' + esc(b.name || '') + (b.phone ? ' · ' + esc(S.phoneFmt(b.phone)) : '') + '</div>' +
        (g ? '<div class="muted">' + esc(S.daysText(g.days)) + ' · ' + esc(window.num(g.time || '')) + '</div>' : '') +
        '</div>' +
        '<button class="btn sm ghost" data-a="unbook" data-id="' + esc(b.id) + '" type="button">' + esc(window.t('cancel')) + '</button>' +
      '</div></div>';
    }).join('');
  }

  function viewMore() {
    return '<div class="card"><div class="section-title">' + esc(window.t('settings')) + '</div>' +
      '<div class="field"><label>' + esc(window.t('name')) + '</label><input id="set-name" value="' + esc(S.data.settings.name || '') + '" placeholder="' + esc(C.nameAr || '') + '"></div>' +
      '<div class="field"><label>' + esc(window.t('phone')) + '</label><input id="set-phone" dir="ltr" value="' + esc(S.phoneFmt(S.data.settings.phone || '')) + '" placeholder="' + esc(C.phone || '') + '"></div>' +
      '<button class="btn" data-a="save-set" type="button">' + esc(window.t('save')) + '</button></div>' +
      '<div class="card"><div class="section-title">' + esc(window.t('data')) + '</div>' +
      '<button class="btn sm ghost" data-a="export" type="button">' + esc(window.t('export')) + '</button> ' +
      '<button class="btn sm ghost" data-a="reset" type="button">' + esc(window.t('reset')) + '</button></div>' +
      '<div class="card"><div class="section-title">' + esc(window.t('about')) + '</div><div class="muted">' + esc(window.t('about_txt')) + '</div></div>';
  }

  /* ---------- التبويبات ---------- */
  function tabs() {
    var items = [['home', window.t('home')], ['groups', window.t('groups')], ['teachers', window.t('teachers')], ['bookings', window.t('bookings')], ['more', window.t('more')]];
    return items.map(function (x) {
      return '<button class="tab' + (UI.tab === x[0] ? ' on' : '') + '" data-tab="' + x[0] + '" type="button">' + esc(x[1]) + '</button>';
    }).join('');
  }

  function render() {
    paintBrand();
    var v = $('#view');
    if (v) {
      v.innerHTML = UI.tab === 'groups' ? viewGroups() : UI.tab === 'teachers' ? viewTeachers()
        : UI.tab === 'bookings' ? viewBookings() : UI.tab === 'more' ? viewMore() : viewHome();
    }
    var tb = $('#tabbar'); if (tb) tb.innerHTML = tabs();
  }

  /* ---------- الحجز ---------- */
  function openBook(gid) {
    var g = S.groups().filter(function (x) { return x.id === gid; })[0];
    if (!g) return;
    var m = $('#modal'); if (!m) return;
    m.innerHTML = '<div class="sheet"><div class="section-title">' + esc(S.gname(g)) + '</div>' +
      '<div class="muted">' + esc(S.tname(g.teacherId)) + ' · ' + esc(S.daysText(g.days)) + ' · ' + esc(window.num(g.time || '')) + '</div>' +
      '<div class="field"><label>' + esc(window.t('name')) + '</label><input id="bk-name"></div>' +
      '<div class="field"><label>' + esc(window.t('phone')) + '</label><input id="bk-phone" dir="ltr" inputmode="tel"></div>' +
      '<div class="field"><label>' + esc(window.t('child')) + '</label><input id="bk-child"></div>' +
      '<div class="hstack" style="gap:8px;margin-top:10px">' +
        '<button class="btn" data-a="do-book" data-g="' + esc(gid) + '" type="button">' + esc(window.t('confirm')) + '</button>' +
        '<button class="btn ghost" data-a="close-modal" type="button">' + esc(window.t('close')) + '</button>' +
      '</div></div>';
    m.hidden = false;
  }
  function closeModal() { var m = $('#modal'); if (m) { m.hidden = true; m.innerHTML = ''; } }

  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-a],[data-tab]') : null;
    if (!t) return;
    var tab = t.getAttribute('data-tab');
    if (tab) { UI.tab = tab; render(); window.scrollTo(0, 0); return; }
    var a = t.getAttribute('data-a');
    if (a === 'book') { openBook(t.getAttribute('data-g')); return; }
    if (a === 'close-modal') { closeModal(); return; }
    if (a === 'do-book') {
      var name = ($('#bk-name') || {}).value || '', phone = ($('#bk-phone') || {}).value || '', child = ($('#bk-child') || {}).value || '';
      if (!String(name).trim() || !String(phone).trim()) { toast(window.t('required')); return; }
      var r = S.addBooking({ groupId: t.getAttribute('data-g'), name: String(name).trim(), phone: String(phone).trim(), child: String(child).trim() });
      closeModal();
      toast(r.ok ? window.t('book_ok') : window.t('book_dupe'));
      render();
      return;
    }
    if (a === 'unbook') { S.delBooking(t.getAttribute('data-id')); render(); toast(window.t('saved')); return; }
    if (a === 'save-set') {
      S.data.settings.name = ($('#set-name') || {}).value || '';
      S.data.settings.phone = S.phoneLatin(($('#set-phone') || {}).value || '');
      S.save(); paintBrand(); toast(window.t('saved')); return;
    }
    if (a === 'reset') { S.reset(); toast(window.t('reset_ok')); setTimeout(function () { location.reload(); }, 600); return; }
    if (a === 'export') {
      var blob = new Blob([JSON.stringify(S.data, null, 2)], { type: 'application/json' });
      var a2 = document.createElement('a');
      a2.href = URL.createObjectURL(blob); a2.download = 'center-' + (C.slug || 'data') + '.json';
      document.body.appendChild(a2); a2.click(); a2.remove(); return;
    }
  });

  document.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'q') { UI.q = e.target.value; var v = $('#view'); if (v) { v.innerHTML = viewGroups(); var q = $('#q'); if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); } } }
  });

  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('#langBtn') : null;
    if (!b) return;
    try { localStorage.setItem('center.lang', window.langNow() === 'en' ? 'ar' : 'en'); } catch (err) { }
    render();
  }, true);

  render();
  window.ND_RENDER = render;
})();
