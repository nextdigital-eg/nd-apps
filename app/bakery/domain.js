window.DOMAIN = {
  hero: '../../assets/hero/bakery.jpg',
  cats: [
    { k: 'bread', label: 'عيش وفينو', img: '../../assets/food/bakery/baladi_bread.jpg' },
    { k: 'croissant', label: 'معجنات وكرواسون', img: '../../assets/food/bakery/plain_croissant.jpg' },
    { k: 'cake', label: 'تورت وكيك', img: '../../assets/food/bakery/chocolate_cake.jpg' },
    { k: 'cookies', label: 'بسكويت', img: '../../assets/food/bakery/orange_biscuits.jpg' },
    { k: 'occasion', label: 'تورت مناسبات', img: '../../assets/food/bakery/strawberry_cake.jpg' }
  ],
  itemImages: {
    "عيش بلدي": {
      "img": "../../assets/food/bakery/baladi_bread.jpg"
    },
    "عيش فينو": {
      "img": "../../assets/food/bakery/fino_bread.jpg"
    },
    "كرواسون سادة": {
      "img": "../../assets/food/bakery/plain_croissant.jpg"
    },
    "كيك شوكولاتة": {
      "img": "../../assets/food/bakery/chocolate_cake.jpg"
    },
    "بسكويت برتقال": {
      "img": "../../assets/food/bakery/orange_biscuits.jpg"
    },
    "تورتة فراولة": {
      "img": "../../assets/food/bakery/strawberry_cake.jpg"
    },
    "بيتيفور مشكل": {
      "img": "../../assets/food/bakery/mixed_petit_four.jpg"
    }
  },

 "slug": "bakery",
 "name": "مخبز برو",
 demoName: 'مخبز الحرمين',
 "sub": "أصناف وبيع ومخزون من الموبايل",
 "brand": "#b45309",
 "brandDark": "#92400e",
 "brandSoft": "#fef3c7",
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
    "label": "سعر الشراء",
    "type": "num",
    "money": true
   },
   {
    "k": "qty",
    "label": "الكمية",
    "type": "num"
   },
   {
    "k": "min",
    "label": "الحد الأدنى",
    "type": "num"
   },
   {
    "k": "exp",
    "label": "تاريخ الانتهاء",
    "type": "date"
   },
   {
    "k": "unit",
    "label": "وحدة البيع",
    "type": "select",
    "options": [
     "كيلو",
     "نصف كيلو",
     "ربع كيلو",
     "علبة",
     "كرتونة",
     "قطعة"
    ]
   },
   {
    "k": "wholesale",
    "label": "سعر الجملة",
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
  "min": "min",
  "exp": "exp"
 },
 "seed": {
  "records": [
   { "img": "../../assets/food/bakery/baladi_bread.jpg",
    "name": "عيش بلدي",
    "price": 2,
    "cost": 1.2,
    "qty": 120,
    "min": 30,
    "inDays": 2
   },
   { "img": "../../assets/food/bakery/fino_bread.jpg",
    "name": "عيش فينو",
    "price": 3,
    "cost": 1.8,
    "qty": 60,
    "min": 20,
    "inDays": 2
   },
   { "img": "../../assets/food/bakery/plain_croissant.jpg",
    "name": "كرواسون سادة",
    "price": 12,
    "cost": 7,
    "qty": 18,
    "min": 10,
    "inDays": 3
   },
   { "img": "../../assets/food/bakery/chocolate_cake.jpg",
    "name": "كيك شوكولاتة",
    "price": 95,
    "cost": 62,
    "qty": 4,
    "min": 6,
    "inDays": 6
   },
   { "img": "../../assets/food/bakery/orange_biscuits.jpg",
    "name": "بسكويت برتقال",
    "price": 45,
    "cost": 30,
    "qty": 22,
    "min": 8,
    "inDays": 120
   },
   { "img": "../../assets/food/bakery/strawberry_cake.jpg",
    "name": "تورتة فراولة",
    "price": 260,
    "cost": 180,
    "qty": 2,
    "min": 3,
    "inDays": 2
   },
   {
    "name": "كحك عجوة",
    "price": 180,
    "cost": 120,
    "qty": 9,
    "min": 4,
    "inDays": 90,
    "img": "../../assets/food/bakery/kahk.webp"
   },
   { "img": "../../assets/food/bakery/mixed_petit_four.jpg",
    "name": "بيتيفور مشكل",
    "price": 150,
    "cost": 95,
    "qty": 6,
    "min": 5,
    "inDays": 60
   },
   {
    "name": "كرواسون شوكولاتة",
    "price": 18,
    "cost": 11,
    "qty": 30,
    "min": 10,
    "inDays": 5,
    "unit": "قطعة",
    "img": "../../assets/food/bakery/crois_choc.webp"
   },
   {
    "name": "دونات",
    "price": 15,
    "cost": 8,
    "qty": 40,
    "min": 12,
    "inDays": 5,
    "unit": "قطعة",
    "img": "../../assets/food/bakery/donut.webp"
   },
   {
    "name": "توست",
    "price": 25,
    "cost": 15,
    "qty": 25,
    "min": 8,
    "inDays": 5,
    "unit": "قطعة",
    "img": "../../assets/food/bakery/toast.webp"
   },
   {
    "name": "مافن",
    "price": 20,
    "cost": 12,
    "qty": 24,
    "min": 8,
    "inDays": 5,
    "unit": "قطعة",
    "img": "../../assets/food/bakery/muffin.webp"
   }
  ],
  "payments": [
   {
    "r": 3,
    "amount": 95,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 5,
    "amount": 100,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 40,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 1,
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
    "qty": 1,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 5,
    "qty": 1,
    "pay": "credit",
    "daysAgo": 1
   },
   {
    "r": 4,
    "qty": 4,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "clients": [
    {
     "id": "cl1",
     "name": "أ. منال حسن",
     "phone": "01011223344",
     "since": "2024-03-12"
    },
    {
     "id": "cl2",
     "name": "مدرسة النور",
     "phone": "01099887766",
     "since": "2024-07-01"
    },
    {
     "id": "cl3",
     "name": "أ. مروة عبد العال",
     "phone": "01144556677",
     "since": "2025-01-19"
    },
    {
     "id": "cl4",
     "name": "أ. أحمد شوقي",
     "phone": "01277889900",
     "since": "2025-04-06"
    },
    {
     "id": "cl5",
     "name": "أ. نورا حجازي",
     "phone": "01066554433",
     "since": "2025-08-23"
    },
    {
     "id": "cl6",
     "name": "أ. كريم الديب",
     "phone": "01122334455",
     "since": "2025-11-11"
    }
   ],
   "runs": [
    {
     "product": "عيش بلدي",
     "qty": 400,
     "baker": "عم رجب",
     "shift": "صباحي",
     "status": "في الفرن",
     "price": 320,
     "daysAgo": 0
    },
    {
     "product": "فينو",
     "qty": 200,
     "baker": "عم رجب",
     "shift": "صباحي",
     "status": "جاهزة",
     "price": 180,
     "daysAgo": 0
    },
    {
     "product": "كرواسون",
     "qty": 120,
     "baker": "شريف",
     "shift": "مسائي",
     "status": "مخططة",
     "price": 240,
     "daysAgo": 0
    }
   ],
   "orders": [
    {
     "cname": "أ. منال حسن",
     "clientId": "cl1",
     "cphone": "01011223344",
     "items": "3 تورتة + 50 قطعة حلو",
     "occasion": "فرح",
     "address": "سموحة",
     "due": "2026-12-28",
     "status": "تحت التنفيذ",
     "price": 4200,
     "daysAgo": 2
    },
    {
     "cname": "مدرسة النور",
     "clientId": "cl2",
     "cphone": "01223344556",
     "items": "100 كرواسون",
     "occasion": "إفطار مدرسة",
     "address": "المنتزه",
     "due": "2026-12-27",
     "status": "اتأكد",
     "price": 1500,
     "daysAgo": 1
    }
   ],
   "raw": [
    {
     "name": "دقيق فاخر",
     "supplier": "مطاحن الإسكندرية",
     "qty": 6,
     "min": 10,
     "cost": 22,
     "price": 0
    },
    {
     "name": "سمن",
     "supplier": "مطاحن الإسكندرية",
     "qty": 3,
     "min": 4,
     "cost": 95,
     "price": 0
    },
    {
     "name": "سكر",
     "supplier": "التجار",
     "qty": 12,
     "min": 6,
     "cost": 32,
     "price": 0
    }
   ],
   "waste": [
    {
     "name": "فينو",
     "reason": "مرتجع عميل",
     "qty": 15,
     "cost": 60,
     "daysAgo": 1
    },
    {
     "name": "كرواسون",
     "reason": "تلف",
     "qty": 8,
     "cost": 48,
     "daysAgo": 2
    }
   ],
   "deliveries": [
    {
     "items": "3 تورتة",
     "address": "سموحة — فيلا 12",
     "time": "18:00",
     "status": "مؤكد",
     "daysAgo": 0
    }
   ]
  }
 },
 "mods": [
  {
   "k": "runs",
   "t": "flow",
   "label": "تشغيلات الإنتاج",
   "one": "تشغيلة",
   "home": true,
   "homeTitle": "تشغيلات النهاردة",
   "customer": false,
   "hint": "عجين ← فرن ← جاهز",
   "statuses": [
    {
     "k": "مخططة",
     "label": "مخططة",
     "tone": "new"
    },
    {
     "k": "في العجن",
     "label": "في العجن",
     "tone": "active"
    },
    {
     "k": "في الفرن",
     "label": "في الفرن",
     "tone": "active"
    },
    {
     "k": "جاهزة",
     "label": "جاهزة",
     "tone": "active"
    },
    {
     "k": "اتوزعت",
     "label": "اتوزعت",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "product",
     "label": "المنتج"
    },
    {
     "k": "qty",
     "label": "الكمية",
     "type": "num"
    },
    {
     "k": "baker",
     "label": "الخباز"
    },
    {
     "k": "shift",
     "label": "الوردية",
     "type": "select",
     "options": [
      "صباحي",
      "مسائي"
     ]
    }
   ],
   "priceLabel": "تكلفة التشغيلة"
  },
  {
   "k": "orders",
   "t": "flow",
   "label": "طلبات ومناسبات",
   "one": "طلب",
   "home": true,
   "homeTitle": "طلبات مستحقة",
   "cust": true,
   "statuses": [
    {
     "k": "جديد",
     "label": "جديد",
     "tone": "new"
    },
    {
     "k": "اتأكد",
     "label": "اتأكد",
     "tone": "active"
    },
    {
     "k": "تحت التنفيذ",
     "label": "تحت التنفيذ",
     "tone": "active"
    },
    {
     "k": "جاهز",
     "label": "جاهز",
     "tone": "active"
    },
    {
     "k": "اتسلّم",
     "label": "اتسلّم",
     "tone": "done"
    }
   ],
   "fields": [
   {"k":"clientId","label":"العميل","type":"ref","mod":"clients"},
    {
     "k": "items",
     "label": "المطلوب"
    },
    {
     "k": "occasion",
     "label": "المناسبة"
    },
    {
     "k": "address",
     "label": "العنوان"
    },
    {
     "k": "due",
     "label": "التسليم",
     "type": "date"
    }
   ],
   "priceLabel": "قيمة الطلب",
   "approval": true,
   "wa": "أهلاً {name}، طلب {item} من {shop}: «{status}». التسليم {date}."
  },
  {
   "k": "raw",
   "t": "stock",
   "label": "خامات الفرن",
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
   "k": "waste",
   "t": "list",
   "label": "تالف ومرتجع",
   "one": "حركة",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "الصنف",
     "req": true
    },
    {
     "k": "reason",
     "label": "السبب",
     "type": "select",
     "options": [
      "تلف",
      "كسر",
      "انتهاء صلاحية",
      "مرتجع عميل",
      "وزن غلط",
      "فرق جرد"
     ]
    },
    {
     "k": "qty",
     "label": "الكمية",
     "type": "num"
    },
    {
     "k": "cost",
     "label": "التكلفة",
     "type": "num"
    }
   ]
  },
  {
   "k": "deliveries",
   "t": "sched",
   "label": "توصيل الطلبات",
   "one": "توصيل",
   "fields": [
    {
     "k": "items",
     "label": "الطلب"
    },
    {
     "k": "address",
     "label": "العنوان"
    }
   ]
  }
