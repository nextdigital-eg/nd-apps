window.DOMAIN = {
 "slug": "govservices",
 "name": "خدمات حكومية برو",
 "demoName": "خدمات الأمانة",
 "sub": "مكتب خدمات حكومية — استخراج أوراق وشهادات ومتابعة من الموبايل",
 "brand": "#1d4ed8",
 "brandDark": "#1e3a8a",
 "brandSoft": "#dbeafe",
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
  "one": "طلب",
  "two": "طلبين",
  "many": "طلبات"
 },
 "record": {
  "key": "requests",
  "label": "طلبات العملاء",
  "one": "طلب",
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
    "label": "الملاحظات",
    "type": "text"
   },
   {
    "k": "job",
    "label": "نوع الخدمة",
    "type": "select",
    "options": [
     "شهادة ميلاد",
     "بطاقة رقم قومي",
     "تجديد جواز",
     "تصديق أوراق",
     "سجل تجاري",
     "توكيل"
    ]
   },
   {
    "k": "size",
    "label": "رقم الطلب",
    "type": "text"
   },
   {
    "k": "total",
    "label": "قيمة الطلب",
    "type": "num",
    "money": true
   },
   {
    "k": "duration",
    "label": "المدة المتوقعة (أيام)",
    "type": "num"
   },
   {
    "k": "authority",
    "label": "جهة الإصدار",
    "type": "select",
    "options": [
     "الأحوال المدنية",
     "الجوازات",
     "الخارجية",
     "السجل التجاري",
     "الشهر العقاري"
    ]
   },
   {
    "k": "rep",
    "label": "المندوب المسؤول",
    "type": "text"
   },
   {
    "k": "renewal",
    "label": "تجديد بعد",
    "type": "text"
   }
  ]
 },
 "seed": {
  "records": [
   {
    "name": "أمينة حسن",
    "phone": "01011223344",
    "address": "محتاجة ٣ نسخ",
    "job": "شهادة ميلاد",
    "size": "G-1042",
    "total": 350,
    "duration": 3,
    "authority": "الأحوال المدنية",
    "rep": "طارق",
    "renewal": "١٠ سنين"
   },
   {
    "name": "وليد صابر",
    "phone": "01122334455",
    "address": "تجديد منتهي",
    "job": "بطاقة رقم قومي",
    "size": "G-1043",
    "total": 600,
    "duration": 7,
    "authority": "الأحوال المدنية",
    "rep": "سيد",
    "renewal": "١٠ سنين"
   },
   {
    "name": "نجلاء مرسي",
    "phone": "01233445566",
    "address": "جواز ٢٠١٩",
    "job": "تجديد جواز",
    "size": "G-1044",
    "total": 1500,
    "duration": 10,
    "authority": "الجوازات",
    "rep": "طارق",
    "renewal": "١٠ سنين"
   },
   {
    "name": "شركة الصفا",
    "phone": "01099887766",
    "address": "عقد توريد",
    "job": "تصديق أوراق",
    "size": "G-1045",
    "total": 900,
    "duration": 2,
    "authority": "الخارجية",
    "rep": "سيد",
    "renewal": "—"
   },
   {
    "name": "عمرو زكي",
    "phone": "01155667788",
    "address": "توكيل بيع",
    "job": "توكيل",
    "size": "G-1046",
    "total": 1100,
    "duration": 5,
    "authority": "الشهر العقاري",
    "rep": "طارق",
    "renewal": "—"
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 350,
    "daysAgo": 1,
    "note": "مدفوع"
   },
   {
    "r": 2,
    "amount": 700,
    "daysAgo": 2,
    "note": "مقدم"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "jobs": [
    {
     "cname": "أمينة حسن",
     "cphone": "01011223344",
     "items": "شهادة ميلاد مميكنة ×٣",
     "site": "مكتب الأحوال",
     "status": "تحت التنفيذ",
     "price": 350,
     "daysAgo": 1
    },
    {
     "cname": "وليد صابر",
     "cphone": "01122334455",
     "items": "تجديد بطاقة رقم قومي",
     "site": "الأحوال المدنية",
     "status": "مستني ورق",
     "price": 600,
     "daysAgo": 0
    },
    {
     "cname": "شركة الصفا",
     "cphone": "01099887766",
     "items": "تصديق عقد توريد",
     "site": "الخارجية",
     "status": "جاهز",
     "price": 900,
     "daysAgo": 2
    }
   ],
   "procs": [
    {
     "name": "شهادة ميلاد (نسخة)",
     "price": 120,
     "unit": "نسخة"
    },
    {
     "name": "استخراج بطاقة رقم قومي",
     "price": 600,
     "unit": "طلب"
    },
    {
     "name": "تجديد جواز سفر",
     "price": 1500,
     "unit": "طلب"
    },
    {
     "name": "تصديق أوراق",
     "price": 300,
     "unit": "ورقة"
    },
    {
     "name": "سجل تجاري",
     "price": 2200,
     "unit": "طلب"
    },
    {
     "name": "توكيل عام",
     "price": 1100,
     "unit": "توكيل"
    }
   ],
   "reps": [
    {
     "name": "مندوب — طارق",
     "phone": "01001112233"
    },
    {
     "name": "مندوب — سيد",
     "phone": "01199887766"
    }
   ],
   "docs": [
    {
     "name": "صورة البطاقة + الأصل",
     "for": "بطاقة رقم قومي",
     "note": "لازم الأصل للفرع"
    },
    {
     "name": "شهادة ميلاد مميكنة",
     "for": "جواز سفر",
     "note": "حديثة"
    },
    {
     "name": "٤ صور شخصية ٤×٦",
     "for": "جواز سفر",
     "note": "خلفية بيضاء"
    },
    {
     "name": "عقد موثق",
     "for": "تصديق أوراق",
     "note": "+ صورة الشركة"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "jobs",
   "t": "job",
   "label": "الطلبات الجارية",
   "short": "طلبات",
   "one": "طلب",
   "icon": "job",
   "kpi": "open",
   "kpiLabel": "طلب مفتوح",
   "statuses": [
    "جديد",
    "تحت التنفيذ",
    "مستني ورق",
    "جاهز",
    "اتسلّم"
   ],
   "chips": [
    "n",
    "y",
    "y",
    "b",
    "g"
   ],
   "warrantyDays": 0,
   "fields": [
    {
     "k": "unitId",
     "label": "العميل",
     "type": "ref"
    }
   ],
   "deviceLabel": "الطلب",
   "wa": "أهلاً {name}، طلب {device} حالته: {status}. الموعد المتوقع {due}. القيمة {price}. — {shop}",
   "quick": [
    {
     "label": "استعجال الطلب",
     "price": 100,
     "issue": "استعجال"
    },
    {
     "label": "نسخة إضافية",
     "price": 120,
     "issue": "نسخة إضافية"
    },
    {
     "label": "استعجال",
     "price": 100,
     "issue": "استعجال"
    },
    {
     "label": "ترجمة معتمدة",
     "price": 350,
     "issue": "ترجمة"
    }
   ]
  },
  {
   "k": "procs",
   "t": "part",
   "label": "الخدمات والأسعار",
   "short": "خدمات",
   "one": "خدمة",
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
   "k": "docs",
   "t": "list",
   "label": "المستندات المطلوبة",
   "short": "مستندات",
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
     "k": "for",
     "label": "لخدمة",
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
   "k": "reps",
   "t": "list",
   "label": "المناديب",
   "short": "مناديب",
   "one": "مندوب",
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
