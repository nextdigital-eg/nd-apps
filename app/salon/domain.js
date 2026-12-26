/* صالون برو — على محرّك المصنع v2.
   الترحيل من `salon.db.v1`: العملاء والخدمات والفنّانين والمواعيد بنفس المفاتيح. */
window.DOMAIN = {
  slug: 'salon',
  name: 'صالون برو',
  sub: 'مواعيد وخدمات وفنّانين',
  brand: '#0f766e',
  brandDark: '#0b5a54',
  brandSoft: '#ccfbf1',
  units: { one: 'موعد', two: 'موعدين', many: 'مواعيد' },
  record: { key: 'appts', label: 'المواعيد', one: 'موعد', title: 'title' },
  payments: { enabled: false },
  sales: { enabled: true },
  stock: { enabled: false },
  attendance: { enabled: false },
  shift: false,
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
