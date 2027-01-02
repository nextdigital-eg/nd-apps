/* مدرسة برو — بيانات الديمو (مدرسة كاملة، أرقام حقيقية مش أصفار) */
'use strict';

var DEMO_NAMES = [
  'يوسف أحمد عبد الرحمن', 'مريم محمد السيد', 'عمر خالد إبراهيم', 'حبيبة مصطفى كامل',
  'زياد أشرف فتحي', 'نور الدين سامي', 'ملك هشام عبد الله', 'أحمد وليد صابر',
  'سلمى طارق حسين', 'كريم مجدي رشاد', 'جنى عمرو فؤاد', 'محمد إيهاب زكي',
  'رقية عادل شعبان', 'حمزة أيمن لطفي', 'فاطمة سيد عبد الحميد', 'علي حسام الدين',
  'لمار محمود عطية', 'إبراهيم شريف عوض', 'هنا ياسر منصور', 'أنس رامي جابر',
  'تاليا عاطف سليم', 'ياسين عصام نجيب', 'جودي أيمن رمضان', 'عبد الرحمن فادي سمير',
  'سارة وائل الدسوقي', 'معاذ هاني الشاذلي', 'حلا شادي مرسي', 'طه أحمد البدري',
  'رقية سامح عبد العال', 'مروان علاء الدين', 'دلع محمد الفولي', 'سيف الدين عادل',
  'بسملة حسين الشرقاوي', 'آدم عماد الدين', 'ريتاج وليد النجار', 'خالد مصطفى الحلواني'
];
var GUARDIANS = ['أحمد عبد الرحمن', 'محمد السيد', 'خالد إبراهيم', 'مصطفى كامل', 'أشرف فتحي', 'سامي عبد الله'];

function _rnd(seed) { var s = seed; return function () { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }; }

