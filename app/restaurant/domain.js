window.DOMAIN = {
  hero: '../../assets/hero/hero-restaurant.jpg',
  cats: [
    { k: 'koshary', label: 'كشري', img: '../../assets/food/restaurant/koshary.jpg' },
    { k: 'shawarma', label: 'ساندويتشات', img: '../../assets/food/restaurant/shawarma-meat.jpg' },
    { k: 'burger', label: 'برجر', img: '../../assets/food/restaurant/burger.jpg' },
    { k: 'grill', label: 'مشاوي', img: '../../assets/food/restaurant/grilled-chicken.jpg' },
    { k: 'salad', label: 'سلطات ومقبلات', img: '../../assets/food/restaurant/salad.jpg' },
    { k: 'drinks', label: 'مشروبات', img: '../../assets/food/restaurant/soda.jpg' }
  ],

 /* كرت المطعم: 8 أختام = طبق مجاني (QR) */
 "loyalty": { "enabled": true, "label": "كرت المطعم", "kind": "stamps", "target": 8, "reward": "طبق مجاني" },
 "slug": "restaurant",
 "name": "مطعم برو",
 demoName: 'مطعم البحر',
 "sub": "أصناف ومبيعات يومية من الموبايل",
 "hero": "../../assets/food/restaurant/hero.jpg",
 "brand": "#c2410c",
 "brandDark": "#9a3412",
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
    "k": "kitchen",
    "label": "القسم",
    "type": "select",
    "options": [
     "مشويات",
     "مقبلات",
     "حلو",
     "مشروبات"
    ]
   },
   {
    "k": "recipeCost",
    "label": "تكلفة الطبق",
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
    "name": "كشري كبير",
    "img": "../../assets/food/restaurant/koshary.jpg",
    "price": 55,
    "cost": 32,
    "qty": 40,
    "min": 10
   },
   {
    "name": "أرز أبيض",
    "img": "../../assets/food/restaurant/white-rice.jpg",
    "price": 25,
    "cost": 10,
    "qty": 40,
    "min": 10
   },
   {
    "name": "شاورما لحمة",
    "img": "../../assets/food/restaurant/shawarma-meat.jpg",
    "price": 120,
    "cost": 85,
    "qty": 18,
    "min": 6
   },
   {
    "name": "برجر دوبل",
    "img": "../../assets/food/restaurant/burger.jpg",
    "price": 140,
    "cost": 95,
    "qty": 12,
    "min": 5
   },
   {
    "name": "فراخ مشوية ربع",
    "img": "../../assets/food/restaurant/grilled-chicken.jpg",
    "price": 130,
    "cost": 92,
    "qty": 20,
    "min": 6
   },
   {
    "name": "بطاطس مقلية",
    "img": "../../assets/food/restaurant/fries.jpg",
    "price": 35,
    "cost": 15,
    "qty": 30,
    "min": 10
   },
   {
    "name": "سلطة كبيرة",
    "img": "../../assets/food/restaurant/salad.jpg",
    "price": 30,
    "cost": 12,
    "qty": 25,
    "min": 8
   },
   {
    "name": "كبدة إسكندراني",
    "img": "../../assets/food/restaurant/liver.jpg",
    "price": 85,
    "cost": 58,
    "qty": 14,
    "min": 5
   },
   {
    "name": "كفتة مشوية",
    "img": "../../assets/food/restaurant/kofta.jpg",
    "price": 160,
    "cost": 110,
    "qty": 10,
    "min": 4
   },
   {
    "name": "حمص بالطحينة",
    "img": "../../assets/food/restaurant/hummus.jpg",
    "price": 40,
    "cost": 18,
    "qty": 20,
    "min": 6
   },
   {
    "name": "مياه ٦٠٠ مل",
    "img": "../../assets/food/restaurant/water.jpg",
    "price": 10,
    "cost": 5,
    "qty": 60,
    "min": 20
   },
   {
    "name": "مشروب غازي كانز",
    "img": "../../assets/food/restaurant/can.jpg",
    "price": 15,
    "cost": 8,
    "qty": 36,
    "min": 12
   }
  ],
  "payments": [
   {
    "r": 4,
    "amount": 200,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 5,
    "amount": 150,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 6,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 2,
    "qty": 4,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 6,
    "qty": 5,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 4,
    "qty": 2,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 5,
    "qty": 3,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 1,
    "qty": 7,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "clients": [
    {
     "id": "cl1",
     "name": "أ. مجدي",
     "phone": "01011223344",
     "since": "2024-03-12"
    },
    {
     "id": "cl2",
     "name": "أ. مروة عبد العال",
     "phone": "01099887766",
     "since": "2024-07-01"
    },
    {
     "id": "cl3",
     "name": "أ. أحمد شوقي",
     "phone": "01144556677",
     "since": "2025-01-19"
    },
    {
     "id": "cl4",
     "name": "أ. نورا حجازي",
     "phone": "01277889900",
     "since": "2025-04-06"
    },
    {
     "id": "cl5",
     "name": "أ. كريم الديب",
     "phone": "01066554433",
     "since": "2025-08-23"
    },
    {
     "id": "cl6",
     "name": "أ. هبة منصور",
     "phone": "01122334455",
     "since": "2025-11-11"
    }
   ],
   "tables": [
    {
     "name": "طاولة 1",
     "seats": 4,
     "zone": "داخلي",
     "status": "مشغولة"
    },
    {
     "name": "طاولة 2",
     "seats": 4,
     "zone": "داخلي",
     "status": "فاضية"
    },
    {
     "name": "طاولة 3",
     "seats": 6,
     "zone": "خارجي",
     "status": "محجوزة"
    },
    {
     "name": "طاولة 4",
     "seats": 2,
     "zone": "خارجي",
     "status": "فاضية"
    }
   ],
   "orders": [
    {
     "cname": "طاولة 1",
     "table": "طاولة 1",
     "items": "2 مشاوي مشكل + سلطة",
     "type": "صالة",
     "status": "في المطبخ",
     "price": 640,
     "daysAgo": 0
    },
    {
     "cname": "أ. مجدي",
     "clientId": "cl1",
     "cphone": "01011229988",
     "items": "فراخ مشوية + رز + كولا",
     "type": "دليفري",
     "address": "سيدي بشر — عمارة 9",
     "status": "مفتوح",
     "price": 320,
     "daysAgo": 0
    }
   ],
   "kitchen": [
    {
     "items": "2 مشاوي مشكل",
     "table": "طاولة 1",
     "chef": "شيف عمرو",
     "status": "تحت التحضير",
     "daysAgo": 0
    },
    {
     "items": "فراخ مشوية + رز",
     "table": "دليفري — أ. مجدي",
     "chef": "شيف عمرو",
     "status": "جديد",
     "daysAgo": 0
    }
   ],
   "recipes": [
    {
     "name": "مشاوي مشكل",
     "parts": "لحمة + كفتة + فراخ + رز",
     "cost": 190,
     "price": 320
    },
    {
     "name": "فراخ مشوية",
     "parts": "نص فرخة + رز + سلطة",
     "cost": 95,
     "price": 180
    }
   ],
   "suppliers": [
    {
     "name": "مجزر الأمل",
     "phone": "01000112266",
     "terms": "كاش"
    },
    {
     "name": "خضار النزهة",
     "phone": "01122334477",
     "terms": "يومي"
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
   "label": "الطلبات",
   "one": "طلب",
   "home": true,
   "homeTitle": "طلبات مفتوحة",
   "cust": true,
   "statuses": [
    {
     "k": "مفتوح",
     "label": "مفتوح",
     "tone": "new"
    },
    {
     "k": "في المطبخ",
     "label": "في المطبخ",
     "tone": "active"
    },
    {
     "k": "جاهز",
     "label": "جاهز",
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
     "label": "الطلب"
    },
    {
     "k": "type",
     "label": "النوع",
     "type": "select",
     "options": [
      "صالة",
      "دليفري",
      "تيك أواي"
     ]
    },
    {
     "k": "address",
     "label": "العنوان (للدليفري)"
    }
   ],
   "priceLabel": "إجمالي الطلب",
   "approval": true,
   "wa": "أهلاً {name}، طلبك من {shop} «{status}». الإجمالي {price}."
  },
  {
   "k": "kitchen",
   "t": "flow",
   "label": "شاشة المطبخ",
   "one": "تذكرة",
   "customer": false,
   "home": true,
   "homeTitle": "المطبخ",
   "hint": "الطلب من الكاشير للمطبخ لحد الجاهزية",
   "statuses": [
    {
     "k": "جديد",
     "label": "جديد",
     "tone": "new"
    },
    {
     "k": "تحت التحضير",
     "label": "تحت التحضير",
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
    {
     "k": "items",
     "label": "الأصناف"
    },
    {
     "k": "table",
     "label": "الطاولة/الطلب"
    },
    {
     "k": "chef",
     "label": "الشيف"
    }
   ]
  },
  {
   "k": "recipes",
   "t": "list",
   "label": "تكلفة الأطباق",
   "one": "طبق",
   "customer": false,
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
   "k": "suppliers",
   "t": "list",
   "label": "الموردين",
   "one": "مورد",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "المورد",
     "req": true
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    },
    {
     "k": "terms",
     "label": "السداد"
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
  "kitchen"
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
    menu: 'items', tables: 'tables', raw: 'raw', waste: '', kdsLabel: 'شاشة المطبخ',
    sizes: [{ k: 'half', label: 'نصف', d: -20 }, { k: 'one', label: 'عادي', d: 0 }, { k: 'double', label: 'دبل', d: 35 }],
    extras: [{ k: 'cheese', label: 'جبنة زيادة', p: 10 }, { k: 'sauce', label: 'صوص زيادة', p: 5 },
             { k: 'pickle', label: 'مخلل', p: 3 }, { k: 'nonoin', label: 'بدون بصل', p: 0 }],
    features: [
      'فاتورة مفتوحة على الطاولة — الطلب يتزود على مراحل والفاتورة تفضل مفتوحة',
      'أحجام (نصف/عادي/دبل) وإضافات بسعر بتتحسب في سطر الفاتورة',
      'شاشة المطبخ: تذكرة لكل طلب — جديد ← بيتحضر ← جاهز ← اتقدم',
      'تكلفة كل طبق من خاماته، وخامات المطبخ تتخصم لوحدها مع كل بيع',
      'سجل هالك بسبب، بيتخصم من المخزون وبيظهر بتكلفته',
      'تقسيم الفاتورة على الأفراد وطباعة نصيب كل واحد'
    ]
  };
  var hasRaw = (D.mods || []).some(function (m) { return m.k === 'raw'; });
  if (!hasRaw) {
    D.mods.push({
      k: 'raw', t: 'stock', label: 'خامات المطبخ', one: 'خامة', title: 'name', nav: false, fields: [
        { k: 'name', label: 'الخامة', type: 'text', req: true },
        { k: 'supplier', label: 'المورد', type: 'text' },
        { k: 'qty', label: 'المتاح', type: 'num' },
        { k: 'min', label: 'الحد الأدنى', type: 'num' },
        { k: 'cost', label: 'تكلفة الوحدة', type: 'num', money: true }
      ], statuses: [], seed: [
        { name: 'لحمة مفرومة', supplier: 'جزارة النور', qty: 6, min: 2, cost: 320 },
        { name: 'فراخ صدور', supplier: 'دواجن الحرمين', qty: 8, min: 3, cost: 180 },
        { name: 'رز بسمتي', supplier: 'العطار', qty: 10, min: 4, cost: 45 },
        { name: 'جبنة موتزاريلا', supplier: 'ألبان مصر', qty: 3, min: 2, cost: 210 },
        { name: 'زيت قلي', supplier: 'العطار', qty: 12, min: 5, cost: 95 }
      ]
    });
  }
})();
