window.DOMAIN = {
  cats: [
    { k: 'beans', label: 'حبوب القهوة', img: '../../assets/food/cafe/beans.jpg' },
    { k: 'espresso', label: 'إسبريسو', img: '../../assets/food/cafe/espresso.jpg' },
    { k: 'cappuccino', label: 'كابتشينو', img: '../../assets/food/cafe/cappuccino.jpg' },
    { k: 'latte', label: 'لاتيه', img: '../../assets/food/cafe/latte.jpg' },
    { k: 'iced', label: 'آيس كوفي', img: '../../assets/food/cafe/iced.jpg' }
  ],

 /* كرت الأختام: ١٠ أختام = مشروب مجاني (QR) */
 "loyalty": { "enabled": true, "label": "كرت الأختام", "kind": "stamps", "target": 10, "reward": "مشروب مجاني" },
 "slug": "cafe",
 "name": "كافيه برو",
 demoName: 'كافيه النخيل',
 "sub": "مشروبات وأصناف ومبيعات من الموبايل",
 hero: '../../assets/food/cafe/hero.jpg',
 "brand": "#7c2d12",
 "brandDark": "#5c2109",
 "brandSoft": "#ffedd5",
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
  "label": "الدفعات",
  "deposit": {
   "enabled": true,
   "pct": 30,
   "amount": 50,
   "label": "عربون الحجز"
  }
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
    "img": "../../assets/food/cafe/turkish.jpg",
    "price": 25,
    "cost": 9,
    "qty": 90,
    "min": 20
   },
   {
    "name": "إسبريسو دوبل",
    "img": "../../assets/food/cafe/espresso.jpg",
    "price": 40,
    "cost": 14,
    "qty": 70,
    "min": 20
   },
   {
    "name": "كابتشينو",
    "img": "../../assets/food/cafe/cappuccino.jpg",
    "price": 55,
    "cost": 22,
    "qty": 45,
    "min": 15
   },
   {
    "name": "لاتيه",
    "img": "../../assets/food/cafe/latte.jpg",
    "price": 60,
    "cost": 25,
    "qty": 40,
    "min": 15
   },
   {
    "name": "آيس كوفي",
    "img": "../../assets/food/cafe/iced.jpg",
    "price": 65,
    "cost": 28,
    "qty": 25,
    "min": 10
   },
   {
    "name": "شاي بالنعناع",
    "img": "../../assets/food/cafe/tea.jpg",
    "price": 20,
    "cost": 6,
    "qty": 80,
    "min": 20
   },
   {
    "name": "كرواسون",
    "img": "../../assets/food/cafe/croissant.jpg",
    "price": 45,
    "cost": 26,
    "qty": 12,
    "min": 8
   },
   {
    "name": "تشيز كيك",
    "img": "../../assets/food/cafe/cheesecake.jpg",
    "price": 85,
    "cost": 52,
    "qty": 5,
    "min": 6
   },
   {
    "name": "كيك شوكولاتة",
    "img": "../../assets/food/cafe/chocolate-cake.jpg",
    "price": 60,
    "cost": 32,
    "qty": 10,
    "min": 6
   },
   {
    "name": "ساندويتش جبنة",
    "img": "../../assets/food/cafe/sandwich.jpg",
    "price": 45,
    "cost": 30,
    "qty": 15,
    "min": 10
   },
   {
    "name": "عصير برتقال",
    "img": "../../assets/food/cafe/orange-juice.jpg",
    "price": 55,
    "cost": 28,
    "qty": 20,
    "min": 10
   },
   {
    "name": "مياه ٦٠٠ مل",
    "img": "../../assets/food/cafe/water.jpg",
    "price": 10,
    "cost": 5,
    "qty": 50,
    "min": 24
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
   "clients": [
    {
     "id": "cl1",
     "name": "أ. مروة عبد العال",
     "phone": "01011223344",
     "since": "2024-03-12"
    },
    {
     "id": "cl2",
     "name": "أ. أحمد شوقي",
     "phone": "01099887766",
     "since": "2024-07-01"
    },
    {
     "id": "cl3",
     "name": "أ. نورا حجازي",
     "phone": "01144556677",
     "since": "2025-01-19"
    },
    {
     "id": "cl4",
     "name": "أ. كريم الديب",
     "phone": "01277889900",
     "since": "2025-04-06"
    },
    {
     "id": "cl5",
     "name": "أ. هبة منصور",
     "phone": "01066554433",
     "since": "2025-08-23"
    },
    {
     "id": "cl6",
     "name": "أ. مصطفى راشد",
     "phone": "01122334455",
     "since": "2025-11-11"
    }
   ],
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
   {"k":"clientId","label":"العميل","type":"ref","mod":"clients"},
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
   "label": "خامات",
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
  "tables",
  "orders",
  "raw"
 ],
 "pricing": {
  "variants": true,
  "addons": true
 }
};








/* ===== fnb: الصالة والطلبات ===== */
(function () {
  var D = window.DOMAIN;
  D.fnb = {
    enabled: true, label: 'الصالة والطلبات', short: 'الصالة',
    menu: 'items', tables: 'tables', raw: 'raw', waste: '', kdsLabel: 'شاشة البار',
    sizes: [{ k: 's', label: 'صغير', d: -5 }, { k: 'm', label: 'وسط', d: 0 }, { k: 'l', label: 'كبير', d: 10 }],
    extras: [{ k: 'shot', label: 'شوت زيادة', p: 10 }, { k: 'milk', label: 'لبن خالي الدسم', p: 5 },
             { k: 'syrup', label: 'سيرب زيادة', p: 5 }, { k: 'decaf', label: 'ديكاف', p: 0 }],
    features: [
      'فاتورة مفتوحة على الطاولة — تتفتح، تزوّد أصناف، وتتقفل بيع في خطوة',
      'أحجام وإضافات بسعر (صغير/وسط/كبير + شوت) بتتحسب في سطر الفاتورة',
      'شاشة البار: تذكرة لكل طلب — جديد ← بيتحضر ← جاهز ← اتقدم',
      'تكلفة كل مشروب من خاماته، والخامات تتخصم لوحدها مع كل بيع',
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

