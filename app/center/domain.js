/* سنتر برو — على محرّك المصنع v2.
   الترحيل من النسخة القديمة (`center.db.v1`): نفس مفاتيح الحقول، والبيانات بتتنقل زي ما هي. */
window.DOMAIN = {
  slug: 'center',
  name: 'سنتر برو', "demoName": "سنتر ديمو",
  sub: 'طلبة ومجموعات وحضور وشهريات',
  brand: '#0f766e',
  brandDark: '#0b5a54',
  brandSoft: '#ccfbf1',
  units: { one: 'طالب', two: 'طالبين', many: 'طلبة' },
  record: { key: 'students', label: 'الطلبة', one: 'طالب', title: 'name' },
  seed: {
    records: [
      { name: 'أحمد محمود', guardian: 'محمود سيد', phone: '01012345678', fee: 300, daysAgo: 95, status: 'active' },
      { name: 'منة إبراهيم', guardian: 'إبراهيم فؤاد', phone: '01112345678', fee: 300, daysAgo: 60, status: 'active' },
      { name: 'كريم سامي', guardian: 'سامي عبد الله', phone: '01212345678', fee: 350, daysAgo: 40, status: 'active' },
      { name: 'سلمى فؤاد', guardian: 'فؤاد حسن', phone: '01512345678', fee: 300, daysAgo: 28, status: 'active' },
      { name: 'يوسف عادل', guardian: 'عادل رمضان', phone: '01098765432', fee: 350, daysAgo: 12, status: 'active' },
      { name: 'هبة مصطفى', guardian: 'مصطفى كامل', phone: '01287654321', fee: 300, daysAgo: 5, status: 'hold' }
    ],
    payments: [
      { r: 0, amount: 300, daysAgo: 22 },
      { r: 1, amount: 300, daysAgo: 15 },
      { r: 2, amount: 350, daysAgo: 8 },
      { r: 3, amount: 150, daysAgo: 3 },
      { r: 4, amount: 200, daysAgo: 6 },
      { r: 5, amount: 100, daysAgo: 2 }
    ],
    att: [
      { r: 0, daysAgo: 0 }, { r: 1, daysAgo: 0 }, { r: 2, daysAgo: 0 }, { r: 4, daysAgo: 0 },
      { r: 0, daysAgo: 1 }, { r: 1, daysAgo: 1 }, { r: 3, daysAgo: 1 }, { r: 5, daysAgo: 1 },
      { r: 0, daysAgo: 2 }, { r: 2, daysAgo: 2 }, { r: 3, daysAgo: 2 }, { r: 4, daysAgo: 2 },
      { r: 0, daysAgo: 4 }, { r: 1, daysAgo: 4 }, { r: 2, daysAgo: 4 },
      { r: 0, daysAgo: 6 }, { r: 4, daysAgo: 6 }, { r: 5, daysAgo: 6 },
      { r: 1, daysAgo: 8 }, { r: 2, daysAgo: 8 }, { r: 3, daysAgo: 8 },
      { r: 0, daysAgo: 11 }, { r: 4, daysAgo: 11 },
      { r: 1, daysAgo: 13 }, { r: 2, daysAgo: 13 }, { r: 5, daysAgo: 13 },
      { r: 0, daysAgo: 16 }, { r: 3, daysAgo: 16 },
      { r: 1, daysAgo: 19 }, { r: 4, daysAgo: 19 },
      { r: 0, daysAgo: 22 }, { r: 2, daysAgo: 22 }
    ],
    mods: {
      groups: [
        { name: 'أولى ثانوي — سبت', fee: 300 },
        { name: 'تانية ثانوي — أحد', fee: 350 },
        { name: 'ثالثة ثانوي — جمعة', fee: 400 }
      ]
    }
  },
  payments: { enabled: true, label: 'الدفعات' },
  sales: { enabled: false },
  stock: { enabled: false },
  attendance: { enabled: true, label: 'حضور النهاردة' },
  ext: {
    risk: { mod: 'students', label: 'في خطر' }
  },
  shift: false,
  modules: [
    {
      k: 'students', t: 'customer', label: 'الطلبة', one: 'طالب',
      title: 'name', date: 'since', price: 'fee', priceLabel: 'الشهرية',
      nav: true,
      statuses: [
        { k: 'active', label: 'منتظم', tone: 'active' },
        { k: 'hold', label: 'موقوف', tone: 'hold' }
      ],
      fields: [
        { k: 'name', label: 'اسم الطالب', type: 'text', req: true },
        { k: 'guardian', label: 'ولي الأمر', type: 'text' },
        { k: 'phone', label: 'الموبايل', type: 'tel' },
        { k: 'groupId', label: 'المجموعة', type: 'ref', mod: 'groups' },
        { k: 'fee', label: 'الشهرية', type: 'num', money: true },
        { k: 'status', label: 'الحالة', type: 'status' },
        { k: 'notes', label: 'ملاحظات', type: 'note' }
      ]
    },
    {
      k: 'groups', t: 'group', label: 'المجموعات', one: 'مجموعة',
      title: 'name', price: 'fee', priceLabel: 'شهرية المجموعة',
      nav: true,
      fields: [
        { k: 'name', label: 'اسم المجموعة', type: 'text', req: true },
        { k: 'days', label: 'الأيام', type: 'text' },
        { k: 'time', label: 'الميعاد', type: 'text' },
        { k: 'fee', label: 'الشهرية', type: 'num', money: true }
      ]
    }
  ],
  /* الترحيل: من قاعدة النسخة القديمة لشكل المحرّك v2 */
  legacy: { key: 'center.db.v1' },
  migrate: function (old) {
    var c = old.center || {};
    var db = {
      v: 2, demo: false,
      meta: old.meta || {},
      settings: { name: c.name || 'سنتر برو', phone: c.phone || '', address: c.address || '' },
      data: {}, payments: [], sales: [], att: [], customers: [], shifts: []
    };
    db.data.groups = (old.groups || []).map(function (g) {
      return { id: g.id, name: g.name || '', days: g.days || '', time: g.time || '', fee: Number(g.fee) || 0 };
    });
    db.data.students = (old.students || []).map(function (s) {
      return {
        id: s.id,
        name: s.name || '',
        guardian: s.guardian || '',
        phone: s.phone || '',
        groupId: s.groupId || '',
        fee: Number(s.fee) || 0,
        status: s.active === false ? 'hold' : 'active',
        notes: s.notes || '',
        since: String(s.createdAt || s.since || '').slice(0, 10) || ''
      };
    });
    db.payments = (old.payments || []).map(function (p) {
      return {
        id: p.id,
        recId: p.studentId || p.recId || '',
        amount: Number(p.amount) || 0,
        date: p.date || '',
        note: [p.method, p.month, p.no, p.note].filter(function (x) { return x; }).join(' · ')
      };
    });
    db.att = (old.attendance || []).map(function (a) {
      return { id: a.id, recId: a.studentId || a.recId || '', date: a.date || '', s: a.status || 'present' };
    });
    return db;
  }
};
