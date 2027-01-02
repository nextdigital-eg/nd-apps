window.DOMAIN = {
 "slug": "travel",
 "name": "Omnex Travel",
 "demoName": "وكالة الأمانة للسفر",
 "sub": "وكالة سفر — حجوزات طيران وفنادق وتأشيرات من الموبايل",
 "brand": "#0e7490",
 "brandDark": "#155e75",
 "brandSoft": "#cffafe",
 "hero": "hero.jpg",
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
 "units": {
  "one": "حجز",
  "two": "حجزين",
  "many": "حجوزات"
 },
 "record": {
  "key": "bookings",
  "label": "حجوزات السفر",
  "one": "حجز",
  "title": "name",
  "sub": "phone",
  "fields": [
   {
    "k": "name",
    "label": "اسم المسافر",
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
    "label": "الوجهة",
    "type": "text"
   },
   {
    "k": "job",
    "label": "نوع الحجز",
    "type": "select",
    "options": [
     "طيران",
     "فندق",
     "باكدج سياحي",
     "تأشيرة",
     "عمرة"
    ]
   },
   {
    "k": "size",
    "label": "التواريخ",
    "type": "text"
   },
   {
    "k": "total",
    "label": "قيمة الحجز",
    "type": "num",
    "money": true
   },
   {
    "k": "pax",
    "label": "عدد المسافرين",
    "type": "num"
   },
   {
    "k": "cls",
    "label": "الفئة",
    "type": "select",
    "options": [
     "اقتصادي",
     "بزنس",
     "ستاندرد",
     "ديلوكس"
    ]
   },
   {
    "k": "passport",
    "label": "انتهاء الجواز",
    "type": "text"
   },
   {
    "k": "nights",
    "label": "عدد الليالي",
    "type": "num"
   }
  ]
 },
 "seed": {
  "records": [
   {
    "name": "عائلة منصور",
    "phone": "01011223344",
    "address": "شرم الشيخ",
    "job": "باكدج سياحي",
    "size": "١٢–١٦ يناير",
    "total": 28000,
    "pax": 4,
    "cls": "ستاندرد",
    "nights": 5,
    "passport": "ساري حتى ٢٠٢٨"
   },
   {
    "name": "كريم الديب",
    "phone": "01122334455",
    "address": "دبي",
    "job": "طيران",
    "size": "٢٢ يناير",
    "total": 14500,
    "pax": "١",
    "cls": "اقتصادي",
    "nights": 0,
    "passport": "ساري حتى ٢٠٢٨"
   },
   {
    "name": "هدى صلاح",
    "phone": "01233445566",
    "address": "إسطنبول",
    "job": "فندق",
    "size": "٥ ليال",
    "total": 9800,
    "pax": 2,
    "cls": "ديلوكس",
    "nights": 5,
    "passport": "ساري حتى ٢٠٢٨"
   },
   {
    "name": "محمد عرفة",
    "phone": "01099887766",
    "address": "العمرة",
    "job": "عمرة",
    "size": "فبراير",
    "total": 34000,
    "pax": 3,
    "cls": "اقتصادي",
    "nights": 4,
    "passport": "ساري حتى ٢٠٢٨"
   },
   {
    "name": "سارة نبيل",
    "phone": "01155667788",
    "address": "شنغن",
    "job": "تأشيرة",
    "size": "تقديم ٢٠ يناير",
    "total": 4500,
    "pax": 1,
    "cls": "بزنس",
    "nights": 0,
    "passport": "ساري حتى ٢٠٢٨"
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 8000,
    "daysAgo": 2,
    "note": "مقدم"
   },
   {
    "r": 3,
    "amount": 10000,
    "daysAgo": 1,
    "note": "مقدم"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "jobs": [
    {
     "cname": "عائلة منصور",
     "cphone": "01011223344",
     "items": "باكدج شرم ٤ أيام",
     "site": "شرم الشيخ",
     "status": "مؤكد",
     "price": 28000,
     "daysAgo": 1
    },
    {
     "cname": "كريم الديب",
     "cphone": "01122334455",
     "items": "تذكرة القاهرة–دبي",
     "site": "دبي",
     "status": "مستني تأكيد",
     "price": 14500,
     "daysAgo": 0
    },
    {
     "cname": "سارة نبيل",
     "cphone": "01155667788",
     "items": "ملف تأشيرة شنغن",
     "site": "القنصلية",
     "status": "شغال",
     "price": 4500,
     "daysAgo": 2
    }
   ],
   "procs": [
    {
     "name": "تذكرة طيران (حتى)",
     "price": 14500,
     "unit": "تذكرة"
    },
    {
     "name": "باكدج شرم ٤ أيام",
     "price": 28000,
     "unit": "فرد"
    },
    {
     "name": "حجز فندق ليلة",
     "price": 1900,
     "unit": "ليلة"
    },
    {
     "name": "ملف تأشيرة شنغن",
     "price": 4500,
     "unit": "ملف"
    },
    {
     "name": "باكدج عمرة",
     "price": 34000,
     "unit": "فرد"
    },
    {
     "name": "تأمين سفر",
     "price": 900,
     "unit": "فرد"
    }
   ],
   "suppliers": [
    {
     "name": "شركة الطيران — مكتب القاهرة",
     "phone": "01001234567"
    },
    {
     "name": "فنادق البحر الأحمر",
     "phone": "01122334455"
    }
   ],
   "visa": [
    {
     "name": "جواز سفر ساري ٦ شهور",
     "country": "شنغن",
     "note": "+ صور شخصية"
    },
    {
     "name": "كشف حساب ٦ شهور",
     "country": "شنغن",
     "note": "مصدق من البنك"
    },
    {
     "name": "حجز فندق وطيران",
     "country": "شنغن",
     "note": "مؤكد"
    },
    {
     "name": "تأمين سفر",
     "country": "شنغن",
     "note": "تغطية ٣٠ ألف يورو"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "jobs",
   "t": "job",
   "label": "حجوزات السفر",
   "short": "حجوزات",
   "one": "حجز",
   "icon": "job",
   "kpi": "open",
   "kpiLabel": "حجز مفتوح",
   "statuses": [
    "جديد",
    "مستني تأكيد",
    "مؤكد",
    "مسافر",
    "خلص"
   ],
   "chips": [
    "n",
    "y",
    "b",
    "g",
    "g"
   ],
   "warrantyDays": 0,
   "fields": [
    {
     "k": "unitId",
     "label": "المسافر",
     "type": "ref"
    }
   ],
   "deviceLabel": "الحجز",
   "wa": "أهلاً {name}، حجز {device} حالته: {status}. التواريخ {due}. القيمة {price}. — {shop}",
   "quick": [
    {
     "label": "تعديل موعد",
     "price": 0,
     "issue": "تعديل موعد"
    },
    {
     "label": "إلغاء حجز",
     "price": 0,
     "issue": "طلب إلغاء"
    },
    {
     "label": "تأمين سفر",
     "price": 900,
     "issue": "تأمين سفر"
    },
    {
     "label": "استخراج تأشيرة",
     "price": 4500,
     "issue": "تأشيرة"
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
     "label": "اسم الخدمة",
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
   "k": "visa",
   "t": "list",
   "label": "مستندات التأشيرة",
   "short": "تأشيرات",
   "one": "مستند",
   "title": "name",
   "nav": true,
   "fields": [
    {
     "k": "name",
     "label": "المستند",
     "type": "text",
     "req": true
    },
    {
     "k": "country",
     "label": "الدولة",
     "type": "text"
    },
    {
     "k": "note",
     "label": "ملاحظة",
     "type": "text"
    }
   ]
  },
  {
   "k": "suppliers",
   "t": "list",
   "label": "الموردين",
   "short": "موردين",
   "one": "مورد",
   "title": "name",
   "fields": [
    {
     "k": "name",
     "label": "المورد",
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
