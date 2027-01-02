/* سنتر برو — إضافات: القاعات والجدول الأسبوعي + لينك كشف حساب ولي الأمر.
   ملف إضافي بيتحمّل بعد domain.js وقبل core.js — مفيش أي تعديل على ملفات المحرّك. */
(function () {
  var D = window.DOMAIN;
  if (!D || D.slug !== 'center') return;

  /* ١) موديول القاعات */
  var halls = {
    k: 'halls', t: 'part', label: 'القاعات', one: 'قاعة',
    title: 'name', nav: true,
    fields: [
      { k: 'name', label: 'اسم القاعة', type: 'text', req: true },
      { k: 'capacity', label: 'السعة', type: 'num' },
      { k: 'floor', label: 'الدور', type: 'text' },
      { k: 'notes', label: 'ملاحظات', type: 'note' }
    ]
  };
  D.modules = D.modules.filter(function (m) { return m.k !== 'halls'; });
  D.modules.push(halls);

  /* ٢) حقول الجدول على المجموعة */
  function mod(k) { return D.modules.filter(function (m) { return m.k === k; })[0]; }
  function addField(k, f, before) {
    var m = mod(k); if (!m) return;
    m.fields = m.fields.filter(function (x) { return x.k !== f.k; });
    var at = -1;
    m.fields.forEach(function (x, i) { if (x.k === (before || 'notes')) at = i; });
    if (at < 0) m.fields.push(f); else m.fields.splice(at, 0, f);
  }
  addField('groups', { k: 'hallId', label: 'القاعة', type: 'ref', mod: 'halls' });
  addField('groups', { k: 'dayList', label: 'أيام الحصص (٠=الأحد … ٦=السبت)', type: 'text' });
  addField('groups', { k: 'from', label: 'من الساعة', type: 'time' });
  addField('groups', { k: 'to', label: 'إلى الساعة', type: 'time' });

  /* ٣) داتا ديمو للقاعات */
  D.seed.mods = D.seed.mods || {};
  D.seed.mods.halls = [
    { name: 'قاعة ١ — كبيرة', capacity: 30, floor: 'الأرضي' },
    { name: 'قاعة ٢ — صغيرة', capacity: 15, floor: 'الأول' }
  ];
  /* اربط مجموعات الديمو بقاعات وأوقات */
  (D.seed.mods.groups || []).forEach(function (g, i) {
    g.dayList = i === 0 ? '6,1' : i === 1 ? '0,3' : '5';
    g.from = i === 0 ? '16:00' : i === 1 ? '17:30' : '10:00';
    g.to = i === 0 ? '18:00' : i === 1 ? '19:30' : '12:00';
    g.hallId = i === 2 ? '#1' : '#0';
  });

  /* ٤) موديول المنتجات — المتجر. الأسعار بتتولّد من نفس جدول أسعار المجموعات،
     فمستحيل سعر في المتجر يختلف عن سعر التاب. */
  var products = {
    k: 'products', t: 'list', label: 'المتجر', one: 'منتج',
    title: 'name', nav: false, statuses: [],
    fields: [
      { k: 'name', label: 'المنتج', type: 'text', req: true },
      { k: 'price', label: 'السعر', type: 'num', money: true },
      { k: 'img', label: 'الصورة', type: 'text' },
      { k: 'notes', label: 'ملاحظات', type: 'note' }
    ]
  };
  D.modules = D.modules.filter(function (m) { return m.k !== 'products'; });
  D.modules.push(products);
  D.store = { mod: 'products' };
  (function () {
    var IMG = ['../../assets/cat/center/math.jpg', '../../assets/cat/center/science.jpg', '../../assets/cat/center/english.jpg'];
    var fees = [];
    var list = (D.seed.mods.groups || []).map(function (g, i) {
      fees.push(Number(g.fee) || 0);
      return { name: g.name, price: Number(g.fee) || 0, img: IMG[i % IMG.length], notes: 'اشتراك شهري' };
    });
    /* مراجعة وامتحانات: السعر مرجعه أقل فئة في جدول المجموعات — مش رقم مخترع */
    var ref = Math.min.apply(null, fees.length ? fees : [0]);
    if (ref > 0) {
      list.push({ name: 'مراجعة نهائية', price: ref, img: '../../assets/cat/center/revision.jpg', notes: 'السعر زي أقل فئة مجموعة' });
      list.push({ name: 'امتحانات تجريبية', price: ref, img: '../../assets/cat/center/exams.jpg', notes: 'السعر زي أقل فئة مجموعة' });
    }
    D.seed.mods.products = list;
  })();

  /* ---------- أدوات وقت ---------- */
  var DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  function mins(t) {
    var m = String(t || '').match(/^(\d{1,2}):(\d{2})/);
    return m ? Number(m[1]) * 60 + Number(m[2]) : null;
  }
  function fmt(m) {
    if (m == null) return '';
    var h = Math.floor(m / 60), mi = m % 60;
    var am = h < 12;
    var h12 = h % 12 === 0 ? 12 : h % 12;
    var mm = (mi < 10 ? '0' : '') + mi;
    var hh = String(h12);
    if (typeof arNum === 'function') { hh = arNum(hh); mm = arNum(mm); }
    return hh + ':' + mm + (am ? ' ص' : ' م');
  }
  function dayNums(g) {
    var src = String(g.dayList || g.days || '');
    var out = [];
    src.replace(/[٠-٩]/g, function (c) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(c)); })
      .split(/[^0-9]+/).forEach(function (x) { if (x !== '') { var n = Number(x); if (n >= 0 && n <= 6 && out.indexOf(n) < 0) out.push(n); } });
    return out;
  }

  window.CENTER_EXT = {
    DAYS: DAYS,
    /* الجدول الأسبوعي: يوم → قاعة → حصص مرتبة */
    grid: function () {
      var out = {};
      for (var d = 0; d < 7; d++) out[d] = {};
      mrecs('groups').forEach(function (g) {
        var hall = g.hallId ? (mrecs('halls').filter(function (h) { return h.id === g.hallId; })[0] || {}) : {};
        var hallName = hall.name || 'بدون قاعة';
        var from = mins(g.from), to = mins(g.to);
        dayNums(g).forEach(function (d) {
          if (!out[d][hallName]) out[d][hallName] = [];
          var students = mrecs('students').filter(function (s) { return String(s.groupId) === String(g.id); }).length;
          out[d][hallName].push({ group: g.name, from: from, to: to, fromTxt: fmt(from), toTxt: fmt(to), students: students, capacity: num(hall.capacity) || 0 });
        });
      });
      Object.keys(out).forEach(function (d) {
        Object.keys(out[d]).forEach(function (h) {
          out[d][h].sort(function (a, b) { return (a.from || 0) - (b.from || 0); });
        });
      });
      return out;
    },
    /* تعارضات: نفس القاعة ونفس اليوم وفيه تداخل في الوقت، أو القاعة اتملّت */
    conflicts: function () {
      var out = [];
      var g = this.grid();
      Object.keys(g).forEach(function (d) {
        Object.keys(g[d]).forEach(function (hall) {
          var list = g[d][hall];
          for (var i = 0; i < list.length; i++) {
            for (var j = i + 1; j < list.length; j++) {
              var a = list[i], b = list[j];
              if (a.from != null && b.from != null && a.from < (b.to == null ? b.from + 1 : b.to) && b.from < (a.to == null ? a.from + 1 : a.to)) {
                out.push({ day: DAYS[d], hall: hall, a: a.group, b: b.group, txt: DAYS[d] + ' · ' + hall + ': «' + a.group + '» و«' + b.group + '» في نفس الوقت' });
              }
            }
            var x = list[i];
            if (x.capacity && x.students > x.capacity) out.push({ day: DAYS[d], hall: hall, a: x.group, txt: DAYS[d] + ' · ' + hall + ': «' + x.group + '» فيها ' + x.students + ' طالب والسعة ' + x.capacity });
          }
        });
      });
      return out;
    },
    /* لينك كشف حساب ولي الأمر — نفس صيغة stmt.html بالحرف */
    stmtLink: function (studentId, month) {
      var s = mrecs('students').filter(function (x) { return String(x.id) === String(studentId); })[0];
      if (!s) return '';
      var m = month || monthOf(todayISO());
      var grp = s.groupId ? (mrecs('groups').filter(function (x) { return x.id === s.groupId; })[0] || {}) : {};
      var fee = num(s.fee) || num(grp.fee) || 0;
      var pays = DB.payments.filter(function (p) { return String(p.recId) === String(s.id) && String(p.date || '').slice(0, 7) === m; });
      var paid = pays.reduce(function (t, p) { return t + num(p.amount); }, 0);
      var att = DB.att.filter(function (a) { return String(a.recId) === String(s.id) && String(a.date || '').slice(0, 7) === m; });
      var present = att.filter(function (a) { return !a.s || a.s === 'present' || a.s === 'late'; }).length;
      var payload = {
        s: s.name || '', u: s.guardian || '', g: grp.name || '', m: m,
        f: fee, paid: paid, due: Math.max(0, fee - paid),
        pr: present, n: att.length,
        at: att.slice().sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); }).map(function (a) { return [String(a.date || '').slice(0, 10), a.s || 'present']; }),
        py: pays.map(function (p) { return [String(p.date || '').slice(0, 10), num(p.amount), p.note || '']; }),
        t: (DB.settings || {}).name || D.name, c: (DB.settings || {}).name || D.name
      };
      var json = JSON.stringify(payload);
      var b64 = btoa(unescape(encodeURIComponent(json))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      var base = (typeof appBase === 'function' ? appBase() : location.href.replace(/[^/]*$/, ''));
      return base.replace(/\/?$/, '/') + 'stmt.html#d=' + b64;
    }
  };
})();
