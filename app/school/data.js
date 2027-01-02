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

var SEED_V = 18;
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
      exams.push({ id: ex1, classId: c.id, subject: sub.id, term: 'term1', title: 'امتحان نصف الترم', type: 'تحريري', date: '2026-11-12', max: 80 });
      var ex2 = 'e' + (++eid);
      exams.push({ id: ex2, classId: c.id, subject: sub.id, term: 'term1', title: 'امتحان آخر الترم', type: 'تحريري', date: '2026-12-21', max: 80 });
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
  out.qbank = seedQBank();
  var gs = seedGen(out.qbank);
  out.genExams = gs.exams;
  out.genAttempts = gs.attempts;
  out.exams.push(gs.examRow);
  var sa = seedStudentAtt(out.students, out.classes);
  out.attStudents = sa.attStudents;
  out.attNotices = sa.attNotices;
  var bs = seedBus(out.students);
  out.busRoutes = bs.busRoutes;
  out.busSubs = bs.busSubs;
  out.busAttendance = bs.busAttendance;
  out.busTrips = bs.busTrips;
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
    var base = st.classId === 'c51' ? 5200 : 4500;
    /* تنويع الديمو: كل طالب بمبلغ واستحقاق مختلف شوية */
    var total = base + (i % 5) * 300 - (i % 3) * 150;
    var dDay = String(12 + (i % 16)).padStart(2, '0');
    var invDay = String(3 + (i % 6)).padStart(2, '0');
    var invId = 'inv-' + (++invN);
    var no = 'ف-' + String(1001 + invN);
    invoices.push({
      id: invId, no: no, studentId: st.id, classId: st.classId,
      date: '2026-09-' + invDay, dueDate: '2026-09-' + dDay, term: 'term1',
      items: [
        { desc: 'مصروفات الفصل الدراسي الأول', amount: total - 700 },
        { desc: 'أنشطة ووسائل تعليمية', amount: 700 }
      ],
      total: total
    });
    /* خطة تقسيط: 3 أقساط 40% / 30% / 30% */
    var p1 = Math.round(total * 0.4), p2 = Math.round(total * 0.3), p3 = total - p1 - p2;
    installments.push({ id: invId + '-a1', invoiceId: invId, no: 1, dueDate: '2026-09-' + dDay, amount: p1 });
    installments.push({ id: invId + '-a2', invoiceId: invId, no: 2, dueDate: '2026-11-' + dDay, amount: p2 });
    installments.push({ id: invId + '-a3', invoiceId: invId, no: 3, dueDate: '2027-01-' + dDay, amount: p3 });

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
    ['أ. سامية عبد الحكيم', 'مدير المدرسة', 'إداري', 18000, 2000, '01110000001'],
    ['أ. هدى مصطفى', 'وكيلة المرحلة', 'إداري', 12000, 1200, '01110000002'],
    ['أ. إيمان فؤاد', 'شؤون طلاب', 'إداري', 8500, 800, '01110000003'],
    ['أ. مجدي شاكر', 'محاسب', 'إداري', 11000, 1000, '01110000004'],
    ['أ. رانيا سامي', 'سكرتارية', 'إداري', 7000, 600, '01110000005'],
    ['د. شيماء عبد اللطيف', 'طبيبة المدرسة', 'خدمات', 9000, 700, '01110000006'],
    ['أ. منال سعيد', 'عاملة نظافة', 'خدمات', 4500, 300, '01110000007'],
    ['أ. حسن عبد الهادي', 'عامل صيانة', 'خدمات', 5000, 300, '01110000008'],
    ['أ. رجب محمود', 'سائق الأتوبيس', 'خدمات', 6500, 500, '01110000009'],
    ['أ. أميرة نبيل', 'مشرفة أتوبيس', 'خدمات', 5000, 400, '01110000010']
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
      var status = r === 0 ? 'غايب' : r === 1 ? 'متأخر' : r === 2 ? 'إذن' : 'حاضر';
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
    { id: 'rt-1', name: 'العجمي — البيطاش', driver: 'أ. رجب محمود', driverPhone: '01224558870', supervisor: 'أ. أميرة نبيل', supervisorPhone: '01118772341', plate: 'أ ب ج ١٢٣٤', capacity: '24', price: 600, time: '٦:٣٠ ص', stops: ['العجمي', 'البيطاش', 'الهانوفيل', 'المدرسة'] },
    { id: 'rt-2', name: 'سيدي بشر — فيكتوريا', driver: 'أ. سمير فتحي', driverPhone: '01277663418', supervisor: 'أ. نهى كمال', supervisorPhone: '01145220987', plate: 'د هـ و ٥٦٧٨', capacity: '22', price: 650, time: '٦:٤٥ ص', stops: ['سيدي بشر', 'فيكتوريا', 'كليوباترا', 'المدرسة'] },
    { id: 'rt-3', name: 'محرم بك — العطارين', driver: 'أ. عادل رشدي', driverPhone: '01233990452', supervisor: 'أ. سمر يوسف', supervisorPhone: '01160081234', plate: 'ط ي ك ٩٠١٢', capacity: '20', price: 550, time: '٦:٢٠ ص', stops: ['محرم بك', 'العطارين', 'المنشية', 'المدرسة'] }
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
      var st = (d === 0 && i < 5) ? 'ركب' : (r === 0 ? 'غايب' : r === 1 ? 'نزل' : 'ركب');
      busAttendance.push({
        id: 'batt-' + iso + '-' + sub.id, routeId: sub.routeId, studentId: sub.studentId, date: iso,
        status: st
      });
    });
  }
  /* حالة الباص النهاردة: خط وصل، خط في الطريق، خط لسه — والعودة لسه للكل */
  var busTrips = [];
  var t0 = todayISO();
  var morning = [['وصل', '07:48'], ['اتحرك', '07:06'], ['لسه', '']];
  busRoutes.forEach(function (r, i) {
    var m = morning[i] || ['لسه', ''];
    busTrips.push({ id: 'trip-' + r.id + '-' + t0 + '-am', routeId: r.id, date: t0, dir: 'صباح', status: m[0], at: m[1] ? t0 + ' ' + m[1] : '' });
    busTrips.push({ id: 'trip-' + r.id + '-' + t0 + '-pm', routeId: r.id, date: t0, dir: 'عصر', status: 'لسه', at: '' });
  });
  return { busRoutes: busRoutes, busSubs: busSubs, busAttendance: busAttendance, busTrips: busTrips };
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



