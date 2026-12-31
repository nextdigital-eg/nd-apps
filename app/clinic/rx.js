/* الروشتة الرقمية — كلها على الجهاز، مفيش نت ومفيش سيرفر.
   - «قائمة الأدوية» (وحدة drugs): الدكتور بيبنيها مرة واحدة — اسم الدوا، الشكل، التركيز،
     الجرعة الافتراضية، عدد الأيام، تعليمات.
   - «الروشتات» (وحدة rx): روشتة مربوطة بالمريض، جواها سطور (lines) كل سطر دوا بجرعته ومدته
     وتعليماته، وبتتحفظ في ملف المريض مع باقي سجلاته.
   - طباعة على ورقة الروشتة + إرسال نص على واتساب لرقم المريض.
   كل التعديل في السطور بيحصل في شاشة واحدة (openSheet)، والحفظ في DB.data. */
(function () {
  var DR = 'drugs', RX = 'rx';

  function recs(k) { try { return (typeof mrecs === 'function') ? mrecs(k) : []; } catch (e) { return []; } }
  function drugList() { return recs(DR); }
  function rxList() { return recs(RX); }
  function rxOfPatient(pid) { return rxList().filter(function (r) { return r.patientId === pid; }); }
  function uid(p) { return p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function today() { return (typeof todayISO === 'function') ? todayISO() : new Date().toISOString().slice(0, 10); }
  function nz(v) { return String(v == null ? '' : v).trim(); }
  function patName(id) {
    var p = null;
    try { p = (typeof mrec === 'function') ? mrec('patients', id) : null; } catch (e) { }
    return p ? nz(p.name) : '';
  }
  function patPhone(id) {
    var p = null;
    try { p = (typeof mrec === 'function') ? mrec('patients', id) : null; } catch (e) { }
    return p ? String(p.phone || '').replace(/\D/g, '') : '';
  }
  function shopName() {
    try { return nz((DB.settings || {}).name || (typeof D === 'function' ? (D() || {}).name : '')); } catch (e) { return ''; }
  }
  function shopPhone() {
    try { return String((DB.settings || {}).phone || '').replace(/\D/g, ''); } catch (e) { return ''; }
  }

  /* ---------- نص الروشتة (نفس المصدر للطباعة وللواتساب) ---------- */
  function lineText(l, i) {
    var bits = [];
    if (nz(l.dose)) bits.push(nz(l.dose));
    if (nz(l.dur)) bits.push(nz(l.dur) + ' يوم');
    if (nz(l.note)) bits.push(nz(l.note));
    return (i + 1) + ') ' + nz(l.name) + (nz(l.form) ? ' — ' + nz(l.form) : '') +
      (nz(l.strength) ? ' ' + nz(l.strength) : '') + (bits.length ? ' · ' + bits.join(' · ') : '');
  }
  function rxText(r) {
    var out = [];
    out.push('روشتة ' + (shopName() || ''));
    if (r.date) out.push('التاريخ: ' + (typeof prettyDate === 'function' ? prettyDate(String(r.date).slice(0, 10)) : r.date));
    out.push('المريض: ' + (nz(r.patientName) || patName(r.patientId) || '—'));
    if (nz(r.dx)) out.push('التشخيص: ' + nz(r.dx));
    out.push('');
    (r.lines || []).forEach(function (l, i) { out.push(lineText(l, i)); });
    if (nz(r.notes)) { out.push(''); out.push('ملاحظات: ' + nz(r.notes)); }
    var ph = shopPhone();
    if (ph) { out.push(''); out.push('للاستفسار: ' + ph); }
    return out.join('\n');
  }

  /* ---------- الطباعة ---------- */
  function rxPrint(r) {
    var lines = (r.lines || []).map(function (l, i) {
      return '<tr style="border-bottom:1px solid #e5e7eb">' +
        '<td style="width:22px;color:#6b7280;vertical-align:top;padding:7px 2px">' + (i + 1) + '</td>' +
        '<td style="width:42%;vertical-align:top;padding:7px 4px"><b>' + esc(nz(l.name)) + '</b>' +
        (nz(l.form) || nz(l.strength) ? ' <span style="color:#6b7280;font-size:12px">' + esc(nz(l.form)) + (nz(l.strength) ? ' ' + esc(nz(l.strength)) : '') + '</span>' : '') +
        (nz(l.note) ? '<div style="font-size:11.5px;color:#6b7280">' + esc(nz(l.note)) + '</div>' : '') + '</td>' +
        '<td style="width:38%;vertical-align:top;padding:7px 4px">' + esc(nz(l.dose)) + '</td>' +
        '<td style="width:16%;vertical-align:top;padding:7px 4px;white-space:nowrap">' + (nz(l.dur) ? esc(nz(l.dur)) + ' يوم' : '') + '</td></tr>';
    }).join('');
    var html = '<div class="receipt" dir="rtl" style="font:14px/1.9 Tahoma,sans-serif">' +
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #0e7490;padding-bottom:8px;margin-bottom:10px">' +
      '<div><div style="font-size:18px;font-weight:800">' + esc(shopName() || 'عيادة') + '</div>' +
      (shopPhone() ? '<div style="font-size:11.5px;color:#6b7280" dir="ltr">' + esc(shopPhone()) + '</div>' : '') + '</div>' +
      '<div style="text-align:left;font-size:12px;color:#6b7280">روشتة طبية<div>' + esc(r.date ? String(r.date).slice(0, 10) : today()) + '</div></div></div>' +
      '<div style="margin-bottom:8px"><b>المريض:</b> ' + esc(nz(r.patientName) || patName(r.patientId) || '—') +
      (nz(r.dx) ? ' &nbsp;·&nbsp; <b>التشخيص:</b> ' + esc(nz(r.dx)) : '') + '</div>' +
      '<table style="width:100%;border-collapse:collapse;font-size:13px">' +
      '<thead><tr style="background:#f1f5f9"><th style="text-align:right;padding:6px 4px;font-size:11px">الدوا</th>' +
      '<th style="text-align:right;padding:6px 4px;font-size:11px">الجرعة</th>' +
      '<th style="text-align:right;padding:6px 4px;font-size:11px">المدة</th></tr></thead><tbody>' +
      lines + '</tbody></table>' +
      (nz(r.notes) ? '<div style="margin-top:10px;font-size:12px"><b>ملاحظات:</b> ' + esc(nz(r.notes)) + '</div>' : '') +
      '<div style="margin-top:26px;display:flex;justify-content:space-between;font-size:11.5px;color:#6b7280">' +
      '<div>توقيع الطبيب: ................................</div><div>' + esc(shopName() || '') + '</div></div></div>';
    if (typeof printHTML === 'function') printHTML(html);
  }

  /* ---------- واتساب ---------- */
  function rxWhatsApp(r) {
    var ph = patPhone(r.patientId);
    if (!ph) { if (typeof toast === 'function') toast('مفيش رقم موبايل للمريض — ضيفه في ملفه الأول', true); return; }
    var link = (typeof waLink === 'function') ? waLink(ph, rxText(r)) : '';
    if (!link) { if (typeof toast === 'function') toast('رقم المريض مش صالح', true); return; }
    window.open(link, '_blank');
    if (typeof toast === 'function') toast('اتفتح واتساب — ابعت الروشتة للمريض');
  }

  /* ---------- شاشة تحرير الروشتة ---------- */
  var EDIT = { lines: [], id: '', patientId: '', date: '', dx: '', notes: '' };

  function blankLine(d) {
    return {
      name: d ? nz(d.name) : '', form: d ? nz(d.form) : '', strength: d ? nz(d.strength) : '',
      dose: d ? nz(d.dose) : '', dur: d ? String(d.days || '') : '', note: d ? nz(d.note) : ''
    };
  }
  function lineRowHTML(l, i) {
    return '<div class="card tight" style="margin-bottom:8px" data-rx-line="' + i + '">' +
      '<div class="kv"><span class="k">الدوا</span><span class="v">' + (nz(l.name) ? esc(l.name) + (nz(l.form) ? ' · ' + esc(l.form) : '') : '—') + '</span></div>' +
      '<div class="btn-row mt8">' +
      '<input class="rx-dose" data-i="' + i + '" value="' + attr(nz(l.dose)) + '" placeholder="الجرعة (قرص كل 8 ساعات)" aria-label="الجرعة" style="flex:1;padding:9px;border:1px solid var(--line);border-radius:10px;font:inherit;font-size:12.5px">' +
      '<input class="rx-dur" data-i="' + i + '" value="' + attr(nz(l.dur)) + '" placeholder="أيام" inputmode="numeric" aria-label="عدد الأيام" style="width:74px;padding:9px;border:1px solid var(--line);border-radius:10px;font:inherit;font-size:12.5px">' +
      '<button class="btn sm" data-a="rx-del" data-i="' + i + '" type="button">شيل</button></div>' +
      '<input class="rx-note" data-i="' + i + '" value="' + attr(nz(l.note)) + '" placeholder="تعليمات (قبل الأكل، على الريق…)" aria-label="تعليمات" style="width:100%;box-sizing:border-box;margin-top:8px;padding:9px;border:1px solid var(--line);border-radius:10px;font:inherit;font-size:12.5px">' +
      '</div>';
  }
  function pickerHTML() {
    var ds = drugList();
    if (!ds.length) return '<div class="empty">مفيش أدوية في القائمة — ضيف دوا من «قائمة الأدوية».</div>';
    return '<div class="chips" style="display:flex;flex-wrap:wrap;gap:6px">' + ds.map(function (d, i) {
      return '<button class="btn sm" data-a="rx-pick" data-i="' + i + '" type="button">' + esc(nz(d.name)) + '</button>';
    }).join('') + '</div>';
  }
  function rxSheet() {
    var body = '<div class="field"><label for="rx-pat">المريض</label>' +
      '<select id="rx-pat">' + ['<option value="">— اختار —</option>'].concat(recs('patients').map(function (p) {
        return '<option value="' + attr(p.id) + '"' + (p.id === EDIT.patientId ? ' selected' : '') + '>' + esc(nz(p.name)) + '</option>';
      })).join('') + '</select></div>' +
      '<div class="field"><label for="rx-date">التاريخ</label><input id="rx-date" type="date" value="' + attr(EDIT.date || today()) + '"></div>' +
      '<div class="field"><label for="rx-dx">التشخيص (اختياري)</label><input id="rx-dx" value="' + attr(EDIT.dx) + '" placeholder="مثال: التهاب حلق"></div>' +
      '<div class="sec-head"><h2>الأدوية</h2><span class="hint">' + (EDIT.lines.length || 0) + '</span></div>' +
      '<div id="rx-lines">' + EDIT.lines.map(lineRowHTML).join('') + '</div>' +
      '<div class="sec-head"><h2>ضيف من قائمتك</h2></div>' + pickerHTML() +
      '<div class="btn-row mt8"><button class="btn block" data-a="rx-blank" type="button">+ سطر فاضي</button></div>' +
      '<div class="field mt12"><label for="rx-notes">ملاحظات في آخر الروشتة</label><input id="rx-notes" value="' + attr(EDIT.notes) + '"></div>' +
      '<div class="btn-row mt12"><button class="btn primary block" data-a="rx-save" type="button">حفظ الروشتة</button>' +
      '<button class="btn block" data-a="close-sheet" type="button">إغلاق</button></div>';
    if (typeof openSheet === 'function') openSheet((typeof sheetHead === 'function' ? sheetHead('روشتة') : '') + body, 'روشتة');
  }

  /* ---------- فتح / حفظ ---------- */
  function rxNew(patientId) {
    EDIT = { lines: [], id: '', patientId: patientId || '', date: today(), dx: '', notes: '' };
    rxSheet();
  }
  function rxEdit(id) {
    var r = rxList().filter(function (x) { return x.id === id; })[0];
    if (!r) return;
    EDIT = { lines: (r.lines || []).map(function (l) { return blankLine(l); }), id: r.id, patientId: r.patientId || '', date: r.date || today(), dx: nz(r.dx), notes: nz(r.notes) };
    rxSheet();
  }
  function syncInputs() {
    ['rx-pat', 'rx-date', 'rx-dx', 'rx-notes'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      if (id === 'rx-pat') EDIT.patientId = el.value;
      else if (id === 'rx-date') EDIT.date = el.value;
      else if (id === 'rx-dx') EDIT.dx = el.value;
      else EDIT.notes = el.value;
    });
    document.querySelectorAll('#rx-lines [data-rx-line]').forEach(function (row) {
      var i = Number(row.getAttribute('data-rx-line'));
      var l = EDIT.lines[i];
      if (!l) return;
      var d = row.querySelector('.rx-dose'), du = row.querySelector('.rx-dur'), nt = row.querySelector('.rx-note');
      if (d) l.dose = d.value;
      if (du) l.dur = du.value;
      if (nt) l.note = nt.value;
    });
  }
  function rxSave() {
    syncInputs();
    if (!EDIT.patientId) { toast('اختار المريض الأول', true); return; }
    var lines = EDIT.lines.filter(function (l) { return nz(l.name); });
    if (!lines.length) { toast('ضيف دوا واحد على الأقل', true); return; }
    var pname = patName(EDIT.patientId);
    var all = rxList();
    if (EDIT.id) {
      var r = all.filter(function (x) { return x.id === EDIT.id; })[0];
      if (r) {
        r.patientId = EDIT.patientId; r.patientName = pname; r.date = EDIT.date || today();
        r.dx = EDIT.dx; r.notes = EDIT.notes; r.lines = lines; r.at = new Date().toISOString();
      }
    } else {
      all.push({
        id: uid('rx'), title: 'روشتة ' + (pname || '') + ' · ' + (EDIT.date || today()),
        patientId: EDIT.patientId, patientName: pname, date: EDIT.date || today(),
        dx: EDIT.dx, notes: EDIT.notes, lines: lines, at: new Date().toISOString()
      });
    }
    try { save(); } catch (e) { }
    if (typeof closeSheet === 'function') closeSheet();
    if (typeof render === 'function') render();
    toast('اتحفظت في ملف المريض');
  }

  /* ---------- أزرار الشاشات ---------- */
  function onAction(a, id, el) {
    if (a === 'rx-new') { rxNew(id || ''); return true; }
    if (a === 'rx-edit') { rxEdit(id); return true; }
    if (a === 'rx-print') { var p = rxList().filter(function (x) { return x.id === id; })[0]; if (p) rxPrint(p); return true; }
    if (a === 'rx-wa') { var w = rxList().filter(function (x) { return x.id === id; })[0]; if (w) rxWhatsApp(w); return true; }
    if (a === 'rx-del') { syncInputs(); var i = Number(el.getAttribute('data-i')); EDIT.lines.splice(i, 1); rxSheet(); return true; }
    if (a === 'rx-pick') { syncInputs(); var di = Number(el.getAttribute('data-i')); var d = drugList()[di]; if (d) EDIT.lines.push(blankLine(d)); rxSheet(); return true; }
    if (a === 'rx-blank') { syncInputs(); EDIT.lines.push(blankLine(null)); rxSheet(); return true; }
    if (a === 'rx-save') { rxSave(); return true; }
    if (a === 'rx-del-rx') {
      if (!confirm('تمسح الروشتة؟')) return true;
      var all = rxList(), j = -1;
      all.forEach(function (x, k) { if (x.id === id) j = k; });
      if (j >= 0) { all.splice(j, 1); try { save(); } catch (e) { } if (typeof render === 'function') render(); toast('اتمسحت'); }
      return true;
    }
    return false;
  }

  /* ---------- الصف في قائمة الروشتات ---------- */
  function rxRow(r) {
    var n = (r.lines || []).length;
    return '<div class="list-row"><div class="l-main" data-a="rx-edit" data-id="' + attr(r.id) + '">' +
      '<div class="l-title">' + esc(patName(r.patientId) || nz(r.patientName) || 'مريض') + '</div>' +
      '<div class="l-sub">' + esc(typeof prettyDate === 'function' ? prettyDate(String(r.date || '').slice(0, 10)) : (r.date || '')) + ' · ' + arNum(n) + ' دوا' + (nz(r.dx) ? ' · ' + esc(nz(r.dx)) : '') + '</div></div>' +
      '<button class="btn sm" data-a="rx-print" data-id="' + attr(r.id) + '" type="button">طباعة</button>' +
      '<button class="btn sm" data-a="rx-wa" data-id="' + attr(r.id) + '" type="button">واتساب</button></div>';
  }

  /* ---------- ربط بالمحرك ---------- */
  function hook() {
    if (window.__rxHooked) return;
    window.__rxHooked = true;
    /* ١) أي زر data-a بيبدأ بـrx- بيتنفذ هنا قبل المحرك */
    document.addEventListener('click', function (e) {
      var el = e.target && e.target.closest ? e.target.closest('[data-a]') : null;
      if (!el) return;
      var a = el.getAttribute('data-a') || '';
      if (a.indexOf('rx-') !== 0) return;
      if (onAction(a, el.getAttribute('data-id') || '', el)) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    /* ٢) ملف المريض: قسم «الروشتات» + زرار روشتة جديدة جوه ملفه */
    var _vmr = window.viewModRec;
    if (typeof _vmr === 'function') {
      window.viewModRec = function (m, id) {
        var html = _vmr.apply(this, arguments);
        try {
          if (m && m.k === 'patients') {
            /* المحرّك أصلًا بيعرض سجلات المريض المرتبطة (ومنها الروشتات) — فبنضيف الزرار بس،
               وبنحطه جنب قسم الروشتات نفسه، مش آخر الصفحة بعد المبيعات */
            var btn = '<div class="btn-row mb8"><button class="btn primary block" data-a="rx-new" data-id="' + attr(id) + '" type="button">+ روشتة جديدة للمريض ده</button></div>';
            var anchor = '<div class="sec-head"><h2>الروشتات</h2>';
            var at = html.indexOf(anchor);
            if (at >= 0) html = html.slice(0, at) + btn + html.slice(at);
            else html += btn;
          }
        } catch (e) { }
        return html;
      };
    }
    /* ٣) شاشة وحدة الروشتات: زرار روشتة جديدة فوق القائمة */
    var _render = window.render;
    if (typeof _render === 'function') {
      window.render = function () {
        var out = _render.apply(this, arguments);
        try {
          if (typeof UI !== 'undefined' && UI.tab === 'mod:rx' && !UI.rec) {
            var v = document.getElementById('view');
            if (v) {
              var head = '<div class="sec"><div class="sec-head"><h2>الروشتات</h2><span class="hint">' + arNum(rxList().length) + '</span></div>' +
                '<div class="btn-row mb8"><button class="btn primary block" data-a="rx-new" type="button">+ روشتة جديدة</button></div>' +
                '<div class="card tight">' + (rxList().length ? rxList().slice().reverse().map(rxRow).join('') : '<div class="empty">لسه مفيش روشتات — اضغط «+ روشتة جديدة»</div>') + '</div></div>';
              v.innerHTML = head;
            }
          }
        } catch (e) { }
        return out;
      };
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(hook, 300); });
  else setTimeout(hook, 300);

  window.rxNew = rxNew; window.rxEdit = rxEdit; window.rxPrint = rxPrint; window.rxWhatsApp = rxWhatsApp;
})();
