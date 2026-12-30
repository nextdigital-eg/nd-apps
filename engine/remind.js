/* ============================================================
   remind.js — تذكير المستحق + الباقات المسبقة الدفع
   ------------------------------------------------------------
   ١) «تذكير المستحق»: مواعيد النهاردة · صيانة مستحقة · متأخرات ·
      اشتراكات قربت تخلص. كل واحد بزرار واتساب برسالة جاهزة.
      الإرسال بضغطة من الموظف — مفيش إرسال تلقائي (مفيش سيرفر).
   ٢) الباقات المسبقة: رصيد جلسات بيتخصم منه، وبيتوقف عند صفر.
   ============================================================ */

/* ---------- ١) تذكير المستحق ---------- */
function remindAppts() {
  var out = [];
  MODS().forEach(function (m) {
    if (m.t !== 'appt' && m.t !== 'sched') return;
    if (!m.date) return;
    mrecs(m.k).forEach(function (r) {
      if (String(r[m.date] || '').slice(0, 10) !== todayISO()) return;
      var stt = statusOf(m, r);
      if (stt && stt.tone === 'done') return;
      var tf = (m.fields || []).filter(function (f) { return f.type === 'tel'; })[0];
      var phone = '';
      if (tf) phone = r[tf.k];
      if (!phone) {
        var rf = (m.fields || []).filter(function (f) { return f.type === 'ref'; })[0];
        if (rf) {
          var target = MODS().filter(function (x) { return x.k === rf.mod; })[0];
          if (target) {
            var tr = mrec(target.k, r[rf.k]);
            var ttf = (target.fields || []).filter(function (f) { return f.type === 'tel'; })[0];
            if (ttf) phone = tr[ttf.k];
          }
        }
      }
      out.push({ kind: 'موعد النهاردة', title: rowTitle(m, r), phone: phone, when: r[m.time] || '', mod: m });
    });
  });
  return out;
}
function remindMaintenance() {
  var ex = (D().ext || {}).maintenance;
  if (!ex || !ex.mod) return [];
  var m = MODS().filter(function (x) { return x.k === ex.mod; })[0];
  if (!m || !ex.field) return [];
  var out = [];
  mrecs(m.k).forEach(function (r) {
    var d = String(r[ex.field] || '').slice(0, 10);
    if (!d) return;
    var left = daysTo(d);
    if (left > 0) return;
    var tf = (m.fields || []).filter(function (f) { return f.type === 'tel'; })[0];
    out.push({ kind: ex.label || 'صيانة مستحقة', title: rowTitle(m, r), phone: tf ? r[tf.k] : '', when: left < 0 ? 'متأخر ' + arNum(-left) + ' يوم' : 'النهاردة', mod: m });
  });
  return out;
}
function remindDues() {
  if (typeof duesRows !== 'function') return [];
  return duesRows().map(function (x) {
    return { kind: 'متأخرات', title: x.name, phone: x.phone, when: money(x.due) + (x.days ? ' · ' + arNum(x.days) + ' يوم' : ''), amount: x.due, id: x.id };
  });
}
function remindSubs() {
  if (typeof memOn !== 'function' || !memOn()) return [];
  var mm = memMemberMod(), out = [];
  mrecs(mm.k).forEach(function (r) {
    var s = memStatus(r.id);
    if (s.state !== 'allowed' || s.daysLeft === null) return;
    if (s.daysLeft > 5) return;
    var tf = (mm.fields || []).filter(function (f) { return f.type === 'tel'; })[0];
    out.push({ kind: 'اشتراك قرب يخلص', title: s.name, phone: tf ? r[tf.k] : '', when: 'باقي ' + arNum(s.daysLeft) + ' يوم', id: r.id });
  });
  return out;
}

