window.DOMAIN = {
 "slug": "restaurant",
 "name": "مطعم برو",
 "sub": "أصناف ومبيعات يومية من الموبايل",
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
    "name": "كشري كبير",
    "price": 55,
    "cost": 32,
    "qty": 40,
    "min": 10
   },
   {
    "name": "كشري صغير",
    "price": 40,
    "cost": 22,
    "qty": 40,
    "min": 10
   },
   {
    "name": "شاورما فراخ",
    "price": 95,
    "cost": 62,
    "qty": 25,
    "min": 8
   },
   {
    "name": "شاورما لحمة",
    "price": 120,
    "cost": 85,
    "qty": 18,
    "min": 6
   },
   {
    "name": "برجر دوبل",
    "price": 140,
    "cost": 95,
    "qty": 12,
    "min": 5
   },
   {
    "name": "فراخ مشوية ربع",
    "price": 130,
    "cost": 92,
    "qty": 20,
    "min": 6
   },
   {
    "name": "بطاطس مقلية",
    "price": 35,
    "cost": 15,
    "qty": 30,
    "min": 10
   },
   {
    "name": "سلطة كبيرة",
    "price": 30,
    "cost": 12,
    "qty": 4,
    "min": 8
   },
   {
    "name": "مياه ٦٠٠ مل",
    "price": 10,
    "cost": 5,
    "qty": 60,
    "min": 24
   },
   {
    "name": "بيبسي كانز",
    "price": 20,
    "cost": 12,
    "qty": 0,
    "min": 24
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
   "tables": [
    {
     "name": "طاولة ١",
     "seats": 4,
     "zone": "داخلي",
     "status": "مشغولة"
    },
    {
     "name": "طاولة ٢",
     "seats": 4,
     "zone": "داخلي",
     "status": "فاضية"
    },
    {
     "name": "طاولة ٣",
     "seats": 6,
     "zone": "خارجي",
     "status": "محجوزة"
    },
    {
     "name": "طاولة ٤",
     "seats": 2,
     "zone": "خارجي",
     "status": "فاضية"
    }
   ],
   "orders": [
    {
     "cname": "طاولة ١",
     "table": "طاولة ١",
     "items": "٢ مشاوي مشكل + سلطة",
     "type": "صالة",
     "status": "في المطبخ",
     "price": 640,
     "daysAgo": 0
    },
    {
     "cname": "أ. مجدي",
     "cphone": "01011229988",
     "items": "فراخ مشوية + رز + كولا",
     "type": "دليفري",
     "address": "سيدي بشر — عمارة ٩",
     "status": "مفتوح",
     "price": 320,
     "daysAgo": 0
    }
   ],
   "kitchen": [
    {
     "items": "٢ مشاوي مشكل",
     "table": "طاولة ١",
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
 ],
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
