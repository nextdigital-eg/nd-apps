/* ============================================================
   members.js — بوابة العضوية (كارت باركود + منع الدخول) والعمولات
   ------------------------------------------------------------
   ١) كارت باركود لكل عضو: الكود جوّاه هوية العضو بس (مش حالة الاشتراك)،
      والحالة بتتحسب من بيانات الجهاز — عشان يشتغل أوفلاين ١٠٠٪.
   ٢) المسح بالكاميرا (BarcodeDetector) أو بالكود القصير لو المتصفح مابيدعمش.
   ٣) البوابة بترفض الاشتراك المنتهي أو المجمّد، وبتسجّل الحضور لوحده.
   ٤) عمولات الفريق: نسبة لكل موظف على الخدمة + تسوية شهرية.
   ============================================================ */

/* ---------- اكتشاف الموديولات ---------- */
function memMemberMod() {
  var mods = MODS(), i;
  for (i = 0; i < mods.length; i++) if (mods[i].t === 'customer') return mods[i];
  var names = ['members', 'clients', 'customers', 'patients', 'students', 'subscribers'];
  for (i = 0; i < mods.length; i++) if (names.indexOf(mods[i].k) >= 0) return mods[i];
  return null;
}
function memStaffMod() {
  var mods = MODS(), i;
  for (i = 0; i < mods.length; i++) if (mods[i].t === 'staff') return mods[i];
  var names = ['staff', 'team', 'barbers', 'trainers', 'doctors', 'employees', 'teachers'];
  for (i = 0; i < mods.length; i++) if (names.indexOf(mods[i].k) >= 0) return mods[i];
  return null;
}
function refsTo(mod, targetKey) {
  return (mod.fields || []).filter(function (f) { return f.type === 'ref' && f.mod === targetKey; });
}
function dateFieldOf(mod, names) {
  return (mod.fields || []).filter(function (f) { return f.type === 'date' && names.indexOf(String(f.k).toLowerCase()) >= 0; })[0] || null;
}
/* موديول الاشتراكات: فيه ربط بالعضو + تاريخ انتهاء */
function memSubMod() {
  var mm = memMemberMod();
  if (!mm) return null;
  var mods = MODS();
  for (var i = 0; i < mods.length; i++) {
    if (mods[i].k === mm.k) continue;
    if (!refsTo(mods[i], mm.k).length) continue;
    if (!dateFieldOf(mods[i], ['end', 'enddate', 'to', 'until', 'expiry', 'expire'])) continue;
    return mods[i];
  }
  return null;
}
function memOn() { return !!(memMemberMod() && memSubMod()); }
function memEndKey(sm) { var f = dateFieldOf(sm, ['end', 'enddate', 'to', 'until', 'expiry', 'expire']); return f ? f.k : ''; }
function memStartKey(sm) { var f = dateFieldOf(sm, ['start', 'from', 'begin']); return f ? f.k : ''; }

