/* ===== صفحة الطالب — مزامنة اختيارية (qc-sync.js) =====
   بتحط الملف جنب باقي assets وتستدعيه بعد qc-core.js:
   <script src="/assets/qc-sync.js?v=1"></script>

   الإعدادات في db.settings.sync:
     { on: true, api: 'https://quran-student.<account>.workers.dev', token: '...' }

   اللي بيترفع: كود الطالب، الاسم الأول، اسم المركز، عدد الحفظ، عدد المراجعة،
   آخر حضور، آخر شهر مدفوع. مفيش أرقام ولا مبالغ ولا ملاحظات.
*/
(function () {
  'use strict';
  var Q = window.QC;
  if (!Q) return;

  var A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   // بدون 0/O/1/I

  function codeOf(s) {
    if (s.code) return s.code;
    var seed = String(s.id || '') + '|' + String(s.name || '');
    var h1 = 5381, h2 = 52711;
    for (var i = 0; i < seed.length; i++) {
      var ch = seed.charCodeAt(i);
      h1 = (h1 * 33) ^ ch; h2 = (h2 * 33) ^ ch;
    }
    var n = (h1 >>> 0) * 4294967296 + (h2 >>> 0);
    var out = '';
    for (var k = 0; k < 6; k++) { out += A.charAt(n % A.length); n = Math.floor(n / A.length); }
    s.code = out;
    return out;
  }

  function cfg() {
    var db = Q.db;
    db.settings = db.settings || {};
    db.settings.sync = db.settings.sync || { on: false, api: '', token: '' };
    return db.settings.sync;
  }

  function lastAtt(db, sid) {
    var list = (db.attendance || []).filter(function (a) { return a.studentId === sid; });
    list.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    return list.length ? list[0].date : '';
  }

  function lastPaid(db, sid) {
    var list = (db.payments || []).filter(function (p) { return p.studentId === sid; });
    list.sort(function (a, b) { return a.month < b.month ? 1 : -1; });
    return list.length ? list[0].month : '';
  }

  function payload(db, s) {
    var mem = (db.mem || []).filter(function (m) { return m.studentId === s.id; });
    return {
      code: codeOf(s),
      n: String(s.name || '').trim().split(/\s+/)[0] || '',
      c: (db.center && db.center.name) || '',
      m: mem.filter(function (m) { return m.type === 'new'; }).length,
      r: mem.filter(function (m) { return m.type !== 'new'; }).length,
      a: lastAtt(db, s.id),
      f: lastPaid(db, s.id),
      g: (function () { var g = (db.groups || []).filter(function (x) { return x.id === s.groupId; })[0]; return g ? g.name : ''; })(),
      t: (function () {
        var g = (db.groups || []).filter(function (x) { return x.id === s.groupId; })[0];
        var tc = g ? (db.teachers || []).filter(function (x) { return x.id === g.teacherId; })[0] : null;
        return tc ? tc.name : '';
      })(),
      p: (db.center && (db.center.whatsapp || db.center.phone)) || '',
      pr: (function () { try { return (Q.progressOf(s.id) || {}).pct || 0; } catch (e) { return 0; } })(),
      ps: (function () { try { return (Q.progressOf(s.id) || {}).surahs || 0; } catch (e) { return 0; } })(),
      pt: (function () { try { return (Q.progressOf(s.id) || {}).totalSurahs || 0; } catch (e) { return 0; } })(),
      lr: (function () {
        var rev = (db.mem || []).filter(function (m) { return m.studentId === s.id && m.type !== 'new'; });
        rev.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
        return rev.length ? rev[0].date : '';
      })()
    };
  }

  var busy = false;
  function syncNow(silent) {
    var c = cfg();
    if (!c.on || !c.api || !c.token || busy) return Promise.resolve({ skipped: true });
    busy = true;
    var db = Q.db;
    var list = (db.students || []).map(function (s) { return payload(db, s); });
    var ok = 0, fail = 0;
    return list.reduce(function (chain, p) {
      return chain.then(function () {
        return fetch(c.api.replace(/\/$/, '') + '/api/sync', {
          method: 'POST',
          headers: { 'content-type': 'application/json', authorization: 'Bearer ' + c.token },
          body: JSON.stringify(p)
        }).then(function (r) { r.ok ? ok++ : fail++; }).catch(function () { fail++; });
      });
    }, Promise.resolve()).then(function () {
      busy = false;
      if (!silent) {
        try { alert(fail ? ('اتزامن ' + ok + ' وفضل ' + fail + ' — جرّب تاني') : ('اتزامن ' + ok + ' طالب')); } catch (e) {}
      }
      return { ok: ok, fail: fail };
    });
  }

  /* مزامنة تلقائية بعد أي حفظ أو حضور (لو مفعّلة) */
  ['addMem', 'setAtt', 'addPay'].forEach(function (fn) {
    var orig = Q[fn];
    if (typeof orig !== 'function') return;
    Q[fn] = function () {
      var r = orig.apply(Q, arguments);
      try { syncNow(true); } catch (e) {}
      return r;
    };
  });

  /* كارت QR للطالب — بيرجع canvas جاهز للطباعة */
  function qrFor(s, size) {
    var code = codeOf(s);
    var url = (window.STUDENT_PAGE || '/app/student.html') + '?code=' + encodeURIComponent(code);
    if (typeof qrcode !== 'function') return null;
    var qr = qrcode(0, 'M');
    qr.addData(url);
    qr.make();
    var img = document.createElement('img');
    img.src = qr.createDataURL(4, 0);
    img.width = size || 120; img.height = size || 120;
    img.alt = code;
    return img;
  }

  /* لينك صفحة كروت QR — للطباعة ولصقها في الكراسات */
  function b64u(str) {
    var bytes = new TextEncoder().encode(str), bin = '';
    bytes.forEach(function (b) { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function cardsURL(students) {
    var db = Q.db;
    var list = (students && students.length ? students : db.students || []).map(function (s) {
      var g = (db.groups || []).filter(function (x) { return x.id === s.groupId; })[0];
      return { n: s.name, code: codeOf(s), g: g ? g.name : '' };
    });
    var base = location.origin + location.pathname.replace(/[^/]*$/, '');
    var payload = { c: (db.center && db.center.name) || '', u: base + 'student.html', s: list };
    return base + 'cards.html#d=' + b64u(JSON.stringify(payload));
  }

  window.QCSync = { codeOf: codeOf, syncNow: syncNow, qrFor: qrFor, payload: payload, cardsURL: cardsURL };
})();
