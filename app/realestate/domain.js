window.DOMAIN = {
  hero: '../../assets/hero/realestate.jpg',
  cats: [
    { k: 'apartments', label: 'شقق', img: '../../assets/cat/realestate/apartments.jpg' },
    { k: 'villas', label: 'فيلات', img: '../../assets/cat/realestate/villas.jpg' },
    { k: 'land', label: 'أراضي', img: '../../assets/cat/realestate/land.jpg' },
    { k: 'rent', label: 'إيجار', img: '../../assets/cat/realestate/rent.jpg' },
    { k: 'contracts', label: 'عقود', img: '../../assets/cat/realestate/contracts.jpg' }
  ],

 "slug": "realestate",
 "name": "عقارات برو",
 demoName: 'عقارات الإسكندرية',
 "sub": "وحدات وعملاء وعمولة من الموبايل",
 "brand": "#134e4a",
 "brandDark": "#0f3d3a",
 "brandSoft": "#ccfbf1",
 "units": {
  "one": "وحدة",
  "two": "وحدتين",
  "many": "وحدات"
 },
 "record": {
  "key": "units",
  "label": "الوحدات",
  "one": "وحدة",
  "title": "name",
  "sub": "phone",
  "fields": [
   {
    "k": "name",
    "label": "اسم الوحدة",
    "type": "text",
    "req": true
   },
   {
    "k": "phone",
    "label": "موبايل المالك",
    "type": "text"
   },
   {
    "k": "area",
    "label": "المساحة",
    "type": "text"
   },
   {
    "k": "price",
    "label": "السعر المطلوب",
    "type": "num",
    "money": true
   },
   {
    "k": "type",
    "label": "النوع",
    "type": "select",
    "options": [
     "شقة",
     "فيلا",
     "محل",
     "أرض",
     "مكتب"
    ]
   },
   {
    "k": "areaM",
    "label": "المساحة (متر)",
    "type": "num"
   },
   {
    "k": "rooms",
    "label": "عدد الغرف",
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
    "name": "شقة سموحة ١٢٠م",
    "phone": "01011223344",
    "area": "120 متر",
    "price": 2400000
   },
   {
    "name": "شقة سيدي جابر ١٥٠م",
    "phone": "01277889900",
    "area": "150 متر",
    "price": 3200000
   },
   {
    "name": "محل العجمي ٤٠م",
    "phone": "01155667788",
    "area": "40 متر",
    "price": 1800000
   },
   {
    "name": "شقة المندرة ٩٠م",
    "phone": "01555443322",
    "area": "90 متر",
    "price": 1600000
   },
   {
    "name": "فيلا كينج مريوط",
    "phone": "01099887766",
    "area": "300 متر",
    "price": 7500000
   },
   {
    "name": "مكتب سموحة ٦٠م",
    "phone": "01233445566",
    "area": "60 متر",
    "price": 2100000
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 200000,
    "daysAgo": 3,
    "note": "مقدم جدية"
   },
   {
    "r": 4,
    "amount": 500000,
    "daysAgo": 1,
    "note": "دفعة تعاقد"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "leads": [
    {
     "cname": "أ. محمد",
     "cphone": "01011223355",
     "unit": "شقة 120 متر — سموحة",
     "need": "3 غرف + بحري",
     "source": "دوبيزل",
     "agent": "أحمد",
     "budget": 2200000,
     "status": "معاينة",
     "price": 2150000,
     "daysAgo": 2
    },
    {
     "cname": "م. سارة",
     "cphone": "01122334466",
     "unit": "فيلا العجمي",
     "need": "فيلا بحديقة",
     "source": "فيسبوك",
     "agent": "هدى",
     "budget": 6000000,
     "status": "حجز",
     "price": 5800000,
     "daysAgo": 1
    }
   ],
   "visits": [
    {
     "cname": "أ. محمد",
     "cphone": "01011223355",
     "unit": "شقة 120 متر — سموحة",
     "agent": "أحمد",
     "place": "سموحة",
     "time": "17:00",
     "status": "مؤكد",
     "daysAgo": 0
    }
   ],
   "payments": [
    {
     "cname": "م. سارة",
     "cphone": "01122334466",
     "unit": "فيلا العجمي",
     "plan": "مقدم + أقساط",
     "price": 80000,
     "everyMonths": 1,
     "inDays": 5,
     "visits": 2
    }
   ],
   "offers": [
    {
     "name": "شقة ١٢٠ متر — سموحة",
     "price": 2200000,
     "min": 2100000,
     "status": "متاحة",
     "daysAgo": 10
    },
    {
     "name": "فيلا العجمي",
     "price": 6000000,
     "min": 5700000,
     "status": "محجوزة",
     "daysAgo": 20
    }
   ],
   "agents": [
    {
     "name": "نسمة مصطفى",
     "phone": "01099887700",
     "role": "مندوب بيع"
    },
    {
     "name": "وفاء فتحي",
     "phone": "01188776611",
     "role": "مندوبة بيع"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "leads",
   "t": "flow",
   "label": "العملاء والمتابعة",
   "one": "عميل",
   "home": true,
   "homeTitle": "عملاء في المسار",
   "cust": true,
   "hint": "اتصال → معاينة → حجز → تعاقد",
   "statuses": [
    {
     "k": "اتصال",
     "label": "اتصال",
     "tone": "new"
    },
    {
     "k": "معاينة",
     "label": "معاينة",
     "tone": "active"
    },
    {
     "k": "حجز",
     "label": "حجز",
     "tone": "active"
    },
    {
     "k": "تعاقد",
     "label": "تعاقد",
     "tone": "active"
    },
    {
     "k": "اتلغى",
     "label": "اتلغى",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "unit",
     "label": "الوحدة"
    },
    {
     "k": "need",
     "label": "الاحتياج"
    },
    {
     "k": "source",
     "label": "جاي من",
     "type": "select",
     "options": [
      "فيسبوك",
      "دوبيزل",
      "أول ديزل",
      "توصية",
      "لافتة"
     ]
    },
    {
     "k": "agent",
     "label": "المندوب"
    },
    {
     "k": "budget",
     "label": "الميزانية",
     "type": "num"
    }
   ],
   "priceLabel": "السعر المتفق",
   "wa": "أهلاً {name}، بخصوص {item} في {shop}: «{status}». تحت أمرك في أي وقت."
  },
  {
   "k": "visits",
   "t": "sched",
   "label": "معاينات",
   "one": "معاينة",
   "home": true,
   "homeTitle": "معاينات النهاردة",
   "fields": [
    {
     "k": "unit",
     "label": "الوحدة"
    },
    {
     "k": "agent",
     "label": "المندوب"
    },
    {
     "k": "place",
     "label": "المكان"
    }
   ]
  },
  {
   "k": "payments",
   "t": "recur",
   "label": "خطط السداد",
   "one": "قسط",
   "home": true,
   "homeTitle": "أقساط مستحقة",
   "soonDays": 10,
   "hint": "مقدم + أقساط — تذكير قبل الميعاد",
   "fields": [
    {
     "k": "unit",
     "label": "الوحدة"
    },
    {
     "k": "plan",
     "label": "الخطة",
     "type": "select",
     "options": [
      "كاش",
      "مقدم + أقساط",
      "تمويل بنكي"
     ]
    }
   ],
   "priceLabel": "قيمة القسط",
   "wa": "أهلاً {name}، قسط الوحدة مستحق {date} بمبلغ {price}. — {shop}"
  },
  {
   "k": "offers",
   "t": "list",
   "label": "الوحدات المعروضة",
   "one": "وحدة",
   "customer": false,
   "hint": "سعر البيع والحد الأدنى للتفاوض",
   "fields": [
    {
     "k": "name",
     "label": "الوحدة",
     "req": true
    },
    {
     "k": "price",
     "label": "سعر البيع",
     "type": "num"
    },
    {
     "k": "min",
     "label": "أقل سعر مقبول",
     "type": "num"
    },
    {
     "k": "status",
     "label": "الحالة",
     "type": "select",
     "options": [
      "متاحة",
      "محجوزة",
      "اتباعت"
     ]
    }
   ]
  },
  {
   "k": "agents",
   "t": "list",
   "label": "المناديب",
   "one": "مندوب",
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
     "label": "الدور"
    }
   ]
  },
  {"seed": [
    {"name": "تقييم عقار", "price": 1000},
    {"name": "معاينة وحدة", "price": 250},
    {"name": "إدارة عقار — شهر", "price": 1500},
    {"name": "تصوير احترافي", "price": 800},
    {"name": "استشارة تسويق", "price": 500}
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
  "leads",
  "visits",
  "payments"
 ]
};
