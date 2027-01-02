/* ============================================================
   booking.js — حجز أونلاين + باركود + عربون (أوفلاين، بدون سيرفر)
   ------------------------------------------------------------
   التطبيق بيولّد book.html?d=<payload> فيه الخدمات والأوقات المتاحة
   (المشغولة مستبعدة). العميل يختار ويبعت كود BKG-… والمحل يلزقه فيطبق الحجز.
   ============================================================ */
function bookCfg() { var e = D().ext || {}; return e.booking || null; }
function bookOn() { return !!bookCfg(); }
function bookMod() { var c = bookCfg(); return c && c.mod ? modOf(c.mod) : null; }
function bookField(k, def) { var c = bookCfg() || {}; return c[k] != null ? c[k] : def; }

/* ---------- الأوقات ---------- */
function bookHours() {
  var c = bookCfg() || {};
  var from = c.from || '10:00', to = c.to || '20:00', step = num(c.step) || 60;
  var out = [], t = minutesOf(from), end = minutesOf(to);
  while (t < end) { out.push(timeOf(t)); t += step; }
  return out;
}
function bookDays(n) {
  var out = [], t = todayISO();
  for (var i = 0; i < (n || 7); i++) out.push(shiftISO(t, i));
  return out;
}
function bookBusy(mod) {
  var c = bookCfg() || {}, m = mod || bookMod();
  if (!m) return {};
  var df = c.dateField || 'date', tf = c.timeField || 'time', map = {};
  mrecs(m.k).forEach(function (r) {
    var st = statusOf(m, r);
    if (st && st.tone === 'cancel') return;
    if (!r[df]) return;
    var d = String(r[df]).slice(0, 10);
    if (!map[d]) map[d] = {};
    if (tf && r[tf]) map[d][String(r[tf]).slice(0, 5)] = 1;
  });
  return map;
}
function bookPayload() {
  var c = bookCfg() || {}, m = bookMod(), s = DB.settings || {};
  var svcMod = c.serviceMod ? modOf(c.serviceMod) : null;
  var svcs = [];
  if (svcMod) {
    var priceK = (svcMod.price || 'price');
    svcs = mrecs(svcMod.k).map(function (r) {
      return [String(r[svcMod.title || 'name'] || ''), num(r[priceK])];
    }).filter(function (x) { return x[0]; });
  }
  /* نسخة ٣: أقصر ما يمكن — أول يوم + عدد الأيام، والأوقات المشغولة بأرقام،
     ومفاتيح بحرف واحد. اللينك ده بيتحول لكود مسح، فكل حرف بيتحول لبكسلات. */
  var days = bookDays(num(c.days) || 5), hours = bookHours();
  var busy = bookBusy(m), busyList = [];
  days.forEach(function (d, di) {
    hours.forEach(function (t, ti) { if (busy[d + ' ' + t]) busyList.push(di + '-' + ti); });
  });
  return {
    v: 3, w: String(s.name || D().name || ''), p: String(s.phone || c.depositPhone || ''),
    s: svcs,
    f: String(c.from || '10:00'), t: String(c.to || '20:00'), k: num(c.step) || 60,
    d: days[0] || todayISO(), n: days.length, b: busyList.join(','),
    o: num(c.deposit), q: String(c.depositPhone || s.phone || '')
  };
}
function bookLink() { return appBase() + 'book.html?d=' + statusB64u(JSON.stringify(bookPayload())); }