/* ---------- حالة العضو ---------- */
function memShort(m, r) {
  /* كود قصير ثابت من بيانات العضو — يتكتب بالإيد لو الكاميرا مش متاحة */
  var s = String(r.id || '') + String(r[m.title] || '') + String(r[m.sub] || '');
  var h1 = 5381, h2 = 52711;
  for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); h1 = ((h1 * 33) ^ c) >>> 0; h2 = ((h2 * 31) + c) >>> 0; }
  var A = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ', out = '';
  for (var j = 0; j < 4; j++) {
    var v = (j % 2 === 0) ? (h1 >>> (j * 5)) : (h2 >>> (j * 5));
    out += A.charAt((v + j * 7) % A.length);
  }
  return 'M-' + out;
}
function memSubsOf(id) {
  var sm = memSubMod();
  if (!sm) return [];
  var ref = refsTo(sm, memMemberMod().k)[0];
  if (!ref) return [];
  var ek = memEndKey(sm);
  return mrecs(sm.k).filter(function (r) { return r[ref.k] === id; })
    .sort(function (a, b) { return String(b[ek] || '').localeCompare(String(a[ek] || '')); });
}
function memFrozenOf(memberRec, sub) {
  var mods = [memberRec, sub];
  for (var i = 0; i < mods.length; i++) {
    var r = mods[i];
    if (!r) continue;
    if (r.frozen === true || r.frozen === '1' || r.frozen === 'true') return true;
    var keys = ['frozen', 'freeze', 'hold', 'majmad'];
    for (var j = 0; j < keys.length; j++) if (r[keys[j]] === true) return true;
    if (r.status === 'frozen' || r.status === 'hold' || r.status === 'paused') return true;
  }
  return false;
}
/* الحالة: allowed / expired / frozen / none */
function memStatus(memberId) {
  var mm = memMemberMod(), sm = memSubMod();
  if (!mm || !sm) return { state: 'none', label: 'مفيش إعداد اشتراكات' };
  var rec = mrec(mm.k, memberId);
  var subs = memSubsOf(memberId);
  var ek = memEndKey(sm);
  var best = subs[0] || null;
  var end = best ? String(best[ek] || '').slice(0, 10) : '';
  var daysLeft = end ? daysTo(end) : null;
  var frozen = memFrozenOf(rec, best);
  var name = (typeof mtitle === 'function') ? mtitle(mm, rec) : String(rec.name || '');
  if (frozen) return { state: 'frozen', label: 'الاشتراك مجمّد', name: name, end: end, daysLeft: daysLeft, sub: best, rec: rec };
  if (!best) return { state: 'none', label: 'مفيش اشتراك مسجل', name: name, end: '', daysLeft: null, sub: null, rec: rec };
  if (daysLeft !== null && daysLeft < 0) return { state: 'expired', label: 'الاشتراك منتهي', name: name, end: end, daysLeft: daysLeft, sub: best, rec: rec };
  return { state: 'allowed', label: 'الدخول مسموح', name: name, end: end, daysLeft: daysLeft, sub: best, rec: rec };
}
function memCardPayload(memberId) {
  var mm = memMemberMod();
  var rec = mrec(mm.k, memberId);
  return ['ND-MEM', String(D().slug || ''), String(memberId), memShort(mm, rec)].join('|');
}
function memParse(text) {
  var t = String(text || '').trim();
  if (!t) return null;
  var parts = t.split('|');
  if (parts[0] === 'ND-MEM' && parts.length >= 3) return { id: parts[2], code: parts[3] || '' };
  /* كود قصير مكتوب بالإيد */
  if (/^M-[A-Z0-9]{4}$/i.test(t)) {
    var mm = memMemberMod(), found = null;
    mrecs(mm.k).forEach(function (r) { if (memShort(mm, r).toUpperCase() === t.toUpperCase()) found = r; });
    return found ? { id: found.id, code: t } : { code: t, unknown: true };
  }
  return { id: '', code: t, unknown: true };
}

