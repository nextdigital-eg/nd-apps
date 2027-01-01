window.DOMAIN = {
  hero: '../../assets/hero/electronics.jpg',
  cats: [
    { k: 'phones', label: 'موبايلات', img: '../../assets/cat/electronics/phones.jpg' },
    { k: 'laptops', label: 'لابتوبات', img: '../../assets/cat/electronics/laptops.jpg' },
    { k: 'audio', label: 'سماعات', img: '../../assets/cat/electronics/audio.jpg' },
    { k: 'accessories', label: 'إكسسوارات', img: '../../assets/cat/electronics/accessories.jpg' },
    { k: 'screens', label: 'شاشات', img: '../../assets/cat/electronics/screens.jpg' }
  ],

 "slug": "electronics",
 "name": "أجهزة كهربائية برو",
 demoName: 'إلكترونيات الدلتا',
 "sub": "أجهزة منزلية ومخزون وبيع من الموبايل",
 "brand": "#1e40af",
 "brandDark": "#1e3a8a",
 "brandSoft": "#dbeafe",
 "units": {
  "one": "جهاز",
  "two": "جهازين",
  "many": "أجهزة"
 },
 "record": {
  "key": "items",
  "label": "الأجهزة",
  "one": "جهاز",
  "title": "name",
  "sub": "",
  "fields": [
   {
    "k": "name",
    "label": "اسم الجهاز",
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
    "name": "غسالة أتوماتيك 7 كيلو",
    "price": 12500,
    "cost": 10800,
    "qty": 3,
    "min": 2
   },
   {
    "name": "تلاجة 14 قدم",
    "price": 18500,
    "cost": 16000,
    "qty": 2,
    "min": 2
   },
   {
    "name": "بوتاجاز 5 شعلة",
    "price": 9800,
    "cost": 8300,
    "qty": 4,
    "min": 2
   },
   {
    "name": "مكيف 1.5 حصان",
    "price": 22000,
    "cost": 19500,
    "qty": 2,
    "min": 2
   },
   {
    "name": "ميكروويف",
    "price": 4200,
    "cost": 3400,
    "qty": 6,
    "min": 3
   },
   {
    "name": "خلاط كهربائي",
    "price": 1400,
    "cost": 1000,
    "qty": 9,
    "min": 4
   },
   {
    "name": "مروحة ستاند",
    "price": 1200,
    "cost": 850,
    "qty": 12,
    "min": 4
   },
   {
    "name": "سخان مياه",
    "price": 3600,
    "cost": 2900,
    "qty": 5,
    "min": 3
   },
   {
    "name": "مكواة بخار",
    "price": 900,
    "cost": 620,
    "qty": 0,
    "min": 5
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 3000,
    "daysAgo": 3,
    "note": "مقدم"
   },
   {
    "r": 2,
    "amount": 2000,
    "daysAgo": 1,
    "note": "دفعة على الحساب"
   }
  ],
  "sales": [
   {
    "r": 4,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 5,
    "qty": 2,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 6,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 0,
    "qty": 1,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 7,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": []
 },
 "mods": [
  {
   "k": "jobs",
   "t": "job",
   "label": "أوردرات الصيانة",
   "one": "أوردر",
   "kpi": "open",
   "kpiLabel": "أوردر مفتوح",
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
   "wa": "أهلاً {name}، جهازك في {shop}: {status}. التسليم {due}. القيمة {price}.",
   "quick": [
    {
     "label": "إصلاح شاشة",
     "price": 700,
     "issue": "إصلاح شاشة"
    },
    {
     "label": "لوحة بور",
     "price": 450,
     "issue": "تغيير لوحة بور"
    }
   ],
   "seed": [
    {
     "r": 0,
     "device": "تلفزيون 55 بوصة",
     "issue": "الشاشة مكسورة",
     "tech": "كريم",
     "price": 1800,
     "dueIn": 1,
     "status": "مستني قطع",
     "daysAgo": 2
    },
    {
     "r": 2,
     "device": "رسيفر",
     "issue": "مش بيفتح",
     "tech": "كريم",
     "price": 200,
     "status": "اتسلّم",
     "deliveredAgo": 1,
     "warrantyDays": 30,
     "daysAgo": 3
    }
   ],
   "noRec": true,
   "fields": [
    {
     "k": "cname",
     "label": "اسم العميل",
     "type": "text",
     "req": true
    },
    {
     "k": "phone",
     "label": "موبايل العميل",
     "type": "tel"
    },
    {
     "k": "price",
     "label": "المبلغ",
     "type": "num",
     "money": true,
     "req": false
    }
   ],
   "deviceLabel": "الجهاز",
   "price": "price"
  },
  {
   "k": "installs",
   "t": "install",
   "label": "تركيبات وتوصيل",
   "one": "تركيب",
   "icon": "install",
   "seed": [
    {
     "r": 1,
     "dateIn": 0,
     "time": "15:00",
     "address": "العجمي — البيطاش",
     "driver": "كريم",
     "price": 250,
     "status": "مجدول"
    },
    {
     "r": 4,
     "dateIn": 2,
     "time": "11:00",
     "address": "المنتزه — شارع جمال عبد الناصر",
     "driver": "كريم",
     "price": 350,
     "status": "مجدول"
    }
   ],
   "noRec": true,
   "fields": [
    {
     "k": "cname",
     "label": "اسم العميل",
     "type": "text"
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    },
    {
     "k": "price",
     "label": "المبلغ",
     "type": "num",
     "money": true,
     "req": false
    }
   ],
   "price": "price"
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
     "name": "شاشة 55 بوصة",
     "qty": 1,
     "min": 1,
     "cost": 1200,
     "price": 1800,
     "supplier": "قطع غيار الشاشات"
    },
    {
     "name": "لوحة بور",
     "qty": 3,
     "min": 2,
     "cost": 280,
     "price": 450,
     "supplier": "قطع غيار الشاشات"
    }
   ],
   "fields": [
    {
     "k": "price",
     "label": "المبلغ",
     "type": "num",
     "money": true,
     "req": false
    }
   ],
   "price": "price"
  },
  {
   "k": "units",
   "t": "asset",
   "label": "أجهزة العملاء",
   "one": "جهاز",
   "icon": "asset",
   "seed": [
    {
     "r": 0,
     "brand": "سامسونج",
     "model": "AU7000",
     "serial": "SM-77120",
     "installDate": "2023-11-02"
    }
   ],
   "noRec": true,
   "fields": [
    {
     "k": "cname",
     "label": "اسم العميل",
     "type": "text"
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    },
    {
     "k": "price",
     "label": "المبلغ",
     "type": "num",
     "money": true,
     "req": false
    }
   ],
   "price": "price"
  },
  {
   "k": "staff",
   "t": "staff",
   "label": "الفنيين",
   "one": "فني",
   "icon": "staff",
   "seed": [
    {
     "name": "كريم",
     "phone": "01099887766",
     "role": "فني إلكترونيات",
     "pct": 15
    }
   ],
   "fields": [
    {
     "k": "price",
     "label": "المبلغ",
     "type": "num",
     "money": true,
     "req": false
    }
   ],
   "price": "price"
  }
 ]
};
