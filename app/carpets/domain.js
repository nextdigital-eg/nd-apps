window.DOMAIN = {
  hero: '../../assets/hero/carpets.jpg',
  cats: [
    { k: 'shop', label: 'سجاد معارض', img: '../../assets/cat/carpets/shop.jpg' },
    { k: 'living', label: 'سجاد غرف', img: '../../assets/cat/carpets/living.jpg' },
    { k: 'persian', label: 'سجاد شرقي', img: '../../assets/cat/carpets/persian.jpg' },
    { k: 'modern', label: 'سجاد حديث', img: '../../assets/cat/carpets/modern.jpg' },
    { k: 'cleaning', label: 'تنظيف', img: '../../assets/cat/carpets/cleaning.jpg' },
    { k: 'moquette', label: 'موكيت', img: '../../assets/cat/carpets/moquette.jpg' },
  ],

 "slug": "carpets",
 "name": "غسيل سجاد برو",
 demoName: 'سجاد الشرق',
 "sub": "أوردرات غسيل سجاد وتحصيل من الموبايل",
 "brand": "#0f766e",
 "brandDark": "#115e59",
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
    "k": "address",
    "label": "العنوان",
    "type": "text"
   },
   {
    "k": "area",
    "label": "المساحة (متر)",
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
    "name": "نبيل سعيد",
    "phone": "01011223344",
    "service": "سجادة 3×4 غسيل",
    "total": 350
   },
   {
    "name": "هبة عبد العزيز",
    "phone": "01277889900",
    "service": "موكيت غرفة",
    "total": 500
   },
   {
    "name": "زكريا عبد العزيز",
    "phone": "01155667788",
    "service": "سجادتين صغيرين",
    "total": 300
   },
   {
    "name": "منال إبراهيم",
    "phone": "01555443322",
    "service": "تنظيف كنب",
    "total": 700
   },
   {
    "name": "عفاف زكي",
    "phone": "01099887766",
    "service": "سجادة 2×3 غسيل",
    "total": 220
   },
   {
    "name": "رجاء ياسر",
    "phone": "01233445566",
    "service": "موكيت شقة كاملة",
    "total": 1400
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
    "amount": 600,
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
     "pieces": 3,
     "kind": "سجاد",
     "condition": "بقعة شاي في الركن + طرف مهترئ",
     "tag": "A-12",
     "meter": 18,
     "status": "اتغسل",
     "price": 900,
     "daysAgo": 2
    },
    {
     "r": 1,
     "pieces": 1,
     "kind": "كنب",
     "condition": "قماش فاتح — بقعة حبر",
     "tag": "B-07",
     "meter": 0,
     "status": "بيتنشف",
     "price": 450,
     "daysAgo": 1
    },
    {
     "r": 2,
     "pieces": 6,
     "kind": "موكيت",
     "condition": "غسيل دوري",
     "tag": "C-03",
     "meter": 42,
     "status": "جاهز",
     "price": 2100,
     "daysAgo": 3
    },
    {
     "r": 3,
     "pieces": 2,
     "kind": "ستائر",
     "condition": "ستائر غرفة نوم",
     "tag": "D-21",
     "meter": 0,
     "status": "اتسلّم",
     "price": 300,
     "daysAgo": 5
    }
   ],
   "moves": [
    {
     "r": 2,
     "kind": "تسليم",
     "pieces": 6,
     "address": "سموحة — فيلا 12",
     "driver": "عماد",
     "time": "12:00",
     "status": "مؤكد",
     "daysAgo": 0
    },
    {
     "r": 4,
     "kind": "استلام",
     "pieces": 4,
     "address": "العجمي — شقة 5",
     "driver": "عماد",
     "time": "16:00",
     "status": "مؤكد",
     "daysAgo": 0
    }
   ],
   "prices": [
    {
     "name": "سجاد — غسيل",
     "unit": "متر",
     "price": 50
    },
    {
     "name": "موكيت — غسيل",
     "unit": "متر",
     "price": 45
    },
    {
     "name": "كنب — طقم",
     "unit": "قطعة",
     "price": 450
    },
    {
     "name": "ستائر — قطعة",
     "unit": "قطعة",
     "price": 150
    }
   ],
   "staff": [
    {
     "name": "عماد فتحي",
     "phone": "01011225566",
     "role": "استلام وتسليم"
    },
    {
     "name": "عبير شريف",
     "phone": "01122336677",
     "role": "غسيل وتنشيف"
    }
   ],
   "supplies": [
    {
     "name": "شامبو سجاد",
     "supplier": "مواد النظافة",
     "qty": 6,
     "min": 4,
     "cost": 180,
     "price": 0
    },
    {
     "name": "مزيل بقع",
     "supplier": "مواد النظافة",
     "qty": 1,
     "min": 3,
     "cost": 220,
     "price": 0
    }
   ]
  }
 },
 "mods": [
  {
   "k": "tickets",
   "t": "flow",
   "label": "أوردرات الغسيل",
   "one": "أوردر",
   "home": true,
   "homeTitle": "أوردرات في الورشة",
   "hint": "استلام ← غسيل ← تنشيف ← تسليم",
   "statuses": [
    {
     "k": "مستلم",
     "label": "مستلم",
     "tone": "new"
    },
    {
     "k": "اتغسل",
     "label": "اتغسل",
     "tone": "active"
    },
    {
     "k": "بيتنشف",
     "label": "بيتنشف",
     "tone": "active"
    },
    {
     "k": "جاهز",
     "label": "جاهز",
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
     "k": "pieces",
     "label": "عدد القطع",
     "type": "num"
    },
    {
     "k": "kind",
     "label": "النوع",
     "type": "select",
     "options": [
      "سجاد",
      "موكيت",
      "سجاد يد",
      "كنب",
      "ستائر"
     ]
    },
    {
     "k": "condition",
     "label": "ملاحظات الحالة عند الاستلام"
    },
    {
     "k": "tag",
     "label": "رقم الحيازة"
    },
    {
     "k": "meter",
     "label": "المساحة (متر)",
     "type": "num"
    }
   ],
   "priceLabel": "قيمة الأوردر",
   "warrantyDays": 0,
   "wa": "أهلاً {name}، أوردر {item} عند {shop}: «{status}». هنجهزه ونبلغك."
  },
  {
   "k": "moves",
   "t": "sched",
   "label": "استلام وتسليم",
   "one": "ميعاد",
   "home": true,
   "homeTitle": "استلام وتسليم النهاردة",
   "fields": [
    {
     "k": "kind",
     "label": "استلام ولا تسليم",
     "type": "select",
     "options": [
      "استلام",
      "تسليم"
     ]
    },
    {
     "k": "pieces",
     "label": "عدد القطع",
     "type": "num"
    },
    {
     "k": "address",
     "label": "العنوان"
    },
    {
     "k": "driver",
     "label": "العامل"
    }
   ]
  },
  {
   "k": "prices",
   "t": "list",
   "label": "قايمة الأسعار",
   "one": "سعر",
   "customer": false,
   "hint": "السعر بالمتر أو بالقطعة حسب النوع",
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
   "k": "staff",
   "t": "list",
   "label": "العمال",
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
  {
   "k": "supplies",
   "t": "stock",
   "label": "مواد الغسيل",
   "one": "مادة",
   "unit": "لتر",
   "home": true,
   "homeTitle": "مواد ناقصة",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "المادة",
     "req": true
    },
    {
     "k": "supplier",
     "label": "المورد"
    }
   ]
  },
  {"seed": [
    {"name": "غسيل سجادة 3×4", "price": 150},
    {"name": "تنظيف موكيت بالمتر", "price": 25},
    {"name": "غسيل كنب قطعتين", "price": 200},
    {"name": "تعقيم وتجفيف", "price": 100},
    {"name": "غسيل مشمعات", "price": 120}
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
  "tickets",
  "moves",
  "supplies"
 ]
};