/* ---------- البوابة: مسح + قرار ---------- */
function gateLog() { if (!Array.isArray(DB.gate)) DB.gate = []; return DB.gate; }
function gateApply(text) {
  var p = memParse(text);
  if (!p) return { ok: false, state: 'none', msg: 'كود مش مفهوم' };
  if (!p.id || p.unknown) return { ok: false, state: 'unknown', msg: 'الكود ده مش لعضو عندنا' };
  var st2 = memStatus(p.id);
  var at = new Date().toISOString();
  gateLog().push({ at: at, id: p.id, name: st2.name, state: st2.state, code: p.code });
  if (gateLog().length > 400) DB.gate = gateLog().slice(-400);
  if (st2.state === 'allowed') {
    /* حضور تلقائي — مرة واحدة في اليوم */
    var mm = memMemberMod();
    if (!DB.att.some(function (a) { return a.recId === p.id && a.date === todayISO(); })) {
      DB.att.push({ recId: p.id, date: todayISO(), s: 'present', via: 'qr' });
    }
    if (typeof logAct === 'function') logAct('دخول بكارت باركود', st2.name);
    save({ quiet: true });
    return { ok: true, state: 'allowed', msg: 'الدخول مسموح', name: st2.name, end: st2.end, daysLeft: st2.daysLeft };
  }
  save({ quiet: true });
  var why = st2.state === 'expired'
    ? 'الاشتراك منتهي من ' + arNum(Math.abs(st2.daysLeft || 0)) + ' يوم — جدّد قبل الدخول'
    : st2.state === 'frozen' ? 'الاشتراك مجمّد — راجع الإدارة'
      : st2.state === 'none' ? 'مفيش اشتراك مسجل للعضو ده' : 'مش قادر أتحقق';
  return { ok: false, state: st2.state, msg: why, name: st2.name, end: st2.end, daysLeft: st2.daysLeft };
}
function gateVerdictHTML(res) {
  var cls = res.ok ? 'good' : 'bad';
  var head = res.ok ? 'مسموح' : 'مرفوض';
  return '<div class="gate-verdict ' + cls + '"><div class="gv-head">' + esc(head) + '</div>' +
    '<div class="gv-name">' + esc(res.name || '—') + '</div>' +
    '<div class="gv-msg">' + esc(res.msg || '') + '</div>' +
    (res.end ? '<div class="gv-sub">ينتهي ' + esc(prettyDate(res.end)) + '</div>' : '') + '</div>';
}
function gateSheet() {
  if (!memOn()) {
    openSheet(sheetHead('بوابة العضوية') + '<div class="note">البوابة بتشتغل في التطبيقات اللي فيها أعضاء واشتراكات بتاريخ انتهاء.</div>', 'بوابة العضوية');
    return;
  }
  var supported = (typeof window !== 'undefined') && ('BarcodeDetector' in window);
  openSheet(sheetHead('بوابة العضوية') +
    '<div class="note mb8">صوّب كارت العضو في الكاميرا. الكارت بيشتغل من غير إنترنت، والقرار بيتاخد من بيانات الجهاز.</div>' +
    '<div id="gate-box" class="scan-box">' + (supported ? '<div class="hintline">بنشغّل الكاميرا…</div>' : '<div class="hintline">المتصفح ده مابيدعمش المسح بالكاميرا — اكتب الكود القصير اللي تحت الكارت.</div>') + '</div>' +
    '<div id="gate-out" role="status" aria-live="polite"></div>' +
    '<div class="field mt12"><label for="gate-code">الكود القصير</label><div class="two">' +
    '<input id="gate-code" dir="ltr" placeholder="M-XXXX" autocomplete="off">' +
    '<button class="btn soft" data-a="gate-code" type="button">افتح</button></div></div>' +
    '<div class="btn-row mt12"><button class="btn block" data-a="gate-cards" type="button">كروت الأعضاء (طباعة باركود)</button>' +
    '<button class="btn soft block" data-a="close-sheet" type="button">إغلاق</button></div>', 'بوابة العضوية');
  if (!supported) return;
  var box = document.getElementById('gate-box'), out = document.getElementById('gate-out');
  navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }).then(function (stream) {
    if (!box) { stream.getTracks().forEach(function (t) { t.stop(); }); return; }
    var v = document.createElement('video');
    v.setAttribute('playsinline', ''); v.muted = true; v.srcObject = stream; v.style.width = '100%'; v.style.borderRadius = '12px';
    box.innerHTML = ''; box.appendChild(v); v.play();
    var det = new window.BarcodeDetector({ formats: ['qr_code'] });
    var done = false;
    function stop() { done = true; stream.getTracks().forEach(function (t) { t.stop(); }); }
    function tick() {
      if (done) return;
      det.detect(v).then(function (codes) {
        if (codes && codes.length && codes[0].rawValue) {
          var txt = String(codes[0].rawValue);
          if (txt.indexOf('ND-MEM') === 0 || /^M-[A-Z0-9]{4}$/i.test(txt)) {
            stop();
            var res = gateApply(txt);
            if (out) out.innerHTML = gateVerdictHTML(res);
            if (res.ok) { toast('اتسجل حضور ' + res.name); setTimeout(function () { closeSheet(); render(); }, 900); }
            else setTimeout(function () { if (box) box.innerHTML = '<div class="hintline">امسح كارت تاني…</div>'; startAgain(); }, 1600);
            return;
          }
        }
        setTimeout(tick, 320);
      }).catch(function () { setTimeout(tick, 500); });
    }
    function startAgain() { done = false; tick(); }
    tick();
  }).catch(function () {
    if (box) box.innerHTML = '<div class="hintline bad">مش قادر أشغّل الكاميرا — اكتب الكود القصير.</div>';
  });
}
function gateCodeSubmit() {
  var el = document.getElementById('gate-code');
  var out = document.getElementById('gate-out');
  var res = gateApply((el || {}).value || '');
  if (out) out.innerHTML = gateVerdictHTML(res);
  if (res.ok) { toast('اتسجل حضور ' + res.name); setTimeout(function () { closeSheet(); render(); }, 800); }
}