/* ---------- باركود ---------- */
function qrSvg(text, size) {
  try {
    if (typeof qrcode !== 'function') return '';
    var q = qrcode(0, 'L');   /* تصحيح خطأ أقل = بكسلات أقل = قراية أسهل من بعيد */
    q.addData(text);
    q.make();
    return q.createSvgTag({ cellSize: 4, margin: 1, scalable: true });
  } catch (e) { return ''; }
}
function loadQrLib(cb) {
  if (typeof qrcode === 'function') { cb(true); return; }
  var s = document.createElement('script');
  s.src = 'qrcode.js?v=1';
  s.onload = function () { cb(true); };
  s.onerror = function () { cb(false); };
  document.head.appendChild(s);
}
function bookSheet() {
  var link = bookLink(), c = bookCfg() || {};
  openSheet(sheetHead('حجز أونلاين') +
    '<div class="note mb8">اطبع الكود وحطه في المحل أو ابعته للعملاء. العميل يحجز من موبايله بدون تسجيل، والحجز يرجعلك بكود.</div>' +
    '<div id="qr-box" class="qr-box"><div class="hintline">بيجهّز الكود…</div></div>' +
    '<div class="kv"><span class="k">العربون</span><span class="v mono">' + (num(c.deposit) ? money(num(c.deposit)) : 'بدون') + '</span></div>' +
    (num(c.deposit) && String(c.depositPhone || '').trim() ? '<div class="kv"><span class="k">تحويل العربون</span><span class="v mono" dir="ltr">' + esc(String(c.depositPhone || '')) + '</span></div>' : '') +
    '<div class="btn-row mt12"><button class="btn primary block" data-a="book-print" type="button">اطبع الكود</button>' +
    '<button class="btn block" data-a="book-copy" type="button">انسخ اللينك</button>' +
    '<button class="btn soft block" data-a="book-scan" type="button">امسح كود العميل</button>' +
    '<button class="btn soft block" data-a="book-paste" type="button">الصق كود حجز</button></div>', 'حجز أونلاين');
  loadQrLib(function (ok) {
    var box = document.getElementById('qr-box');
    if (!box) return;
    box.innerHTML = ok ? qrSvg(link) : '<div class="hintline bad">تعذر توليد الكود</div>';
  });
}
function bookPrint() {
  var link = bookLink(), s = DB.settings || {};
  var box = document.getElementById('print-sheet');
  if (!box) { box = document.createElement('div'); box.id = 'print-sheet'; document.body.appendChild(box); }
  box.innerHTML = '<div class="inv-sheet" dir="rtl" style="text-align:center">' +
    '<div class="inv-shop" style="font-size:22px">' + esc(s.name || D().name || '') + '</div>' +
    '<div class="inv-meta" style="margin:6px 0 14px">احجز موعدك من موبايلك — بدون تسجيل</div>' +
    '<div class="qr-print">' + qrSvg(link, 6) + '</div>' +
    '<div class="inv-meta" style="margin-top:12px;word-break:break-all" dir="ltr">' + esc(link) + '</div>' +
    (num((bookCfg() || {}).deposit) ? '<div class="inv-meta" style="margin-top:10px">عربون ' + money(num(bookCfg().deposit)) + ' — فودافون كاش ' + esc(String(bookCfg().depositPhone || '')) + '</div>' : '') +
    '</div>';
  document.body.classList.add('printing');
  setTimeout(function () { try { window.print(); } catch (e) { } }, 120);
}

/* ---------- تطبيق كود الحجز ---------- */
function bookParse(str) {
  var s = String(str || '').trim();
  var m = s.match(/BKG-[A-Za-z0-9_\-]+/);
  if (m) s = m[0].slice(4);
  try {
    var b = s.replace(/-/g, '+').replace(/_/g, '/');
    while (b.length % 4) b += '=';
    var bin = atob(b), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    var j = JSON.parse(new TextDecoder().decode(bytes));
    return (j && j.n && j.d && j.t) ? j : null;
  } catch (e) { return null; }
}
function bookApply(str) {
  var j = bookParse(str);
  if (!j) return { ok: false, err: 'الكود مش كامل — خلي العميل يبعتلك الكود من صفحته أو امسح الكود. (رقم الحجز القصير مرجع للسؤال بس، مش كود يتلزق)' };
  var c = bookCfg() || {}, m = bookMod();
  if (!m) return { ok: false, err: 'الحجز مش متظبط في التطبيق' };
  var df = c.dateField || 'date', tf = c.timeField || 'time';
  var busy = bookBusy(m);
  if (busy[j.d] && busy[j.d][j.t]) return { ok: false, err: 'الميعاد ده محجوز بالفعل (' + j.d + ' ' + j.t + ')' };
  var cand = { id: uid('rc') };
  cand[m.title || 'title'] = (j.n || '') + (j.sv ? ' — ' + j.sv : '');
  cand[df] = j.d;
  if (tf) cand[tf] = j.t;
  if (c.priceField && j.p != null) cand[c.priceField] = num(j.p);
  if (m.statuses.length) cand[m.statusField || 'status'] = c.newStatus || m.statuses[0].k;
  cand.phone = j.ph || '';
  cand.since = todayISO();
  cand.book = { code: String(str).trim().slice(0, 200), dep: num(j.dep), paid: false, at: j.at || new Date().toISOString() };
  /* عميل جديد لو مش موجود */
  if (c.customerMod) {
    var cm = modOf(c.customerMod), found = null;
    if (j.ph) found = mrecs(cm.k).filter(function (x) {
      var tel = (cm.fields || []).filter(function (f) { return f.type === 'tel'; })[0];
      return tel && String(x[tel.k] || '') === String(j.ph);
    })[0];
    if (!found && j.n) {
      var nr = { id: uid('rc'), since: todayISO() };
      nr[cm.title || 'name'] = j.n;
      var tel2 = (cm.fields || []).filter(function (f) { return f.type === 'tel'; })[0];
      if (tel2) nr[tel2.k] = j.ph || '';
      mrecs(cm.k).push(nr);
      found = nr;
    }
    var refF = (m.fields || []).filter(function (f) { return f.type === 'ref' && f.mod === cm.k; })[0];
    if (refF && found) cand[refF.k] = found.id;
  }
  mrecs(m.k).push(cand);
  save();
  return { ok: true, id: cand.id, dep: num(j.dep) };
}
function bookPasteSheet() {
  return openSheet(sheetHead('كود حجز') +
    '<div class="note mb8">الصق الكود الكامل اللي العميل بعته (يبدأ بـBKG- وطويل). رقم الحجز القصير زي BKG-7Q4X2 مرجع للسؤال بس — مش بيتلزق.</div>' +
    '<div class="field"><label for="bkg-code">كود الحجز</label><textarea id="bkg-code" rows="3" dir="ltr" style="font-size:12px"></textarea></div>' +
    '<div id="bkg-msg" class="hintline" role="alert" aria-live="polite"></div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="book-save" type="button">سجّل الحجز</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">إلغاء</button></div>', 'كود حجز');
}

