window.DOMAIN = {
  hero: '../../assets/hero/translation.jpg',
  cats: [
    { k: 'docs', label: 'مستندات', img: '../../assets/cat/translation/docs.jpg' },
    { k: 'translators', label: 'مترجمين', img: '../../assets/cat/translation/translators.jpg' },
    { k: 'online', label: 'أونلاين', img: '../../assets/cat/translation/online.jpg' },
    { k: 'delivery', label: 'تسليم', img: '../../assets/cat/translation/delivery.jpg' },
    { k: 'review', label: 'مراجعة', img: '../../assets/cat/translation/review.jpg' },
  ],
 "slug": "translation",
 "name": "مكتب ترجمة برو",
 demoName: 'مكتب الترجمة',
 "sub": "أوردرات ترجمة وتسليم وتحصيل من الموبايل",
 "brand": "#0d9488",
 "brandDark": "#0f766e",
 "brandSoft": "#ccfbf1",
 "units": {
  "one": "أوردر",
  "two": "أوردرين",
  "many": "أوردرات"
 },
 "record": {
  "key": "orders",
  "label": "الأوردرات",
  "one": "أوردر",
  "title": "name",
  "sub": "phone",
  "fields": [
   {
    "k": "name",
    "label": "اسم العميل",
    "type": "text",
    "req": true
   },
   {
    "k": "phone",
    "label": "الموبايل",
    "type": "text"
   },
   {
    "k": "service",
    "label": "نوع الخدمة",
    "type": "text"
   },
   {
    "k": "total",
    "label": "قيمة الأوردر",
    "type": "num",
    "money": true
   },
   {
    "k": "lang",
    "label": "اللغة",
    "type": "select",
    "options": [
     "إنجليزي",
     "فرنسي",
     "ألماني",
     "إيطالي"
    ]
   },
   {
    "k": "rate",
    "label": "سعر الكلمة",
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
  "enabled": false
 },
 "stock": {
  "enabled": false
 },
 "seed": {
  "records": [
   {
    "name": "عبير صبري",
    "phone": "01011223344",
    "service": "ترجمة عقد 5 صفحات",
    "total": 750
   },
   {
    "name": "خديجة مصطفى",
    "phone": "01277889900",
    "service": "ترجمة شهادة",
    "total": 250
   },
   {
    "name": "سالي فتحي",
    "phone": "01155667788",
    "service": "ترجمة كتالوج",
    "total": 1800
   },
   {
    "name": "أحمد عبد الرحمن",
    "phone": "01555443322",
    "service": "تفريغ صوتي 40 دقيقة",
    "total": 600
   },
   {
    "name": "جودي عبد الرحمن",
    "phone": "01099887766",
    "service": "ترجمة معتمدة",
    "total": 1200
   },
   {
    "name": "شهد فؤاد",
    "phone": "01233445566",
    "service": "مراجعة ترجمة",
    "total": 400
   }
  ],
  "payments": [
   {
    "r": 2,
    "amount": 900,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 5,
    "amount": 200,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "jobs": [
    {
     "cname": "شركة النور",
     "cphone": "01011226688",
     "doc": "عقد توريد 12 صفحة",
     "words": 4200,
     "lang": "إنجليزي",
     "translator": "أ. مروة",
     "due": "2026-12-28",
     "status": "بيترجم",
     "price": 1260,
     "daysAgo": 2
    },
    {
     "cname": "مكتب المحامي",
     "cphone": "01122337799",
     "doc": "توكيل ومستندات",
     "words": 900,
     "lang": "إنجليزي",
     "translator": "أ. كريم",
     "due": "2026-12-27",
     "status": "عرض سعر",
     "price": 270,
     "daysAgo": 0
    }
   ],
   "translators": [
    {
     "name": "عمرو عبد العزيز",
     "phone": "01099887722",
     "lang": "إنجليزي",
     "rate": 0.2
    },
    {
     "name": "لينا أنور",
     "phone": "01188776633",
     "lang": "فرنسي",
     "rate": 0.25
    }
   ],
   "deliveries": [
    {
     "doc": "عقد توريد",
     "client": "شركة النور",
     "time": "16:00",
     "status": "مؤكد",
     "daysAgo": 0
    }
   ],
   "prices": [
    {
     "name": "مستند عادي",
     "rate": 0.3,
     "min": 150
    },
    {
     "name": "مستند قانوني",
     "rate": 0.45,
     "min": 250
    },
    {
     "name": "ترجمة معتمدة",
     "rate": 0.6,
     "min": 400
    }
   ],
   "payments": [
    {
     "translator": "عمرو عبد العزيز",
     "period": "ديسمبر",
     "price": 2400,
     "everyMonths": 1,
     "inDays": 8,
     "visits": 1
    }
   ]
  }
 },
 "mods": [
  {
   "k": "jobs",
   "t": "flow",
   "label": "أوردرات الترجمة",
   "one": "أوردر",
   "home": true,
   "homeTitle": "أوردرات مفتوحة",
   "cust": true,
   "hint": "تسعير بالكلمة + توزيع على المترجمين",
   "statuses": [
    {
     "k": "عرض سعر",
     "label": "عرض سعر",
     "tone": "new"
    },
    {
     "k": "اتعتمد",
     "label": "اتعتمد",
     "tone": "active"
    },
    {
     "k": "بيترجم",
     "label": "بيترجم",
     "tone": "active"
    },
    {
     "k": "مراجعة",
     "label": "مراجعة",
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
     "k": "doc",
     "label": "المستند"
    },
    {
     "k": "words",
     "label": "عدد الكلمات",
     "type": "num"
    },
    {
     "k": "lang",
     "label": "اللغة"
    },
    {
     "k": "translator",
     "label": "المترجم"
    },
    {
     "k": "due",
     "label": "التسليم",
     "type": "date"
    }
   ],
   "priceLabel": "قيمة الأوردر",
   "approval": true,
   "wa": "أهلاً {name}، أوردر الترجمة عند {shop}: «{status}». التسليم {date}."
  },
  {
   "k": "translators",
   "t": "list",
   "label": "المترجمين",
   "one": "مترجم",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "الاسم",
     "req": true
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    },
    {
     "k": "lang",
     "label": "اللغة"
    },
    {
     "k": "rate",
     "label": "سعر الكلمة",
     "type": "num"
    }
   ]
  },
  {
   "k": "deliveries",
   "t": "sched",
   "label": "مواعيد التسليم",
   "one": "تسليم",
   "home": true,
   "homeTitle": "تسليم النهاردة",
   "fields": [
    {
     "k": "doc",
     "label": "المستند"
    },
    {
     "k": "client",
     "label": "العميل"
    }
   ]
  },
  {
   "k": "prices",
   "t": "list",
   "label": "أسعار الكلمة",
   "one": "سعر",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "نوع المستند",
     "req": true
    },
    {
     "k": "rate",
     "label": "سعر الكلمة",
     "type": "num"
    },
    {
     "k": "min",
     "label": "أقل قيمة أوردر",
     "type": "num"
    }
   ]
  },
  {
   "k": "payments",
   "t": "recur",
   "label": "مستحقات المترجمين",
   "one": "مستحق",
   "customer": false,
   "fields": [
    {
     "k": "translator",
     "label": "المترجم"
    },
    {
     "k": "period",
     "label": "الفترة"
    }
   ],
   "priceLabel": "المستحق"
  },
  {"seed": [
    {"name": "ترجمة صفحة", "price": 60},
    {"name": "ترجمة قانونية", "price": 120},
    {"name": "ترجمة معتمدة", "price": 150},
    {"name": "تفسير فوري — ساعة", "price": 400},
    {"name": "مراجعة لغوية", "price": 80}
   ], 
   "k": "procs",
   "t": "part",
   "label": "الخدمات والأسعار",
   "one": "خدمة",
   "title": "name",
   "price": "price",
   "priceLabel": "السعر",
   "nav": true,
   "fields": [
    {"k": "name", "label": "اسم الخدمة", "type": "text", "req": true},
    {"k": "price", "label": "السعر", "type": "num", "money": true},
    {"k": "unit", "label": "الوحدة", "type": "text"}
   ]
  }
 ],
 "tabs": [
  "jobs",
  "deliveries"
 ]
};