/* ===== بيانات الموديول: حضور الطلبة اليومي + إشعارات أولياء الأمور ===== */
function seedStudentAtt(students, classes) {
  var att = [], notices = [];
  var today = todayISO();
  var days = [];
  for (var back = 1; days.length < 10; back++) {
    var iso = shiftDaysISO(today, -back);
    var dow = new Date(iso + 'T12:00:00').getDay();
    if (dow === 5 || dow === 6) continue;   /* الجمعة والسبت أجازة */
    days.push(iso);
  }
  var r = _rnd(771902);
  function pick() {
    var x = r();
    if (x < 0.86) return 'حاضر';
    if (x < 0.905) return 'متأخر';
    if (x < 0.95) return 'إذن';
    return 'غايب';
  }
  students.forEach(function (s) {
    days.forEach(function (d) {
      var st = pick();
      att.push({
        id: 'satt-' + s.id + '-' + d, studentId: s.id, date: d, status: st,
        note: '', in: st === 'متأخر' ? '08:' + (10 + Math.floor(r() * 25)) : ''
      });
    });
  });
  /* النهاردة: أول صفين اتحضروا، والتالت لسه — عشان الحالتين يبانوا */
  var done = classes.slice(0, 2).map(function (c) { return c.id; });
  students.filter(function (s) { return done.indexOf(s.classId) >= 0; }).forEach(function (s) {
    var st = pick();
    att.push({
      id: 'satt-' + s.id + '-' + today, studentId: s.id, date: today, status: st,
      note: '', in: st === 'متأخر' ? '08:2' + Math.floor(r() * 9) : ''
    });
  });
  /* إشعارات اتبعتت لغياب النهاردة (نصهم) */
  att.filter(function (a) { return a.date === today && a.status === 'غايب'; }).forEach(function (a, i) {
    if (i % 2 === 0) {
      notices.push({
        id: 'snt-' + a.studentId + '-' + a.date, studentId: a.studentId, date: a.date,
        at: today + ' 08:4' + (i % 9), channel: 'واتساب', by: 'أ. سامية عبد الحكيم'
      });
    }
  });
  return { attStudents: att, attNotices: notices };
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

/* ===== بنك الأسئلة + امتحان مولّد (ديمو) ===== */
function seedQBank() {
  function q(sub, n, level, type, unit, text, data) {
    var o = { id: 'q-' + sub + '-' + n, subject: sub, level: level, type: type, unit: unit, text: text, marks: ({ easy: 1, medium: 2, hard: 3 })[level] };
    if (type === 'mcq') { o.choices = data.slice(0, data.length - 1); o.answer = data[data.length - 1]; }
    else if (type === 'tf') { o.answer = data; }
    else { o.accept = data; }
    return o;
  }
  return [
    /* عربي */
    q('ar', 1, 'easy', 'mcq', 'النحو', 'كلمة (مدرسة) نوعها إيه؟', ['اسم', 'فعل', 'حرف', 0]),
    q('ar', 2, 'easy', 'tf', 'النحو', 'الفعل يدل على حدث وزمن.', true),
    q('ar', 3, 'easy', 'short', 'المفردات', 'اكتب مضاد كلمة (كبير).', ['صغير', 'ضئيل']),
    q('ar', 4, 'medium', 'mcq', 'النحو', '(الطلاب يكتبون الدرس) — نوع الجملة؟', ['فعلية', 'اسمية', 'شبه جملة', 0]),
    q('ar', 5, 'medium', 'short', 'الصرف', 'اجمع كلمة (كتاب).', ['كتب', 'كتابات']),
    q('ar', 6, 'medium', 'tf', 'النحو', 'الفاعل دائمًا مرفوع.', true),
    q('ar', 7, 'hard', 'mcq', 'النحو', '(لن) أداة نصب ولا جزم؟', ['نصب', 'جزم', 'رفع', 0]),
    q('ar', 8, 'hard', 'short', 'الإعراب', 'في جملة (الطالبُ مجتهدٌ): إعراب كلمة (مجتهد)؟', ['خبر', 'خبر مرفوع']),
    q('ar', 9, 'hard', 'tf', 'الإملاء', 'الهمزة في كلمة (سؤال) همزة وسطية على واو.', true),
    /* رياضيات */
    q('math', 1, 'easy', 'mcq', 'الكسور', '٣/٤ + ١/٤ = ؟', ['١', '٢/٤', '١/٢', 0]),
    q('math', 2, 'easy', 'short', 'الضرب', '٧ × ٨ = ؟', ['٥٦', '56']),
    q('math', 3, 'easy', 'tf', 'الهندسة', 'كل مربع مستطيل.', true),
    q('math', 4, 'medium', 'mcq', 'الهندسة', 'محيط مربع طول ضلعه ٥ سم = ؟', ['٢٠ سم', '٢٥ سم', '١٠ سم', 0]),
    q('math', 5, 'medium', 'short', 'القسمة', '٥٠٠ ÷ ٢٥ = ؟', ['٢٠', '20']),
    q('math', 6, 'medium', 'tf', 'الكسور', 'الكسر ١/٢ يساوي الكسر ٢/٤.', true),
    q('math', 7, 'hard', 'mcq', 'الكسور', '٢/٣ من ١٨ = ؟', ['١٢', '١٠', '١٤', 0]),
    q('math', 8, 'hard', 'short', 'المساحة', 'مساحة مستطيل طوله ٦ سم وعرضه ٤ سم = ؟ (بالسنتيمتر المربع)', ['٢٤', '24']),
    q('math', 9, 'hard', 'tf', 'الأعداد', 'العدد ١ ليس أوليًا ولا مركبًا.', true),
    /* علوم */
    q('sci', 1, 'easy', 'mcq', 'الجسم', 'الجهاز اللي بيضخ الدم في الجسم؟', ['القلب', 'الرئة', 'المعدة', 0]),
    q('sci', 2, 'easy', 'tf', 'المادة', 'الماء بيتجمد عند درجة صفر مئوية.', true),
    q('sci', 3, 'easy', 'short', 'القياس', 'اكتب وحدة قياس الكتلة.', ['كيلوجرام', 'كجم', 'كيلو جرام']),
    q('sci', 4, 'medium', 'mcq', 'المادة', 'أي حالة من حالات المادة ليها حجم ثابت وشكل متغير؟', ['السائل', 'الصلب', 'الغاز', 0]),
    q('sci', 5, 'medium', 'short', 'المادة', 'عملية تحول الماء إلى بخار اسمها إيه؟', ['تبخر', 'التبخر']),
    q('sci', 6, 'medium', 'tf', 'الهضم', 'الهضم بيبدأ في المعدة.', false),
    q('sci', 7, 'hard', 'mcq', 'الهضم', 'أي عضو بيمتص أكبر كمية من الماء من الطعام؟', ['الأمعاء الغليظة', 'الأمعاء الدقيقة', 'المعدة', 0]),
    q('sci', 8, 'hard', 'short', 'الغذاء', 'الغذاء اللي بيبني الجسم ويصلح الأنسجة؟', ['بروتين', 'البروتينات', 'بروتينات']),
    q('sci', 9, 'hard', 'tf', 'الطاقة', 'الضوء أسرع من الصوت.', true),
    /* إنجليزي */
    q('en', 1, 'easy', 'mcq', 'Grammar', 'Choose: I ___ a student.', ['am', 'is', 'are', 0]),
    q('en', 2, 'easy', 'short', 'Vocabulary', "Write the plural of 'book'.", ['books']),
    q('en', 3, 'easy', 'tf', 'Grammar', "'Cats' is a plural noun.", true),
    q('en', 4, 'medium', 'mcq', 'Grammar', 'She ___ to school every day.', ['goes', 'go', 'going', 0]),
    q('en', 5, 'medium', 'short', 'Grammar', "Past tense of 'go'?", ['went']),
    q('en', 6, 'medium', 'tf', 'Grammar', "We use 'an' before 'apple'.", true),
    q('en', 7, 'hard', 'mcq', 'Grammar', 'They ___ playing now.', ['are', 'is', 'am', 0]),
    q('en', 8, 'hard', 'short', 'Vocabulary', "Opposite of 'tall'?", ['short']),
    q('en', 9, 'hard', 'tf', 'Grammar', 'Present perfect uses have/has + past participle.', true),
    /* دراسات */
    q('ss', 1, 'easy', 'mcq', 'جغرافيا مصر', 'عاصمة مصر هي؟', ['القاهرة', 'الإسكندرية', 'أسوان', 0]),
    q('ss', 2, 'easy', 'tf', 'جغرافيا مصر', 'نهر النيل بيمر بمصر من الجنوب للشمال.', true),
    q('ss', 3, 'easy', 'short', 'جغرافيا مصر', 'عدد محافظات مصر؟', ['٢٧', '27']),
    q('ss', 4, 'medium', 'mcq', 'جغرافيا مصر', 'أعلى قمة في مصر؟', ['جبل كاترين', 'جبل موسى', 'جبل شعيب', 0]),
    q('ss', 5, 'medium', 'short', 'جغرافيا مصر', 'اسم البحر اللي على شمال مصر؟', ['المتوسط', 'البحر المتوسط']),
    q('ss', 6, 'medium', 'tf', 'جغرافيا مصر', 'الدلتا موجودة في شمال مصر.', true),
    q('ss', 7, 'hard', 'mcq', 'جغرافيا أفريقيا', 'أطول نهر في أفريقيا؟', ['النيل', 'الكونغو', 'النيجر', 0]),
    q('ss', 8, 'hard', 'short', 'جغرافيا مصر', 'المجرى المائي اللي بيربط البحر المتوسط بالبحر الأحمر؟', ['قناة السويس', 'السويس']),
    q('ss', 9, 'hard', 'tf', 'جغرافيا مصر', 'السد العالي موجود في أسوان.', true),
    /* دين */
    q('re', 1, 'easy', 'mcq', 'العبادات', 'عدد أركان الإسلام؟', ['خمسة', 'ثلاثة', 'سبعة', 0]),
    q('re', 2, 'easy', 'short', 'التاريخ الإسلامي', 'أول شهر في السنة الهجرية؟', ['محرم']),
    q('re', 3, 'easy', 'tf', 'العبادات', 'الصلاة واجبة على المسلم البالغ.', true),
    q('re', 4, 'medium', 'mcq', 'العبادات', 'عدد ركعات صلاة المغرب؟', ['ثلاث', 'اثنتين', 'أربع', 0]),
    q('re', 5, 'medium', 'short', 'العبادات', 'شهر الصيام عند المسلمين؟', ['رمضان']),
    q('re', 6, 'medium', 'tf', 'العبادات', 'الزكاة ركن من أركان الإسلام.', true),
    q('re', 7, 'hard', 'mcq', 'القرآن', 'السورة اللي بتبدأ بـ(الحمد لله رب العالمين)؟', ['الفاتحة', 'الإخلاص', 'الكوثر', 0]),
    q('re', 8, 'hard', 'short', 'العبادات', 'اتجاه القبلة اللي بيتوجه ليه المسلمون؟', ['الكعبة', 'الكعبة المشرفة']),
    q('re', 9, 'hard', 'tf', 'العبادات', 'الحج بيتم في شهر ذي الحجة.', true),
    /* — توسيع البنك: ٢٢ سؤال لكل مادة — */
    q('ar', 10, 'easy', 'mcq', 'النحو', 'كلمة (يكتب) نوعها إيه؟', ['فعل', 'اسم', 'حرف', 0]),
    q('ar', 11, 'easy', 'short', 'الصرف', 'مفرد كلمة (تلاميذ)؟', ['تلميذ', 'التلميذ']),
    q('ar', 12, 'easy', 'tf', 'النحو', 'الجملة الاسمية بتبدأ باسم.', true),
    q('ar', 13, 'medium', 'mcq', 'النحو', '(المعلمان مجتهدان) — علامة رفع المثنى؟', ['الألف', 'الواو', 'الياء', 0]),
    q('ar', 14, 'medium', 'short', 'الصرف', 'اسم الفاعل من (كتب)؟', ['كاتب', 'الكاتب']),
    q('ar', 15, 'medium', 'tf', 'النحو', '(لم) أداة جزم.', true),
    q('ar', 16, 'medium', 'mcq', 'الصرف', 'جمع (مسلم)؟', ['مسلمون', 'مسالم', 'مسلمين', 0]),
    q('ar', 17, 'hard', 'short', 'النحو', 'مثنى كلمة (قاضٍ)؟', ['قاضيان', 'القاضيان', 'قاضيين']),
    q('ar', 18, 'hard', 'mcq', 'النحو', '(إنّ) أداة إيه؟', ['نصب', 'جزم', 'رفع', 0]),
    q('ar', 19, 'hard', 'tf', 'النحو', 'المفعول به منصوب دايمًا.', true),
    q('ar', 20, 'medium', 'mcq', 'المفردات', 'مرادف كلمة (سعيد)؟', ['فرحان', 'حزين', 'غاضب', 0]),
    q('ar', 21, 'easy', 'short', 'الصرف', 'جمع كلمة (بيت)؟', ['بيوت', 'البيوت']),
    q('ar', 22, 'hard', 'short', 'الإعراب', 'في (كتب الطالبُ الدرسَ): إعراب كلمة (الدرس)؟', ['مفعول به', 'مفعول به منصوب']),
    q('math', 10, 'easy', 'mcq', 'الضرب', '٩ × ٦ = ؟', ['٥٤', '٤٥', '٦٣', 0]),
    q('math', 11, 'easy', 'short', 'الطرح', '١٠٠ − ٣٥ = ؟', ['٦٥', '65']),
    q('math', 12, 'easy', 'tf', 'الهندسة', 'المثلث له أربع أضلاع.', false),
    q('math', 13, 'medium', 'mcq', 'الأعداد', 'العدد الزوجي في دول؟', ['١٣', '١٨', '٢١', 1]),
    q('math', 14, 'medium', 'short', 'الهندسة', 'محيط مستطيل طوله ٧ سم وعرضه ٣ سم = ؟', ['٢٠', '20']),
    q('math', 15, 'medium', 'tf', 'الهندسة', 'الزاوية القائمة قياسها ٩٠ درجة.', true),
    q('math', 16, 'medium', 'mcq', 'الكسور', '٣/٥ + ١/٥ = ؟', ['٤/٥', '٤/١٠', '٣/٥', 0]),
    q('math', 17, 'hard', 'short', 'النسبة', '٢٥٪ من ٨٠ = ؟', ['٢٠', '20']),
    q('math', 18, 'hard', 'mcq', 'الأعداد', 'المضاعف المشترك الأصغر للعددين ٦ و٨؟', ['٢٤', '١٢', '٤٨', 0]),
    q('math', 19, 'hard', 'tf', 'الأعداد', 'العدد يقبل القسمة على ٣ لو مجموع أرقامه يقبل القسمة على ٣.', true),
    q('math', 20, 'medium', 'short', 'القسمة', '٤٨ ÷ ٦ = ؟', ['٨', '8']),
    q('math', 21, 'easy', 'mcq', 'الأعداد', 'العدد اللي بعد ٩٩٩؟', ['١٠٠٠', '٩٩٨', '١٠٠١', 0]),
    q('math', 22, 'hard', 'short', 'المساحة', 'مساحة مثلث قاعدته ٦ سم وارتفاعه ٤ سم = ؟', ['١٢', '12']),
    q('sci', 10, 'easy', 'mcq', 'الجسم', 'الإنسان بيتنفس بـ؟', ['الرئتين', 'القلب', 'الكبد', 0]),
    q('sci', 11, 'easy', 'tf', 'النبات', 'النبات بيصنع غذاءه بعملية البناء الضوئي.', true),
    q('sci', 12, 'easy', 'short', 'الحواس', 'حاسة الشم مكانها فين؟', ['الأنف', 'انف', 'الأنف.']),
    q('sci', 13, 'medium', 'mcq', 'الكائنات', 'أي الكائنات دي من الثدييات؟', ['القط', 'التمساح', 'الضفدع', 0]),
    q('sci', 14, 'medium', 'short', 'التنفس', 'الغاز اللي بناخده من الهوا للتنفس؟', ['الأكسجين', 'اكسجين']),
    q('sci', 15, 'medium', 'tf', 'الصوت', 'الصوت بينتقل في الفراغ.', false),
    q('sci', 16, 'medium', 'mcq', 'القياس', 'وحدة قياس القوة؟', ['النيوتن', 'الكيلوجرام', 'اللتر', 0]),
    q('sci', 17, 'hard', 'short', 'الجسم', 'العضو اللي بيفرز الأنسولين؟', ['البنكرياس', 'بنكرياس']),
    q('sci', 18, 'hard', 'mcq', 'الطاقة', 'أي مصدر طاقة متجدد؟', ['الشمس', 'الفحم', 'البترول', 0]),
    q('sci', 19, 'hard', 'tf', 'المادة', 'التبخر بيحدث عند أي درجة حرارة.', true),
    q('sci', 20, 'medium', 'short', 'المادة', 'تحول بخار الماء إلى ماء سائل اسمه إيه؟', ['تكاثف', 'التكاثف']),
    q('sci', 21, 'easy', 'mcq', 'الجسم', 'وظيفة الكبد إيه؟', ['تنقية الدم', 'ضخ الدم', 'هضم الطعام', 0]),
    q('sci', 22, 'hard', 'short', 'النبات', 'النبات بياخد الطاقة اللازمة لصنع الغذاء من فين؟', ['الشمس', 'ضوء الشمس', 'ضوء الشمس']),
    q('en', 10, 'easy', 'mcq', 'Grammar', 'Choose: This ___ my book.', ['is', 'are', 'am', 0]),
    q('en', 11, 'easy', 'short', 'Vocabulary', "Write the opposite of 'big'.", ['small']),
    q('en', 12, 'easy', 'tf', 'Grammar', '"I am" is correct.', true),
    q('en', 13, 'medium', 'mcq', 'Grammar', 'He ___ football yesterday.', ['played', 'plays', 'playing', 0]),
    q('en', 14, 'medium', 'short', 'Grammar', "Plural of 'child'?", ['children']),
    q('en', 15, 'medium', 'tf', 'Grammar', '"She go to school" is correct.', false),
    q('en', 16, 'medium', 'mcq', 'Grammar', 'The book is ___ the table.', ['on', 'of', 'to', 0]),
    q('en', 17, 'hard', 'short', 'Grammar', "Past simple of 'buy'?", ['bought']),
    q('en', 18, 'hard', 'mcq', 'Grammar', 'I have ___ my homework.', ['done', 'do', 'did', 0]),
    q('en', 19, 'hard', 'tf', 'Grammar', '"He is taller than me" is correct.', true),
    q('en', 20, 'medium', 'short', 'Numbers', 'Write the number 12 in English.', ['twelve']),
    q('en', 21, 'easy', 'mcq', 'Vocabulary', 'The sky is ___.', ['blue', 'red', 'green', 0]),
    q('en', 22, 'hard', 'short', 'Grammar', "Comparative of 'good'?", ['better']),
    q('ss', 10, 'easy', 'mcq', 'جغرافيا مصر', 'أطول نهر في مصر؟', ['النيل', 'الأمازون', 'الفرات', 0]),
    q('ss', 11, 'easy', 'short', 'جغرافيا مصر', 'اسم البحر اللي على شرق مصر؟', ['الأحمر', 'البحر الأحمر', 'احمر']),
    q('ss', 12, 'easy', 'tf', 'جغرافيا مصر', 'القاهرة هي عاصمة مصر.', true),
    q('ss', 13, 'medium', 'mcq', 'اقتصاد مصر', 'أهم محصول زراعي في مصر؟', ['القطن', 'البن', 'الشاي', 0]),
    q('ss', 14, 'medium', 'short', 'جغرافيا مصر', 'اسم الصحراء اللي في غرب مصر؟', ['الغربية', 'الصحراء الغربية']),
    q('ss', 15, 'medium', 'tf', 'جغرافيا مصر', 'قناة السويس بتربط بين بحرين.', true),
    q('ss', 16, 'medium', 'mcq', 'جغرافيا مصر', 'محافظة على البحر المتوسط؟', ['الإسكندرية', 'أسوان', 'الأقصر', 0]),
    q('ss', 17, 'hard', 'short', 'جغرافيا مصر', 'اسم السد اللي بيحجز مياه النيل في مصر؟', ['السد العالي', 'العالي']),
    q('ss', 18, 'hard', 'mcq', 'جغرافيا مصر', 'أكبر محافظة في مصر مساحةً؟', ['الوادي الجديد', 'القاهرة', 'الجيزة', 0]),
    q('ss', 19, 'hard', 'tf', 'جغرافيا مصر', 'الدلتا بتقع بين فرعي دمياط ورشيد.', true),
    q('ss', 20, 'medium', 'short', 'جغرافيا مصر', 'أشهر ميناء في شمال مصر؟', ['الإسكندرية', 'اسكندرية']),
    q('ss', 21, 'easy', 'mcq', 'جغرافيا مصر', 'نهر النيل بيصب في؟', ['البحر المتوسط', 'البحر الأحمر', 'البحر الميت', 0]),
    q('ss', 22, 'hard', 'short', 'جغرافيا مصر', 'أهم مدينة أثرية في جنوب مصر؟', ['الأقصر', 'الاقصر']),
    q('re', 10, 'easy', 'mcq', 'العبادات', 'عدد الصلوات المفروضة في اليوم؟', ['خمس', 'ثلاث', 'أربع', 0]),
    q('re', 11, 'easy', 'short', 'القرآن', 'اسم الكتاب المقدس عند المسلمين؟', ['القرآن', 'القران', 'القرآن الكريم']),
    q('re', 12, 'easy', 'tf', 'العبادات', 'الصيام في رمضان ركن من أركان الإسلام.', true),
    q('re', 13, 'medium', 'mcq', 'العبادات', 'عدد ركعات صلاة الفجر؟', ['ركعتان', 'ثلاث', 'أربع', 0]),
    q('re', 14, 'medium', 'short', 'القرآن', 'أول ما نزل من القرآن؟', ['اقرأ', 'اقرا']),
    q('re', 15, 'medium', 'tf', 'العبادات', 'الزكاة بتتدفع للفقراء والمحتاجين.', true),
    q('re', 16, 'medium', 'mcq', 'العبادات', 'شهر الحج؟', ['ذو الحجة', 'رمضان', 'محرم', 0]),
    q('re', 17, 'hard', 'short', 'العبادات', 'عدد ركعات صلاة العشاء؟', ['أربع', 'اربع', '٤']),
    q('re', 18, 'hard', 'mcq', 'العقيدة', 'عدد أركان الإيمان؟', ['ستة', 'خمسة', 'سبعة', 0]),
    q('re', 19, 'hard', 'tf', 'العبادات', 'الوضوء شرط لصحة الصلاة.', true),
    q('re', 20, 'medium', 'short', 'التاريخ الإسلامي', 'أول خليفة للمسلمين؟', ['أبو بكر', 'ابو بكر', 'أبو بكر الصديق']),
    q('re', 21, 'easy', 'mcq', 'القرآن', 'عدد آيات سورة الفاتحة؟', ['سبع', 'خمس', 'عشر', 0]),
    q('re', 22, 'hard', 'short', 'العقيدة', 'اسم الملك اللي بيوحي للأنبياء؟', ['جبريل', 'جبريل عليه السلام'])
  ];
}

function seedGen(qbank) {
  var pick = ['q-ar-1', 'q-ar-2', 'q-ar-3', 'q-ar-4', 'q-ar-5', 'q-ar-6', 'q-ar-7', 'q-ar-8', 'q-ar-9'];
  var questions = pick.map(function (id) {
    var q = qbank.filter(function (x) { return x.id === id; })[0];
    return { qid: id, marks: q ? q.marks : 1, level: q ? q.level : 'easy', type: q ? q.type : 'mcq' };
  });
  var total = questions.reduce(function (a, q) { return a + q.marks; }, 0);
  var ex = {
    id: 'gx-demo1', examRowId: 'e-gx-demo1', classId: 'c41', subject: 'ar', term: 'term1',
    title: 'امتحان مولّد — عربي', date: new Date().toISOString().slice(0, 10), minutes: 45,
    createdAt: '2026-12-05 09:20', createdBy: 'سامية عبد الحكيم', questions: questions
  };
  var rows = [
    { qid: 'q-ar-1', ok: true }, { qid: 'q-ar-2', ok: true }, { qid: 'q-ar-3', ok: true },
    { qid: 'q-ar-4', ok: true }, { qid: 'q-ar-5', ok: false }, { qid: 'q-ar-6', ok: true },
    { qid: 'q-ar-7', ok: false }, { qid: 'q-ar-8', ok: false }, { qid: 'q-ar-9', ok: true }
  ];
  var score = rows.reduce(function (a, r) {
    var q = questions.filter(function (x) { return x.qid === r.qid; })[0];
    return a + (r.ok && q ? q.marks : 0);
  }, 0);
  var att = { id: 'ga-demo1', examId: 'gx-demo1', examRowId: 'e-gx-demo1', studentId: 's1', at: new Date().toISOString().slice(0, 10) + ' 10:05', score: score, total: total, rows: rows };
  return { exams: [ex], attempts: [att], examRow: { id: 'e-gx-demo1', classId: 'c41', subject: 'ar', term: 'term1', title: 'امتحان مولّد — عربي', type: 'مولّد', date: new Date().toISOString().slice(0, 10), max: total, genExamId: 'gx-demo1' } };
}