/* ---------- جاهزية الطلبات: سجل وصل لحالة «تم/جاهز» ولسه ماتبلغش ---------- */
function remindReady() {
  var out = [];
  MODS().forEach(function (m) {
    if (m.t === 'customer' || m.t === 'staff' || m.t === 'part') return;
    var doneSt = (m.statuses || []).filter(function (s) { return s.tone === 'done'; })[0];
    if (!doneSt) return;
    /* «اتسلّم» مش جاهزية — العميل استلم خلاص */
    if (/اتسل|اتسلم|مسل|تم التسليم|استلم/i.test(String(doneSt.label || ''))) return;
    var tf = (m.fields || []).filter(function (f) { return f.type === 'tel'; })[0];
    var refF = (m.fields || []).filter(function (f) { return f.type === 'ref'; })[0];
    mrecs(m.k).forEach(function (r) {
      if (String(r[m.statusField || 'status'] || '') !== doneSt.k) return;
      if (r.readyNotified) return;
      var phone = tf ? r[tf.k] : '';
      if (!phone && refF) {
        var target = MODS().filter(function (x) { return x.k === refF.mod; })[0];
        if (target) {
          var tr = mrec(target.k, r[refF.k]);
          var ttf = (target.fields || []).filter(function (f) { return f.type === 'tel'; })[0];
          if (ttf) phone = tr[ttf.k];
        }
      }
      out.push({ kind: 'جاهز للاستلام', title: rowTitle(m, r), phone: phone, when: doneSt.label, mod: m, id: r.id });
    });
  });
  return out;
}
function remindReadyDone(mod, id) {
  var m = MODS().filter(function (x) { return x.k === mod; })[0];
  if (!m) return;
  var r = mrec(m.k, id);
  if (!r || !r.id) return;
  r.readyNotified = todayISO();
  save({ quiet: true });
  if (typeof logAct === 'function') logAct('تبليغ جاهزية', rowTitle(m, r));
}

function remindAll() {
  return [].concat(remindReady(), remindAppts(), remindSubs(), remindMaintenance(), remindDues());
}
function remindCount() { return remindAll().length; }
function remindMsg(x) {
  var shop = (DB.settings || {}).name || D().name;
  if (x.kind === 'متأخرات') return 'أهلاً ' + x.title + '، فاضل ' + x.when.split(' · ')[0] + ' في ' + shop + '. لو دفعت النهاردة نبقى شاكرين.';
  if (x.kind === 'اشتراك قرب يخلص') return 'أهلاً ' + x.title + '، اشتراكك في ' + shop + ' ' + x.when + '. تحب نجدده؟';
  if (x.kind === 'جاهز للاستلام') return 'أهلاً ' + x.title + '، طلبك جاهز للاستلام في ' + shop + '. مستنيينك.';
  if (x.kind === 'موعد النهاردة') return 'أهلاً ' + x.title + '، فاكرينك بموعد النهاردة' + (x.when ? ' الساعة ' + x.when : '') + ' في ' + shop + '.';
  return 'أهلاً ' + x.title + '، عندك ' + x.kind + ' في ' + shop + ' (' + x.when + ').';
}
function remindSheet() {
  var items = remindAll();
  var groups = {};
  items.forEach(function (x) { (groups[x.kind] = groups[x.kind] || []).push(x); });
  var keys = Object.keys(groups);
  var body = keys.map(function (k) {
    return '<div class="sec"><div class="sec-head"><h2>' + esc(k) + '</h2><span class="hint">' + arNum(groups[k].length) + '</span></div><div class="card tight">' +
      groups[k].map(function (x, i) {
        return '<div class="list-row"><span class="mico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18H9a1 1 0 01-1-1v-1l2-2v-4a4 4 0 118 0v4l2 2v1a1 1 0 01-1 1M10 21h4"/></svg></span>' +
          '<div class="l-main"><div class="l-title">' + esc(x.title) + '</div><div class="l-sub">' + esc(x.when || '') + '</div></div>' +
          (x.phone ? '<button class="btn sm soft" data-a="remind-wa" data-kind="' + attr(k) + '" data-i="' + i + '" type="button">واتساب</button>' : '<span class="st noshow">مفيش رقم</span>') + '</div>';
      }).join('') + '</div></div>';
  }).join('');
  openSheet(sheetHead((typeof enNow === 'function' && enNow()) ? 'Payment reminders' : 'تذكير المستحق') +
    '<div class="note mb8">كل اللي مستحق النهاردة في مكان واحد: مواعيد · اشتراكات قربت تخلص · صيانة · متأخرات. الواتساب بيفتح برسالة جاهزة والإرسال بضغطة منك.</div>' +
    (items.length ? body : '<div class="empty">مفيش حاجة مستحقة النهاردة</div>') +
    '<div class="hintline mt8">الشاشة دي بتجمع كل المستحق في يومك. مفيش إرسال من غير ما تدوس — والرسالة بتفتح في واتساب جاهزة.</div>', 'تذكير المستحق');
}
function remindWa(kind, i) {
  var items = remindAll().filter(function (x) { return x.kind === kind; });
  var x = items[Number(i)];
  if (!x) return;
  var link = waLink(x.phone, remindMsg(x));
  if (!link) { toast('مفيش رقم موبايل', true); return; }
  window.open(link, '_blank');
  if (kind === 'جاهز للاستلام' && x.mod) remindReadyDone(x.mod.k, x.id);
  if (typeof logAct === 'function') logAct('تذكير ' + kind, x.title);
}