var SEED_V = 9;
function seedData() {
  var rnd = _rnd(20270102);
  var subjects = [
    { id: 'ar', name: 'اللغة العربية', max: 80 },
    { id: 'math', name: 'الرياضيات', max: 80 },
    { id: 'sci', name: 'العلوم', max: 80 },
    { id: 'ss', name: 'الدراسات الاجتماعية', max: 80 },
    { id: 'en', name: 'اللغة الإنجليزية', max: 80 },
    { id: 're', name: 'التربية الدينية', max: 80 }
  ];
  var classes = [
    { id: 'c41', name: 'الصف الرابع / أ', grade: 'الرابع الابتدائي', room: 'دور أول — ١٠١', teacher: 'أ. سعاد منير' },
    { id: 'c42', name: 'الصف الرابع / ب', grade: 'الرابع الابتدائي', room: 'دور أول — ١٠٢', teacher: 'أ. هالة رفعت' },
    { id: 'c51', name: 'الصف الخامس / أ', grade: 'الخامس الابتدائي', room: 'دور تاني — ٢٠١', teacher: 'أ. منى عبد الغني' }
  ];
  var teachers = [
    { id: 't1', name: 'أ. سعاد منير', subject: 'ar', phone: '01012345678', classes: ['c41'] },
    { id: 't2', name: 'أ. هالة رفعت', subject: 'ar', phone: '01123456789', classes: ['c42'] },
    { id: 't3', name: 'أ. منى عبد الغني', subject: 'math', phone: '01234567890', classes: ['c41', 'c42', 'c51'] },
    { id: 't4', name: 'أ. شريف عادل', subject: 'sci', phone: '01098765432', classes: ['c41', 'c42', 'c51'] },
    { id: 't5', name: 'أ. نهى سمير', subject: 'en', phone: '01187654321', classes: ['c41', 'c42', 'c51'] },
    { id: 't6', name: 'أ. ياسر فهمي', subject: 'ss', phone: '01276543210', classes: ['c41', 'c51'] }
  ];

  var students = [];
  var n = 0;
  classes.forEach(function (c, ci) {
    for (var i = 0; i < 12; i++) {
      var name = DEMO_NAMES[n % DEMO_NAMES.length];
      students.push({
        id: 's' + (++n),
        code: '2027' + String(1000 + n),
        name: name,
        classId: c.id,
        gender: i % 2 === 0 ? 'ولد' : 'بنت',
        guardian: GUARDIANS[(n + ci) % GUARDIANS.length],
        phone: '010' + String(10000000 + Math.floor(rnd() * 89999999)).slice(0, 8),
        status: 'منتظم'
      });
    }
  });

  /* امتحانات الفصل الأول: نصف الفصل + آخر الفصل لكل مادة ولكل فصل */
  var exams = [];
  var marks = [];
  var coursework = [];
  var eid = 0, mid = 0;
  classes.forEach(function (c) {
    subjects.forEach(function (sub) {
      var ex1 = 'e' + (++eid);
      exams.push({ id: ex1, classId: c.id, subject: sub.id, term: 'term1', title: 'امتحان نصف الفصل', type: 'تحريري', date: '2026-11-12', max: 80 });
      var ex2 = 'e' + (++eid);
      exams.push({ id: ex2, classId: c.id, subject: sub.id, term: 'term1', title: 'امتحان آخر الفصل', type: 'تحريري', date: '2026-12-21', max: 80 });
      var skip = (c.id === 'c51' && (sub.id === 'ss' || sub.id === 're'));
      if (skip) return;
      students.filter(function (s) { return s.classId === c.id; }).forEach(function (s) {
        var base = 56 + Math.floor(rnd() * 24);
        marks.push({ id: 'm' + (++mid), examId: ex1, studentId: s.id, mark: base, absent: false });
        var m2 = Math.max(42, Math.min(80, base + Math.floor(rnd() * 12) - 4));
        marks.push({ id: 'm' + (++mid), examId: ex2, studentId: s.id, mark: m2, absent: rnd() < 0.04 });
        coursework.push({
          id: 'cw-' + s.id + '-' + sub.id,
          studentId: s.id, subject: sub.id, term: 'term1',
          participation: 3 + Math.floor(rnd() * 3),
          homework: 3 + Math.floor(rnd() * 3),
          behavior: 4 + Math.floor(rnd() * 2),
          quizzes: 2 + Math.floor(rnd() * 4)
        });
      });
    });
  });

  var out = {
    school: {
      name: 'مدرسة النور الابتدائية',
      admin: 'إدارة غرب الإسكندرية',
      year: '2026 / 2027',
      term: 'term1',
      principal: 'أ. د. سامية عبد الحكيم',
      phone: '0342612345',
      address: 'شارع المدارس — العجمي، الإسكندرية'
    },
    subjects: subjects,
    classes: classes,
    teachers: teachers,
    students: students,
    exams: exams,
    marks: marks,
    coursework: coursework,
    weights: { coursework: 20, exam: 80 },
    roles: [
      { id: 'admin', name: 'مدير المدرسة', desc: 'كل الصلاحيات: كنترول، نتائج، شهادات، إعدادات' },
      { id: 'teacher', name: 'مدرس', desc: 'يرصد درجات مادته وفصوله بس' },
      { id: 'accountant', name: 'محاسب', desc: 'الحسابات والأقساط وتقفيل الخزينة' },
      { id: 'registrar', name: 'شؤون الطلبة', desc: 'الطلبة والحافلات والمكتبة والمخازن' },
      { id: 'parent', name: 'ولي أمر', desc: 'يشوف نتيجة ابنه وشهادته بس' }
    ]
  };
  out.users = seedUsers(out.teachers, out.students);
  var m = seedMoney(out.students, out.classes);
  for (var k in m) out[k] = m[k];
  var ac = seedAcademy(out.teachers, out.subjects);
  out.academy = ac.academy;
  var vd = seedVideos(out.teachers, ac.academy);
  out.videos = vd.videos;
  out.videoLinks = [];
  var hr = seedHR(out.teachers);
  out.employees = hr.employees;
  out.attendance = hr.attendance;
  out.deductions = hr.deductions;
  var fc = seedFacilities(out.students);
  out.books = fc.books; out.loans = fc.loans; out.stockItems = fc.stockItems;
  out.stockMoves = fc.stockMoves; out.clinicVisits = fc.clinicVisits;
  var bs = seedBus(out.students);
  out.busRoutes = bs.busRoutes;
  out.busSubs = bs.busSubs;
  out.busAttendance = bs.busAttendance;
  out.v = SEED_V;
  return out;
}