/* ---------- كروت الأعضاء ---------- */
function memCardsSheet() {
  var mm = memMemberMod(), list = mrecs(mm.k);
  openSheet(sheetHead('كروت الأعضاء') +
    '<div class="note mb8">كارت لكل عضو فيه باركود + الكود القصير. اطبعه أو ابعته، والمسح بيشتغل أوفلاين.</div>' +
    '<div class="btn-row mb8"><button class="btn primary block" data-a="gate-print" type="button">طباعة كل الكروت</button></div>' +
    '<div class="card tight">' + (list.length ? list.map(function (r) {
      var st2 = memStatus(r.id);
      return '<div class="list-row" data-a="gate-card" data-id="' + attr(r.id) + '"><span class="mico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h6v6H4zM14 5h6v6h-6zM4 13h6v6H4zM14 13h6v6h-6z"/></svg></span>' +
        '<div class="l-main"><div class="l-title">' + esc(st2.name) + '</div><div class="l-sub">' + esc(memShort(mm, r)) + ' · ' + esc(st2.label) + '</div></div>' +
        '<span class="st ' + (st2.state === 'allowed' ? 'done' : 'noshow') + '">' + esc(st2.state === 'allowed' ? 'ساري' : st2.state === 'expired' ? 'منتهي' : st2.state === 'frozen' ? 'مجمّد' : 'بدون') + '</span></div>';
    }).join('') : '<div class="empty">لسه مفيش أعضاء</div>') + '</div>', 'كروت الأعضاء');
}
function memCardHTML(r) {
  var mm = memMemberMod();
  var st2 = memStatus(r.id);
  return '<div class="mem-card">' +
    '<div class="mc-shop">' + esc(D().name) + '</div>' +
    '<div class="mc-name">' + esc(st2.name) + '</div>' +
    '<div class="mc-qr">' + qrSvg(memCardPayload(r.id), 5) + '</div>' +
    '<div class="mc-code">' + esc(memShort(mm, r)) + '</div>' +
    '<div class="mc-end">' + (st2.end ? 'ينتهي ' + esc(prettyDate(st2.end)) : 'بدون اشتراك') + '</div></div>';
}
function memCardsPrint(list) {
  var mm = memMemberMod();
  var rows = list && list.length ? list : mrecs(mm.k);
  var html = '<div class="print-doc mem-cards">' + rows.map(memCardHTML).join('') + '</div>';
  printHTML(html);
}
function memCardOne(id) {
  var mm = memMemberMod();
  var r = mrec(mm.k, id);
  openSheet(sheetHead('كارت ' + mtitle(mm, r)) + memCardHTML(r) +
    '<div class="btn-row mt12"><button class="btn primary block" data-a="gate-print-one" data-id="' + attr(id) + '" type="button">طباعة الكارت</button>' +
    '<button class="btn soft block" data-a="gate-verdict" data-id="' + attr(id) + '" type="button">اختبر البوابة على العضو ده</button>' +
    '<button class="btn block" data-a="freeze-open" data-id="' + attr(id) + '" type="button">' + (memFreezeInfo(id) ? 'فك التجميد' : 'تجميد الاشتراك') + '</button></div>', 'كارت عضو');
}