/* ---------- ٢) الباقات المسبقة الدفع ---------- */
function pkgMod() {
  var mods = MODS();
  for (var i = 0; i < mods.length; i++) {
    var m = mods[i];
    if (m.t !== 'recur') continue;
    var f = (m.fields || []).filter(function (x) { return !x.money && /left|session|remain|credit|رصيد|جلس|حصص/.test(String(x.k) + ' ' + String(x.label)); })[0];
    if (f) return { mod: m, leftKey: f.k };
  }
  return null;
}
function pkgOn() { return !!pkgMod(); }
function pkgLeft(r) { var p = pkgMod(); return p ? num(r[p.leftKey]) : 0; }
function pkgDeduct(id, n) {
  var p = pkgMod();
  if (!p) return false;
  var r = mrec(p.mod.k, id);
  if (!r || !r.id) return false;
  var cur = pkgLeft(r), take = num(n) || 1;
  if (cur <= 0) { toast('رصيد الباقة خلص — محتاج تجديد', true); return false; }
  var next = Math.max(0, cur - take);
  r[p.leftKey] = next;
  if (typeof logAct === 'function') logAct('خصم جلسة من باقة', rowTitle(p.mod, r) + ' · باقي ' + arNum(next));
  save();
  return next;
}
/* خصم تلقائي: سجل مرتبط بباقة واتغيّر لحالة منتهية */
function pkgAutoDeduct(mod, rec, prev) {
  var p = pkgMod();
  if (!p || !mod || mod.k === p.mod.k) return false;
  var rf = (mod.fields || []).filter(function (f) { return f.type === 'ref' && f.mod === p.mod.k; })[0];
  if (!rf || !rec[rf.k]) return false;
  var stt = statusOf(mod, rec), before = prev ? statusOf(mod, prev) : null;
  if (!stt || stt.tone !== 'done') return false;
  if (before && before.tone === 'done') return false;   /* مخصوم قبل كده */
  return pkgDeduct(rec[rf.k], 1) !== false;
}
function pkgSheet() {
  var p = pkgMod();
  if (!p) {
    openSheet(sheetHead('الباقات') + '<div class="note">التطبيق ده مافيهوش موديول باقات برصيد جلسات.</div>', 'الباقات');
    return;
  }
  var rows = mrecs(p.mod.k);
  var total = rows.reduce(function (s, r) { return s + pkgLeft(r); }, 0);
  openSheet(sheetHead('الباقات والجلسات') +
    '<div class="card"><div class="kv"><span class="k">عدد الباقات</span><span class="v mono">' + arNum(rows.length) + '</span></div>' +
    '<div class="kv"><span class="k">إجمالي الجلسات الباقية</span><span class="v mono">' + arNum(total) + '</span></div></div>' +
    '<div class="card tight mt8">' + (rows.length ? rows.map(function (r) {
      var left = pkgLeft(r);
      return '<div class="list-row"><span class="mico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h16v4H4zM5 13v8h14v-8M12 9v12M12 9C9 9 7 8 7 6a2 2 0 014 0c0 2 1 3 1 3M12 9c3 0 5-1 5-3a2 2 0 00-4 0c0 2-1 3-1 3"/></svg></span>' +
        '<div class="l-main"><div class="l-title">' + esc(rowTitle(p.mod, r)) + '</div><div class="l-sub">' + (left > 0 ? 'باقي ' + arNum(left) + ' جلسة' : 'خلصت — محتاجة تجديد') + '</div></div>' +
        (left > 0 ? '<button class="btn sm" data-a="pkg-take" data-id="' + attr(r.id) + '" type="button">خصم جلسة</button>' : '<span class="st noshow">خلصت</span>') + '</div>';
    }).join('') : '<div class="empty">مفيش باقات لسه</div>') + '</div>' +
    '<div class="hintline mt8">الجلسة بتتخصم لوحدها لما سجل مرتبط بالباقة يتحول لحالة «خلص/تم». والخصم اليدوي من هنا لو حبيت.</div>', 'الباقات');
}
function pkgMoreButtons() {
  var h = '';
  if (pkgOn()) h += '<div class="btn-row mt8"><button class="btn block" data-a="pkg-open" type="button">الباقات والجلسات</button></div>';
  return h;
}
function remindMoreButton() {
  var n = remindCount();
  if (!n) return '';
  return '<div class="btn-row mt8"><button class="btn block" data-a="remind-open" type="button">' + ((typeof enNow === 'function' && enNow()) ? ('Payment reminders (' + n + ')') : ('تذكير المستحق (' + arNum(n) + ')')) + '</button></div>';
}
