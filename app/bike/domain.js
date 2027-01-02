window.DOMAIN = {
  hero: '../../assets/hero/bike.jpg',
  cats: [
    { k: 'sport', label: 'موتوسيكلات', img: '../../assets/cat/bike/sport.jpg' },
    { k: 'scooter', label: 'سكوتر', img: '../../assets/cat/bike/scooter.jpg' },
    { k: 'helmet', label: 'خوذات', img: '../../assets/cat/bike/helmet.jpg' },
    { k: 'parts', label: 'قطع غيار', img: '../../assets/cat/bike/parts.jpg' },
    { k: 'repair', label: 'صيانة', img: '../../assets/cat/bike/repair.jpg' }
  ],

 "slug": "bike",
 "name": "صيانة دراجات برو",
 demoName: 'دراجات الشارع',
 "sub": "أوردرات صيانة دراجات وتحصيل من الموبايل",
 "brand": "#ea580c",
 "brandDark": "#c2410c",
 "brandSoft": "#ffedd5",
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
    "label": "نوع الصيانة",
    "type": "text"
   },
   {
    "k": "total",
    "label": "قيمة الأوردر",
    "type": "num",
    "money": true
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
    "name": "بسام سعيد",
    "phone": "01011223344",
    "service": "ضبط فرامل وتشحيم",
    "total": 150
   },
   {
    "name": "عبد الله سعيد",
    "phone": "01277889900",
    "service": "تغيير كاوتش",
    "total": 300
   },
   {
    "name": "مهند السيد",
    "phone": "01155667788",
    "service": "صيانة كاملة",
    "total": 450
   },
   {
    "name": "رمضان زكي",
    "phone": "01555443322",
    "service": "تغيير سلسلة",
    "total": 250
   },
   {
    "name": "نورهان ياسر",
    "phone": "01099887766",
    "service": "إصلاح عجلة",
    "total": 90
   },
   {
    "name": "داليا شريف",
    "phone": "01233445566",
    "service": "تركيب إكسسوارات",
    "total": 200
   }
  ],
  "payments": [
   {
    "r": 1,
    "amount": 100,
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
  "sales": [],
  "att": []
 },
 "mods": [
  {
   "k": "procs",
   "seed": [
    {"name": "تغيير زيت", "price": 120, "unit": "صيانة"},
    {"name": "ضبط سلسلة", "price": 60, "unit": "صيانة"},
    {"name": "إصلاح فرامل", "price": 150, "unit": "فرامل"},
    {"name": "تركيب قطع غيار", "price": 200, "unit": "قطع"},
    {"name": "صيانة شاملة", "price": 350, "unit": "صيانة"}
   ],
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
  },
  {
   "k": "jobs",
   "t": "job",
   "label": "أوردرات الورشة",
   "one": "أوردر",
   "kpi": "open",
   "kpiLabel": "أوردر مفتوح",
   "kpi2": "month",
   "statuses": [
    "جديد",
    "شغال",
    "مستني قطع",
    "خلص",
    "اتسلّم"
   ],
   "chips": [
    "n",
    "b",
    "y",
    "g",
    "n"
   ],
   "warrantyDays": 15,
   "fields": [
    {
     "k": "plate",
     "label": "اللوحة / السيريال",
     "type": "text"
    },
    {
     "k": "km",
     "label": "العداد (كم)",
     "type": "num"
    }
   ],
   "wa": "أهلاً {name}، دراجتك في ورشة {shop}: {status}. التسليم {due}. الحساب {price}.",
   "quick": [
    {
     "label": "تغيير زيت",
     "price": 150,
     "issue": "تغيير زيت"
    },
    {
     "label": "ضبط فرامل",
     "price": 100,
     "issue": "ضبط فرامل"
    },
    {
     "label": "صيانة كاملة",
     "price": 400,
     "issue": "صيانة كاملة"
    }
   ],
   "seed": [
    {
     "r": 0,
     "device": "دراجة هوندا ١٥٠",
     "issue": "تغيير زيت وفلتر",
     "tech": "رضا",
     "price": 150,
     "dueIn": 0,
     "status": "شغال",
     "plate": "أ ب ج 123",
     "km": 18500,
     "daysAgo": 0
    },
    {
     "r": 2,
     "device": "دراجة حوا ١٢٥",
     "issue": "ضبط فرامل",
     "tech": "رضا",
     "price": 100,
     "status": "اتسلّم",
     "deliveredAgo": 1,
     "warrantyDays": 15,
     "plate": "د هـ و 456",
     "km": 9200,
     "daysAgo": 2
    },
    {
     "r": 3,
     "device": "سكوتر بنلي",
     "issue": "مستني طقم بستم",
     "tech": "سيد",
     "price": 650,
     "dueIn": 2,
     "status": "مستني قطع",
     "plate": "ز ح ط 789",
     "km": 6100,
     "daysAgo": 3
    }
   ],
   "deviceLabel": "الدراجة"
  },
  {
   "k": "units",
   "t": "asset",
   "label": "دراجات العملاء",
   "one": "دراجة",
   "icon": "asset",
   "seed": [
    {
     "r": 0,
     "brand": "هوندا",
     "model": "موتوسيكل ١٥٠",
     "plate": "أ ب ج 123",
     "km": 18500,
     "serial": "88120"
    },
    {
     "r": 3,
     "brand": "بنلي",
     "model": "سكوتر ١٢٥",
     "plate": "ز ح ط 789",
     "km": 6100,
     "serial": "44120"
    }
   ]
  },
  {
   "k": "parts",
   "t": "part",
   "label": "قطع غيار",
   "one": "قطعة",
   "kpi": "value",
   "kpiLabel": "قيمة قطع الغيار",
   "seed": [
    {
     "name": "زيت موتور (لتر)",
     "qty": 12,
     "min": 4,
     "cost": 110,
     "price": 150,
     "supplier": "مورد الزيوت"
    },
    {
     "name": "تيل فرامل",
     "qty": 6,
     "min": 3,
     "cost": 45,
     "price": 100,
     "supplier": "مورد الدراجات"
    },
    {
     "name": "بوجيه",
     "qty": 10,
     "min": 4,
     "cost": 25,
     "price": 60,
     "supplier": "مورد الدراجات"
    }
   ]
  },
  {
   "k": "appts",
   "t": "appt",
   "label": "مواعيد الورشة",
   "one": "ميعاد",
   "icon": "appt",
   "seed": [
    {
     "r": 1,
     "dateIn": 0,
     "time": "12:00",
     "service": "صيانة دورية",
     "status": "مؤكد"
    }
   ]
  },
  {
   "k": "staff",
   "t": "staff",
   "label": "الفنيين",
   "one": "فني",
   "icon": "staff",
   "seed": [
    {
     "name": "رضا",
     "phone": "01099887766",
     "role": "ميكانيكي دراجات",
     "pct": 15
    },
    {
     "name": "سيد",
     "phone": "01155667788",
     "role": "مساعد",
     "pct": 8
    }
   ]
  }
 ]
};
