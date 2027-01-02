window.DOMAIN = {
 "slug": "nd",
 "name": "نظام المحل",
 "sub": "أوردرات · مخزون · شحن وتحصيل · مرتجعات · عملاء · تقارير",
 "brand": "#7c2d12",
 "brandDark": "#5c2109",
 "brandSoft": "#ffedd5",
 "hero": "../../assets/hero/nd.jpg",
 "units": {
  "one": "صنف",
  "two": "صنفين",
  "many": "أصناف"
 },
 "record": {
  "key": "items",
  "label": "الأصناف",
  "one": "صنف",
  "title": "name",
  "sub": "",
  "fields": [
   {
    "k": "name",
    "label": "اسم الصنف",
    "type": "text",
    "req": true
   },
   {
    "k": "price",
    "label": "سعر البيع",
    "type": "num",
    "money": true
   },
   {
    "k": "cost",
    "label": "التكلفة",
    "type": "num",
    "money": true
   },
   {
    "k": "qty",
    "label": "المتاح",
    "type": "num"
   },
   {
    "k": "min",
    "label": "الحد الأدنى",
    "type": "num"
   },
   {
    "k": "size",
    "label": "الأحجام",
    "type": "text"
   },
   {
    "k": "recipeCost",
    "label": "تكلفة الوصفة",
    "type": "num"
   }
  ]
 },
 "attendance": {
  "enabled": false
 },
 "payments": {
  "enabled": true,
  "label": "الدفعات"
 },
 "sales": {
  "enabled": true
 },
 "stock": {
  "enabled": true,
  "qty": "qty",
  "price": "price",
  "cost": "cost",
  "min": "min"
 },
 "seed": {
  "records": [
   {
    "name": "قهوة تركي",
    "price": 25,
    "cost": 9,
    "qty": 90,
    "min": 20
   },
   {
    "name": "إسبريسو دوبل",
    "price": 40,
    "cost": 14,
    "qty": 70,
    "min": 20
   },
   {
    "name": "كابتشينو",
    "price": 55,
    "cost": 22,
    "qty": 45,
    "min": 15
   },
   {
    "name": "لاتيه",
    "price": 60,
    "cost": 25,
    "qty": 40,
    "min": 15
   },
   {
    "name": "شاي بالنعناع",
    "price": 20,
    "cost": 6,
    "qty": 80,
    "min": 20
   },
   {
    "name": "عصير مانجو",
    "price": 65,
    "cost": 32,
    "qty": 18,
    "min": 10
   },
   {
    "name": "كرواسون",
    "price": 45,
    "cost": 26,
    "qty": 12,
    "min": 8
   },
   {
    "name": "تشيز كيك",
    "price": 85,
    "cost": 52,
    "qty": 5,
    "min": 6
   },
   {
    "name": "مياه 600 مل",
    "price": 10,
    "cost": 5,
    "qty": 50,
    "min": 24
   },
   {
    "name": "مشروب طاقة",
    "price": 45,
    "cost": 30,
    "qty": 0,
    "min": 10
   }
  ],
  "payments": [
   {
    "r": 5,
    "amount": 130,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 7,
    "amount": 85,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 12,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 2,
    "qty": 6,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 3,
    "qty": 5,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 6,
    "qty": 4,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 4,
    "qty": 9,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 1,
    "qty": 8,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "tables": [
    {
     "name": "طاولة ١",
     "seats": 4,
     "zone": "داخلي",
     "status": "مشغولة"
    },
    {
     "name": "طاولة ٢",
     "seats": 2,
     "zone": "داخلي",
     "status": "فاضية"
    },
    {
     "name": "طاولة ٣",
     "seats": 4,
     "zone": "خارجي",
     "status": "محجوزة"
    },
    {
     "name": "طاولة ٤",
     "seats": 6,
     "zone": "خارجي",
     "status": "فاضية"
    },
    {
     "name": "روف ١",
     "seats": 4,
     "zone": "روف",
     "status": "مشغولة"
    }
   ],
   "orders": [
    {
     "cname": "طاولة 1",
     "cphone": "",
     "table": "طاولة 1",
     "items": "2 لاتيه + كرواسون",
     "guests": 3,
     "waiter": "حسن",
     "status": "اتقدم",
     "price": 165,
     "daysAgo": 0
    },
    {
     "cname": "روف 1",
     "cphone": "",
     "table": "روف 1",
     "items": "4 قهوة تركي + 2 تشيز كيك",
     "guests": 4,
     "waiter": "منى",
     "status": "مفتوح",
     "price": 270,
     "daysAgo": 0
    }
   ],
   "raw": [
    {
     "name": "بن محمص",
     "supplier": "بن الأصيل",
     "qty": 4,
     "min": 3,
     "cost": 420,
     "price": 0
    },
    {
     "name": "لبن",
     "supplier": "مزارع دينا",
     "qty": 12,
     "min": 10,
     "cost": 32,
     "price": 0
    },
    {
     "name": "سيرب كراميل",
     "supplier": "بن الأصيل",
     "qty": 1,
     "min": 2,
     "cost": 180,
     "price": 0
    }
   ],
   "recipes": [
    {
     "name": "لاتيه",
     "parts": "18 جم بن + 250 مل لبن",
     "cost": 9,
     "price": 60
    },
    {
     "name": "كابتشينو",
     "parts": "18 جم بن + 180 مل لبن + رغوة",
     "cost": 8,
     "price": 55
    },
    {
     "name": "تشيز كيك",
     "parts": "قطعة جاهزة + صوص",
     "cost": 52,
     "price": 85
    }
   ],
   "shifts": [
    {
     "staff": "حسن",
     "role": "باريستا",
     "time": "08:00",
     "status": "حضر",
     "daysAgo": 0
    },
    {
     "staff": "منى",
     "role": "ويتر",
     "time": "14:00",
     "status": "مؤكد",
     "daysAgo": 0
    }
   ]
  }
 },
 "mods": [
  {
   "k": "tables",
   "t": "list",
   "label": "الطاولات",
   "one": "طاولة",
   "customer": false,
   "home": true,
   "homeTitle": "الطاولات",
   "hint": "مين قاعد فين وطلب إيه",
   "statuses": [
    {
     "k": "فاضية",
     "label": "فاضية",
     "tone": "new"
    },
    {
     "k": "مشغولة",
     "label": "مشغولة",
     "tone": "active"
    },
    {
     "k": "محجوزة",
     "label": "محجوزة",
     "tone": "active"
    },
    {
     "k": "مقفولة",
     "label": "مقفولة",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "name",
     "label": "الطاولة",
     "req": true
    },
    {
     "k": "seats",
     "label": "عدد الكراسي",
     "type": "num"
    },
    {
     "k": "zone",
     "label": "المنطقة",
     "type": "select",
     "options": [
      "داخلي",
      "خارجي",
      "روف"
     ]
    }
   ]
  },
  {
   "k": "orders",
   "t": "flow",
   "label": "طلبات الطاولات",
   "one": "طلب",
   "home": true,
   "homeTitle": "طلبات مفتوحة",
   "cust": true,
   "hint": "طلب مفتوح يتزاد عليه لحد الحساب",
   "statuses": [
    {
     "k": "مفتوح",
     "label": "مفتوح",
     "tone": "new"
    },
    {
     "k": "بيتجهز",
     "label": "بيتجهز",
     "tone": "active"
    },
    {
     "k": "اتقدم",
     "label": "اتقدم",
     "tone": "active"
    },
    {
     "k": "اتحاسب",
     "label": "اتحاسب",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "table",
     "label": "الطاولة"
    },
    {
     "k": "items",
     "label": "الطلبات"
    },
    {
     "k": "guests",
     "label": "عدد الأفراد",
     "type": "num"
    },
    {
     "k": "waiter",
     "label": "الويتر"
    }
   ],
   "priceLabel": "إجمالي الطلب",
   "lines": {
    "parts": "raw"
   },
   "wa": "أهلاً {name}، حساب طلبك في {shop} {price}. شكرًا لزيارتك."
  },
  {
   "k": "raw",
   "t": "stock",
   "label": "خامات البار",
   "one": "خامة",
   "unit": "كجم",
   "home": true,
   "homeTitle": "خامات ناقصة",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "الخامة",
     "req": true
    },
    {
     "k": "supplier",
     "label": "المورد"
    }
   ]
  },
  {
   "k": "recipes",
   "t": "list",
   "label": "تكلفة الوصفات",
   "one": "وصفة",
   "customer": false,
   "hint": "تعرف تكسب كام في كل مشروب",
   "fields": [
    {
     "k": "name",
     "label": "الصنف",
     "req": true
    },
    {
     "k": "parts",
     "label": "المكونات"
    },
    {
     "k": "cost",
     "label": "تكلفة المكونات",
     "type": "num"
    },
    {
     "k": "price",
     "label": "سعر البيع",
     "type": "num"
    }
   ]
  },
  {
   "k": "shifts",
   "t": "sched",
   "label": "ورديات الفريق",
   "one": "وردية",
   "customer": false,
   "fields": [
    {
     "k": "staff",
     "label": "الموظف"
    },
    {
     "k": "role",
     "label": "الدور",
     "type": "select",
     "options": [
      "باريستا",
      "ويتر",
      "كاشير",
      "مطبخ"
     ]
    }
   ]
  }
 ],
 "tabs": [
  "tables",
  "orders",
  "raw"
 ],
 "pricing": {
  "variants": true,
  "addons": true
 }
};







