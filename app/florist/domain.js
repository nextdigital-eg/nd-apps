window.DOMAIN = {
  hero: '../../assets/hero/florist.jpg',
  cats: [
    { k: 'bouquets', label: 'بوكيهات', img: '../../assets/cat/florist/bouquets.jpg' },
    { k: 'roses', label: 'ورد طبيعي', img: '../../assets/cat/florist/roses.jpg' },
    { k: 'plants', label: 'نباتات', img: '../../assets/cat/florist/plants.jpg' },
    { k: 'pots', label: 'أصص', img: '../../assets/cat/florist/pots.jpg' },
    { k: 'giftwrap', label: 'بوكيه هدية', img: '../../assets/cat/florist/giftwrap.jpg' }
  ],

 "slug": "florist",
 "name": "زهور برو",
 demoName: 'ورد الجنة',
 "sub": "ورد وبوكيهات ومخزون من الموبايل",
 "brand": "#e11d48",
 "brandDark": "#be123c",
 "brandSoft": "#ffe4e6",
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
  "min": "min"
 },
 "seed": {
  "records": [
   {
    "name": "بوكيه ورد طبيعي",
    "price": 350,
    "cost": 220,
    "qty": 12,
    "min": 4
   },
   {
    "name": "بوكيه ورد صناعي",
    "price": 180,
    "cost": 90,
    "qty": 20,
    "min": 6
   },
   {
    "name": "ورد جوري أحمر",
    "price": 25,
    "cost": 12,
    "qty": 100,
    "min": 30
   },
   {
    "name": "ورد أبيض",
    "price": 22,
    "cost": 10,
    "qty": 80,
    "min": 30
   },
   {
    "name": "بوكيه أفراح",
    "price": 900,
    "cost": 620,
    "qty": 4,
    "min": 2
   },
   {
    "name": "بوكيه تعزية",
    "price": 400,
    "cost": 260,
    "qty": 6,
    "min": 3
   },
   {
    "name": "فازة زجاج",
    "price": 150,
    "cost": 85,
    "qty": 15,
    "min": 5
   },
   {
    "name": "شوكولاتة بوكس",
    "price": 260,
    "cost": 170,
    "qty": 9,
    "min": 4
   },
   {
    "name": "بالونات هدايا",
    "price": 70,
    "cost": 35,
    "qty": 0,
    "min": 10
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 150,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 4,
    "amount": 400,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 2,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 2,
    "qty": 10,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 4,
    "qty": 1,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 3,
    "qty": 8,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 7,
    "qty": 2,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "orders": [
    {
     "cname": "أ. كريم",
     "cphone": "01011227788",
     "items": "بوكيه ورد أحمر 50 وردة",
     "occasion": "عيد ميلاد",
     "address": "سموحة — عمارة 7",
     "card": "كل سنة وأنت حبيبي",
     "status": "بيتجهز",
     "price": 1500,
     "daysAgo": 0
    },
    {
     "cname": "شركة النور",
     "cphone": "01122338899",
     "items": "6 بوكيهات افتتاح",
     "occasion": "افتتاح فرع",
     "address": "سيدي بشر",
     "card": "بالتوفيق",
     "status": "جديد",
     "price": 3600,
     "daysAgo": 0
    }
   ],
   "occasions": [
    {
     "cname": "أ. كريم",
     "cphone": "01011227788",
     "occasion": "عيد ميلاد",
     "who": "مراته",
     "price": 1500,
     "everyMonths": 12,
     "inDays": 3,
     "visits": 2
    },
    {
     "cname": "م. سلمى",
     "cphone": "01233449900",
     "occasion": "ذكرى زواج",
     "who": "هي",
     "price": 900,
     "everyMonths": 12,
     "inDays": -2,
     "visits": 1
    }
   ],
   "waste": [
    {
     "name": "ورد جوري",
     "reason": "تلف",
     "qty": 30,
     "cost": 150,
     "daysAgo": 1
    }
   ],
   "deliveries": [
    {
     "items": "بوكيه ورد أحمر",
     "address": "سموحة — عمارة 7",
     "time": "20:00",
     "status": "مؤكد",
     "daysAgo": 0
    }
   ],
   "suppliers": [
    {
     "name": "مشتل النزهة",
     "phone": "01000445566",
     "terms": "كاش يومي"
    },
    {
     "name": "مشتل الأمل",
     "phone": "01111556677",
     "terms": "أسبوع"
    }
   ]
  }
 },
 "mods": [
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
     "k": "بيتجهز",
     "label": "بيتجهز",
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
     "k": "card",
     "label": "كارت الإهداء"
    }
   ],
   "priceLabel": "قيمة الطلب",
   "approval": true,
   "wa": "أهلاً {name}، طلب {item} من {shop}: «{status}». هنوصّله {date}."
  },
  {
   "k": "occasions",
   "t": "recur",
   "label": "مناسبات العملاء",
   "one": "مناسبة",
   "home": true,
   "homeTitle": "مناسبات قريبة",
   "soonDays": 10,
   "hint": "عيد ميلاد/ذكرى — ذكّرهم قبلها",
   "fields": [
    {
     "k": "occasion",
     "label": "المناسبة",
     "type": "select",
     "options": [
      "عيد ميلاد",
      "ذكرى زواج",
      "تخرج",
      "سبوع"
     ]
    },
    {
     "k": "who",
     "label": "لمين"
    }
   ],
   "priceLabel": "آخر طلب",
   "wa": "أهلاً {name}، فاضل {date} على {item} — تحب نجهّز البوكيه زي كل سنة؟ {shop}"
  },
  {
   "k": "waste",
   "t": "list",
   "label": "تالف",
   "one": "حركة",
   "customer": false,
   "hint": "الزهور بتتلف بسرعة — سجّل التالف",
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
  },
  {
   "k": "suppliers",
   "t": "list",
   "label": "المشاتل",
   "one": "مشتل",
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
  "orders",
  "occasions"
 ],
 "pricing": {
  "units": [
   "بوكيه",
   "قطعة",
   "علبة"
  ],
  "wholesale": true
 }
};
