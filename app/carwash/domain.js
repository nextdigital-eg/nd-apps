window.DOMAIN = {
  hero: '../../assets/hero/carwash.jpg',
  cats: [
    { k: 'foam', label: 'رغوة', img: '../../assets/cat/carwash/foam.jpg' },
    { k: 'wash', label: 'غسيل', img: '../../assets/cat/carwash/wash.jpg' },
    { k: 'interior', label: 'تنظيف داخلي', img: '../../assets/cat/carwash/interior.jpg' },
    { k: 'polish', label: 'تلميع', img: '../../assets/cat/carwash/polish.jpg' },
    { k: 'exterior', label: 'غسيل خارجي', img: '../../assets/cat/carwash/exterior.jpg' }
  ],

 "slug": "carwash",
 "name": "مغسلة سيارات برو",
 demoName: 'مغسلة اللمعة',
 "sub": "غسيل وتلميع وتحصيل من الموبايل",
 "brand": "#0369a1",
 "brandDark": "#075985",
 "brandSoft": "#e0f2fe",
 "units": {
  "one": "عربية",
  "two": "عربيتين",
  "many": "عربيات"
 },
 "record": {
  "key": "orders",
  "label": "العربيات",
  "one": "عربية",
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
    "label": "الخدمة",
    "type": "text"
   },
   {
    "k": "total",
    "label": "قيمة الخدمة",
    "type": "num",
    "money": true
   },
   {
    "k": "plate",
    "label": "رقم اللوحة",
    "type": "text"
   },
   {
    "k": "model",
    "label": "الموديل",
    "type": "text"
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
  "enabled": false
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
    "name": "سلمى عبد العزيز",
    "phone": "01011223344",
    "service": "غسيل خارجي",
    "total": 120
   },
   {
    "name": "بوسي عادل",
    "phone": "01277889900",
    "service": "غسيل داخلي وخارجي",
    "total": 220
   },
   {
    "name": "كارول منصور",
    "phone": "01155667788",
    "service": "تلميع كامل",
    "total": 600
   },
   {
    "name": "حنان حمدي",
    "phone": "01555443322",
    "service": "غسيل خارجي",
    "total": 120
   },
   {
    "name": "نسمة عبد الله",
    "phone": "01099887766",
    "service": "تنظيف موتور",
    "total": 350
   },
   {
    "name": "منصور عبد الله",
    "phone": "01233445566",
    "service": "تلميع كامل",
    "total": 600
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
    "amount": 300,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "tickets": [
    {
      "r": 0,
      "plate": "أ ب ج 123",
      "model": "تويوتا كورولا",
      "package": "غسيل كامل",
      "worker": "محمد",
      "status": "بتتغسل",
      "price": 120,
      "daysAgo": 0,
      "owner": "أ. مروة عبد العال"
    },
    {
      "r": 1,
      "plate": "د هـ و 456",
      "model": "هيونداي إلنترا",
      "package": "تلميع",
      "worker": "حسن",
      "status": "تشطيب",
      "price": 350,
      "daysAgo": 0,
      "owner": "أ. أحمد شوقي"
    },
    {
      "r": 2,
      "plate": "س ص ع 789",
      "model": "نيسان صني",
      "package": "غسيل خارجي",
      "worker": "محمد",
      "status": "جاهزة",
      "price": 70,
      "daysAgo": 0,
      "owner": "أ. نورا حجازي"
    }
  ],
   "appts": [
    {
      "r": 3,
      "plate": "ط ي ك 222",
      "package": "غسيل + تلميع",
      "time": "15:00",
      "status": "مؤكد",
      "daysAgo": 0,
      "owner": "أ. مروة عبد العال"
    }
  ],
   "prices": [
    {
     "name": "غسيل خارجي",
     "unit": "سيارة",
     "price": 70
    },
    {
     "name": "غسيل كامل",
     "unit": "سيارة",
     "price": 120
    },
    {
     "name": "تلميع",
     "unit": "سيارة",
     "price": 350
    }
   ],
   "supplies": [
    {
     "name": "شامبو عربيات",
     "supplier": "مواد النظافة",
     "qty": 3,
     "min": 4,
     "cost": 90,
     "price": 0
    },
    {
     "name": "معطر جو",
     "supplier": "مواد النظافة",
     "qty": 6,
     "min": 3,
     "cost": 45,
     "price": 0
    },
    {
     "name": "واكس",
     "supplier": "مواد النظافة",
     "qty": 5,
     "min": 2,
     "cost": 140,
     "price": 0
    },
    {
     "name": "إسفنج غسيل",
     "supplier": "أدوات",
     "qty": 12,
     "min": 6,
     "cost": 15,
     "price": 0
    },
    {
     "name": "مناشف مايكروفايبر",
     "supplier": "أدوات",
     "qty": 8,
     "min": 10,
     "cost": 35,
     "price": 0
    }
   ],
   "staff": [
    {
     "name": "حمزة شعبان",
     "phone": "01099887733",
     "role": "غسيل"
    },
    {
     "name": "حسن علي",
     "phone": "01188776644",
     "role": "تلميع"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "tickets",
   "t": "flow",
   "label": "غسيل النهاردة",
   "one": "عربية",
   "home": true,
   "homeTitle": "عربيات في المغسلة",
   "statuses": [
    {
     "k": "مستلمة",
     "label": "مستلمة",
     "tone": "new"
    },
    {
     "k": "بتتغسل",
     "label": "بتتغسل",
     "tone": "active"
    },
    {
     "k": "تشطيب",
     "label": "تشطيب",
     "tone": "active"
    },
    {
     "k": "جاهزة",
     "label": "جاهزة",
     "tone": "active"
    },
    {
     "k": "اتسلّمت",
     "label": "اتسلّمت",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "plate",
     "label": "اللوحة"
    },
    {
     "k": "model",
     "label": "الموديل"
    },
    {
     "k": "package",
     "label": "الباقة",
     "type": "select",
     "options": [
      "غسيل خارجي",
      "غسيل كامل",
      "تلميع",
      "غسيل + تلميع"
     ]
    },
    {
     "k": "worker",
     "label": "العامل"
    }
   ],
   "priceLabel": "قيمة الغسيل",
   "wa": "أهلاً {name}، عربيتك في {shop} «{status}». تقدر تستلم."
  },
  {
   "k": "appts",
   "t": "sched",
   "label": "مواعيد الحجز",
   "short": "المواعيد",
   "one": "حجز",
   "home": true,
   "homeTitle": "حجوزات النهاردة",
   "fields": [
    {
     "k": "plate",
     "label": "اللوحة"
    },
    {
     "k": "package",
     "label": "الباقة"
    }
   ]
  },
  {
   "k": "prices",
   "t": "list",
   "label": "باقات الغسيل",
   "short": "الباقات",
   "nav": false,
   "one": "باقة",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "الخدمة",
     "req": true
    },
    {
     "k": "unit",
     "label": "الوحدة",
     "type": "select",
     "options": [
      "قطعة",
      "متر",
      "كجم",
      "سيارة",
      "جلسة"
     ]
    },
    {
     "k": "price",
     "label": "السعر",
     "type": "num"
    }
   ]
  },
  {
   "k": "supplies",
   "t": "stock",
   "label": "مواد ومستلزمات",
   "short": "مخزون",
   "one": "مستلزم",
   "unit": "علبة",
   "home": true,
   "homeTitle": "مستلزمات ناقصة",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "المستلزم",
     "req": true
    },
    {
     "k": "supplier",
     "label": "المورد"
    }
   ]
  },
  {
   "k": "staff",
   "t": "list",
   "label": "العمال",
   "nav": false,
   "one": "عامل",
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
     "k": "role",
     "label": "الشغل"
    }
   ]
  },
  {"seed": [
    {"name": "غسيل خارجي", "price": 60},
    {"name": "غسيل كامل", "price": 120},
    {"name": "تلميع", "price": 350},
    {"name": "تنظيف داخلية بالبخار", "price": 200},
    {"name": "تغيير زيت وفلاتر", "price": 450}
   ], 
   "k": "procs",
   "t": "part",
   "label": "الخدمات والأسعار",
   "short": "الأسعار",
   "one": "خدمة",
   "title": "name",
   "price": "price",
   "priceLabel": "السعر",
   "nav": false,
   "fields": [
    {"k": "name", "label": "اسم الخدمة", "type": "text", "req": true},
    {"k": "price", "label": "السعر", "type": "num", "money": true},
    {"k": "unit", "label": "الوحدة", "type": "text"}
   ]
  }
 ],
 "tabs": [
  "tickets",
  "appts",
  "supplies"
 ]
};
