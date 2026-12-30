/* ورشة برو — على محرّك المصنع v2.
   الترحيل من `workshop.db.v1`: العملاء والعربيات وأوامر الشغل وبنودها. */
window.DOMAIN = {
  slug: 'workshop',
  name: 'ورشة برو', "demoName": "ورشة ديمو",
  sub: 'أوامر شغل وعربيات وقطع',
  brand: '#b45309',
  brandDark: '#92400e',
  brandSoft: '#fef3c7',
  units: { one: 'أمر شغل', two: 'أمرين', many: 'أوامر' },
  record: { key: 'jobs', label: 'أوامر الشغل', one: 'أمر شغل', title: 'title' },
  seed: {
    records: [
      { title: 'صيانة دورية — تويوتا كورولا', customerId: { ref: 0 }, carId: { ref: 0 }, engineer: 'م. أحمد',
        items: [{ name: 'فلتر زيت', qty: 1, price: 450 }, { name: 'زيت موتور', qty: 1, price: 900 }, { name: 'مصنعية', qty: 1, price: 500 }],
        daysAgo: 2, ago: { promised: -2 }, status: 'working' },
      { title: 'تغيير فرامل — هيونداي إلنترا', customerId: { ref: 1 }, carId: { ref: 1 }, engineer: 'م. سامي',
        items: [{ name: 'تيل فرامل', qty: 1, price: 1400 }, { name: 'مصنعية', qty: 1, price: 1000 }],
        daysAgo: 5, ago: { promised: 1 }, status: 'ready' },
      { title: 'تكييف مش بيبرّد — نيسان صني', customerId: { ref: 2 }, carId: { ref: 2 }, engineer: 'م. أحمد',
        items: [{ name: 'شحن فريون', qty: 1, price: 900 }],
        daysAgo: 1, ago: { promised: -3 }, status: 'inspect' },
      { title: 'سمكرة ودهان — فيات', customerId: { ref: 0 }, carId: { ref: 1 }, engineer: 'م. سامي',
        items: [{ name: 'سمكرة', qty: 1, price: 4500 }, { name: 'دهان', qty: 1, price: 2000 }],
        daysAgo: 9, status: 'delivered' }
    ],
    payments: [ { r: 3, amount: 6500, daysAgo: 8 }, { r: 1, amount: 1000, daysAgo: 4 } ],
    mods: {
      procs: [
        { name: 'صيانة دورية', price: 500 },
        { name: 'تغيير زيت وفلاتر', price: 900 },
        { name: 'ترصيص وضبط زوايا', price: 350 },
        { name: 'فحص كمبيوتر', price: 250 },
        { name: 'سمكرة ودهان', price: 4500 },
        { name: 'شحن فريون تكييف', price: 900 }
      ],
        parts: [
        { name: 'فلتر زيت', qty: 8, min: 3, cost: 250, price: 450 },
        { name: 'تيل فرامل', qty: 4, min: 2, cost: 700, price: 1100 },
        { name: 'بوجيهات', qty: 12, min: 4, cost: 90, price: 180 },
        { name: 'زيت موتور', qty: 6, min: 2, cost: 650, price: 900 }
        ],
      customers: [
        { name: 'محمد سيد', phone: '01012345678' },
        { name: 'هدى فؤاد', phone: '01112345678' },
        { name: 'سامح عادل', phone: '01212345678' }
      ],
      cars: [
        { plate: 'أ ب ج 123', model: 'تويوتا كورولا' },
        { plate: 'س ص ع 456', model: 'هيونداي إلنترا' },
        { plate: 'ط ك ل 789', model: 'نيسان صني' }
      ]
    }
  },
  payments: { enabled: true, label: 'الدفعات' },
  sales: { enabled: true },
  stock: { enabled: false },
  attendance: { enabled: false },
  shift: false,
  warrantyMonths: 6,
  /* المستحق على العميل = قيمة أوامر الشغل اللي لسه متدفعتش */
  chargesFrom: { mod: 'jobs', field: 'price', ref: 'customerId', where: { field: 'paid', value: 'false' } },
  ext: {
    status: { mod: 'jobs', car: 'carId', date: 'dateIn', promise: 'promised', price: 'price', items: 'parts' },
    approve: { mod: 'jobs' },
    maintenance: { mod: 'jobs', field: 'nextService', label: 'صيانة مستحقة' },
    booking: { mod: 'jobs', dateField: 'dateIn', timeField: 'time', serviceMod: '', priceField: 'price', customerMod: 'customers', from: '09:00', to: '18:00', step: 60, days: 7, deposit: 100 }
  },
  modules: [
    {
      k: 'procs', t: 'part', label: 'الخدمات والأسعار', one: 'خدمة',
      title: 'name', price: 'price', priceLabel: 'السعر', nav: true,
      fields: [
        { k: 'name', label: 'اسم الخدمة', type: 'text', req: true },
        { k: 'price', label: 'السعر', type: 'num', money: true },
        { k: 'unit', label: 'الوحدة', type: 'text' }
      ]
    },
    {
      k: 'jobs', t: 'job', label: 'أوامر الشغل', one: 'أمر شغل',
      title: 'title', date: 'dateIn', price: 'price', priceLabel: 'قيمة الشغل',
      docTitle: 'أمر شغل', docRows: ['carId', 'engineer', 'promised'], docPrefix: 'WO-',
      saleOnDone: true, nav: true,
      statuses: [
        { k: 'received', label: 'مستلم', tone: 'new' },
        { k: 'inspect', label: 'فحص', tone: 'active' },
        { k: 'working', label: 'شغال', tone: 'active' },
        { k: 'ready', label: 'جاهز', tone: 'hold' },
        { k: 'delivered', label: 'اتسلّم', tone: 'done' },
        { k: 'cancel', label: 'ملغي', tone: 'cancel' }
      ],
      fields: [
        { k: 'title', label: 'العربية والشكوى', type: 'text', req: true },
        { k: 'customerId', label: 'العميل', type: 'ref', mod: 'customers' },
        { k: 'carId', label: 'العربية', type: 'ref', mod: 'cars' },
        { k: 'complaint', label: 'الشكوى', type: 'note' },
        { k: 'dateIn', label: 'دخلت الورشة', type: 'date' },
        { k: 'time', label: 'وقت الاستلام', type: 'time' },
        { k: 'promised', label: 'وعد التسليم', type: 'date' },
        { k: 'price', label: 'قيمة الشغل (قبل الضريبة)', type: 'num', money: true },
        { k: 'tax', label: 'الضريبة', type: 'num', money: true },
        { k: 'total', label: 'الإجمالي', type: 'num', money: true },
        { k: 'paid', label: 'متدفع', type: 'select', options: ['false', 'true'] },
        { k: 'delivered', label: 'تاريخ التسليم', type: 'date' },
        { k: 'warrantyEnd', label: 'الضمان لحد', type: 'date' },
        { k: 'no', label: 'رقم أمر الشغل', type: 'text', no: true },
        { k: 'items', label: 'البنود (قطع + مصنعية)', type: 'items' },
        { k: 'engineer', label: 'المهندس المسؤول', type: 'text' },
        { k: 'nextService', label: 'تذكير الصيانة الجاية', type: 'date' },
        { k: 'parts', label: 'القطع المستخدمة', type: 'note' },
        { k: 'status', label: 'الحالة', type: 'status' }
      ]
    },
    {
      k: 'customers', t: 'customer', label: 'العملاء', one: 'عميل',
      title: 'name', date: 'since', nav: true,
      fields: [
        { k: 'name', label: 'الاسم', type: 'text', req: true },
        { k: 'phone', label: 'الموبايل', type: 'tel' },
        { k: 'notes', label: 'ملاحظات', type: 'note' }
      ]
    },
    {
      k: 'cars', t: 'asset', label: 'العربيات', one: 'عربية',
      title: 'plate', nav: true,
      fields: [
        { k: 'plate', label: 'رقم اللوحة', type: 'text', req: true },
        { k: 'model', label: 'الموديل', type: 'text' },
        { k: 'customerId', label: 'العميل', type: 'ref', mod: 'customers' }
      ]
    },
    {
      k: 'parts', t: 'part', label: 'قطع الغيار', one: 'قطعة',
      title: 'name', price: 'price', nav: false,
      stock: { qty: 'qty' },
      fields: [
        { k: 'name', label: 'القطعة', type: 'text', req: true },
        { k: 'price', label: 'سعر البيع', type: 'num', money: true },
        { k: 'cost', label: 'التكلفة', type: 'num', money: true },
        { k: 'qty', label: 'المتاح', type: 'num' },
        { k: 'min', label: 'الحد الأدنى', type: 'num' }
      ]
    }
  ],
  legacy: { key: 'workshop.db.v1' },
  migrate: function (old) {
    var s = old.shop || {};
    var db = {
      v: 2, demo: false,
      meta: old.meta || {},
      settings: { name: s.name || 'ورشة برو', phone: s.phone || '', address: s.address || '' },
      data: {}, payments: [], sales: [], att: [], customers: [], shifts: []
    };
    var byCust = {}, byCar = {};
    db.data.customers = (old.customers || []).map(function (c) {
      byCust[c.id] = c.name || '';
      return { id: c.id, name: c.name || '', phone: c.phone || '', notes: c.notes || '', since: String(c.createdAt || '').slice(0, 10) };
    });
    db.data.cars = (old.cars || []).map(function (c) {
      byCar[c.id] = c.plate || '';
      return { id: c.id, plate: c.plate || '', model: c.model || '', customerId: c.customerId || '' };
    });
    db.data.parts = [];
    db.data.jobs = (old.jobs || []).map(function (j) {
      var cn = byCust[j.customerId] || '', plate = byCar[j.carId] || '';
      var items = Array.isArray(j.items) ? j.items : [];
      var total = 0, parts = [];
      items.forEach(function (it) {
        var qty = Number(it[2]) || 1, price = Number(it[3]) || 0;
        total += qty * price;
        if (it[0] === 'part') parts.push({ partId: '', name: it[1] || '', qty: qty, price: price, at: String(j.dateIn || '').slice(0, 10) });
      });
      var st = j.status === 'delivered' ? 'delivered' : (j.status === 'ready' ? 'ready' : (j.status === 'working' ? 'working' : (j.status === 'inspect' ? 'inspect' : 'received')));
      return {
        id: j.id,
        title: [plate, cn, String(j.complaint || '').slice(0, 40)].filter(function (x) { return x; }).join(' — ') || 'أمر شغل',
        customerId: j.customerId || '', carId: j.carId || '',
        complaint: j.complaint || '', dateIn: j.dateIn || '', promised: j.promised || '',
        price: Number(j.price) || total,
        paid: j.paid ? 'true' : 'false',
        delivered: st === 'delivered' ? String(j.dateOut || j.deliveredAt || j.dateIn || '').slice(0, 10) : '',
        parts: parts,
        status: st
      };
    });
    return db;
  }
};
