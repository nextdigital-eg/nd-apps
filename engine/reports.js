/* ============================================================
   reports.js — تقارير ذكية + رسوم Canvas + ملخص شهري A4
   ------------------------------------------------------------
   فترة واحدة (يوم/أسبوع/شهر) بتطلع: إيراد · مصروف · صافي،
   أعلى 5 عملاء، أعلى 5 خدمات، ورسم أعمدة بسيط بالـCanvas (بدون مكتبات).
   كل حاجة من البيانات المحلية على الجهاز.
   ============================================================ */

/* ---------- المصروفات ---------- */
function expensesAll() {
  if (!Array.isArray(DB.expenses)) DB.expenses = [];
  return DB.expenses;
}
function expenseAdd(label, amount, date, branch) {
  expensesAll().push({ id: uid('ex'), label: String(label || ''), amount: num(amount),
    date: String(date || todayISO()).slice(0, 10), branch: String(branch || '') });
  save();
}
function expenseDel(id) {
  DB.expenses = expensesAll().filter(function (x) { return x.id !== id; });
  save();
}

/* ---------- فترة التقرير ---------- */
function periodRange(kind) {
  var t = todayISO();
  if (kind === 'day') return { start: t, end: t, label: 'النهاردة', short: 'اليوم' };
  if (kind === 'week') return { start: shiftISO(t, -6), end: t, label: 'آخر 7 أيام', short: 'الأسبوع' };
  var m = UI.month || monthOf(t);
  var p = String(m).split('-'), y = Number(p[0]), mo = Number(p[1]);
  var last = new Date(y, mo, 0).getDate();
  return { start: m + '-01', end: m + '-' + (last < 10 ? '0' + last : last), label: monthLabel(m), short: 'الشهر', month: m };
}
function inRangeOf(rng) {
  return function (d) {
    var x = String(d || '').slice(0, 10);
    return x >= rng.start && x <= rng.end;
  };
}
function reportStats(kind) {
  var rng = periodRange(kind), ok = inRangeOf(rng);
  var sales = DB.sales.filter(function (s) {
    if (!ok(s.date)) return false;
    if (typeof branchMatch === 'function' && branchesOn()) { var rr0 = rec(s.recId); if (!branchMatch(rr0)) return false; }
    return true;
  });
  var pays = DB.payments.filter(function (p) { return ok(p.date); });
  var expsAll = expensesAll().filter(function (x) { return ok(x.date); });
  var branchFilter = (typeof branchesOn === 'function' && branchesOn()) ? (UI.branch || 'all') : 'all';
  var exps, expUnalloc = 0;
  if (branchFilter && branchFilter !== 'all') {
    exps = expsAll.filter(function (x) { return String(x.branch || '') === String(branchFilter); });
    expUnalloc = Math.round(sum(expsAll.filter(function (x) { return !x.branch; }), function (x) { return x.amount; }));
  } else {
    exps = expsAll;
  }
  /* الإيراد = المبيعات بس (استحقاق). التحصيل رقم منفصل بيتعرض لوحده،
     والصافي = مبيعات + تحصيل − مصروف. الدفعة اللي بتسدّد بيع آجل مسجّل
     مش بتتضاف تاني في الصافي (مفيش ازدواج). */
  var revenue = Math.round(sum(sales, function (s) { return s.total; }));
  var cost = Math.round(sum(sales, function (s) { return num(s.cost) * num(s.qty || 1); }));
  var exp = Math.round(sum(exps, function (x) { return x.amount; }));
  var settled = Math.round(sum(pays.filter(function (x) {
    if (x.saleId) return true;
    return !!DB.sales.filter(function (sl) { return sl.recId === x.recId && sl.pay === 'credit'; })[0];
  }), function (x) { return x.amount; }));
  var collected = Math.round(sum(pays, function (p) { return p.amount; }) * 100) / 100;
  var collectedFree = Math.max(0, Math.round((collected - settled) * 100) / 100);
  var net = Math.round(revenue + collectedFree - cost - exp);

  /* أعلى 5 عملاء: من المبيعات (اسم السجل) ومن الدفعات */
  var byCust = {};
  sales.forEach(function (s) {
    var k = s.recName || '—';
    byCust[k] = (byCust[k] || 0) + num(s.total);
  });
  var topCust = Object.keys(byCust).map(function (k) { return { name: k, v: byCust[k] }; })
    .sort(function (a, b) { return b.v - a.v; }).slice(0, 5);

  /* أعلى 5 خدمات: من بنود الفواتير لو موجودة، وإلا أسماء المبيعات */
  var bySvc = {};
  var recMod = modOf((D().record || {}).key);
  var itemsF = recMod ? (recMod.fields || []).filter(function (f) { return f.type === 'items'; })[0] : null;
  sales.forEach(function (s) {
    var r = rec(s.recId);
    var lines = itemsF ? itemLines(r, itemsF.k) : [];
    if (lines.length) {
      lines.forEach(function (it) {
        var k = String(it.name || '').trim() || '—';
        bySvc[k] = (bySvc[k] || 0) + num(it.qty != null ? it.qty : 1) * num(it.price);
      });
    } else {
      var k2 = s.recName || '—';
      bySvc[k2] = (bySvc[k2] || 0) + num(s.qty || 1);
    }
  });
  var topSvc = Object.keys(bySvc).map(function (k) { return { name: k, v: bySvc[k] }; })
    .sort(function (a, b) { return b.v - a.v; }).slice(0, 5);

  /* سلسلة الرسم: 7 أيام للأسبوع/اليوم، وأيام الشهر للشهر */
  var series = [];
  if (kind === 'month') {
    var days = Number(rng.end.slice(8, 10));
    for (var d = 1; d <= days; d++) {
      var iso = rng.month + '-' + (d < 10 ? '0' + d : d);
      var v = sum(sales.filter(function (s) { return String(s.date).slice(0, 10) === iso; }), function (s) { return s.total; });
      series.push({ label: arNum(d), value: Math.round(v * 100) / 100 });
    }
  } else {
    for (var i = 6; i >= 0; i--) {
      var dd = shiftISO(todayISO(), -i);
      var v2 = sum(sales.filter(function (s) { return String(s.date).slice(0, 10) === dd; }), function (s) { return s.total; });
      var dt = new Date(dd + 'T12:00:00');
      series.push({ label: DAYS[dt.getDay()].slice(0, 3), value: Math.round(v2 * 100) / 100 });
    }
  }
  return { rng: rng, revenue: revenue, cost: cost, exp: exp, expUnalloc: expUnalloc, net: net, collected: collected,
    count: sales.length, settled: settled, collectedFree: collectedFree, topCust: topCust, topSvc: topSvc, series: series,
    debt: debtTotal(), expList: exps };
}

