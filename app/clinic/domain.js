/* عيادة برو — على محرّك المصنع v2.
   الترحيل من `clinic.db.v1`: المرضى والإجراءات والمواعيد وجلسات العلاج والدفعات.
   مؤجل: مخطط الأسنان التفاعلي (بند منفصل). */
window.DOMAIN = {
  hero: '../../assets/hero/clinic.jpg',
  cats: [
    { k: 'reception', label: 'استقبال', img: '../../assets/cat/clinic/reception.jpg' },
    { k: 'exam', label: 'كشف', img: '../../assets/cat/clinic/exam.jpg' },
    { k: 'waiting', label: 'قاعة انتظار', img: '../../assets/cat/clinic/waiting.jpg' },
    { k: 'equipment', label: 'أجهزة طبية', img: '../../assets/cat/clinic/equipment.jpg' },
    { k: 'records', label: 'ملفات المرضى', img: '../../assets/cat/clinic/records.jpg' }
  ],

  slug: 'clinic',
  name: 'عيادة برو',
  demoName: 'عيادة الشفاء',
  sub: 'مرضى ومواعيد وجلسات علاج',
  brand: '#0e7490',
  brandDark: '#155e75',
  brandSoft: '#cffafe',
  units: { one: 'مريض', two: 'مريضين', many: 'مرضى' },
  record: { key: 'patients', label: 'المرضى', one: 'مريض', title: 'name' },
  seed: {
    records: [
      { name: 'محمد عبد الرحمن', phone: '01012345678', age: 34, daysAgo: 120 },
      { name: 'خالد هشام', phone: '01112345678', age: 28, daysAgo: 80 },
      { name: 'حسن إبراهيم', phone: '01212345678', age: 45, daysAgo: 40 },
      { name: 'يوسف كامل', phone: '01512345678', age: 31, daysAgo: 14 },
      { name: 'حسام عبد العزيز', phone: '01098765432', age: 52, daysAgo: 3 }
    ],
    payments: [ { r: 0, amount: 400, daysAgo: 20 }, { r: 2, amount: 250, daysAgo: 6 } ],
    mods: {
      appts: [
        { title: 'محمد سيد — كشف', time: '10:30', price: 200, daysAgo: 0, status: 'booked' },
        { title: 'فاطمة علي — متابعة', time: '12:00', price: 150, daysAgo: 0, status: 'booked' },
        { title: 'حسن إبراهيم — حشو', time: '17:00', price: 600, daysAgo: 2, status: 'done' }
      ],
      procs: [
        { name: 'كشف', price: 200 },
        { name: 'متابعة', price: 150 },
        { name: 'حشو', price: 600 },
        { name: 'تنظيف جير', price: 400 }
      ],
      drugs: [
        { name: 'أموكسيسيلين', form: 'كبسولات', strength: '500 مجم', dose: 'كبسولة كل 8 ساعات', days: 7, note: 'بعد الأكل' },
        { name: 'باراسيتامول', form: 'أقراص', strength: '500 مجم', dose: 'قرص كل 6 ساعات عند اللزوم', days: 5, note: 'أقصى 4 أقراص في اليوم' },
        { name: 'أوميبرازول', form: 'كبسولات', strength: '20 مجم', dose: 'كبسولة قبل الفطار', days: 14, note: 'على الريق' },
        { name: 'شراب كحة', form: 'شراب', strength: '120 مل', dose: 'ملعقة صغيرة 3 مرات', days: 5, note: '' }
      ],
      treatments: [
        { title: 'علاج جذور — محمد سيد', price: 1500, daysAgo: 10, status: 'working' }
      ]
    }
  },
  payments: { enabled: true, label: 'الدفعات' },
  sales: { enabled: true },
  stock: { enabled: false },
  attendance: { enabled: false },
  shift: false,
  /* المستحق على المريض = مجموع جلسات العلاج */
  chargesFrom: { mod: 'treatments', field: 'price', ref: 'patientId' },
  toothChart: true,
  ext: { booking: { mod: 'appts', dateField: 'date', timeField: 'time', serviceMod: 'procs', priceField: 'price', customerMod: 'patients', from: '09:00', to: '20:00', step: 30, days: 7, deposit: 100 } },
  /* الشريط: المواعيد والمرضى والجلسات والروشتات — أدوية بتتبني مرة واحدة فمكانها «المزيد» */
  tabs: ['appts', 'patients', 'treatments', 'rx'],
  modules: [
    {
      k: 'appts', t: 'appt', label: 'المواعيد', one: 'موعد',
      title: 'title', date: 'date', price: 'price', priceLabel: 'السعر',
      nav: true,
      statuses: [
        { k: 'booked', label: 'محجوز', tone: 'active' },
        { k: 'done', label: 'تم', tone: 'done' },
        { k: 'noshow', label: 'لم يحضر', tone: 'hold' },
        { k: 'cancel', label: 'ملغي', tone: 'cancel' }
      ],
      fields: [
        { k: 'title', label: 'المريض والإجراء', type: 'text', req: true },
        { k: 'patientId', label: 'المريض', type: 'ref', mod: 'patients' },
        { k: 'procId', label: 'الإجراء', type: 'ref', mod: 'procs' },
        { k: 'date', label: 'التاريخ', type: 'date', req: true },
        { k: 'time', label: 'الميعاد', type: 'time', req: true },
        { k: 'price', label: 'السعر', type: 'num', money: true },
        { k: 'status', label: 'الحالة', type: 'status' },
        { k: 'notes', label: 'ملاحظات', type: 'note' }
      ]
    },
    {
      k: 'patients', t: 'customer', label: 'المرضى', one: 'مريض',
      title: 'name', date: 'since', nav: true,
      fields: [
        { k: 'name', label: 'الاسم', type: 'text', req: true },
        { k: 'phone', label: 'الموبايل', type: 'tel' },
        { k: 'age', label: 'السن', type: 'num' },
        { k: 'notes', label: 'ملاحظات', type: 'note' }
      ]
    },
    {
      k: 'treatments', t: 'job', label: 'جلسات العلاج', short: 'جلسات', one: 'جلسة',
      title: 'title', date: 'date', price: 'price', priceLabel: 'قيمة الجلسة',
      saleOnDone: true, nav: true,
      statuses: [
        { k: 'open', label: 'مفتوحة', tone: 'active' },
        { k: 'done', label: 'خلصت', tone: 'done' },
        { k: 'cancel', label: 'ملغية', tone: 'cancel' }
      ],
      fields: [
        { k: 'title', label: 'الجلسة', type: 'text', req: true },
        { k: 'patientId', label: 'المريض', type: 'ref', mod: 'patients' },
        { k: 'procId', label: 'الإجراء', type: 'ref', mod: 'procs' },
        { k: 'tooth', label: 'السن', type: 'text' },
        { k: 'sph', label: 'SPH (قوة العدسة)', type: 'text', spec: 'eye' },
        { k: 'cyl', label: 'CYL (الاستجماتيزم)', type: 'text', spec: 'eye' },
        { k: 'axis', label: 'AXIS (المحور)', type: 'text', spec: 'eye' },
        { k: 'date', label: 'التاريخ', type: 'date' },
        { k: 'price', label: 'القيمة', type: 'num', money: true },
        { k: 'status', label: 'الحالة', type: 'status' }
      ]
    },
    {
      k: 'procs', t: 'part', label: 'الإجراءات', one: 'إجراء',
      title: 'name', price: 'price', nav: false,
      fields: [
        { k: 'name', label: 'الإجراء', type: 'text', req: true },
        { k: 'price', label: 'السعر', type: 'num', money: true },
        { k: 'days', label: 'مدة المتابعة (يوم)', type: 'num' }
      ]
    },
    {
      k: 'drugs', t: 'list', label: 'قائمة الأدوية', one: 'دوا', short: 'أدوية',
      title: 'name',
      hint: 'الأدوية اللي بتكتبها كتير — بتتبني مرة واحدة وبتظهر في الروشتة بضغطة',
      fields: [
        { k: 'name', label: 'اسم الدوا', type: 'text', req: true },
        { k: 'form', label: 'الشكل (أقراص · شراب · مرهم · قطرة)', type: 'text' },
        { k: 'strength', label: 'التركيز (مثال 500 مجم)', type: 'text' },
        { k: 'dose', label: 'الجرعة المعتادة', type: 'text' },
        { k: 'days', label: 'المدة (أيام)', type: 'num' },
        { k: 'note', label: 'تعليمات', type: 'text' }
      ]
    },
    {
      k: 'rx', t: 'list', label: 'الروشتات', one: 'روشتة', short: 'روشتات',
      title: 'title',
      hint: 'روشتة لكل مريض — بتتحفظ في ملفه وبتتطبع وبتتبعت واتساب',
      seed: [
        { title: 'روشتة محمد عبد الرحمن · التهاب حلق', patientId: '#0', patientName: 'محمد عبد الرحمن',
          dx: 'التهاب في الحلق مع حرارة خفيفة', notes: 'راحة ٢٤ ساعة ومشروبات دافية',
          ago: { date: 2 },
          lines: [ { name: 'أوجمنتين ١ جم', dose: 'قرص كل ١٢ ساعة', dur: '٧ أيام', note: 'بعد الأكل' },
                   { name: 'بنادول ٥٠٠', dose: 'قرص عند اللزوم', dur: '٥ أيام', note: 'كل ٨ ساعات بحد أقصى' } ] },
        { title: 'روشتة خالد هشام · صداع نصفي', patientId: '#1', patientName: 'خالد هشام',
          dx: 'صداع نصفي متكرر', notes: 'يقلل السهر والكافيين',
          ago: { date: 5 },
          lines: [ { name: 'إيميجران ٥٠ مجم', dose: 'قرص عند بداية الألم', dur: '١٠ أيام', note: 'مش أكتر من قرصين في اليوم' } ] },
        { title: 'روشتة حسن إبراهيم · حساسية جلدية', patientId: '#2', patientName: 'حسن إبراهيم',
          dx: 'حساسية جلدية في الذراعين', notes: 'كريم مرتين يوميًا لمدة أسبوع',
          ago: { date: 9 },
          lines: [ { name: 'زيرتك ١٠ مجم', dose: 'قرص مساءً', dur: '٧ أيام', note: '' },
                   { name: 'كريم بيتاديرم', dose: 'طبقة رقيقة مرتين يوميًا', dur: '٧ أيام', note: 'مش على الوجه' } ] }
      ],
      fields: [
        { k: 'title', label: 'العنوان', type: 'text' },
        { k: 'patientId', label: 'المريض', type: 'ref', mod: 'patients' },
        { k: 'date', label: 'التاريخ', type: 'date' },
        { k: 'dx', label: 'التشخيص', type: 'text' }
      ]
    }
  ],
  legacy: { key: 'clinic.db.v1' },
  migrate: function (old) {
    var c = old.clinic || {};
    var db = {
      v: 2, demo: false,
      meta: old.meta || {},
      settings: { name: c.name || 'عيادة برو', phone: c.phone || '', address: c.address || '' },
      data: {}, payments: [], sales: [], att: [], customers: [], shifts: []
    };
    var byPat = {}, byProc = {};
    db.data.patients = (old.patients || []).map(function (p) {
      byPat[p.id] = p.name || '';
      return { id: p.id, name: p.name || '', phone: p.phone || '', age: Number(p.age) || 0, notes: p.notes || '', since: String(p.createdAt || '').slice(0, 10) };
    });
    db.data.procs = (old.procs || []).map(function (p) {
      byProc[p.id] = p.name || '';
      return { id: p.id, name: p.name || '', price: Number(p.price) || 0, days: Number(p.days) || 0 };
    });
    db.data.appts = (old.appts || []).map(function (a) {
      var pn = byPat[a.patientId] || '', kn = byProc[a.procId] || '';
      var price = 0;
      (db.data.procs || []).forEach(function (p) { if (p.id === a.procId) price = p.price; });
      return {
        id: a.id,
        title: [kn, pn].filter(function (x) { return x; }).join(' — ') || 'موعد',
        patientId: a.patientId || '', procId: a.procId || '',
        date: a.date || '', time: a.time || '', price: price,
        status: a.done ? 'done' : 'booked',
        notes: a.notes || ''
      };
    });
    db.data.treatments = (old.treatments || []).map(function (t) {
      var pn = byPat[t.patientId] || '', kn = byProc[t.procId] || '';
      var price = 0;
      (db.data.procs || []).forEach(function (p) { if (p.id === t.procId) price = p.price; });
      return {
        id: t.id,
        title: [kn, t.tooth ? 'سن ' + t.tooth : '', pn].filter(function (x) { return x; }).join(' — '),
        patientId: t.patientId || '', procId: t.procId || '', tooth: t.tooth || '',
        date: t.date || '', price: Number(t.price) || price,
        status: t.done ? 'done' : 'open'
      };
    });
    /* الجلسات اللي خلصت ومدفوعة بتتحول لمبيعات */
    (old.treatments || []).forEach(function (t) {
      if (!t.done || !t.paid) return;
      var pn = byPat[t.patientId] || '', kn = byProc[t.procId] || '';
      var price = Number(t.price) || 0;
      if (!price) (db.data.procs || []).forEach(function (p) { if (p.id === t.procId) price = p.price; });
      db.sales.push({
        id: 'sl-' + t.id, at: (t.date || '') + 'T12:00:00.000Z', date: t.date || '',
        recId: t.id, recName: [pn, kn].filter(function (x) { return x; }).join(' — '),
        qty: 1, price: price, cost: 0, total: price, pay: 'cash', src: 'job'
      });
    });
    db.payments = (old.payments || []).map(function (p) {
      return {
        id: p.id, recId: p.patientId || p.recId || '',
        amount: Number(p.amount) || 0, date: p.date || '',
        note: [p.method, p.no, p.note].filter(function (x) { return x; }).join(' · ')
      };
    });
    return db;
  }
};