/* ===== بيانات الموديول ٢: الحسابات والأقساط (وبنية الاشتراكات للأكاديمية) ===== */
function seedMoney(students, classes) {
  var rnd = _rnd(77001122);
  var accounts = [
    { id: 'acc-cash', name: 'خزينة المدرسة', type: 'خزينة', opening: 45000 },
    { id: 'acc-bank', name: 'بنك مصر — الحساب الجاري', type: 'بنك', opening: 420000, number: '1002345678' },
    { id: 'acc-rev', name: 'إيرادات المصروفات الدراسية', type: 'إيراد', ledger: true },
    { id: 'acc-exp', name: 'مصروفات التشغيل', type: 'مصروف', ledger: true }
  ];
  var invoices = [], installments = [], payments = [], expenses = [], subscriptions = [];
  var methods = ['نقدي', 'تحويل بنكي', 'محفظة إلكترونية', 'شيك'];
  var invN = 0, payN = 0;
  students.forEach(function (st, i) {
    var total = st.classId === 'c51' ? 5200 : 4500;
    var invId = 'inv-' + (++invN);
    var no = 'ف-' + String(1001 + invN);
    invoices.push({
      id: invId, no: no, studentId: st.id, classId: st.classId,
      date: '2026-09-05', dueDate: '2026-09-20', term: 'term1',
      items: [
        { desc: 'مصروفات الفصل الدراسي الأول', amount: total - 700 },
        { desc: 'أنشطة ووسائل تعليمية', amount: 700 }
      ],
      total: total
    });
    /* خطة تقسيط: 3 أقساط 40% / 30% / 30% */
    var p1 = Math.round(total * 0.4), p2 = Math.round(total * 0.3), p3 = total - p1 - p2;
    installments.push({ id: invId + '-a1', invoiceId: invId, no: 1, dueDate: '2026-09-20', amount: p1 });
    installments.push({ id: invId + '-a2', invoiceId: invId, no: 2, dueDate: '2026-11-20', amount: p2 });
    installments.push({ id: invId + '-a3', invoiceId: invId, no: 3, dueDate: '2027-01-20', amount: p3 });

    var roll = rnd();
    var paidRatio = roll < 0.45 ? 1 : roll < 0.72 ? 0.7 : roll < 0.88 ? 0.4 : 0;
    if (paidRatio > 0) {
      var amount = Math.round(total * paidRatio / 50) * 50;
      var first = Math.min(amount, p1);
      payments.push({
        id: 'pay-' + (++payN), no: 'ق-' + String(1001 + payN), invoiceId: invId, studentId: st.id,
        date: '2026-09-' + String(10 + (i % 15)).padStart(2, '0'),
        amount: first, method: methods[i % methods.length],
        accountId: i % 3 === 0 ? 'acc-bank' : 'acc-cash', note: 'القسط الأول'
      });
      if (amount > first) {
        payments.push({
          id: 'pay-' + (++payN), no: 'ق-' + String(1001 + payN), invoiceId: invId, studentId: st.id,
          date: '2026-11-' + String(8 + (i % 18)).padStart(2, '0'),
          amount: amount - first, method: methods[(i + 2) % methods.length],
          accountId: i % 4 === 0 ? 'acc-bank' : 'acc-cash', note: 'القسط التاني'
        });
      }
    }
  });

  var expSeed = [
    ['2026-09-28', 'مرتبات', 'مرتبات شهر سبتمبر — ٩ موظفين', 64000, 'acc-bank'],
    ['2026-10-05', 'كهرباء ومياه', 'فاتورة الكهرباء — سبتمبر', 3850, 'acc-cash'],
    ['2026-10-12', 'صيانة', 'صيانة دورات المياه بالدور الأول', 2400, 'acc-cash'],
    ['2026-10-20', 'مستلزمات', 'أدوات مكتبية وورق تصوير', 1950, 'acc-cash'],
    ['2026-10-29', 'مرتبات', 'مرتبات شهر أكتوبر — ٩ موظفين', 64000, 'acc-bank'],
    ['2026-11-06', 'مواصلات', 'اشتراك أتوبيس المدرسة — نوفمبر', 7200, 'acc-bank'],
    ['2026-11-15', 'أنشطة', 'رحلة الصف الرابع لحدائق أنطونيادس', 4600, 'acc-cash'],
    ['2026-11-24', 'نظافة', 'مستلزمات نظافة شهرية', 1250, 'acc-cash'],
    ['2026-11-29', 'مرتبات', 'مرتبات شهر نوفمبر — ٩ موظفين', 64000, 'acc-bank'],
    ['2026-12-04', 'صيانة', 'إصلاح سبورات ذكية — فصل رابع/ب', 3100, 'acc-cash'],
    ['2026-12-11', 'كهرباء ومياه', 'فاتورة المياه — نوفمبر', 1680, 'acc-cash'],
    ['2026-12-18', 'مستلزمات', 'طباعة أوراق الامتحانات', 2750, 'acc-cash'],
    ['2026-12-27', 'أنشطة', 'حفل نهاية الفصل — تجهيزات', 5400, 'acc-cash'],
    ['2026-12-29', 'مرتبات', 'مرتبات شهر ديسمبر — ٩ موظفين', 64000, 'acc-bank']
  ];
  expSeed.forEach(function (e, i) {
    expenses.push({ id: 'exp-' + (i + 1), no: 'ص-' + String(1001 + i), date: e[0], category: e[1], desc: e[2], amount: e[3], accountId: e[4] });
  });

  /* اشتراكات — الطبقة اللي هتركب عليها الأكاديمية والدفع */
  var subs = [
    ['s3', 'مجموعة الرياضيات — الأحد والثلاثاء', 'أ. منى عبد الغني', '2026-10-01', '2026-12-31', 600],
    ['s7', 'مجموعة الرياضيات — الأحد والثلاثاء', 'أ. منى عبد الغني', '2026-10-01', '2026-12-31', 600],
    ['s12', 'كورس تأسيس عربي', 'أ. سعاد منير', '2026-10-15', '2027-01-15', 750],
    ['s18', 'كورس تأسيس عربي', 'أ. سعاد منير', '2026-10-15', '2027-01-15', 750],
    ['s21', 'مجموعة العلوم — السبت', 'أ. شريف عادل', '2026-11-01', '2027-01-31', 500],
    ['s26', 'كورس إنجليزي مكثف', 'أ. نهى سمير', '2026-11-01', '2027-02-01', 900],
    ['s30', 'كورس إنجليزي مكثف', 'أ. نهى سمير', '2026-11-01', '2027-02-01', 900],
    ['s33', 'مجموعة العلوم — السبت', 'أ. شريف عادل', '2026-11-01', '2027-01-31', 500],
    ['s5', 'مراجعة دراسات اجتماعية', 'أ. ياسر فهمي', '2026-12-01', '2027-01-15', 400],
    ['s15', 'مراجعة دراسات اجتماعية', 'أ. ياسر فهمي', '2026-12-01', '2027-01-15', 400]
  ];
  subs.forEach(function (x, i) {
    var inv = invoices.filter(function (v) { return v.studentId === x[0]; })[0];
    subscriptions.push({
      id: 'sub-' + (i + 1), studentId: x[0], title: x[1], teacher: x[2],
      from: x[3], to: x[4], price: x[5], invoiceId: inv ? inv.id : '',
      status: new Date(x[4]) >= new Date('2027-01-02') ? 'ساري' : 'منتهي'
    });
  });

  return { accounts: accounts, invoices: invoices, installments: installments, payments: payments, expenses: expenses, subscriptions: subs.length ? subscriptions : [] };
}


