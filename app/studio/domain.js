window.DOMAIN = {
 "slug": "studio",
 "name": "Omnex Studio",
 "demoName": "استوديو الأمانة",
 "sub": "استوديو تصوير — حجز جلسات وباكدجات ومدفوعات من الموبايل",
 "brand": "#9d174d",
 "brandDark": "#831843",
 "brandSoft": "#fce7f3",
 "hero": "hero.jpg",
 "attendance": {
  "enabled": false
 },
 "payments": {
  "enabled": true,
  "label": "المدفوعات"
 },
 "sales": {
  "enabled": false
 },
 "stock": {
  "enabled": false
 },
 "units": {
  "one": "حجز",
  "two": "حجزين",
  "many": "حجوزات"
 },
 "record": {
  "key": "bookings",
  "label": "حجوزات الجلسات",
  "one": "حجز",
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
    "type": "tel"
   },
   {
    "k": "address",
    "label": "نوع الجلسة",
    "type": "select",
    "options": [
     "بورتريه",
     "عرس",
     "منتجات",
     "فاشون",
     "فيديو"
    ]
   },
   {
    "k": "size",
    "label": "الميعاد",
    "type": "text"
   },
   {
    "k": "total",
    "label": "قيمة الحجز",
    "type": "num",
    "money": true
   }
  ]
 },
 "seed": {
  "records": [
   {
    "name": "نورا سامي",
    "phone": "01011223344",
    "address": "بورتريه",
    "size": "السبت ٤ م",
    "total": 1800
   },
   {
    "name": "أحمد ومريم",
    "phone": "01122334455",
    "address": "عرس",
    "size": "الجمعة ٦ م",
    "total": 9500
   },
   {
    "name": "براند حلا",
    "phone": "01233445566",
    "address": "منتجات",
    "size": "الأحد ١١ ص",
    "total": 3200
   },
   {
    "name": "سلمى فؤاد",
    "phone": "01099887766",
    "address": "فاشون",
    "size": "التلات ٢ م",
    "total": 2500
   },
   {
    "name": "شركة ريف",
    "phone": "01155667788",
    "address": "فيديو",
    "size": "الخميس ١٠ ص",
    "total": 7200
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 600,
    "daysAgo": 2,
    "note": "مقدم"
   },
   {
    "r": 1,
    "amount": 3000,
    "daysAgo": 1,
    "note": "مقدم"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "jobs": [
    {
     "cname": "نورا سامي",
     "cphone": "01011223344",
     "items": "جلسة بورتريه ١٠ صور",
     "site": "استوديو ١",
     "status": "مجدول",
     "price": 1800,
     "daysAgo": 1
    },
    {
     "cname": "أحمد ومريم",
     "cphone": "01122334455",
     "items": "تصوير عرس كامل",
     "site": "فندق",
     "status": "شغال",
     "price": 9500,
     "daysAgo": 0
    },
    {
     "cname": "براند حلا",
     "cphone": "01233445566",
     "items": "تصوير منتجات ٢٠ صورة",
     "site": "استوديو ٢",
     "status": "تسليم",
     "price": 3200,
     "daysAgo": 3
    }
   ],
   "procs": [
    {
     "name": "جلسة بورتريه",
     "price": 1800,
     "unit": "جلسة"
    },
    {
     "name": "باكدج عرس كامل",
     "price": 9500,
     "unit": "يوم"
    },
    {
     "name": "تصوير منتجات (٢٠ صورة)",
     "price": 3200,
     "unit": "باكدج"
    },
    {
     "name": "جلسة فاشون",
     "price": 2500,
     "unit": "جلسة"
    },
    {
     "name": "فيديو ريلز",
     "price": 3500,
     "unit": "فيديو"
    },
    {
     "name": "تعديل إضافي",
     "price": 150,
     "unit": "صورة"
    }
   ],
   "team": [
    {
     "name": "مصور — كريم",
     "phone": "01001112233"
    },
    {
     "name": "مصور — هدى",
     "phone": "01199887766"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "jobs",
   "t": "job",
   "label": "حجوزات الجلسات",
   "short": "حجوزات",
   "one": "حجز",
   "icon": "job",
   "kpi": "open",
   "kpiLabel": "حجز مفتوح",
   "statuses": [
    "مجدول",
    "شغال",
    "تسليم",
    "اتسلّم",
    "ملغي"
   ],
   "chips": [
    "n",
    "y",
    "b",
    "g",
    "r"
   ],
   "warrantyDays": 30,
   "fields": [
    {
     "k": "unitId",
     "label": "العميل",
     "type": "ref"
    }
   ],
   "deviceLabel": "الجلسة",
   "wa": "أهلاً {name}، حجز {device} حالته: {status}. الميعاد {due}. القيمة {price}. — {shop}",
   "quick": [
    {
     "label": "جلسة إضافية",
     "price": 900,
     "issue": "جلسة إضافية"
    },
    {
     "label": "تعديل صور",
     "price": 150,
     "issue": "تعديل صور"
    }
   ]
  },
  {
   "k": "procs",
   "t": "part",
   "label": "الباكدجات والأسعار",
   "short": "باكدجات",
   "one": "باكدج",
   "title": "name",
   "price": "price",
   "priceLabel": "السعر",
   "nav": true,
   "fields": [
    {
     "k": "name",
     "label": "اسم الباكدج",
     "type": "text",
     "req": true
    },
    {
     "k": "price",
     "label": "السعر",
     "type": "num",
     "money": true
    },
    {
     "k": "unit",
     "label": "الوحدة",
     "type": "text"
    }
   ]
  },
  {
   "k": "team",
   "t": "list",
   "label": "فريق التصوير",
   "short": "الفريق",
   "one": "عضو",
   "title": "name",
   "fields": [
    {
     "k": "name",
     "label": "الاسم",
     "type": "text",
     "req": true
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    }
   ]
  }
 ],
 "tabs": [
  "jobs",
  "procs"
 ]
};
