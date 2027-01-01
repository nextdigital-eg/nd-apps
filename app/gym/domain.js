/* جيم برو — على محرّك المصنع v2.
   الترحيل من `gym.db.v1`: الأعضاء والخطط والاشتراكات والحضور (check-in) والدفعات. */
window.DOMAIN = {
  hero: '../../assets/hero/gym.jpg',
  cats: [
    { k: 'machines', label: 'أجهزة تمرين', img: '../../assets/cat/gym/machines.jpg' },
    { k: 'freeweights', label: 'أوزان حرة', img: '../../assets/cat/gym/freeweights.jpg' },
    { k: 'cardio', label: 'كارديو', img: '../../assets/cat/gym/cardio.jpg' },
    { k: 'fitness', label: 'منطقة لياقة', img: '../../assets/cat/gym/fitness.jpg' },
    { k: 'trainer', label: 'مدرب شخصي', img: '../../assets/cat/gym/trainer.jpg' }
  ],

  slug: 'gym',
  name: 'جيم برو',
  demoName: 'جيم الأبطال',
  sub: 'أعضاء واشتراكات وحضور',
  brand: '#0f766e',
  brandDark: '#0b5a54',
  brandSoft: '#ccfbf1',
  units: { one: 'عضو', two: 'عضوين', many: 'أعضاء' },
  record: { key: 'members', label: 'الأعضاء', one: 'عضو', title: 'name' },
  seed: {
    records: [
      { name: 'علي حسن', price: 300, phone: '01012345678', daysAgo: 150, status: 'active' },
      { name: 'مروة حمدي', price: 800, phone: '01112345678', daysAgo: 90, status: 'active' },
      { name: 'سلمى شعبان', price: 600, phone: '01212345678', daysAgo: 45, status: 'active' },
      { name: 'هند عمر', price: 300, phone: '01512345678', daysAgo: 20, status: 'active' },
      { name: 'نسمة طارق', price: 300, phone: '01098765432', daysAgo: 6, status: 'hold' }
    ],
    payments: [ { r: 0, amount: 600, daysAgo: 25 }, { r: 1, amount: 450, daysAgo: 10 }, { r: 2, amount: 300, daysAgo: 4 }, { r: 3, amount: 300, daysAgo: 0 } ],
    att: [ { r: 0, daysAgo: 0 }, { r: 1, daysAgo: 0 }, { r: 2, daysAgo: 0 }, { r: 3, daysAgo: 2 }, { r: 0, daysAgo: 1 } ],
    mods: {
      classes: [
        { title: 'حديد — مجموعة المساء', coach: 'كابتن محمود', ago: { date: 0 }, time: '18:00', capacity: 12, price: 60, status: 'open' },
        { title: 'كارديو — حرق دهون', coach: 'كابتن سارة', ago: { date: -1 }, time: '19:00', capacity: 15, price: 50, status: 'open' },
        { title: 'يوغا — استرخاء', coach: 'كابتن هبة', ago: { date: -2 }, time: '10:00', capacity: 10, price: 70, status: 'open' },
        { title: 'حديد — مجموعة الصبح', coach: 'كابتن محمود', ago: { date: 1 }, time: '08:00', capacity: 12, price: 60, status: 'done' }
      ],
      plans: [
        { name: 'شهري', price: 300 },
        { name: '3 شهور', price: 800 },
        { name: 'سنوي', price: 2500 }
      ],
      subs: [
        { title: 'اشتراك علي — شهري', price: 300, daysAgo: 12, status: 'active', memberId: '#0' },
        { title: 'اشتراك مروة — 3 شهور', price: 800, daysAgo: 40, status: 'active', memberId: '#1' },
        { title: 'اشتراك سلمى — شهري', price: 600, daysAgo: 30, status: 'active', memberId: '#2' },
        { title: 'اشتراك هند — شهري', price: 300, daysAgo: 18, status: 'active', memberId: '#3' }
      ]
    }
  },
  payments: { enabled: true, label: 'الدفعات' },
  /* المستحق على العضو = قيمة الاشتراكات السارية */
  chargesFrom: { mod: 'subs', field: 'price', ref: 'memberId', where: { field: 'status', value: 'active' } },
  sales: { enabled: true },
  stock: { enabled: false },
  attendance: { enabled: true, label: 'حضور النهاردة' },
  shift: false,
  /* المستحق على العضو = الاشتراكات اللي لسه متدفعتش */
  modules: [
    {
      k: 'members', t: 'customer', label: 'الأعضاء', one: 'عضو',
      title: 'name', date: 'since', nav: true,
      statuses: [
        { k: 'active', label: 'نشط', tone: 'active' },
        { k: 'hold', label: 'موقوف', tone: 'hold' }
      ],
      fields: [
        { k: 'name', label: 'الاسم', type: 'text', req: true },
        { k: 'phone', label: 'الموبايل', type: 'tel' },
        { k: 'price', label: 'قيمة الاشتراك الشهري', type: 'num', money: true },
        { k: 'status', label: 'الحالة', type: 'status' },
        { k: 'notes', label: 'ملاحظات', type: 'note' }
      ]
    },
    {
      k: 'subs', t: 'contract', label: 'الاشتراكات', one: 'اشتراك',
      title: 'title', date: 'start', price: 'price', priceLabel: 'قيمة الاشتراك',
      nav: true,
      statuses: [
        { k: 'active', label: 'ساري', tone: 'active' },
        { k: 'expired', label: 'خلص', tone: 'cancel' }
      ],
      fields: [
        { k: 'title', label: 'الاشتراك', type: 'text', req: true },
        { k: 'memberId', label: 'العضو', type: 'ref', mod: 'members' },
        { k: 'planId', label: 'الخطة', type: 'ref', mod: 'plans' },
        { k: 'start', label: 'من', type: 'date' },
        { k: 'end', label: 'لحد', type: 'date' },
        { k: 'price', label: 'القيمة', type: 'num', money: true },
        { k: 'paid', label: 'متدفع', type: 'select', options: ['false', 'true'] },
        { k: 'status', label: 'الحالة', type: 'status' }
      ]
    },
    {
      k: 'classes', t: 'appt', label: 'الحصص', one: 'حصة',
      title: 'title', date: 'date', price: 'price', priceLabel: 'سعر الحصة',
      nav: true,
      statuses: [
        { k: 'open', label: 'مفتوحة', tone: 'active' },
        { k: 'full', label: 'اكتملت', tone: 'booked' },
        { k: 'done', label: 'خلصت', tone: 'done' },
        { k: 'cancel', label: 'ملغية', tone: 'cancel' }
      ],
      fields: [
        { k: 'title', label: 'اسم الحصة', type: 'text', req: true },
        { k: 'coach', label: 'المدرب', type: 'text' },
        { k: 'date', label: 'التاريخ', type: 'date', req: true },
        { k: 'time', label: 'الميعاد', type: 'time', req: true },
        { k: 'capacity', label: 'السعة', type: 'num' },
        { k: 'price', label: 'سعر الحصة', type: 'num', money: true },
        { k: 'status', label: 'الحالة', type: 'status' },
        { k: 'notes', label: 'ملاحظات', type: 'note' }
      ]
    },
    {
      k: 'plans', t: 'part', label: 'الخطط', one: 'خطة',
      title: 'name', price: 'price', nav: false,
      fields: [
        { k: 'name', label: 'الخطة', type: 'text', req: true },
        { k: 'days', label: 'عدد الأيام', type: 'num' },
        { k: 'price', label: 'السعر', type: 'num', money: true }
      ]
    }
  ],
  legacy: { key: 'gym.db.v1' },
  migrate: function (old) {
    var g = old.gym || {};
    var db = {
      v: 2, demo: false,
      meta: old.meta || {},
      settings: { name: g.name || 'جيم برو', phone: g.phone || '', address: g.address || '' },
      data: {}, payments: [], sales: [], att: [], customers: [], shifts: []
    };
    var byMember = {}, byPlan = {};
    db.data.members = (old.members || []).map(function (m) {
      byMember[m.id] = m.name || '';
      return { id: m.id, name: m.name || '', phone: m.phone || '', status: 'active', notes: m.notes || '', since: String(m.createdAt || '').slice(0, 10) };
    });
    db.data.plans = (old.plans || []).map(function (p) {
      byPlan[p.id] = p.name || '';
      return { id: p.id, name: p.name || '', days: Number(p.days) || 0, price: Number(p.price) || 0 };
    });
    db.data.subs = (old.subs || []).map(function (s) {
      var mn = byMember[s.memberId] || '', pn = byPlan[s.planId] || '';
      return {
        id: s.id,
        title: [mn, pn].filter(function (x) { return x; }).join(' — ') || 'اشتراك',
        memberId: s.memberId || '', planId: s.planId || '',
        start: s.start || '', end: s.end || '',
        price: Number(s.price) || 0,
        paid: s.paid ? 'true' : 'false',
        status: (s.end && s.end < new Date().toISOString().slice(0, 10)) ? 'expired' : 'active'
      };
    });
    db.att = (old.checkins || []).map(function (c) {
      return { id: c.id, recId: c.memberId || '', date: c.date || '', s: 'present' };
    });
    db.payments = (old.payments || []).map(function (p) {
      return {
        id: p.id, recId: p.memberId || p.recId || '',
        amount: Number(p.amount) || 0, date: p.date || '',
        note: [p.method, p.plan, p.note].filter(function (x) { return x; }).join(' · ')
      };
    });
    return db;
  }
};