/* ===== بيانات الأكاديمية (موديول ٣) ===== */
function seedAcademy(teachers, subjects) {
  var palettes = [
    ['#1e3a8a', '#172554', '#dbeafe'],
    ['#0f766e', '#0b5a54', '#ccfbf1'],
    ['#7c3aed', '#5b21b6', '#ede9fe'],
    ['#b45309', '#78350f', '#fef3c7'],
    ['#0e7490', '#155e75', '#cffafe'],
    ['#b91c1c', '#7f1d1d', '#fee2e2']
  ];
  var badges = ['خبرة ١٢ سنة', 'مدرسة أولى', 'خبرة ٨ سنين', 'مدرس أول', 'خبرة ١٠ سنين', 'خبرة ٧ سنين'];
  var bios = [
    'شرح مبسط خطوة بخطوة، متابعة أسبوعية مع ولي الأمر، وامتحانات قصيرة بعد كل درس.',
    'تأسيس قوي من الأول، وحل تدريبات الكتاب المدرسي كاملة مع مراجعة قبل الامتحان.',
    'حصص صغيرة (٨ طلاب كحد أقصى) عشان كل طالب ياخد حقه في الشرح.',
    'شرح بالعامية المصرية مع أمثلة من الحياة، وواجب بيتصحح قبل الحصة اللي بعدها.',
    'متابعة يومية على الواتساب، وتقرير شهري لمستوى الطالب.',
    'مراجعات نهائية وامتحانات على نمط امتحان الوزارة.'
  ];
  var titles = {
    ar: ['مجموعة اللغة العربية — تأسيس', 'مراجعة نحو وقواعد', 'كورس القراءة والكتابة'],
    math: ['مجموعة الرياضيات — تأسيس', 'كورس تأسيس رياضيات', 'مراجعة حساب وهندسة'],
    sci: ['مجموعة العلوم', 'كورس تجارب وعلوم', 'مراجعة علوم آخر العام'],
    en: ['كورس إنجليزي مكثف', 'مجموعة إنجليزي — محادثة', 'تأسيس قراءة إنجليزي'],
    ss: ['مراجعة دراسات اجتماعية', 'كورس تاريخ وجغرافيا'],
    re: ['حفظ وتلاوة القرآن', 'مجموعة تربية دينية']
  };
  var schedules = ['الأحد والثلاثاء من ٤ لـ٦ م', 'السبت من ١٠ لـ١٢ ص', 'الاثنين والأربع من ٥ لـ٧ م', 'الخميس من ٣ لـ٥ م'];
  var academy = {};
  teachers.forEach(function (t, i) {
    var pal = palettes[i % palettes.length];
    var list = (titles[t.subject] || titles.ar).slice(0, 2 + (i % 2));
    academy[t.id] = {
      name: t.name,
      line: (subjects.filter(function (s) { return s.id === t.subject; })[0] || {}).name || '',
      badge: badges[i % badges.length],
      bio: bios[i % bios.length],
      color: pal[0], colorDark: pal[1], colorSoft: pal[2],
      letter: t.name.replace('أ. ', '').trim().charAt(0),
      wa: t.phone, tel: t.phone,
      courses: list.map(function (title, j) {
        return {
          title: title,
          schedule: schedules[(i + j) % schedules.length],
          seats: String(8 + ((i + j) % 5) * 2),
          price: 500 + ((i + j) % 4) * 150
        };
      })
    };
  });
  return { academy: academy };
}


