/* جيم برو — على محرّك المصنع v2.
   الترحيل من `gym.db.v1`: الأعضاء والخطط والاشتراكات والحضور (check-in) والدفعات. */
window.DOMAIN = {
  slug: 'gym',
  name: 'جيم برو',
  sub: 'أعضاء واشتراكات وحضور',
  brand: '#0f766e',
  brandDark: '#0b5a54',
  brandSoft: '#ccfbf1',
  units: { one: 'عضو', two: 'عضوين', many: 'أعضاء' },
  record: { key: 'members', label: 'الأعضاء', one: 'عضو', title: 'name' },
  seed: {
    records: [
      { name: 'علي حسن', phone: '01012345678', daysAgo: 150, status: 'active' },
      { name: 'سارة محمود', phone: '01112345678', daysAgo: 90, status: 'active' },
      { name: 'محمود فؤاد', phone: '01212345678', daysAgo: 45, status: 'active' },
      { name: 'دينا سمير', phone: '01512345678', daysAgo: 20, status: 'active' },
      { name: 'أحمد عادل', phone: '01098765432', daysAgo: 6, status: 'hold' }
    ],
    payments: [ { r: 0, amount: 600, daysAgo: 25 }, { r: 1, amount: 450, daysAgo: 10 }, { r: 2, amount: 300, daysAgo: 4 } ],
    att: [ { r: 0, daysAgo: 0 }, { r: 1, daysAgo: 0 }, { r: 2, daysAgo: 0 }, { r: 3, daysAgo: 2 }, { r: 0, daysAgo: 1 } ],
    mods: {
      plans: [
        { name: 'شهري', price: 300 },
        { name: '٣ شهور', price: 800 },
        { name: 'سنوي', price: 2500 }
      ],
      subs: [
        { title: 'اشتراك علي — شهري', price: 300, daysAgo: 12, status: 'active' },
        { title: 'اشتراك سارة — ٣ شهور', price: 800, daysAgo: 40, status: 'active' }
      ]
    }
  },
  payments: { enabled: true, label: 'الدفعات' },
  sales: { enabled: false },
  stock: { enabled: false },
  attendance: { enabled: true, label: 'حضور النهاردة' },
  ext: { booking: { mod: 'bookings', dateField: 'date', timeField: 'time', serviceMod: 'plans', priceField: 'price', customerMod: 'members', from: '08:00', to: '22:00', step: 60, days: 7, deposit: 50 } },
  shift: false,
  /* المستحق على العضو = الاشتراكات اللي لسه متدفعتش */
  chargesFrom: { mod: 'subs', field: 'price', ref: 'memberId', where: { field: 'paid', value: false } },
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
      k: 'bookings', t: 'appt', label: 'حجوزات الحصة', one: 'حجز', title: 'title',
      date: 'date', price: 'price', priceLabel: 'قيمة الحصة', nav: true,
      statuses: [
        { k: 'booked', label: 'محجوز', tone: 'active' },
        { k: 'done', label: 'تم', tone: 'done' },
        { k: 'noshow', label: 'لم يحضر', tone: 'hold' },
        { k: 'cancel', label: 'ملغي', tone: 'cancel' }
      ],
      fields: [
        { k: 'title', label: 'الحجز', type: 'text', req: true },
        { k: 'memberId', label: 'العضو', type: 'ref', mod: 'members' },
        { k: 'date', label: 'التاريخ', type: 'date', req: true },
        { k: 'time', label: 'الميعاد', type: 'time', req: true },
        { k: 'price', label: 'القيمة', type: 'num', money: true },
        { k: 'status', label: 'الحالة', type: 'status' },
        { k: 'note', label: 'ملاحظات', type: 'note' }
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
