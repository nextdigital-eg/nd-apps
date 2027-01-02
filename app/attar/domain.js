window.DOMAIN = {
  hero: '../../assets/hero/attar.jpg',
  cats: [
    { k: 'herbs', label: 'أعشاب', img: '../../assets/cat/attar/herbs.jpg' },
    { k: 'oils', label: 'زيوت طبيعية', img: '../../assets/cat/attar/oils.jpg' },
    { k: 'honey', label: 'عسل', img: '../../assets/cat/attar/honey.jpg' },
    { k: 'incense', label: 'بخور', img: '../../assets/cat/attar/incense.jpg' },
    { k: 'tea', label: 'شاي أعشاب', img: '../../assets/cat/attar/tea.jpg' }
  ],

 "slug": "attar",
 "name": "عطارة برو",
 demoName: 'عطارة ابن سينا',
 "sub": "أعشاب ومستلزمات طبيعية ومخزون من الموبايل",
 "brand": "#6d28d9",
 "brandDark": "#5b21b6",
 "brandSoft": "#ede9fe",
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
   {
    "name": "عسل جبلي كيلو",
    "price": 650,
    "cost": 480,
    "qty": 8,
    "min": 3,
    "inDays": 500
   },
   {
    "name": "زيت زيتون لتر",
    "price": 480,
    "cost": 360,
    "qty": 10,
    "min": 4,
    "inDays": 400
   },
   {
    "name": "حبة البركة ٢٥٠ جم",
    "price": 90,
    "cost": 55,
    "qty": 20,
    "min": 6,
    "inDays": 300
   },
   {
    "name": "يانسون ٢٥٠ جم",
    "price": 70,
    "cost": 42,
    "qty": 18,
    "min": 6,
    "inDays": 300
   },
   {
    "name": "كراوية ٢٥٠ جم",
    "price": 65,
    "cost": 38,
    "qty": 14,
    "min": 6,
    "inDays": 300
   },
   {
    "name": "زنجبيل مطحون",
    "price": 80,
    "cost": 50,
    "qty": 9,
    "min": 5,
    "inDays": 240
   },
   {
    "name": "بابونج ١٠٠ جم",
    "price": 55,
    "cost": 30,
    "qty": 22,
    "min": 8,
    "inDays": 200
   },
   {
    "name": "خل تفاح لتر",
    "price": 220,
    "cost": 150,
    "qty": 4,
    "min": 4,
    "inDays": 365
   },
   {
    "name": "صابون غار",
    "price": 45,
    "cost": 26,
    "qty": 30,
    "min": 10,
    "inDays": 700
   },
   {
    "name": "زيت جوز هند ٢٥٠ مل",
    "price": 190,
    "cost": 130,
    "qty": 0,
    "min": 5,
    "inDays": 300
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 400,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 3,
    "amount": 100,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 2,
    "qty": 2,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 6,
    "qty": 3,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 1,
    "qty": 1,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 8,
    "qty": 4,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "mixes": [
    {
     "name": "خلطة برد",
     "parts": "زنجبيل، قرفة، قرنفل، عسل",
     "grams": 100,
     "note": "مغلي كوب قبل النوم",
     "price": 120
    },
    {
     "name": "خلطة تنحيف",
     "parts": "شاي أخضر، زنجبيل، ليمون",
     "grams": 80,
     "note": "كوب بعد الأكل",
     "price": 95
    },
    {
     "name": "خلطة أعشاب للكلى",
     "parts": "بقدونس مجفف، ذرة، شعير",
     "grams": 120,
     "note": "مغلي صباحًا",
     "price": 110
    }
   ],
   "batches": [
    {
     "name": "زنجبيل مطحون",
     "batch": "B-1201",
     "exp": "2027-03-01",
     "supplier": "مشتل الوادي",
     "qty": 6,
     "min": 3,
     "cost": 180,
     "price": 280
    },
    {
     "name": "قرفة عيدان",
     "batch": "B-1188",
     "exp": "2026-12-30",
     "supplier": "مشتل الوادي",
     "qty": 2,
     "min": 4,
     "cost": 220,
     "price": 330
    },
    {
     "name": "عسل نحل خام",
     "batch": "H-44",
     "exp": "2027-08-10",
     "supplier": "مناحل النيل",
     "qty": 9,
     "min": 4,
     "cost": 400,
     "price": 600
    }
   ],
   "waste": [
    {
     "name": "بابونج مجفف",
     "reason": "انتهاء صلاحية",
     "qty": 2,
     "cost": 60,
     "daysAgo": 3
    },
    {
     "name": "خلطة برد",
     "reason": "مرتجع عميل",
     "qty": 1,
     "cost": 40,
     "daysAgo": 1
    }
   ],
   "orders": [
    {
     "supplier": "مشتل الوادي",
     "items": "10 كجم زنجبيل + 5 كجم قرفة",
     "total": 2400,
     "status": "وصل",
     "daysAgo": 2
    },
    {
     "supplier": "مناحل النيل",
     "items": "20 برطمان عسل",
     "total": 6000,
     "status": "اتأكد",
     "daysAgo": 1
    }
   ],
   "suppliers": [
    {
     "name": "مشتل الوادي",
     "phone": "01000223344",
     "terms": "كاش"
    },
    {
     "name": "مناحل النيل",
     "phone": "01111334455",
     "terms": "أسبوع"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "mixes",
   "t": "list",
   "label": "الخلطات الجاهزة",
   "one": "خلطة",
   "customer": false,
   "hint": "خلطة أعشاب بمكوناتها وسعرها",
   "fields": [
    {
     "k": "name",
     "label": "اسم الخلطة",
     "req": true
    },
    {
     "k": "parts",
     "label": "المكونات"
    },
    {
     "k": "grams",
     "label": "الوزن (جرام)",
     "type": "num"
    },
    {
     "k": "note",
     "label": "الاستخدام"
    }
   ]
  },
  {
   "k": "batches",
   "t": "stock",
   "label": "التشغيلات والصلاحية",
   "one": "تشغيلة",
   "unit": "كجم",
   "home": true,
   "homeTitle": "قرب ينتهي",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "الصنف",
     "req": true
    },
    {
     "k": "batch",
     "label": "رقم التشغيلة"
    },
    {
     "k": "exp",
     "label": "تاريخ الانتهاء",
     "type": "date"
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
   "hint": "كل تلف أو مرتجع بسببه",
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
   "k": "orders",
   "t": "flow",
   "label": "طلبات التوريد",
   "one": "طلب",
   "customer": false,
   "home": true,
   "homeTitle": "طلبات مفتوحة",
   "statuses": [
    {
     "k": "مطلوب",
     "label": "مطلوب",
     "tone": "new"
    },
    {
     "k": "اتأكد",
     "label": "اتأكد",
     "tone": "active"
    },
    {
     "k": "وصل",
     "label": "وصل",
     "tone": "active"
    },
    {
     "k": "اتدفع",
     "label": "اتدفع",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "supplier",
     "label": "المورد"
    },
    {
     "k": "items",
     "label": "الأصناف"
    },
    {
     "k": "total",
     "label": "الإجمالي",
     "type": "num"
    }
   ],
   "priceLabel": "قيمة الطلب"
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
     "label": "اسم المورد",
     "req": true
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    },
    {
     "k": "terms",
     "label": "طريقة السداد"
    }
   ]
  }
 ],
 "tabs": [
  "batches",
  "orders"
 ],
 "pricing": {
  "units": [
   "كيلو",
   "نصف كيلو",
   "ربع كيلو",
   "علبة"
  ],
  "wholesale": true
 }
};
