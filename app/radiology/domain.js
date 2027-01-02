window.DOMAIN = {
  hero: '../../assets/hero/radiology.jpg',
  cats: [
    { k: 'xray', label: 'أشعة عادية', img: '../../assets/cat/radiology/xray.jpg' },
    { k: 'ct', label: 'مقطعية', img: '../../assets/cat/radiology/ct.jpg' },
    { k: 'mri', label: 'رنين', img: '../../assets/cat/radiology/mri.jpg' },
    { k: 'ultrasound', label: 'سونار', img: '../../assets/cat/radiology/ultrasound.jpg' },
    { k: 'team', label: 'الفريق', img: '../../assets/cat/radiology/team.jpg' },
  ],
 "slug": "radiology",
 "name": "مركز أشعة برو",
 demoName: 'مركز الأشعة',
 "sub": "حالات وأشعة وتحصيل من الموبايل",
 "brand": "#0c4a6e",
 "brandDark": "#082f49",
 "brandSoft": "#e0f2fe",
 "units": {
  "one": "حالة",
  "two": "حالتين",
  "many": "حالات"
 },
 "record": {
  "key": "cases",
  "label": "الحالات",
  "one": "حالة",
  "title": "name",
  "sub": "phone",
  "fields": [
   {
    "k": "name",
    "label": "اسم المريض",
    "type": "text",
    "req": true
   },
   {
    "k": "phone",
    "label": "الموبايل",
    "type": "text"
   },
   {
    "k": "test",
    "label": "نوع الأشعة",
    "type": "text"
   },
   {
    "k": "fee",
    "label": "قيمة الأشعة",
    "type": "num",
    "money": true
   },
   {
    "k": "age",
    "label": "السن",
    "type": "num"
   },
   {
    "k": "ref",
    "label": "دكتور محوّل",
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
  "enabled": false
 },
 "stock": {
  "enabled": false
 },
 "seed": {
  "records": [
   {
    "name": "عادل إبراهيم",
    "phone": "01011223344",
    "test": "أشعة عادية صدر",
    "fee": 200
   },
   {
    "name": "كمال زكي",
    "phone": "01277889900",
    "test": "موجات صوتية بطن",
    "fee": 400
   },
   {
    "name": "موسى ياسر",
    "phone": "01155667788",
    "test": "مقطعية مخ",
    "fee": 1800
   },
   {
    "name": "زكريا شريف",
    "phone": "01555443322",
    "test": "رنين مغناطيسي ركبة",
    "fee": 2500
   },
   {
    "name": "مينا صبري",
    "phone": "01099887766",
    "test": "أشعة أسنان",
    "fee": 150
   },
   {
    "name": "رامي مصطفى",
    "phone": "01233445566",
    "test": "موجات صوتية حمل",
    "fee": 350
   }
  ],
  "payments": [
   {
    "r": 2,
    "amount": 300,
    "daysAgo": 95,
    "note": "زيارة قديمة"
   },
   {
    "r": 3,
    "amount": 450,
    "daysAgo": 130,
    "note": "زيارة قديمة"
   },
   {
    "r": 4,
    "amount": 250,
    "daysAgo": 75,
    "note": "زيارة قديمة"
   },
   {
    "r": 2,
    "amount": 900,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 5,
    "amount": 200,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "orders": [
    {
     "r": 0,
     "exam": "أشعة مقطعية على المخ",
     "ref": "د. شريف",
     "part": "المخ",
     "deliver": "استلام",
     "status": "تحت التقرير",
     "price": 1800,
     "daysAgo": 1
    },
    {
     "r": 1,
     "exam": "أشعة عادية على الصدر",
     "ref": "د. منى",
     "part": "الصدر",
     "deliver": "واتساب",
     "status": "اتصور",
     "price": 250,
     "daysAgo": 0
    },
    {
     "r": 2,
     "exam": "سونار على البطن",
     "ref": "",
     "part": "البطن",
     "deliver": "استلام",
     "status": "التقرير جاهز",
     "price": 500,
     "daysAgo": 1
    }
   ],
   "appts": [
    {
     "r": 3,
     "exam": "رنين على الركبة",
     "tech": "أ. هاني",
     "price": 2500,
     "time": "10:30",
     "status": "مؤكد",
     "daysAgo": 0
    }
   ],
   "exams": [
    {
     "name": "أشعة عادية",
     "unit": "جلسة",
     "price": 250
    },
    {
     "name": "سونار",
     "unit": "جلسة",
     "price": 500
    },
    {
     "name": "مقطعية",
     "unit": "جلسة",
     "price": 1800
    },
    {
     "name": "رنين",
     "unit": "جلسة",
     "price": 2500
    }
   ],
   "staff": [
    {
     "name": "د. شريف عادل",
     "phone": "01011225511",
     "role": "أشعة تشخيصية"
    },
    {
     "name": "أ. هاني",
     "phone": "01122336622",
     "role": "فني أشعة"
    }
   ],
   "contracts": [
    {
     "r": 4,
     "plan": "فحص دوري سنوي",
     "staff": 40,
     "price": 9000,
     "everyMonths": 12,
     "inDays": 8,
     "visits": 1
    }
   ]
  }
 },
 "mods": [
  {
   "k": "orders",
   "t": "flow",
   "label": "طلبات الأشعة",
   "one": "طلب",
   "home": true,
   "homeTitle": "طلبات مفتوحة",
   "statuses": [
    {
     "k": "مستلم",
     "label": "مستلم",
     "tone": "new"
    },
    {
     "k": "اتصور",
     "label": "اتصور",
     "tone": "active"
    },
    {
     "k": "تحت التقرير",
     "label": "تحت التقرير",
     "tone": "active"
    },
    {
     "k": "التقرير جاهز",
     "label": "التقرير جاهز",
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
     "k": "exam",
     "label": "نوع الأشعة"
    },
    {
     "k": "ref",
     "label": "الدكتور المحوّل"
    },
    {
     "k": "part",
     "label": "المنطقة"
    },
    {
     "k": "deliver",
     "label": "التسليم",
     "type": "select",
     "options": [
      "استلام",
      "واتساب",
      "إيميل"
     ]
    }
   ],
   "priceLabel": "قيمة الطلب",
   "wa": "أهلاً {name}، {item} في {shop}: «{status}». التقرير هيوصلك."
  },
  {
   "k": "appts",
   "t": "sched",
   "label": "المواعيد",
   "one": "ميعاد",
   "home": true,
   "homeTitle": "مواعيد النهاردة",
   "fields": [
    {
     "k": "exam",
     "label": "نوع الأشعة"
    },
    {
     "k": "tech",
     "label": "الفني"
    },
    {
     "k": "price",
     "label": "السعر",
     "type": "num"
    }
   ]
  },
  {
   "k": "exams",
   "t": "list",
   "label": "قايمة الأشعات",
   "one": "أشعة",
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
   "k": "staff",
   "t": "list",
   "label": "الفريق",
   "one": "عضو",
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
   "k": "contracts",
   "t": "recur",
   "label": "عقود الشركات",
   "one": "عقد",
   "home": true,
   "homeTitle": "عقود مستحقة",
   "soonDays": 10,
   "fields": [
    {
     "k": "plan",
     "label": "نوع الفحص",
     "type": "select",
     "options": [
      "فحص دوري سنوي",
      "فحص تعيين"
     ]
    },
    {
     "k": "staff",
     "label": "عدد الموظفين",
     "type": "num"
    }
   ],
   "priceLabel": "قيمة الفحص"
  },
  {"seed": [
    {"name": "أشعة عادية", "price": 150},
    {"name": "سونار", "price": 400},
    {"name": "أشعة مقطعية", "price": 1800},
    {"name": "رنين مغناطيسي", "price": 3200},
    {"name": "دوبلر", "price": 700}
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
  "orders",
  "appts",
  "contracts"
 ]
};
