window.DOMAIN = {
  hero: '../../assets/hero/appliances.jpg',
  cats: [
    { k: 'fridge', label: 'تلاجات', img: '../../assets/cat/appliances/fridge.jpg' },
    { k: 'washing', label: 'غسالات', img: '../../assets/cat/appliances/washing.jpg' },
    { k: 'ac', label: 'تكييف', img: '../../assets/cat/appliances/ac.jpg' },
    { k: 'tv', label: 'تلفزيونات', img: '../../assets/cat/appliances/tv.jpg' }
  ],

 "slug": "appliances",
 "name": "صيانة أجهزة برو",
 demoName: 'أجهزة البركة',
 "sub": "أوردرات صيانة أجهزة منزلية وتحصيل",
 "brand": "#713f12",
 "brandDark": "#54300c",
 "brandSoft": "#fef9c3",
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
    "label": "الجهاز والعطل",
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
    "name": "إبراهيم أنور",
    "phone": "01011223344",
    "service": "غسالة — تغيير طلمبة",
    "total": 700
   },
   {
    "name": "جرجس السيد",
    "phone": "01277889900",
    "service": "تلاجة — شحن فريون",
    "total": 950
   },
   {
    "name": "هاني فهمي",
    "phone": "01155667788",
    "service": "بوتاجاز — صيانة شعلة",
    "total": 300
   },
   {
    "name": "رجب عبد الرحمن",
    "phone": "01555443322",
    "service": "مكيف — تغيير كباس",
    "total": 3200
   },
   {
    "name": "صابر هشام",
    "phone": "01099887766",
    "service": "ميكروويف — إصلاح بوردة",
    "total": 600
   },
   {
    "name": "منصور كامل",
    "phone": "01233445566",
    "service": "سخان — تغيير هيتر",
    "total": 550
   }
  ],
  "payments": [
   {
    "r": 1,
    "amount": 400,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 5,
    "amount": 250,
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
    {"name": "إصلاح غسالة أوتوماتيك", "price": 250, "unit": "غسالات"},
    {"name": "صيانة ثلاجة", "price": 300, "unit": "ثلاجات"},
    {"name": "تركيب بوتاجاز", "price": 150, "unit": "بوتاجازات"},
    {"name": "صيانة ميكروويف", "price": 200, "unit": "ميكروويف"},
    {"name": "استبدال موتور", "price": 600, "unit": "غسالات"}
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
   "label": "أوردرات الصيانة",
   "one": "أوردر",
   "two": "أوردرين",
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
   "warrantyDays": 60,
   "fields": [
    {
     "k": "brand",
     "label": "الماركة",
     "type": "text"
    },
    {
     "k": "serial",
     "label": "السيريال",
     "type": "text"
    }
   ],
   "wa": "أهلاً {name}، جهازك عندنا في {shop} حالته: {status}. وعد التسليم {due}. التكلفة {price}.",
   "quick": [
    {
     "label": "كشف وتشخيص",
     "price": 150,
     "issue": "كشف وتشخيص"
    },
    {
     "label": "صيانة غسالة",
     "price": 400,
     "issue": "صيانة غسالة أوتوماتيك"
    },
    {
     "label": "تغيير موتور",
     "price": 850,
     "issue": "تغيير موتور"
    }
   ],
   "seed": [
    {
     "r": 0,
     "device": "غسالة أوتوماتيك",
     "issue": "مش بتعصر",
     "tech": "حسن",
     "price": 400,
     "dueIn": 0,
     "status": "شغال",
     "brand": "إل جي",
     "serial": "LG-W9210",
     "daysAgo": 1
    },
    {
     "r": 1,
     "device": "ثلاجة 16 قدم",
     "issue": "مش بتبرد تحت",
     "tech": "حسن",
     "price": 650,
     "dueIn": 1,
     "status": "مستني قطع",
     "brand": "توشيبا",
     "serial": "TS-4410",
     "daysAgo": 2
    },
    {
     "r": 3,
     "device": "ميكروويف",
     "issue": "مش بيسخن",
     "tech": "مصطفى",
     "price": 250,
     "status": "اتسلّم",
     "deliveredAgo": 1,
     "warrantyDays": 60,
     "brand": "سامسونج",
     "serial": "SM-1180",
     "daysAgo": 4
    },
    {
     "r": 0,
     "device": "غسالة أوتوماتيك",
     "issue": "تسريب مياه",
     "tech": "مصطفى",
     "price": 350,
     "status": "اتسلّم",
     "deliveredAgo": 45,
     "warrantyDays": 60,
     "brand": "إل جي",
     "serial": "LG-W9210",
     "daysAgo": 48
    },
    {
     "r": 0,
     "device": "غسالة أوتوماتيك",
     "issue": "صوت عالي في العصر",
     "tech": "حسن",
     "price": 500,
     "status": "اتسلّم",
     "deliveredAgo": 110,
     "warrantyDays": 60,
     "brand": "إل جي",
     "serial": "LG-W9210",
     "daysAgo": 113
    }
   ],
   "deviceLabel": "الجهاز"
  },
  {
   "k": "pickups",
   "t": "pickup",
   "label": "استلام وتسليم الأجهزة",
   "one": "استلام",
   "icon": "pickup",
   "seed": [
    {
     "r": 0,
     "dateIn": 0,
     "time": "17:00",
     "address": "سموحة — شارع فوزي معاذ",
     "driver": "حسن",
     "status": "مجدول"
    },
    {
     "r": 3,
     "dateIn": 1,
     "time": "12:00",
     "address": "سيدي جابر — شارع مصطفى كامل",
     "driver": "مصطفى",
     "status": "مجدول"
    }
   ]
  },
  {
   "k": "parts",
   "t": "part",
   "label": "قطع الغيار",
   "one": "قطعة",
   "kpi": "value",
   "kpiLabel": "قيمة قطع الغيار",
   "seed": [
    {
     "name": "طلمبة طرد غسالة",
     "qty": 4,
     "min": 2,
     "cost": 180,
     "price": 320,
     "supplier": "قطع غيار الأجهزة"
    },
    {
     "name": "ترموستات ثلاجة",
     "qty": 2,
     "min": 3,
     "cost": 120,
     "price": 240,
     "supplier": "قطع غيار الأجهزة"
    },
    {
     "name": "سير غسالة",
     "qty": 9,
     "min": 3,
     "cost": 35,
     "price": 90,
     "supplier": "قطع غيار الأجهزة"
    }
   ]
  },
  {
   "k": "units",
   "t": "asset",
   "label": "أجهزة العملاء",
   "one": "جهاز",
   "icon": "asset",
   "title": "brand",
   "sub": "customer",
   "fields": [
    {
     "k": "customer",
     "label": "العميل",
     "type": "text"
    },
    {
     "k": "brand",
     "label": "الماركة",
     "type": "text"
    },
    {
     "k": "model",
     "label": "الموديل",
     "type": "text"
    },
    {
     "k": "serial",
     "label": "السيريال",
     "type": "text"
    },
    {
     "k": "installDate",
     "label": "تاريخ الشراء/التركيب",
     "type": "date"
    },
    {
     "k": "warrantyYears",
     "label": "سنوات الضمان",
     "type": "num"
    }
   ],
   "seed": [
    {
     "customer": "سيد شعبان",
     "brand": "إل جي",
     "model": "F4V5",
     "serial": "LG-W9210",
     "installDate": "2022-09-01",
     "warrantyYears": 5
    },
    {
     "customer": "منى عمر",
     "brand": "توشيبا",
     "model": "GR-EF40",
     "serial": "TS-4410",
     "installDate": "2021-03-11",
     "warrantyYears": 5
    }
   ]
  },
  {
   "k": "appts",
   "t": "appt",
   "label": "مواعيد الزيارات",
   "one": "ميعاد",
   "icon": "appt",
   "seed": [
    {
     "r": 2,
     "dateIn": 0,
     "time": "13:00",
     "service": "فحص ثلاجة",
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
     "name": "حسن",
     "phone": "01099887766",
     "role": "فني أجهزة منزلية",
     "pct": 15
    },
    {
     "name": "مصطفى",
     "phone": "01155667788",
     "role": "فني تكييف وميكروويف",
     "pct": 12
    }
   ]
  }
 ]
};