/* ---------- تجميد/تأجيل الاشتراك ---------- */
function memSubOf(memberId) { return memSubsOf(memberId)[0] || null; }
function memFreezeInfo(memberId) {
  var sub = memSubOf(memberId);
  if (!sub || !sub.frozen) return null;
  var at = String(sub.frozenAt || '').slice(0, 10);
  var days = at ? Math.max(0, -daysTo(at)) : 0;
  return { sub: sub, at: at, days: days, reason: sub.freezeReason || '', planned: num(sub.freezeDays) };
}
function memFreezeDo(memberId, days, reason) {
  var sub = memSubOf(memberId);
  var mm = memMemberMod();
  if (!sub) { toast('مفيش اشتراك مسجل للعضو ده', true); return false; }
  if (sub.frozen) { toast('الاشتراك مجمّد بالفعل', true); return false; }
  sub.frozen = true;
  sub.frozenAt = todayISO();
  sub.freezeDays = num(days) || 0;
  sub.freezeReason = String(reason || '');
  if (sub.status !== undefined) sub.status = 'frozen';
  if (typeof logAct === 'function') logAct('تجميد اشتراك ' + (typeof mtitle === 'function' ? mtitle(mm, mrec(mm.k, memberId)) : ''), arNum(sub.freezeDays) + ' يوم · ' + sub.freezeReason);
  save();
  return true;
}
/* فك التجميد: بيأجّل تاريخ الانتهاء بعدد أيام التجميد الفعلية */
function memUnfreezeDo(memberId) {
  var info = memFreezeInfo(memberId);
  var mm = memMemberMod();
  if (!info) { toast('الاشتراك مش مجمّد', true); return false; }
  var sm = memSubMod(), ek = memEndKey(sm);
  var extend = info.days;
  var sub = info.sub;
  if (ek && sub[ek] && extend > 0) sub[ek] = shiftISO(String(sub[ek]).slice(0, 10), extend);
  sub.frozen = false;
  delete sub.frozenAt; delete sub.freezeDays;
  if (sub.status !== undefined) sub.status = 'active';
  if (typeof logAct === 'function') logAct('فك تجميد اشتراك ' + (typeof mtitle === 'function' ? mtitle(mm, mrec(mm.k, memberId)) : ''), 'اتأجل ' + arNum(extend) + ' يوم');
  save();
  return extend;
}
function memFreezeSheet(memberId) {
  var mm = memMemberMod();
  var rec = mrec(mm.k, memberId);
  var st2 = memStatus(memberId);
  var info = memFreezeInfo(memberId);
  if (info) {
    openSheet(sheetHead('تجميد ' + st2.name) +
      '<div class="gate-verdict bad"><div class="gv-head">مجمّد</div><div class="gv-name">' + esc(st2.name) + '</div>' +
      '<div class="gv-msg">اتجمّد ' + esc(prettyDate(info.at)) + ' · ' + arNum(info.days) + ' يوم لحد النهاردة</div>' +
      (info.reason ? '<div class="gv-sub">السبب: ' + esc(info.reason) + '</div>' : '') + '</div>' +
      '<div class="note mt8">لو فكّيت التجميد، تاريخ الانتهاء بيتأجل بعدد أيام التجميد الفعلية (' + arNum(info.days) + ' يوم) — عشان العضو مايخسرش أيام دفع فيها.</div>' +
      '<div class="btn-row mt12"><button class="btn primary block" data-a="freeze-off" data-id="' + attr(memberId) + '" type="button">فك التجميد وتأجيل الانتهاء ' + arNum(info.days) + ' يوم</button>' +
      '<button class="btn soft block" data-a="close-sheet" type="button">إغلاق</button></div>', 'تجميد');
    return;
  }
  openSheet(sheetHead('تجميد ' + st2.name) +
    '<div class="note mb8">التجميد للسفر أو الإصابة. الأيام اللي بيتجمّد فيها بتتأجل في آخر الاشتراك، والعضو مايدخلش وهو مجمّد.</div>' +
    '<div class="kv"><span class="k">ينتهي حاليًا</span><span class="v mono">' + esc(st2.end ? prettyDate(st2.end) : '—') + '</span></div>' +
    '<div class="field mt8"><label for="fz-days">عدد الأيام</label><input id="fz-days" inputmode="numeric" value="7" dir="ltr"></div>' +
    '<div class="btn-row mb8">' +
    [7, 14, 30].map(function (n) { return '<button class="btn sm soft" data-a="freeze-quick" data-days="' + n + '" type="button">' + arNum(n) + ' يوم</button>'; }).join('') + '</div>' +
    '<div class="field"><label for="fz-why">السبب</label><select id="fz-why"><option>سفر</option><option>إصابة</option><option>ظروف خاصة</option></select></div>' +
    '<div class="btn-row mt12"><button class="btn primary block" data-a="freeze-do" data-id="' + attr(memberId) + '" type="button">جمّد الاشتراك</button>' +
    '<button class="btn soft block" data-a="close-sheet" type="button">إلغاء</button></div>', 'تجميد');
}
function memFreezeSubmit(memberId) {
  var d = document.getElementById('fz-days'), w = document.getElementById('fz-why');
  var days = num((d || {}).value);
  if (!(days > 0)) { toast('اكتب عدد أيام صحيح', true); return; }
  if (memFreezeDo(memberId, days, (w || {}).value || '')) {
    closeSheet(); toast('اتجمّد ' + arNum(days) + ' يوم'); render();
  }
}