/* ===== النظام الموحّد: شحن وتحصيل + مرتجعات + قالب المجال ===== */
(function () {
  var D = window.DOMAIN;
  D.mods = D.mods || [];
  function has(k) { return D.mods.some(function (m) { return m.k === k; }); }
  if (!has('shipments')) D.mods.push({
    k: 'shipments', t: 'flow', label: 'الشحن والتحصيل', one: 'شحنة', title: 'customer', nav: true,
    date: 'date',
    fields: [
      { k: 'customer', label: 'العميل', type: 'text', req: true },
      { k: 'phone', label: 'الموبايل', type: 'text' },
      { k: 'address', label: 'العنوان', type: 'text' },
      { k: 'courier', label: 'شركة الشحن', type: 'select', options: ['بوسطة', 'أرامكس', 'ميرسك', 'مندوب خاص'] },
      { k: 'cod', label: 'المبلغ المطلوب تحصيله', type: 'num', money: true },
      { k: 'collected', label: 'المحصّل', type: 'num', money: true },
      { k: 'date', label: 'تاريخ الشحن', type: 'date' },
      { k: 'note', label: 'ملاحظة', type: 'text' }
    ],
    statuses: [
      { k: 'جاهزة', label: 'جاهزة للشحن', tone: 'new' },
      { k: 'مشحونة', label: 'مع شركة الشحن', tone: 'active' },
      { k: 'اتسلّمت', label: 'اتسلّمت', tone: 'done' },
      { k: 'مرتجعة', label: 'مرتجعة', tone: 'cancel' }
    ],
    seed: [
      { customer: 'خالد حمدي', phone: '01001234567', address: 'سموحة — الإسكندرية', courier: 'بوسطة', cod: 750, collected: 0, status: 'مشحونة', daysAgo: 2 },
      { customer: 'منى عبد الله', phone: '01122334455', address: 'سيدي بشر — الإسكندرية', courier: 'أرامكس', cod: 1450, collected: 1450, status: 'اتسلّمت', daysAgo: 5 },
      { customer: 'محمود فتحي', phone: '01233445566', address: 'المنصورة — الدقهلية', courier: 'بوسطة', cod: 750, collected: 0, status: 'جاهزة', daysAgo: 0 }
    ]
  });
  if (!has('returns')) D.mods.push({
    k: 'returns', t: 'flow', label: 'المرتجعات', one: 'مرتجع', title: 'customer', nav: true,
    date: 'date',
    fields: [
      { k: 'customer', label: 'العميل', type: 'text', req: true },
      { k: 'item', label: 'الصنف', type: 'text' },
      { k: 'qty', label: 'الكمية', type: 'num' },
      { k: 'amount', label: 'قيمة المرتجع', type: 'num', money: true },
      { k: 'reason', label: 'السبب', type: 'select', options: ['عيب صناعة', 'مقاس غلط', 'العميل غيّر رأيه', 'تلف في الشحن', 'وصول متأخر'] },
      { k: 'date', label: 'التاريخ', type: 'date' }
    ],
    statuses: [
      { k: 'جديد', label: 'جديد', tone: 'new' },
      { k: 'اتفحص', label: 'اتفحص', tone: 'active' },
      { k: 'اتقفل', label: 'اتقفل ورجع للمخزون', tone: 'done' },
      { k: 'اترفض', label: 'اترفض', tone: 'cancel' }
    ],
    seed: [
      { customer: 'سارة إبراهيم', item: 'قهوة تركي', qty: 2, amount: 50, reason: 'عيب صناعة', status: 'اتفحص', daysAgo: 1 }
    ]
  });
  /* النظام الموحّد: نشيل موديولات المجال القديمة اللي بقت جوه الأوردرات */
  D.mods = D.mods.filter(function (m) { return ['tables', 'shifts', 'recipes', 'orders', 'kitchen', 'runs', 'delivery'].indexOf(m.k) < 0; });
  if (!has('customers')) D.mods.push({
    k: 'customers', t: 'customer', label: 'العملاء', one: 'عميل', title: 'name', nav: true,
    fields: [
      { k: 'name', label: 'الاسم', type: 'text', req: true },
      { k: 'phone', label: 'الموبايل', type: 'text' },
      { k: 'address', label: 'العنوان', type: 'text' },
      { k: 'segment', label: 'التصنيف', type: 'select', options: ['جديد', 'متكرر', 'كبار العملاء', 'متعثر'] },
      { k: 'note', label: 'ملاحظة', type: 'text' }
    ],
    statuses: [], seed: [
      { name: 'أحمد سمير', phone: '01001234567', address: 'سموحة — الإسكندرية', segment: 'متكرر' },
      { name: 'منى عبد الله', phone: '01122334455', address: 'سيدي بشر — الإسكندرية', segment: 'كبار العملاء' },
      { name: 'محمود فتحي', phone: '01233445566', address: 'المنصورة', segment: 'جديد' }
    ]
  });
  D.tabs = ['shipments', 'returns', 'customers'];
  D.fnb = {
    enabled: true, label: 'الأوردرات', short: 'الأوردرات',
    menu: 'items', tables: '', raw: 'raw', waste: 'waste', kdsLabel: 'شاشة التحضير',
    hideTabs: ['tables', 'kitchen', 'runs', 'delivery', 'orders'],
    sizes: [{ k: 's', label: 'عادي', d: 0 }, { k: 'l', label: 'كبير', d: 10 }],
    extras: [{ k: 'extra', label: 'إضافة', p: 5 }],
    features: [
      'أوردر مفتوح باسم العميل ووقت استلام — يتزود ويتقفل بيع',
      'شحن وتحصيل: كل شحنة بحالتها والمطلوب تحصيله من شركة الشحن',
      'مرتجعات بسبب وحالة، وترجع للمخزون لما تتقفل',
      'مخزون وخامات بتتخصم مع كل بيع',
      'عملاء وحملات وتقارير من نفس النظام',
      'قالب المجال: نفس النظام يفتح باسم ومصطلحات أي نشاط'
    ]
  };
  var raw = (D.mods || []).filter(function (m) { return m.k === 'raw'; })[0];
  if (raw) {
    raw.t = 'stock';
    var have = {}; (raw.fields || []).forEach(function (f) { have[f.k] = 1; });
    if (!have.qty) raw.fields.push({ k: 'qty', label: 'المتاح', type: 'num' });
    if (!have.min) raw.fields.push({ k: 'min', label: 'الحد الأدنى', type: 'num' });
    if (!have.cost) raw.fields.push({ k: 'cost', label: 'تكلفة الوحدة', type: 'num', money: true });
  }
})();
