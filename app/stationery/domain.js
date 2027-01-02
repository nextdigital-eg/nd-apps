window.DOMAIN = {
  hero: '../../assets/hero/stationery.jpg',
  cats: [
    { k: 'pens', label: 'أقلام', img: '../../assets/cat/stationery/pens.jpg' },
    { k: 'notebooks', label: 'دفاتر', img: '../../assets/cat/stationery/notebooks.jpg' },
    { k: 'paper', label: 'ورق', img: '../../assets/cat/stationery/paper.jpg' },
    { k: 'school', label: 'أدوات مدرسية', img: '../../assets/cat/stationery/school.jpg' },
    { k: 'art', label: 'أدوات رسم', img: '../../assets/cat/stationery/art.jpg' }
  ],

 "slug": "stationery",
 "name": "مكتبة برو",
 demoName: 'مكتبة القلم',
 "sub": "أدوات مكتبية ومخزون وبيع من الموبايل",
 "brand": "#4d7c0f",
 "brandDark": "#3f6212",
 "brandSoft": "#ecfccb",
 "units": {
  "one": "صنف",
  "two": "صنفين",
  "many": "أصناف"
 },
 "record": {
  "key": "items",
  "label": "الأصناف",
  "one": "صنف",
  "title": "name",
  "sub": "",
  "fields": [
   {
    "k": "name",
    "label": "اسم الصنف",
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
   },
   {
    "k": "unit",
    "label": "الوحدة",
    "type": "select",
    "options": [
     "قطعة",
     "علبة",
     "رزمة",
     "كرتونة"
    ]
   },
   {
    "k": "barcode",
    "label": "الباركود",
    "type": "text"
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
    "name": "كشكول 60 ورقة",
    "price": 25,
    "cost": 16,
    "qty": 60,
    "min": 20
   },
   {
    "name": "كشكول 100 ورقة",
    "price": 38,
    "cost": 26,
    "qty": 40,
    "min": 15
   },
   {
    "name": "قلم جاف أزرق",
    "price": 8,
    "cost": 4,
    "qty": 150,
    "min": 50
   },
   {
    "name": "قلم رصاص",
    "price": 6,
    "cost": 3,
    "qty": 120,
    "min": 40
   },
   {
    "name": "ألوان خشبية 12",
    "price": 95,
    "cost": 68,
    "qty": 14,
    "min": 6
   },
   {
    "name": "مسطرة 30 سم",
    "price": 12,
    "cost": 7,
    "qty": 30,
    "min": 10
   },
   {
    "name": "أستيكة",
    "price": 5,
    "cost": 2,
    "qty": 80,
    "min": 30
   },
   {
    "name": "حافظة ملفات",
    "price": 30,
    "cost": 19,
    "qty": 3,
    "min": 8
   },
   {
    "name": "ورق طباعة A4",
    "price": 210,
    "cost": 175,
    "qty": 6,
    "min": 3
   },
   {
    "name": "مقص مكتب",
    "price": 45,
    "cost": 28,
    "qty": 0,
    "min": 5
   }
  ],
  "payments": [
   {
    "r": 4,
    "amount": 95,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 6,
    "amount": 50,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 8,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 2,
    "qty": 15,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 4,
    "qty": 2,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 1,
    "qty": 5,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 5,
    "qty": 4,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "printJobs": [
    {
     "cname": "أ. هشام",
     "cphone": "01011227799",
     "items": "100 نسخة ملزمة",
     "copies": 100,
     "sides": "وجهين",
     "binding": "تجليد حلزوني",
     "status": "بيتطبع",
     "price": 450,
     "daysAgo": 0
    },
    {
     "cname": "مدرسة النور",
     "cphone": "01122338800",
     "items": "500 ورقة امتحان",
     "copies": 500,
     "sides": "وجه واحد",
     "binding": "دبابيس",
     "status": "جاهز",
     "price": 300,
     "daysAgo": 1
    }
   ],
   "meters": [
    {
     "name": "ماكينة تصوير ريكو",
     "start": 124500,
     "end": 126800,
     "daysAgo": 1
    }
   ],
   "school": [
    {
     "name": "مذكرة رياضيات ترم 2",
     "school": "مدرسة النور",
     "qty": 300,
     "due": "2027-01-05",
     "daysAgo": 2
    }
   ],
   "purchases": [
    {
     "supplier": "ورق الشرق",
     "items": "50 رزمة ورق + أحبار",
     "total": 18000,
     "status": "وصل",
     "daysAgo": 5
    }
   ],
   "suppliers": [
    {
     "name": "ورق الشرق",
     "phone": "01000333399",
     "terms": "أسبوع"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "printJobs",
   "t": "flow",
   "label": "طلبات الطباعة والتصوير",
   "one": "طلب",
   "home": true,
   "homeTitle": "طلبات طباعة",
   "cust": true,
   "statuses": [
    {
     "k": "مستلم",
     "label": "مستلم",
     "tone": "new"
    },
    {
     "k": "بيتطبع",
     "label": "بيتطبع",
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
     "k": "items",
     "label": "المطلوب"
    },
    {
     "k": "copies",
     "label": "عدد النسخ",
     "type": "num"
    },
    {
     "k": "sides",
     "label": "أوجه",
     "type": "select",
     "options": [
      "وجه واحد",
      "وجهين"
     ]
    },
    {
     "k": "binding",
     "label": "التغليف",
     "type": "select",
     "options": [
      "بدون",
      "دبابيس",
      "لصق",
      "تجليد حلزوني"
     ]
    }
   ],
   "priceLabel": "قيمة الطلب",
   "wa": "أهلاً {name}، طلب الطباعة في {shop} «{status}». جاهز للاستلام."
  },
  {
   "k": "meters",
   "t": "list",
   "label": "عدادات المكن",
   "one": "قراءة",
   "customer": false,
   "home": true,
   "homeTitle": "عدادات المكن",
   "hint": "قراءة العداد بتقول استهلاكك وتكلفتك",
   "fields": [
    {
     "k": "name",
     "label": "الماكينة",
     "req": true
    },
    {
     "k": "start",
     "label": "قراءة البداية",
     "type": "num"
    },
    {
     "k": "end",
     "label": "قراءة النهاية",
     "type": "num"
    }
   ]
  },
  {
   "k": "school",
   "t": "list",
   "label": "حصص المذكرات",
   "one": "طلب",
   "home": true,
   "homeTitle": "مذكرات المدارس",
   "hint": "المدارس بتحجز المذكرات بالكمية قبل الترم",
   "fields": [
    {
     "k": "name",
     "label": "المذكرة/الكتاب",
     "req": true
    },
    {
     "k": "school",
     "label": "المدرسة"
    },
    {
     "k": "qty",
     "label": "الكمية",
     "type": "num"
    },
    {
     "k": "due",
     "label": "التسليم",
     "type": "date"
    }
   ]
  },
  {
   "k": "purchases",
   "t": "flow",
   "label": "التوريد",
   "one": "توريد",
   "customer": false,
   "statuses": [
    {
     "k": "مطلوب",
     "label": "مطلوب",
     "tone": "new"
    },
    {
     "k": "وصل",
     "label": "وصل",
     "tone": "active"
    },
    {
     "k": "اتدفع",
     "label": "اتدفع",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "supplier",
     "label": "المورد"
    },
    {
     "k": "items",
     "label": "الأصناف"
    },
    {
     "k": "total",
     "label": "الإجمالي",
     "type": "num"
    }
   ],
   "priceLabel": "قيمة التوريد"
  },
  {
   "k": "suppliers",
   "t": "list",
   "label": "الموردين",
   "one": "مورد",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "المورد",
     "req": true
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    },
    {
     "k": "terms",
     "label": "السداد"
    }
   ]
  }
 ],
 "tabs": [
  "printJobs",
  "meters",
  "school"
 ],
 "pricing": {
  "barcode": true
 }
};