/* ---------- رسم الأعمدة (Canvas) ---------- */
function drawBars(cv, series) {
  if (!cv || !cv.getContext) return;
  var w = cv.clientWidth || 320, h = cv.clientHeight || 140;
  var dpr = (typeof window !== 'undefined' && window.devicePixelRatio) || 1;
  cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
  var cx = cv.getContext('2d');
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  cx.clearRect(0, 0, w, h);
  var cs = getComputedStyle(document.documentElement);
  var brand = (cs.getPropertyValue('--brand') || '#0f766e').trim();
  var line = (cs.getPropertyValue('--line') || '#e2e8ee').trim();
  var muted = (cs.getPropertyValue('--muted') || '#5b6b7c').trim();
  var max = 0;
  series.forEach(function (x) { if (x.value > max) max = x.value; });
  if (max <= 0) max = 1;
  var pad = 6, gap = 3;
  var bw = Math.max(3, (w - pad * 2 - gap * (series.length - 1)) / series.length);
  /* خط الأساس */
  cx.strokeStyle = line; cx.lineWidth = 1;
  cx.beginPath(); cx.moveTo(0, h - 14.5); cx.lineTo(w, h - 14.5); cx.stroke();
  cx.strokeStyle = line; cx.setLineDash([3, 3]);
  cx.beginPath(); cx.moveTo(0, 12.5); cx.lineTo(w, 12.5); cx.stroke();
  cx.setLineDash([]);
  cx.fillStyle = muted; cx.font = '10px system-ui,sans-serif'; cx.textAlign = 'left';
  cx.fillText(arDigits(pnum(max)), 2, 9);   /* محور الرسم على الشاشة: أرقام عربية */
  series.forEach(function (x, i) {
    var bh = Math.max(2, Math.round((x.value / max) * (h - 26)));
    var bx = pad + i * (bw + gap);
    cx.fillStyle = x.value > 0 ? brand : line;
    var r = Math.min(4, bw / 2);
    var by = h - 14 - bh;
    cx.beginPath();
    cx.moveTo(bx, h - 14);
    cx.lineTo(bx, by + r);
    cx.quadraticCurveTo(bx, by, bx + r, by);
    cx.lineTo(bx + bw - r, by);
    cx.quadraticCurveTo(bx + bw, by, bx + bw, by + r);
    cx.lineTo(bx + bw, h - 14);
    cx.closePath();
    cx.fill();
    var showLbl = series.length <= 12 || i === 0 || (i + 1) % 5 === 0;
    if (showLbl) {
      cx.fillStyle = muted; cx.font = '10px system-ui,sans-serif'; cx.textAlign = 'center';
      cx.fillText(x.label, bx + bw / 2, h - 3);
    }
  });
}

