/* سنتر برو — واجهة الإضافات: كشف حساب ولي الأمر + الجدول الأسبوعي.
   بيتحمّل بعد center-ext.js، وبيمد المحرّك بنقطتين: appRowAction و appSheets. */
(function () {
  if (!window.CENTER_EXT) return;
  var X = window.CENTER_EXT;

  /* زر في صف الطالب */
  window.appRowAction = function (m, r) {
    if (!m || m.k !== 'students' || !r || !r.id) return null;
    return {
      label: 'كشف حساب',
      title: 'كشف حساب ولي الأمر',
      run: function () {
        var link = X.stmtLink(r.id, (typeof monthOf === 'function' ? monthOf(todayISO()) : ''));
        if (!link) { if (typeof toast === 'function') toast('مش قادر أبني الكشف', true); return; }
        window.open(link, '_blank');
        if (typeof logAct === 'function') logAct('كشف حساب ولي أمر', String(r.name || ''));
      }
    };
  };

  /* شاشات إضافية في «المزيد» */
  window.appSheets = {
    schedule: {
      label: 'الجدول الأسبوعي والقاعات',
      html: function () {
        var grid = X.grid(), conf = X.conflicts();
        var h = '<div class="note mb8">الجدول من بيانات المجموعات: القاعة + أيام الحصص + الوقت. التعارض بيتحسب لوحده.</div>';
        if (conf.length) {
          h += '<div class="card mb8" style="border-color:#fecaca"><div class="sec-head" style="margin:0 0 6px"><h2 style="font-size:14px">تعارضات (' + (typeof arNum === 'function' ? arNum(conf.length) : conf.length) + ')</h2></div>' +
            conf.map(function (c) { return '<div class="hintline bad" style="margin:4px 0">' + (typeof esc === 'function' ? esc(c.txt) : c.txt) + '</div>'; }).join('') + '</div>';
        }
        var any = false;
        h += X.DAYS.map(function (name, d) {
          var halls = grid[d] || {};
          var keys = Object.keys(halls);
          if (!keys.length) return '';
          any = true;
          return '<div class="sec"><div class="sec-head"><h2>' + name + '</h2></div><div class="card tight">' +
            keys.map(function (hall) {
              return halls[hall].map(function (g) {
                return '<div class="list-row"><span class="mico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h18M6 9v11M18 9v11M6 14h12"/></svg></span>' +
                  '<div class="l-main"><div class="l-title">' + g.group + '</div><div class="l-sub">' + hall + ' · ' + g.fromTxt + ' — ' + g.toTxt + ' · ' + (typeof arNum === 'function' ? arNum(g.students) : g.students) + ' طالب</div></div></div>';
              }).join('');
            }).join('') + '</div></div>';
        }).join('');
        if (!any) h += '<div class="empty">مفيش مجموعات مربوطة بأيام وقاعات لسه</div>';
        return h;
      }
    }
  };

  window.appMoreButtons = function () {
    return '<div class="btn-row mt8"><button class="btn block" data-a="app-sheet" data-sheet="schedule" type="button">الجدول الأسبوعي والقاعات</button></div>';
  };
})();
