window.DOMAIN = {
 "slug": "attar",
 "name": "عطارة برو",
 demoName: 'عطارة ابن سينا',
 "sub": "أعشاب ومستلزمات طبيعية ومخزون من الموبايل",
 "brand": "#c8873f",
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
    "inDays": 500,
    "unit": "كيلو",
    "wholesale": 600,
    "img": "../../assets/food/attar/honey.webp"
   },
   {
    "name": "قرفة عيدان",
    "price": 180,
    "cost": 130,
    "qty": 20,
    "min": 6,
    "inDays": 700,
    "unit": "٢٥٠ جم",
    "wholesale": 160,
    "img": "../../assets/food/attar/cinnamon.webp"
   },
   {
    "name": "حبة البركة",
    "price": 120,
    "cost": 85,
    "qty": 25,
    "min": 8,
    "inDays": 600,
    "unit": "٢٥٠ جم",
    "wholesale": 105,
    "img": "../../assets/food/attar/blackseed.webp"
   },
   {
    "name": "مكسرات مشكل كيلو",
    "price": 420,
    "cost": 340,
    "qty": 12,
    "min": 4,
    "inDays": 180,
    "unit": "كيلو",
    "wholesale": 390,
    "img": "../../assets/food/attar/nuts.webp"
   },
   {
    "name": "تين مجفف كيلو",
    "price": 350,
    "cost": 270,
    "qty": 10,
    "min": 3,
    "inDays": 240,
    "unit": "كيلو",
    "wholesale": 320,
    "img": "../../assets/food/attar/figs.webp"
   },
   {
    "name": "كركديه",
    "price": 150,
    "cost": 100,
    "qty": 18,
    "min": 6,
    "inDays": 500,
    "unit": "٢٥٠ جم",
    "wholesale": 130,
    "img": "../../assets/food/attar/hibiscus.webp"
   },
   {
    "name": "زنجبيل",
    "price": 90,
    "cost": 60,
    "qty": 22,
    "min": 7,
    "inDays": 120,
    "unit": "٢٥٠ جم",
    "wholesale": 78,
    "img": "../../assets/food/attar/ginger.webp"
   },
   {
    "name": "فلفل أسود",
    "price": 140,
    "cost": 95,
    "qty": 20,
    "min": 6,
    "inDays": 700,
    "unit": "٢٥٠ جم",
    "wholesale": 120,
    "img": "../../assets/food/attar/pepper.webp"
   },
   {
    "name": "كمون مطحون",
    "price": 130,
    "cost": 90,
    "qty": 16,
    "min": 5,
    "inDays": 700,
    "unit": "٢٥٠ جم",
    "wholesale": 112,
    "img": "../../assets/food/attar/cumin.webp"
   },
   {
    "name": "زعتر بلدي",
    "price": 110,
    "cost": 70,
    "qty": 24,
    "min": 8,
    "inDays": 400,
    "unit": "٢٥٠ جم",
    "wholesale": 95,
    "img": "../../assets/food/attar/thyme.webp"
   },
   {
    "name": "أعشاب مشكلة",
    "price": 160,
    "cost": 110,
    "qty": 14,
    "min": 5,
    "inDays": 400,
    "unit": "٢٥٠ جم",
    "wholesale": 140,
    "img": "../../assets/food/attar/herbs.webp"
   },
   {
    "name": "قرفة مطحونة",
    "price": 170,
    "cost": 120,
    "qty": 15,
    "min": 5,
    "inDays": 700,
    "unit": "٢٥٠ جم",
    "wholesale": 150,
    "img": "../../assets/food/attar/cinnamon2.webp"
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