/* ---------- شاشة التقارير ---------- */
function viewReportsSmart() {
  var kind = UI.rKind || 'month';
  var s = reportStats(kind);
  var h = '<div class="sec"><div class="sec-head"><h2>التقارير</h2><span class="hint">' + esc(s.rng.label) + '</span></div>' +
    '<div class="chips">' +
      [['day', 'النهاردة'], ['week', 'الأسبوع'], ['month', 'الشهر']].map(function (p) {
        return '<button class="chip' + (kind === p[0] ? ' on' : '') + '" data-a="rep-kind" data-k="' + p[0] + '" type="button">' + p[1] + '</button>';
      }).join('') + '</div>' +
    (kind === 'month' ? '<div class="btn-row mt8"><button class="btn sm" data-a="month-prev" type="button">الشهر السابق</button><button class="btn sm" data-a="month-next" type="button">الشهر التالي</button></div>' : '') +
    '</div>';

  h += '<div class="stat-grid">' +
    '<div class="stat"><div class="k">مبيعات</div><div class="v mono">' + fmtNum(s.revenue) + ' جنيه</div></div>' +
    '<div class="stat"><div class="k">تحصيل</div><div class="v mono">' + fmtNum(s.collected) + ' جنيه</div></div>' +
    '<div class="stat"><div class="k">مصروف (تكلفة + مصروفات)</div><div class="v mono">' + fmtNum(s.cost + s.exp) + ' جنيه</div></div>' +
    '<div class="stat"><div class="k">صافي</div><div class="v mono">' + fmtNum(s.net) + ' جنيه</div></div>' +
    '<div class="stat"><div class="k">عدد العمليات</div><div class="v mono">' + fmtNum(s.count) + '</div></div>' +
    '</div>';
  h += '<div class="hintline mt8">الصافي = مبيعات + تحصيل − مصروف.' +
    (s.settled ? ' فيه ' + fmtNum(s.settled) + ' جنيه من التحصيل تسديد لمبيعات آجلة مسجّلة — اتحسبت مرة واحدة ومش بتتضاف تاني في الصافي.' : '') +
    '</div>';

  if (s.expUnalloc) {
    h += '<div class="hintline mt8">مصاريف عامة غير موزعة على فرع: ' + fmtNum(s.expUnalloc) + ' جنيه — بتتحسب في «كل الفروع» بس.</div>';
  }
  h += '<div class="sec"><div class="sec-head"><h2>حركة ' + esc(s.rng.short) + '</h2></div><div class="card"><canvas id="rep-chart" class="rep-chart" height="140"></canvas></div></div>';

  if (s.topCust.length) {
    h += '<div class="sec"><div class="sec-head"><h2>أعلى 5 ' + ((D().record && D().record.label) ? String(D().record.label).replace(/^ال/, '') : 'عملاء') + '</h2></div><div class="card tight">' +
      s.topCust.map(function (x) {
        return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(x.name) + '</div></div><span class="mono">' + fmtNum(x.v) + ' جنيه</span></div>';
      }).join('') + '</div></div>';
  }
  if (s.topSvc.length) {
    h += '<div class="sec"><div class="sec-head"><h2>أعلى 5 خدمات</h2></div><div class="card tight">' +
      s.topSvc.map(function (x) {
        return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(x.name) + '</div></div><span class="mono">' + fmtNum(x.v) + '</span></div>';
      }).join('') + '</div></div>';
  }

  /* إنتاجية الفنيين — تظهر بس في التطبيقات اللي عندها «أوامر شغل» عليها مهندس مسؤول */
  if (typeof mrecs === 'function') {
    var _rng = periodRange(kind), _ok = inRangeOf(_rng), _tech = {}, _hasEng = false;
    mrecs('jobs').forEach(function (j) {
      if (!_ok(j.dateIn || j.date)) return;
      var nm = String(j.engineer || '').trim();
      if (!nm) return;
      _hasEng = true;
      var t = _tech[nm] || (_tech[nm] = { n: 0, done: 0, v: 0 });
      t.n++; if (j.status === 'delivered') t.done++;
      t.v += num(j.total || j.price || 0);
    });
    var _rows = Object.keys(_tech).map(function (nm) {
      return { name: nm, n: _tech[nm].n, done: _tech[nm].done, v: Math.round(_tech[nm].v) };
    }).sort(function (a, b) { return b.v - a.v; });
    if (_hasEng && _rows.length) {
      h += '<div class="sec"><div class="sec-head"><h2>إنتاجية الفنيين</h2><span class="hint">' + esc(_rng.label) + '</span></div><div class="card tight">' +
        _rows.map(function (x) {
          return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(x.name) + '</div>' +
            '<div class="l-sub">' + fmtNum(x.n) + ' أمر شغل · ' + fmtNum(x.done) + ' متسلّم</div></div>' +
            '<span class="mono">' + fmtNum(x.v) + ' جنيه</span></div>';
        }).join('') + '</div></div>';
    }
  }

  h += '<div class="sec"><div class="sec-head"><h2>مصروفات الفترة</h2><span class="hint">' + fmtNum(s.exp) + ' جنيه</span></div><div class="card">' +
    (s.expList.length
      ? '<div class="card tight mb8">' + s.expList.map(function (x) {
          return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(x.label || 'مصروف') + '</div><div class="l-sub">' + esc(fullDate(x.date)) + '</div></div>' +
            '<span class="mono">' + fmtNum(x.amount) + '</span>' +
            '<button class="btn sm" data-a="exp-del" data-id="' + attr(x.id) + '" type="button">حذف</button></div>';
        }).join('') + '</div>'
      : '<div class="hintline">مفيش مصروفات مسجلة في الفترة دي.</div>') +
    '<div class="btn-row mt8"><button class="btn block" data-a="exp-add" type="button">+ سجّل مصروف</button></div></div></div>';

  h += '<div class="sec"><div class="btn-row"><button class="btn primary block" data-a="print-a4" type="button">ملخص ' + esc(s.rng.short) + ' A4</button></div>' +
    '<div class="btn-row mt8"><button class="btn soft block" data-a="export-xlsx" type="button">تصدير Excel</button>' +
    '<button class="btn soft block" data-a="export-csv" type="button">تصدير CSV</button></div></div>';

  /* الرسم بعد الرسم */
  setTimeout(function () {
    var cv = document.getElementById('rep-chart');
    if (cv) drawBars(cv, s.series);
  }, 30);
  return h;
}