/* ===== دروس الفيديو (موديول ٤) ===== */
function seedVideos(teachers, academy) {
  var videos = [];
  var n = 0;
  teachers.forEach(function (t) {
    var a = academy[t.id] || { courses: [] };
    (a.courses || []).slice(0, 2).forEach(function (c, j) {
      videos.push({
        id: 'vid-' + (++n),
        teacherId: t.id,
        title: (j === 0 ? 'الدرس الأول' : 'الدرس التاني') + ' — ' + c.title,
        course: c.title,
        duration: String(10 + ((n * 3) % 12)),
        src: 'media/demo.mp4',
        created: '2026-12-' + String(10 + n).padStart(2, '0')
      });
    });
  });
  return { videos: videos };
}


/* ===== الموارد البشرية (موديول ٥) ===== */
function seedHR(teachers) {
  var employees = [];
  var staff = [
    ['أ. سامية عبد الحكيم', 'مدير المدرسة', 'إداري', 18000, 2000, '01000000001'],
    ['أ. هدى مصطفى', 'وكيلة المرحلة', 'إداري', 12000, 1200, '01000000002'],
    ['أ. إيمان فؤاد', 'شؤون طلاب', 'إداري', 8500, 800, '01000000003'],
    ['أ. مجدي شاكر', 'محاسب', 'إداري', 11000, 1000, '01000000004'],
    ['أ. رانيا سامي', 'سكرتارية', 'إداري', 7000, 600, '01000000005'],
    ['د. شيماء عبد اللطيف', 'طبيبة المدرسة', 'خدمات', 9000, 700, '01000000006'],
    ['أ. منال سعيد', 'عاملة نظافة', 'خدمات', 4500, 300, '01000000007'],
    ['أ. حسن عبد الهادي', 'عامل صيانة', 'خدمات', 5000, 300, '01000000008'],
    ['أ. رجب محمود', 'سائق الأتوبيس', 'خدمات', 6500, 500, '01000000009'],
    ['أ. أميرة نبيل', 'مشرفة أتوبيس', 'خدمات', 5000, 400, '01000000010']
  ];
  var n = 0;
  staff.forEach(function (x) {
    employees.push({
      id: 'emp-' + (++n), name: x[0], job: x[1], dept: x[2], salary: x[3], allowance: x[4],
      phone: x[5], status: 'شغال', hire: '2023-09-01'
    });
  });
  teachers.forEach(function (t) {
    employees.push({
      id: 'emp-' + (++n), name: t.name, job: 'مدرس ' + (t.subject === 'ar' ? 'لغة عربية' : t.subject === 'math' ? 'رياضيات' : t.subject === 'sci' ? 'علوم' : t.subject === 'en' ? 'إنجليزي' : t.subject === 'ss' ? 'دراسات' : 'تربية دينية'),
      dept: 'تعليمي', salary: 9500 + (n % 3) * 500, allowance: 900,
      phone: t.phone, status: 'شغال', hire: '2024-02-15'
    });
  });

  var attendance = [];
  var today = new Date();
  for (var d = 0; d < 6; d++) {
    var day = new Date(today.getFullYear(), today.getMonth(), today.getDate() - d);
    var iso = day.getFullYear() + '-' + String(day.getMonth() + 1).padStart(2, '0') + '-' + String(day.getDate()).padStart(2, '0');
    employees.forEach(function (e, i) {
      var r = (i + d * 3) % 11;
      var status = r === 0 ? 'غايب' : r === 1 ? 'متأخر' : 'حاضر';
      attendance.push({
        id: 'att-' + iso + '-' + e.id, empId: e.id, date: iso, status: status,
        in: status === 'غايب' ? '' : (status === 'متأخر' ? '08:47' : '07:55'),
        out: status === 'غايب' ? '' : '14:05'
      });
    });
  }
  var deductions = [
    { id: 'ded-1', empId: 'emp-11', month: today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0'), type: 'سلفة', amount: 1500, note: 'سلفة نصف الشهر' },
    { id: 'ded-2', empId: 'emp-7', month: today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0'), type: 'تأمينات', amount: 320, note: 'حصة التأمينات' }
  ];
  return { employees: employees, attendance: attendance, deductions: deductions };
}


/* ===== الحافلات (موديول ٦) ===== */
function seedBus(students) {
  var busRoutes = [
    { id: 'rt-1', name: 'العجمي — البيطاش', driver: 'أ. رجب محمود', supervisor: 'أ. أميرة نبيل', plate: 'أ ب ج ١٢٣٤', capacity: '24', price: 600, time: '٦:٣٠ ص', stops: ['العجمي', 'البيطاش', 'الهانوفيل', 'المدرسة'] },
    { id: 'rt-2', name: 'سيدي بشر — فيكتوريا', driver: 'أ. سمير فتحي', supervisor: 'أ. نهى كمال', plate: 'د هـ و ٥٦٧٨', capacity: '22', price: 650, time: '٦:٤٥ ص', stops: ['سيدي بشر', 'فيكتوريا', 'كليوباترا', 'المدرسة'] },
    { id: 'rt-3', name: 'محرم بك — العطارين', driver: 'أ. عادل رشدي', supervisor: 'أ. سمر يوسف', plate: 'ط ي ك ٩٠١٢', capacity: '20', price: 550, time: '٦:٢٠ ص', stops: ['محرم بك', 'العطارين', 'المنشية', 'المدرسة'] }
  ];
  var month = new Date().toISOString().slice(0, 7);
  var busSubs = [], busAttendance = [];
  var picks = students.slice(0, 21);
  picks.forEach(function (s, i) {
    var r = busRoutes[i % 3];
    busSubs.push({
      id: 'bsub-' + (i + 1), studentId: s.id, routeId: r.id, month: month,
      price: r.price, paid: i % 4 !== 0
    });
  });
  var today = new Date();
  for (var d = 0; d < 3; d++) {
    var day = new Date(today.getFullYear(), today.getMonth(), today.getDate() - d);
    var iso = day.getFullYear() + '-' + String(day.getMonth() + 1).padStart(2, '0') + '-' + String(day.getDate()).padStart(2, '0');
    busSubs.forEach(function (sub, i) {
      var r = (i + d) % 9;
      busAttendance.push({
        id: 'batt-' + iso + '-' + sub.id, routeId: sub.routeId, studentId: sub.studentId, date: iso,
        status: r === 0 ? 'غايب' : r === 1 ? 'نزل' : 'ركب'
      });
    });
  }
  return { busRoutes: busRoutes, busSubs: busSubs, busAttendance: busAttendance };
}


/* ===== المكتبة والمخازن والعيادة (موديول ٧) ===== */
function seedFacilities(students) {
  var books = [
    ['قصص الأنبياء', 'أحمد بهجت', 'دين', 6], ['الأيام', 'طه حسين', 'عربي', 4],
    ['رياضيات رابع ابتدائي', 'وزارة التربية والتعليم', 'رياضيات', 12], ['العلوم للصف الخامس', 'وزارة التربية والتعليم', 'علوم', 10],
    ['حكايات جدتي', 'يعقوب الشاروني', 'عربي', 5], ['أطلس العالم المصور', 'دار المعارف', 'دراسات', 3],
    ['إنجليزي للصف الرابع', 'دار أكسفورد', 'إنجليزي', 8], ['القراءة العربية الميسرة', 'مصطفى محمود', 'عربي', 7],
    ['عالم الحيوان للأطفال', 'دار الشروق', 'علوم', 5], ['قصص القرآن للأطفال', 'محمود المصري', 'دين', 9],
    ['الهندسة ببساطة', 'مجدي صادق', 'رياضيات', 4], ['رحلات في الجغرافيا', 'أنيس منصور', 'دراسات', 3]
  ].map(function (b, i) { return { id: 'bk-' + (i + 1), title: b[0], author: b[1], subject: b[2], copies: b[3] }; });

  var loans = [];
  students.slice(0, 9).forEach(function (s, i) {
    loans.push({
      id: 'ln-' + (i + 1), bookId: books[i % books.length].id, studentId: s.id,
      date: shiftDaysISO(todayISO(), -(6 + i * 3)), dueDate: shiftDaysISO(todayISO(), 8 - i * 3),
      returned: i > 6
    });
  });

  var stockItems = [
    ['ورق تصوير مقاس أ٤', 'قرطاسية', 'رزمة', 40, 15, 85], ['حبر طابعة أسود', 'قرطاسية', 'خرطوشة', 6, 4, 320],
    ['طباشير', 'وسائل', 'علبة', 12, 10, 25], ['مناديل ورقية', 'نظافة', 'كرتونة', 8, 5, 180],
    ['صابون سائل', 'نظافة', 'جالون', 4, 6, 95], ['لمبات موفرة للكهرباء', 'صيانة', 'لمبة', 22, 10, 45],
    ['أقلام سبورة', 'وسائل', 'علبة', 3, 5, 60], ['كراسات ٤٠ ورقة', 'قرطاسية', 'رزمة', 30, 20, 120],
    ['شاش عرض', 'صيانة', 'قطعة', 2, 1, 1500], ['مطهر أرضيات', 'نظافة', 'جالون', 5, 4, 140]
  ].map(function (x, i) { return { id: 'it-' + (i + 1), name: x[0], category: x[1], unit: x[2], qty: x[3], minQty: x[4], price: x[5] }; });

  var stockMoves = [
    { id: 'mv-1', itemId: 'it-1', type: 'صرف', qty: 5, date: shiftDaysISO(todayISO(), -2), note: 'امتحانات الفصل' },
    { id: 'mv-2', itemId: 'it-2', type: 'صرف', qty: 2, date: shiftDaysISO(todayISO(), -4), note: 'طباعة نتائج' },
    { id: 'mv-3', itemId: 'it-6', type: 'إضافة', qty: 10, date: shiftDaysISO(todayISO(), -6), note: 'شراء من المورد' }
  ];

  var complaints = [
    ['صداع', '37.1', 'كمادات ومسكن'], ['مغص', '37.4', 'دواء مغص ومراقبة'],
    ['جرح في الركبة', '36.9', 'تطهير وضمادة'], ['حرارة', '38.6', 'خافض حرارة واتصال بولي الأمر'],
    ['نزيف من الأنف', '37.0', 'إسعافات أولية'], ['دوخة', '37.2', 'راحة ووجبة خفيفة'],
    ['حساسية جلدية', '37.3', 'كريم ومراقبة'], ['ألم في الأسنان', '37.0', 'كمادات واتصال بولي الأمر']
  ];
  var clinicVisits = complaints.map(function (c, i) {
    return {
      id: 'cv-' + (i + 1), studentId: students[(i * 4) % students.length].id,
      date: shiftDaysISO(todayISO(), i < 2 ? 0 : -(i + 1)),
      complaint: c[0], temp: c[1], action: c[2], nurse: 'د. شيماء عبد اللطيف',
      follow: i % 4 === 1
    };
  });

  return { books: books, loans: loans, stockItems: stockItems, stockMoves: stockMoves, clinicVisits: clinicVisits };
}
function shiftDaysISO(iso, n) {
  var p = String(iso).split('-').map(Number);
  var d = new Date(p[0], p[1] - 1, p[2] + n);
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}


/* ===== المستخدمين (كل دور له حساب بكود) ===== */
function seedUsers(teachers, students) {
  var t = teachers[0], st = students[0];
  /* الدخول: تليفون أو اسم مستخدم + كود (الأكواد مشفّرة) */
  return [
    { id: 'u-1', name: 'سامية عبد الحكيم', role: 'admin', username: 'samia', phone: '01000000001', code: 'hyhvpdx', active: true },
    { id: 'u-2', name: 'محمود فتحي', role: 'accountant', username: 'mahmoud', phone: '01000000002', code: 'hyhwepx', active: true },
    { id: 'u-3', name: 'هالة سمير', role: 'registrar', username: 'hala', phone: '01000000003', code: 'hyhx77p', active: true },
    { id: 'u-4', name: t ? t.name : 'منى عبد الغني', role: 'teacher', teacherId: t ? t.id : '', username: 'soad', phone: '01000000004', code: 'hyhrx8l', active: true },
    { id: 'u-5', name: 'أحمد عبد الرحمن', role: 'parent', studentId: st ? st.id : '', username: 'ahmed', phone: '01000000005', code: 'hyhspqd', active: true }
  ];
}
