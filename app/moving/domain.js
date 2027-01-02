window.DOMAIN = {
  hero: '../../assets/hero/moving.jpg',
  cats: [
    { k: 'truck', label: 'عربيات نقل', img: '../../assets/cat/moving/truck.jpg' },
    { k: 'boxes', label: 'كراتين', img: '../../assets/cat/moving/boxes.jpg' },
    { k: 'packing', label: 'تغليف', img: '../../assets/cat/moving/packing.jpg' },
    { k: 'loading', label: 'تحميل', img: '../../assets/cat/moving/loading.jpg' },
    { k: 'storage', label: 'تخزين', img: '../../assets/cat/moving/storage.jpg' }
  ],

 "slug": "moving",
 "name": "شركة نقل برو",
 demoName: 'نقل الأمانة',
 "sub": "أوردرات نقل أثاث وتحصيل من الموبايل",
 "brand": "#64748b",
 "brandDark": "#475569",
 "brandSoft": "#e2e8f0",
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
    "label": "نوع النقل",
    "type": "text"
   },
   {
    "k": "total",
    "label": "قيمة الأوردر",
    "type": "num",
    "money": true
   },
   {
    "k": "from",
    "label": "من",
    "type": "text"
   },
   {
    "k": "to",
    "label": "إلى",
    "type": "text"
   }
  ]
 },
 "attendance": {
  "enabled": true,
  "label": "أوردرات النهاردة"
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
    "name": "سامح مصطفى",
    "phone": "01011223344",
    "service": "نقل شقة غرفتين",
    "total": 2500
   },
   {
    "name": "هشام فتحي",
    "phone": "01277889900",
    "service": "نقل فيلا",
    "total": 6500
   },
   {
    "name": "سارة فؤاد",
    "phone": "01155667788",
    "service": "نقل مكتب",
    "total": 3800
   },
   {
    "name": "ياسمين أنور",
    "phone": "01555443322",
    "service": "نقل غرفة واحدة",
    "total": 1200
   },
   {
    "name": "شيماء السيد",
    "phone": "01099887766",
    "service": "نقل شقة 3 غرف",
    "total": 3200
   },
   {
    "name": "مروة فهمي",
    "phone": "01233445566",
    "service": "نقل ثلاجة ودفاية",
    "total": 800
   }
  ],
  "payments": [
   {
    "r": 1,
    "amount": 3000,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 5,
    "amount": 400,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "shipments": [
    {
     "cname": "أ. هالة",
     "cphone": "01011227755",
     "from": "سموحة",
     "to": "القاهرة — مدينة نصر",
     "rooms": 3,
     "truck": "جامبو 1",
     "driver": "عم صابر",
     "crew": 4,
     "status": "في الطريق",
     "price": 4500,
     "daysAgo": 0
    },
    {
     "cname": "شركة النور",
     "cphone": "01122338866",
     "from": "سيدي بشر",
     "to": "المنتزه",
     "rooms": 6,
     "truck": "جامبو 2",
     "driver": "عم رجب",
     "crew": 6,
     "status": "تحميل",
     "price": 3000,
     "daysAgo": 0
    }
   ],
   "quotes": [
    {
     "cname": "أ. مدحت",
     "cphone": "01233449977",
     "from": "العجمي",
     "to": "الإسكندرية — سيدي جابر",
     "rooms": 2,
     "distance": 18,
     "status": "اتبعت",
     "price": 2200,
     "daysAgo": 1
    }
   ],
   "schedule": [
    {
     "truck": "جامبو 1",
     "driver": "عم صابر",
     "route": "سموحة → القاهرة",
     "time": "06:00",
     "status": "مؤكد",
     "daysAgo": 0
    }
   ],
   "fleet": [
    {
     "name": "جامبو ١",
     "plate": "أ ب ج 456",
     "driver": "صابر",
     "capacity": 8
    },
    {
     "name": "جامبو ٢",
     "plate": "د هـ و 789",
     "driver": "رجب",
     "capacity": 10
    }
   ],
   "expenses": [
    {
     "name": "سولار",
     "truck": "جامبو 1",
     "cost": 1200,
     "daysAgo": 0
    },
    {
     "name": "رسوم طريق",
     "truck": "جامبو 1",
     "cost": 150,
     "daysAgo": 0
    }
   ]
  }
 },
 "mods": [
  {
   "k": "shipments",
   "t": "flow",
   "label": "أوردرات النقل",
   "one": "أوردر",
   "home": true,
   "homeTitle": "أوردرات النهاردة",
   "cust": true,
   "hint": "حجز → تحميل → في الطريق → تسليم",
   "statuses": [
    {
     "k": "حجز",
     "label": "حجز",
     "tone": "new"
    },
    {
     "k": "تحميل",
     "label": "تحميل",
     "tone": "active"
    },
    {
     "k": "في الطريق",
     "label": "في الطريق",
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
     "k": "from",
     "label": "من"
    },
    {
     "k": "to",
     "label": "إلى"
    },
    {
     "k": "rooms",
     "label": "عدد الغرف",
     "type": "num"
    },
    {
     "k": "truck",
     "label": "العربية"
    },
    {
     "k": "driver",
     "label": "السائق"
    },
    {
     "k": "crew",
     "label": "عدد العمال",
     "type": "num"
    }
   ],
   "priceLabel": "قيمة الأوردر",
   "approval": true,
   "wa": "أهلاً {name}، أوردر النقل عند {shop}: «{status}». السائق هيكلمك قبل الوصول."
  },
  {
   "k": "quotes",
   "t": "flow",
   "label": "عروض السعر",
   "one": "عرض",
   "home": true,
   "homeTitle": "عروض مفتوحة",
   "cust": true,
   "statuses": [
    {
     "k": "اتعمل",
     "label": "اتعمل",
     "tone": "new"
    },
    {
     "k": "اتبعت",
     "label": "اتبعت",
     "tone": "active"
    },
    {
     "k": "اتوافق",
     "label": "اتوافق",
     "tone": "active"
    },
    {
     "k": "اترفض",
     "label": "اترفض",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "from",
     "label": "من"
    },
    {
     "k": "to",
     "label": "إلى"
    },
    {
     "k": "rooms",
     "label": "عدد الغرف",
     "type": "num"
    },
    {
     "k": "distance",
     "label": "المسافة (كم)",
     "type": "num"
    }
   ],
   "priceLabel": "قيمة العرض"
  },
  {
   "k": "schedule",
   "t": "sched",
   "label": "جدول العربيات",
   "one": "رحلة",
   "home": true,
   "homeTitle": "رحلات النهاردة",
   "fields": [
    {
     "k": "truck",
     "label": "العربية"
    },
    {
     "k": "driver",
     "label": "السائق"
    },
    {
     "k": "route",
     "label": "الخط"
    }
   ]
  },
  {
   "k": "fleet",
   "t": "list",
   "label": "العربيات والسواقين",
   "one": "عربية",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "العربية",
     "req": true
    },
    {
     "k": "plate",
     "label": "اللوحة"
    },
    {
     "k": "driver",
     "label": "السائق"
    },
    {
     "k": "capacity",
     "label": "الحمولة",
     "type": "num"
    }
   ]
  },
  {
   "k": "expenses",
   "t": "list",
   "label": "مصروفات الرحلات",
   "one": "مصروف",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "البند",
     "req": true
    },
    {
     "k": "truck",
     "label": "العربية"
    },
    {
     "k": "cost",
     "label": "المبلغ",
     "type": "num"
    }
   ]
  },
  {"seed": [
    {"name": "نقل شقة", "price": 1500},
    {"name": "نقل قطعة واحدة", "price": 400},
    {"name": "فك وتركيب", "price": 600},
    {"name": "تغليف", "price": 300},
    {"name": "نقل مكاتب", "price": 3000}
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
  "shipments",
  "quotes",
  "schedule"
 ]
};