/* ---------- كود قصير للعميل (للعرض/المراجعة بس) ---------- */
function bookShortCode(code) {
  var s = String(code || ''), h1 = 0, h2 = 0, i;
  for (i = 0; i < s.length; i++) { h1 = (h1 * 31 + s.charCodeAt(i)) >>> 0; h2 = (h2 * 17 + s.charCodeAt(i) * 7) >>> 0; }
  var A = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ', out = '';
  for (i = 0; i < 5; i++) { out += A.charAt((h1 + i * 7) % A.length); h1 = ((h1 >>> 3) ^ (h2 >>> 2) ^ (i * 2654435761)) >>> 0; }
  return 'BKG-' + out;
}

/* ---------- مسح كود العميل بالكاميرا (بدون مكتبة خارجية) ---------- */
function bookScanSheet() {
  var supported = (typeof window !== 'undefined') && ('BarcodeDetector' in window);
  openSheet(sheetHead('امسح كود العميل') +
    '<div class="note mb8">خلّي العميل يفتح صفحة التأكيد ويوريك الـباركود — صوّبه في الكاميرا.</div>' +
    '<div id="scan-box" class="scan-box">' + (supported ? '<div class="hintline">بنشغّل الكاميرا…</div>' : '') + '</div>' +
    '<div id="scan-msg" class="hintline" role="status" aria-live="polite">' + (supported ? '' : 'المتصفح ده مابيدعمش المسح بالكاميرا — استخدم «الصق كود حجز» أو خلي العميل يبعته على واتساب.') + '</div>' +
    '<div class="btn-row mt12"><button class="btn block" data-a="book-paste" type="button">الصق كود حجز</button>' +
    '<button class="btn soft block" data-a="close-sheet" type="button">إلغاء</button></div>', 'امسح كود العميل');
  if (!supported) return;
  var box = document.getElementById('scan-box'), msg = document.getElementById('scan-msg');
  navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }).then(function (stream) {
    if (!box) { stream.getTracks().forEach(function (t) { t.stop(); }); return; }
    var v = document.createElement('video');
    v.setAttribute('playsinline', '');
    v.muted = true; v.srcObject = stream; v.style.width = '100%'; v.style.borderRadius = '12px';
    box.innerHTML = ''; box.appendChild(v);
    v.play();
    var det = new window.BarcodeDetector({ formats: ['qr_code'] });
    var done = false;
    function stop() { done = true; stream.getTracks().forEach(function (t) { t.stop(); }); }
    function tick() {
      if (done) return;
      det.detect(v).then(function (codes) {
        if (codes && codes.length && codes[0].rawValue) {
          var txt = String(codes[0].rawValue);
          if (txt.indexOf('BKG-') >= 0) {
            stop();
            var res = bookApply(txt);
            if (msg) { msg.textContent = res.ok ? 'تم تسجيل الحجز' : res.err; msg.className = 'hintline ' + (res.ok ? 'good' : 'bad'); }
            if (res.ok) { setTimeout(function () { closeSheet(); render(); toast('اتسجل حجز جديد'); }, 700); }
            return;
          }
        }
        setTimeout(tick, 350);
      }).catch(function () { setTimeout(tick, 500); });
    }
    tick();
  }).catch(function (e) {
    if (msg) { msg.textContent = 'مش قادر أشغّل الكاميرا — استخدم «الصق كود حجز».'; msg.className = 'hintline bad'; }
  });
}
