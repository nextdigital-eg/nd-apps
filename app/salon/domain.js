/* صالون برو — على محرّك المصنع v2.
   الترحيل من `salon.db.v1`: العملاء والخدمات والفنّانين والمواعيد بنفس المفاتيح. */
window.DOMAIN = {
  hero: '../../assets/hero/salon.jpg',
  cats: [
    { k: 'haircut', label: 'قص وتصفيف', img: '../../assets/cat/salon/haircut.jpg' },
    { k: 'color', label: 'صبغة', img: '../../assets/cat/salon/color.jpg' },
    { k: 'treatment', label: 'علاج شعر', img: '../../assets/cat/salon/treatment.jpg' },
    { k: 'nails', label: 'مانيكير', img: '../../assets/cat/salon/nails.jpg' },
    { k: 'makeup', label: 'مكياج', img: '../../assets/cat/salon/makeup.jpg' },
    { k: 'bridal', label: 'تسريحات عرايس', img: '../../assets/cat/salon/bridal.jpg' }
  ],

 /* كرت الأختام: 6 أختام = سشوار مجاني (QR) */
 "loyalty": { "enabled": true, "label": "كرت الأختام", "kind": "stamps", "target": 6, "reward": "سشوار مجاني" },
  slug: 'salon',
  name: 'صالون برو',
  demoName: 'صالون السيدة',
  sub: 'مواعيد وخدمات وفنّانين',
  brand: '#0f766e',
  brandDark: '#0b5a54',
  brandSoft: '#ccfbf1',
  units: { one: 'موعد', two: 'موعدين', many: 'مواعيد' },
  record: { key: 'appts', label: 'المواعيد', one: 'موعد', title: 'title' },
  seed: {
    records: [
      { title: 'منة إبراهيم — قص وتصفيف', time: '11:00', price: 250, daysAgo: 0, status: 'booked' },
      { title: 'سارة فؤاد — صبغة كاملة', time: '13:30', price: 700, daysAgo: 0, status: 'booked' },
      { title: 'دينا سمير — بروتين', time: '13:30', price: 900, daysAgo: 0, status: 'booked' },
      { title: 'هبة سامي — ماني كير', time: '16:00', price: 180, daysAgo: 1, status: 'done' },
      { title: 'نورهان عادل — بروتين', time: '12:00', price: 1200, daysAgo: 3, status: 'done' },
      { title: 'مي محمود — تسريح', time: '18:00', price: 300, daysAgo: 5, status: 'noshow' }
    ],
    payments: [ { r: 2, amount: 180, daysAgo: 1 }, { r: 3, amount: 600, daysAgo: 3 } ],
    mods: {
      clients: [
        { name: 'لينا فؤاد', phone: '01012345678' },
        { name: 'عبد الستار عمر', phone: '01112345678' },
        { name: 'حبيبة أنور', phone: '01212345678' },
        { name: 'نهى السيد', phone: '01512345678' },
        { name: 'يوسف عبد الله', phone: '01098765432' }
      ],
      services: [
        { name: 'قص وتصفيف', price: 250 },
        { name: 'صبغة كاملة', price: 700 },
        { name: 'ماني كير', price: 180 },
        { name: 'بروتين', price: 1200 }
      ],
      staff: [ { name: 'أميرة', phone: '01001112223' }, { name: 'شيماء', phone: '01112223334' } ]
    }
  },
  payments: { enabled: false },
  sales: { enabled: true },
  stock: { enabled: false },
  attendance: { enabled: false },
  shift: false,
  ext: { booking: { mod: 'appts', dateField: 'date', timeField: 'time', serviceMod: 'services', priceField: 'price', customerMod: 'clients', from: '10:00', to: '22:00', step: 45, days: 7, deposit: 50 } },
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
        { k: 'title', label: 'العميل والخدمة', type: 'text', req: true },
        { k: 'clientId', label: 'العميل', type: 'ref', mod: 'clients' },
        { k: 'serviceId', label: 'الخدمة', type: 'ref', mod: 'services' },
        { k: 'staffId', label: 'الفنّان', type: 'ref', mod: 'staff' },
        { k: 'date', label: 'التاريخ', type: 'date', req: true },
        { k: 'time', label: 'الميعاد', type: 'time', req: true },
        { k: 'price', label: 'السعر', type: 'num', money: true },
        { k: 'status', label: 'الحالة', type: 'status' },
        { k: 'note', label: 'ملاحظات', type: 'note' }
      ]
    },
    {
      k: 'clients', t: 'customer', label: 'العميلات', one: 'عميلة',
      title: 'name', date: 'since', nav: true,
      fields: [
        { k: 'name', label: 'الاسم', type: 'text', req: true },
        { k: 'phone', label: 'الموبايل', type: 'tel' },
        { k: 'notes', label: 'ملاحظات', type: 'note' }
      ]
    },
    {
      k: 'services', t: 'part', label: 'الخدمات', one: 'خدمة',
      title: 'name', price: 'price', nav: true,
      fields: [
        { k: 'name', label: 'الخدمة', type: 'text', req: true },
        { k: 'price', label: 'السعر', type: 'num', money: true },
        { k: 'minutes', label: 'المدة (دقيقة)', type: 'num' }
      ]
    },
    {
      k: 'staff', t: 'staff', label: 'الفنّانين', one: 'فنّان',
      title: 'name', nav: false,
      fields: [
        { k: 'name', label: 'الاسم', type: 'text', req: true },
        { k: 'phone', label: 'الموبايل', type: 'tel' }
      ]
    }
  ],
  legacy: { key: 'salon.db.v1' },
  migrate: function (old) {
    var c = old.salon || {};
    var db = {
      v: 2, demo: false,
      meta: old.meta || {},
      settings: { name: c.name || 'صالون برو', phone: c.phone || '', address: c.address || '' },
      data: {}, payments: [], sales: [], att: [], customers: [], shifts: []
    };
    db.data.clients = (old.clients || []).map(function (x) {
      return { id: x.id, name: x.name || '', phone: x.phone || '', notes: x.notes || '', since: String(x.createdAt || '').slice(0, 10) };
    });
    db.data.services = (old.services || []).map(function (x) {
      return { id: x.id, name: x.name || '', price: Number(x.price) || 0, minutes: Number(x.minutes) || 0 };
    });
    db.data.staff = (old.staff || []).map(function (x) {
      return { id: x.id, name: x.name || '', phone: x.phone || '' };
    });
    var byClient = {}, byService = {};
    db.data.clients.forEach(function (c2) { byClient[c2.id] = c2.name; });
    db.data.services.forEach(function (s2) { byService[s2.id] = s2.name; });
    db.data.appts = (old.appts || []).map(function (a) {
      var cn = byClient[a.clientId] || '', sn = byService[a.serviceId] || '';
      return {
        id: a.id,
        title: [cn, sn].filter(function (x) { return x; }).join(' — ') || 'موعد',
        clientId: a.clientId || '', serviceId: a.serviceId || '', staffId: a.staffId || '',
        date: a.date || '', time: a.time || '',
        price: Number(a.price) || 0,
        status: a.status === 'done' ? 'done' : (a.status === 'noshow' ? 'noshow' : (a.status === 'cancel' ? 'cancel' : 'booked')),
        note: a.note || ''
      };
    });
    /* المواعيد اللي تمت ومدفوعة بتتحول لمبيعات عشان التقارير تفضل صح */
    (old.appts || []).forEach(function (a) {
      if (a.status !== 'done' || !a.paid) return;
      var cn = byClient[a.clientId] || '', sn = byService[a.serviceId] || '';
      db.sales.push({
        id: 'sl-' + a.id, at: (a.date || '') + 'T12:00:00.000Z', date: a.date || '',
        recId: a.id, recName: [cn, sn].filter(function (x) { return x; }).join(' — '),
        qty: 1, price: Number(a.price) || 0, cost: 0, total: Number(a.price) || 0, pay: 'cash', src: 'appt'
      });
    });
    return db;
  }
};
