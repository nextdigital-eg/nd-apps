window.DOMAIN = {
  hero: '../../assets/hero/itservice.jpg',
  cats: [
    { k: 'repair', label: 'صيانة', img: '../../assets/cat/itservice/repair.jpg' },
    { k: 'laptops', label: 'لابتوبات', img: '../../assets/cat/itservice/laptops.jpg' },
    { k: 'network', label: 'شبكات', img: '../../assets/cat/itservice/network.jpg' },
    { k: 'servers', label: 'سيرفرات', img: '../../assets/cat/itservice/servers.jpg' },
    { k: 'support', label: 'دعم فني', img: '../../assets/cat/itservice/support.jpg' },
  ],

 "slug": "itservice",
 "name": "صيانة كمبيوتر برو",
 demoName: 'صيانة الكمبيوتر',
 "sub": "أجهزة وأوردرات صيانة وحسابات",
 "brand": "#65a30d",
 "brandDark": "#4d7c0f",
 "brandSoft": "#ecfccb",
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
    "label": "العطل / الخدمة",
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
    "name": "بدوي ياسر",
    "phone": "01011223344",
    "service": "تغيير هارد تخزين",
    "total": 1400
   },
   {
    "name": "نبيل عبد العزيز",
    "phone": "01277889900",
    "service": "صيانة وتنظيف لابتوب",
    "total": 400
   },
   {
    "name": "خالد عبد العزيز",
    "phone": "01155667788",
    "service": "تركيب ويندوز وبرامج",
    "total": 300
   },
   {
    "name": "حجاج شريف",
    "phone": "01555443322",
    "service": "تغيير شاشة لابتوب",
    "total": 2600
   },
   {
    "name": "سيد صبري",
    "phone": "01099887766",
    "service": "إصلاح بوردة",
    "total": 1800
   },
   {
    "name": "محمود مصطفى",
    "phone": "01233445566",
    "service": "تركيب راوتر وشبكة",
    "total": 700
   }
  ],
  "payments": [
   {
    "r": 1,
    "amount": 200,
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
  "att": []
 },
 "mods": [
  {"seed": [
    {"name": "فحص وتشخيص", "price": 100},
    {"name": "صيانة لابتوب", "price": 250},
    {"name": "تركيب ويندوز", "price": 150},
    {"name": "استبدال شاشة", "price": 900},
    {"name": "تنظيف وتغيير معجون", "price": 200}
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
  },
  {
   "k": "tickets",
   "t": "job",
   "label": "تذاكر الصيانة",
   "one": "تذكرة",
   "two": "تذكرتين",
   "kpi": "open",
   "kpiLabel": "تذكرة مفتوحة",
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
   "warrantyDays": 30,
   "fields": [
    {
     "k": "os",
     "label": "نظام التشغيل",
     "type": "text"
    },
    {
     "k": "password",
     "label": "كلمة سر الجهاز (خاصة — مش بتتبعت)",
     "type": "text"
    },
    {
     "k": "backup",
     "label": "اتاخدت نسخة احتياطية قبل الشغل؟ (نعم/لا)",
     "type": "text"
    }
   ],
   "wa": "أهلاً {name}، تذكرة صيانة جهازك في {shop}: {status}. التسليم {due}. القيمة {price}.",
   "quick": [
    {
     "label": "فحص شامل",
     "price": 200,
     "issue": "فحص شامل"
    },
    {
     "label": "تركيب ويندوز",
     "price": 200,
     "issue": "تركيب ويندوز وتشغيل البرامج"
    },
    {
     "label": "تنظيف وتغيير معجون",
     "price": 250,
     "issue": "تنظيف وتغيير معجون حراري"
    }
   ],
   "seed": [
    {
     "r": 0,
     "device": "لابتوب ديل",
     "issue": "بيسخن وبيفصل",
     "tech": "أحمد",
     "price": 250,
     "dueIn": 0,
     "status": "شغال",
     "os": "ويندوز 11",
     "backup": "نعم",
     "daysAgo": 1
    },
    {
     "r": 1,
     "device": "كمبيوتر مكتبي",
     "issue": "ويندوز مش بيقوم",
     "tech": "أحمد",
     "price": 200,
     "dueIn": 1,
     "status": "جديد",
     "os": "ويندوز 10",
     "backup": "لا",
     "daysAgo": 0
    },
    {
     "r": 3,
     "device": "لابتوب لينوفو",
     "issue": "شاشة بتفصل",
     "tech": "محمود",
     "price": 650,
     "status": "اتسلّم",
     "deliveredAgo": 2,
     "warrantyDays": 30,
     "os": "ويندوز 11",
     "backup": "نعم",
     "daysAgo": 6
    }
   ],
   "deviceLabel": "الجهاز"
  },
  {
   "k": "devices",
   "t": "asset",
   "label": "أجهزة العملاء",
   "one": "جهاز",
   "icon": "asset",
   "fields": [
    {
     "k": "cpu",
     "label": "المعالج / الرام",
     "type": "text"
    }
   ],
   "seed": [
    {
     "r": 0,
     "brand": "ديل",
     "model": "لابتوب ١٥ بوصة",
     "serial": "5521",
     "cpu": "معالج سريع / رام ٨ جيجا",
     "installDate": "2023-02-14"
    },
    {
     "r": 3,
     "brand": "لينوفو",
     "model": "لابتوب ١٤ بوصة",
     "serial": "9912",
     "cpu": "معالج متوسط / رام ٤ جيجا",
     "installDate": "2022-08-01"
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
     "name": "هارد ٢٥٦ جيجا",
     "qty": 5,
     "min": 2,
     "cost": 900,
     "price": 1300,
     "supplier": "مورد الإلكترونيات"
    },
    {
     "name": "رام 8 جيجا",
     "qty": 3,
     "min": 2,
     "cost": 600,
     "price": 900,
     "supplier": "مورد الإلكترونيات"
    },
    {
     "name": "شاحن لابتوب",
     "qty": 6,
     "min": 3,
     "cost": 250,
     "price": 450,
     "supplier": "مورد الإلكترونيات"
    }
   ]
  },
  {
   "k": "appts",
   "t": "appt",
   "label": "مواعيد الاستلام",
   "one": "ميعاد",
   "icon": "appt",
   "seed": [
    {
     "r": 1,
     "dateIn": 0,
     "time": "18:00",
     "service": "استلام جهاز",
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
     "name": "أحمد",
     "phone": "01099887766",
     "role": "صيانة سوفت وير",
     "pct": 20
    },
    {
     "name": "محمود",
     "phone": "01155667788",
     "role": "هاردوير",
     "pct": 15
    }
   ]
  }
 ]
};