,
  {
   "k": "clients",
   "t": "customer",
   "label": "العملاء",
   "one": "عميل",
   "title": "name",
   "customer": true,
   "home": true,
   "homeTitle": "العملاء",
   "hint": "عميل مسجل، وطلباته وسجله",
   "fields": [
    {
     "k": "name",
     "label": "الاسم",
     "type": "text",
     "req": true
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    },
    {
     "k": "since",
     "label": "عميل من",
     "type": "date"
    }
   ],
   "short": "العملاء"
  } ],
 "tabs": [
  "runs",
  "orders",
  "raw"
 ],
 "pricing": {
  "units": [
   "قطعة",
   "كيلو",
   "علبة"
  ],
  "wholesale": true
 }
};








/* ===== fnb: الطلبات والفرن ===== */
(function () {
  var D = window.DOMAIN;
  D.fnb = {
    enabled: true, label: 'الطلبات والفرن', short: 'الطلبات',
    menu: 'items', tables: '', raw: 'raw', waste: 'waste', kdsLabel: 'شاشة الفرن',
    sizes: [{ k: 'small', label: 'صغير', d: -10 }, { k: 'medium', label: 'وسط', d: 0 }, { k: 'large', label: 'كبير', d: 20 }],
    extras: [{ k: 'gift', label: 'تغليف هدية', p: 10 }, { k: 'nuts', label: 'مكسرات زيادة', p: 15 },
             { k: 'choco', label: 'شوكولاتة زيادة', p: 10 }, { k: 'sugarfree', label: 'بدون سكر', p: 0 }],
    features: [
      'طلب مسبق بوقت استلام — يتفتح، يتزود على مراحل، ويتقفل بيع',
      'أحجام (صغير/وسط/كبير) وإضافات بسعر في نفس السطر',
      'شاشة الفرن: تذكرة لكل طلب — جديد ← بيتحضر ← جاهز ← اتسلم',
      'تكلفة كل صنف من خاماته، والخامات تتخصم لوحدها مع كل بيع',
      'سجل هالك بسبب، بيتخصم من المخزون وبيظهر بتكلفته',
      'تقسيم الفاتورة على الأفراد وطباعة نصيب كل واحد'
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