/* ---------- الملخص الشهري A4 (أبيض دايماً) ---------- */
function reportA4HTML(kind) {
  var s = reportStats(kind || 'month'), st = DB.settings || {};
  var rows = s.series.filter(function (x) { return x.value > 0; }).slice(0, 31).map(function (x) {
    return '<tr><td>' + esc(x.label) + '</td><td class="n">' + pnum(x.value) + '</td></tr>';
  }).join('');
  return '<div class="inv-sheet a4" dir="rtl">' +
    '<div class="inv-shop">' + esc(st.name || D().name) + '</div>' +
    '<div class="inv-meta">' + esc(st.address || '') + (st.phone ? ' · ' + esc(st.phone) : '') + '</div>' +
    '<h3 style="margin:14px 0 8px">ملخص ' + esc(s.rng.label) + '</h3>' +
    '<table class="inv-tbl"><tbody>' +
      '<tr><td>الإيراد</td><td class="n">' + pmoney(s.revenue) + '</td></tr>' +
      '<tr><td>تكلفة البضاعة</td><td class="n">' + pmoney(s.cost) + '</td></tr>' +
      '<tr><td>مصروفات</td><td class="n">' + pmoney(s.exp) + '</td></tr>' +
      '<tr><td><b>الصافي</b></td><td class="n"><b>' + pmoney(s.net) + '</b></td></tr>' +
      '<tr><td>عدد العمليات</td><td class="n">' + pnum(s.count) + '</td></tr>' +
      '<tr><td>إجمالي المستحق على العملاء</td><td class="n">' + pmoney(s.debt) + '</td></tr>' +
    '</tbody></table>' +
    (rows ? '<h3 style="margin:14px 0 8px">التفصيل اليومي</h3><table class="inv-tbl"><thead><tr><th>اليوم</th><th class="n">إيراد</th></tr></thead><tbody>' + rows + '</tbody></table>' : '') +
    (s.topCust.length ? '<h3 style="margin:14px 0 8px">أعلى العملاء</h3><table class="inv-tbl"><tbody>' +
      s.topCust.map(function (x) { return '<tr><td>' + esc(x.name) + '</td><td class="n">' + pmoney(x.v) + '</td></tr>'; }).join('') + '</tbody></table>' : '') +
    '<div class="inv-foot">اتطبع ' + esc(pdate(todayISO())) + ' — ' + esc(appVersionLine()) + '</div></div>';
}