/* ---------- العمولات ---------- */
var SETTLE_MONTH = '';
function commStaffMod() { return memStaffMod(); }
function commPercentOf(staffRec) {
  if (!staffRec) return 0;
  var keys = ['share', 'commission', 'percent', 'comm'];
  for (var i = 0; i < keys.length; i++) {
    var v = num(staffRec[keys[i]]);
    if (v > 0) return v;
  }
  var cfg = D().commission || {};
  return num(cfg.percent) || 0;
}
/* موديولات فيها خدمة + موظف: بترجع [{mod, staffField, moneyField}] */
function commSources() {
  var sm = commStaffMod(), out = [];
  if (!sm) return out;
  MODS().forEach(function (m) {
    var sf = (m.fields || []).filter(function (f) { return f.type === 'ref' && f.mod === sm.k; })[0];
    if (!sf) return;
    var mf = (m.fields || []).filter(function (f) { return f.money; })[0] || (m.fields || []).filter(function (f) { return f.k === 'price' || f.k === 'total'; })[0];
    if (!mf) return;
    out.push({ mod: m, staffField: sf.k, moneyField: mf.k });
  });
  return out;
}
function commOn() { return commSources().length > 0 && !!commStaffMod(); }
function commRows(month) {
  var sm = commStaffMod(), srcs = commSources(), byStaff = {};
  var mm = month || todayISO().slice(0, 7);
  srcs.forEach(function (src) {
    mrecs(src.mod.k).forEach(function (r) {
      var d = String(r[src.mod.date] || '').slice(0, 7) || mm;
      if (d !== mm) return;
      var sid = r[src.staffField];
      if (!sid) return;
      var amt = num(r[src.moneyField]);
      if (!amt) return;
      var srec = mrec(sm.k, sid);
      var pct = commPercentOf(srec);
      var e = byStaff[sid] || { id: sid, name: mtitle(sm, srec), pct: pct, count: 0, total: 0, comm: 0 };
      e.count++; e.total += amt; e.comm += amt * pct / 100;
      byStaff[sid] = e;
    });
  });
  return Object.keys(byStaff).map(function (k) { var e = byStaff[k]; e.total = Math.round(e.total); e.comm = Math.round(e.comm); return e; })
    .sort(function (a, b) { return b.comm - a.comm; });
}
function settleAll() { if (!Array.isArray(DB.settle)) DB.settle = []; return DB.settle; }
function settleOf(month) { return settleAll().filter(function (x) { return x.month === month; }); }
function settleSheet() {
  if (!commOn()) {
    openSheet(sheetHead('عمولات الفريق') + '<div class="note">العمولات بتحتاج موديول موظفين + خدمة مربوطة بموظف وسعر.</div>', 'عمولات الفريق');
    return;
  }
  var month = SETTLE_MONTH || todayISO().slice(0, 7);
  var rows = commRows(month), done = settleOf(month);
  var total = rows.reduce(function (s, r) { return s + r.comm; }, 0);
  openSheet(sheetHead('عمولات الفريق') +
    '<div class="field"><label for="settle-month">الشهر</label><input id="settle-month" type="month" value="' + attr(month) + '" data-a="settle-month"></div>' +
    '<div class="card"><div class="kv"><span class="k">إجمالي الخدمات</span><span class="v mono">' + money(rows.reduce(function (s, r) { return s + r.total; }, 0)) + '</span></div>' +
    '<div class="kv"><span class="k">إجمالي العمولات</span><span class="v mono">' + money(total) + '</span></div>' +
    '<div class="kv"><span class="k">حالة التسوية</span><span class="v">' + (done.length ? 'اتسوّت ' + arNum(done.length) + ' مرة' : 'لسه') + '</span></div></div>' +
    '<div class="card tight mt8">' + (rows.length ? rows.map(function (r) {
      var paid = done.filter(function (x) { return x.staffId === r.id; })[0];
      return '<div class="list-row"><span class="mico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + MOD_ICON.staff + '"/></svg></span>' +
        '<div class="l-main"><div class="l-title">' + esc(r.name) + '</div><div class="l-sub">' + arNum(r.count) + ' خدمة · ' + fmtNum(r.pct) + '٪ · ' + money(r.total) + '</div></div>' +
        '<span class="l-val">' + money(r.comm) + '</span></div>';
    }).join('') : '<div class="empty">مفيش خدمات الشهر ده</div>') + '</div>' +
    '<div class="btn-row mt12"><button class="btn primary block" data-a="settle-do" data-month="' + attr(month) + '" type="button">تسوية الشهر (' + money(total) + ')</button>' +
    '<button class="btn soft block" data-a="close-sheet" type="button">إغلاق</button></div>' +
    (done.length ? '<div class="hintline mt8">اتسوّت في ' + esc(done.map(function (x) { return prettyDate(String(x.at).slice(0, 10)); }).join(' · ')) + '</div>' : '') +
    '<div class="hintline">النسبة بتتاخد من حقل «نصيب» في ملف الموظف، ولو فاضي بتتاخد من إعداد التطبيق.</div>', 'عمولات الفريق');
}
function settleDo(month) {
  var rows = commRows(month);
  if (!rows.length) { toast('مفيش عمولات الشهر ده', true); return; }
  var already = settleOf(month);
  rows.forEach(function (r) {
    if (already.some(function (x) { return x.staffId === r.id; })) return;
    settleAll().push({ month: month, staffId: r.id, name: r.name, amount: r.comm, at: new Date().toISOString() });
  });
  if (typeof logAct === 'function') logAct('تسوية عمولات ' + month, String(rows.length) + ' موظف');
  save();
  closeSheet();
  toast('اتسوت عمولات ' + month);
  render();
}


