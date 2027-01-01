window.DOMAIN = {
  hero: '../../assets/hero/lab.jpg',
  cats: [
    { k: 'blood', label: 'تحاليل دم', img: '../../assets/cat/lab/blood.jpg' },
    { k: 'microscope', label: 'ميكروسكوب', img: '../../assets/cat/lab/microscope.jpg' },
    { k: 'chemistry', label: 'كيمياء', img: '../../assets/cat/lab/chemistry.jpg' },
    { k: 'sample', label: 'سحب عينات', img: '../../assets/cat/lab/sample.jpg' },
    { k: 'results', label: 'نتائج', img: '../../assets/cat/lab/results.jpg' },
  ],

 "slug": "lab",
 "name": "معمل تحاليل برو",
 demoName: 'معمل التحاليل',
 "sub": "مرضى وتحاليل وتحصيل من الموبايل",
 "brand": "#9d174d",
 "brandDark": "#831843",
 "brandSoft": "#fce7f3",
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
    "label": "نوع التحليل",
    "type": "text"
   },
   {
    "k": "fee",
    "label": "قيمة التحليل",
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
    "name": "منصور حمدي",
    "phone": "01011223344",
    "test": "صورة دم كاملة",
    "fee": 120
   },
   {
    "name": "أحمد شعبان",
    "phone": "01277889900",
    "test": "سكر صائم",
    "fee": 60
   },
   {
    "name": "مصطفى عمر",
    "phone": "01155667788",
    "test": "وظائف كبد",
    "fee": 250
   },
   {
    "name": "كريم طارق",
    "phone": "01555443322",
    "test": "هرمونات",
    "fee": 450
   },
   {
    "name": "عمرو جابر",
    "phone": "01099887766",
    "test": "فيتامين د",
    "fee": 380
   },
   {
    "name": "إسلام عبد الله",
    "phone": "01233445566",
    "test": "تحليل بول",
    "fee": 70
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
    "amount": 150,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 5,
    "amount": 40,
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
     "tests": "صورة دم كاملة + سكر صايم",
     "ref": "د. منى",
     "fasting": "صايم",
     "deliver": "واتساب",
     "status": "في المعمل",
     "price": 350,
     "daysAgo": 1
    },
    {
     "r": 1,
     "tests": "وظائف كبد + كوليسترول",
     "ref": "د. هشام",
     "fasting": "صايم",
     "deliver": "استلام",
     "status": "اتسحب",
     "price": 600,
     "daysAgo": 0
    },
    {
     "r": 2,
     "tests": "تحليل حمل",
     "ref": "",
     "fasting": "مش مهم",
     "deliver": "واتساب",
     "status": "النتيجة جاهزة",
     "price": 150,
     "daysAgo": 1
    }
   ],
   "homeVisits": [
    {
     "r": 3,
     "tests": "صورة دم + سكر",
     "address": "سموحة — عمارة 9",
     "nurse": "أ. نادية",
     "fasting": "صايم",
     "time": "08:00",
     "status": "مؤكد",
     "daysAgo": 0
    }
   ],
   "tests": [
    {
     "name": "صورة دم كاملة",
     "unit": "تحليل",
     "price": 120
    },
    {
     "name": "سكر صايم",
     "unit": "تحليل",
     "price": 60
    },
    {
     "name": "وظائف كبد",
     "unit": "تحليل",
     "price": 350
    },
    {
     "name": "كوليسترول",
     "unit": "تحليل",
     "price": 180
    }
   ],
   "staff": [
    {
     "name": "د. منى كامل",
     "phone": "01011220033",
     "role": "تحاليل"
    },
    {
     "name": "أ. نادية",
     "phone": "01122331144",
     "role": "سحب عينات"
    }
   ],
   "contracts": [
    {
     "r": 4,
     "plan": "فحص دوري سنوي",
     "staff": 25,
     "price": 6000,
     "everyMonths": 12,
     "inDays": 6,
     "visits": 1
    }
   ]
  }
 },
 "mods": [
  {
   "k": "orders",
   "t": "flow",
   "label": "طلبات التحاليل",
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
     "k": "اتسحب",
     "label": "اتسحب",
     "tone": "active"
    },
    {
     "k": "في المعمل",
     "label": "في المعمل",
     "tone": "active"
    },
    {
     "k": "النتيجة جاهزة",
     "label": "النتيجة جاهزة",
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
     "k": "tests",
     "label": "التحاليل المطلوبة"
    },
    {
     "k": "ref",
     "label": "الدكتور المحوّل"
    },
    {
     "k": "fasting",
     "label": "صايم؟",
     "type": "select",
     "options": [
      "صايم",
      "فاطر",
      "مش مهم"
     ]
    },
    {
     "k": "deliver",
     "label": "تسليم النتيجة",
     "type": "select",
     "options": [
      "واتساب",
      "استلام",
      "إيميل"
     ]
    }
   ],
   "priceLabel": "قيمة الطلب",
   "wa": "أهلاً {name}، نتيجة تحاليلك في {shop} «{status}». هتبعتها على واتساب لو تحب."
  },
  {
   "k": "homeVisits",
   "t": "sched",
   "label": "سحب من البيت",
   "one": "زيارة",
   "home": true,
   "homeTitle": "زيارات النهاردة",
   "fields": [
    {
     "k": "tests",
     "label": "التحاليل"
    },
    {
     "k": "address",
     "label": "العنوان"
    },
    {
     "k": "nurse",
     "label": "الممرض/ة"
    },
    {
     "k": "fasting",
     "label": "صايم؟",
     "type": "select",
     "options": [
      "صايم",
      "فاطر"
     ]
    }
   ]
  },
  {
   "k": "tests",
   "t": "list",
   "label": "قايمة التحاليل",
   "one": "تحليل",
   "customer": false,
   "hint": "اسم التحليل وسعره ووقت النتيجة",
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
   "hint": "فحص دوري لموظفي الشركات",
   "fields": [
    {
     "k": "plan",
     "label": "نوع الفحص",
     "type": "select",
     "options": [
      "فحص دوري سنوي",
      "فحص تعيين",
      "تحاليل ربع سنوية"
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
    {"name": "صورة دم كاملة", "price": 80},
    {"name": "سكر صايم", "price": 40},
    {"name": "وظائف كبد", "price": 150},
    {"name": "وظائف كلى", "price": 150},
    {"name": "تحليل بول", "price": 50}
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
  "homeVisits",
  "contracts"
 ]
};