/* ---------- تصدير/طباعة أي قايمة مفلترة ---------- */
function listRowsOf(m, list) {
  var fs = mfields(m).filter(function (f) { return f.type !== 'items'; });
  var head = fs.map(function (f) { return f.label; });
  var rows = list.map(function (r) {
    return fs.map(function (f) {
      if (f.type === 'ref') return refLabel(f, r[f.k]) || '';
      if (f.type === 'status') { var s = statusOf(m, r); return s ? s.label : ''; }
      var v = r[f.k];
      if (v == null) return '';
      if (f.money) return num(v);
      if (f.type === 'date') return String(v).slice(0, 10);
      return String(v);
    });
  });
  return [head].concat(rows);
}
function exportListCSV(m, list) {
  if (typeof exAllowed === "function" && !exAllowed()) return exBlocked();
  var rows = listRowsOf(m, list || mrecs(m.k));
  return download('csv-' + D().slug + '-' + m.k + '-' + todayISO() + '.csv', csvText(rows), 'text/csv;charset=utf-8');
}
function printListHTML(m, list) {
  var rows = listRowsOf(m, list || mrecs(m.k));
  var st = DB.settings || {};
  return '<div class="inv-sheet a4" dir="rtl"><div class="inv-shop">' + esc(st.name || D().name) + '</div>' +
    '<div class="inv-meta">' + esc(m.label) + ' · ' + pnum(rows.length - 1) + '</div>' +
    '<table class="inv-tbl"><thead><tr>' + rows[0].map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
    rows.slice(1).map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') +
    '</tbody></table><div class="inv-foot">' + esc(pdate(todayISO())) + '</div></div>';
}

/* ---------- النسخة الاحتياطية: متى آخر مرة ---------- */
function backupInfo() {
  var at = (DB.meta || {}).lastBackup || '';
  if (!at) return { days: null, txt: 'لسه ماعملتش نسخة', need: true };
  var d = new Date(at);
  if (isNaN(d.getTime())) return { days: null, txt: '—', need: true };
  var days = Math.floor((Date.now() - d.getTime()) / 86400000);
  var txt = days <= 0 ? 'النهاردة ' + fmtTime(pad(d.getHours()) + ':' + pad(d.getMinutes()))
    : (days === 1 ? 'امبارح' : 'من ' + fmtNum(days) + ' يوم');
  return { days: days, txt: txt, need: days >= 7, at: at };
}