/* ---------- ديمو: اشتراكات وعمولات تبان في العرض ----------
   بيشتغل في وضع الديمو بس — بيانات العميل الحقيقية مش بتتلمس. */
function memDemoFix() {
  if (typeof DEMO === 'undefined' || !DEMO) return;
  var mm = memMemberMod(), sm = memSubMod();
  if (mm && sm) {
    var ref = refsTo(sm, mm.k)[0], ek = memEndKey(sm), sk = memStartKey(sm);
    var members = mrecs(mm.k), subs = mrecs(sm.k);
    var plan = [-18, 5, 45, 120, -3];
    /* أسعار الخطط: عشان الاشتراك يبقى له قيمة والمستحق مايبقاش صفر */
    var planMod = MODS().filter(function (m) { return m.t === 'part' && /plan/i.test(m.k); })[0];
    var planPrices = planMod ? mrecs(planMod.k).map(function (x) { return num(x[planMod.price || 'price']); }).filter(function (n) { return n > 0; }) : [];
    /* اشتراكات الديمو القديمة (من غير ربط بعضو) بتتوزّع على الأعضاء بدل ما تتكرر */
    var free = ref ? subs.filter(function (x) { return !x[ref.k]; }) : [];
    members.forEach(function (r, i) {
      var mine = ref ? subs.filter(function (x) { return x[ref.k] === r.id; }) : [];
      var row = mine[0];
      if (!row) {
        row = free.length ? free.shift() : null;
        if (row) { if (ref) row[ref.k] = r.id; }
      }
      if (!row) {
        row = { id: 'demo-sub-' + i };
        if (ref) row[ref.k] = r.id;
        if (sm.title) row[sm.title] = 'اشتراك ' + (typeof mtitle === 'function' ? mtitle(mm, r) : '');
        subs.push(row);
      }
      var priceK = (sm.price || 'price');
      if (!num(row[priceK])) row[priceK] = planPrices.length ? planPrices[i % planPrices.length] : [300, 800, 2500][i % 3];
      if (sk) row[sk] = shiftISO(todayISO(), plan[i % plan.length] - 90);
      if (ek) row[ek] = shiftISO(todayISO(), plan[i % plan.length]);
      if (i % plan.length === 4) row.status = 'frozen';
    });
  }
  if (commOn()) {
    var smod = commStaffMod(), staff = mrecs(smod.k);
    if (staff.length) {
      staff.forEach(function (x, i) { if (!commPercentOf(x)) x.share = [40, 35, 30, 25][i % 4]; });
      commSources().forEach(function (src) {
        mrecs(src.mod.k).forEach(function (r, i) {
          if (!r[src.staffField]) r[src.staffField] = staff[i % staff.length].id;
          if (!num(r[src.moneyField])) r[src.moneyField] = 250 + i * 50;
        });
      });
    }
  }
}

/* ---------- أزرار «المزيد» ---------- */
function membersMoreButtons() {
  var h = '';
  if (memOn()) h += '<div class="btn-row mt8"><button class="btn block" data-a="gate-open" type="button">بوابة العضوية (كارت باركود ومسح)</button></div>';
  if (commOn()) h += '<div class="btn-row mt8"><button class="btn block" data-a="settle-open" type="button">عمولات الفريق وتسوية الشهر</button></div>';
  return h;
}
