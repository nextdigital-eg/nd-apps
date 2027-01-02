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

  return {
    school: {
      name: 'مدرسة النور الابتدائية',
      admin: 'إدارة غرب الإسكندرية',
      year: '2026 / 2027',
      term: 'term1',
      principal: 'أ. د. سامية عبد الحكيم',
      phone: '01041665487',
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
      { id: 'accountant', name: 'محاسب', desc: 'الحسابات والأقساط (موديول جاي)' },
      { id: 'parent', name: 'ولي أمر', desc: 'يشوف نتيجة ابنه وشهادته بس' }
    ]
  };
}
