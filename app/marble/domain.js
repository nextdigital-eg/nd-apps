window.DOMAIN = {
  hero: '../../assets/hero/marble.jpg',
  cats: [
    { k: 'slabs', label: 'بلوكات', img: '../../assets/cat/marble/slabs.jpg' },
    { k: 'kitchen', label: 'مطابخ', img: '../../assets/cat/marble/kitchen.jpg' },
    { k: 'floor', label: 'أرضيات', img: '../../assets/cat/marble/floor.jpg' },
    { k: 'stairs', label: 'سلالم', img: '../../assets/cat/marble/stairs.jpg' },
    { k: 'polish', label: 'جلي وتلميع', img: '../../assets/cat/marble/polish.jpg' },
  ],
 "slug": "marble",
 "name": "رخام وجرانيت برو",
 demoName: 'رخام أسوان',
 "sub": "رخام بالمتر ومخزون وحسابات من الموبايل",
 "brand": "#475569",
 "brandDark": "#334155",
 "brandSoft": "#e2e8f0",
 "units": {
  "one": "نوع",
  "two": "نوعين",
  "many": "أنواع"
 },
 "record": {
  "key": "items",
  "label": "الأنواع",
  "one": "نوع",
  "title": "name",
  "sub": "",
  "fields": [
   {
    "k": "name",
    "label": "اسم النوع",
    "type": "text",
    "req": true
   },
   {
    "k": "price",
    "label": "سعر المتر",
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
    "label": "الأمتار المتاحة",
    "type": "num"
   },
   {
    "k": "min",
    "label": "الحد الأدنى",
    "type": "num"
   },
   {
    "k": "kind",
    "label": "النوع",
    "type": "select",
    "options": [
     "رخام",
     "جرانيت",
     "كوارتز"
    ]
   },
   {
    "k": "thickness",
    "label": "السماكة (سم)",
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
    "name": "رخام كرارة",
    "price": 850,
    "cost": 620,
    "qty": 120,
    "min": 30
   },
   {
    "name": "جرانيت أسود",
    "price": 1200,
    "cost": 900,
    "qty": 80,
    "min": 20
   },
   {
    "name": "رخام جلالة",
    "price": 750,
    "cost": 540,
    "qty": 150,
    "min": 40
   },
   {
    "name": "جرانيت فيردي",
    "price": 1450,
    "cost": 1100,
    "qty": 45,
    "min": 15
   },
   {
    "name": "رخام سلفيا",
    "price": 980,
    "cost": 720,
    "qty": 60,
    "min": 20
   },
   {
    "name": "جرانيت أحمر",
    "price": 1350,
    "cost": 1000,
    "qty": 25,
    "min": 12
   },
   {
    "name": "رخام بريشيا",
    "price": 1050,
    "cost": 780,
    "qty": 18,
    "min": 10
   },
   {
    "name": "وزرة رخام",
    "price": 180,
    "cost": 120,
    "qty": 0,
    "min": 30
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 5000,
    "daysAgo": 3,
    "note": "مقدم"
   },
   {
    "r": 2,
    "amount": 3000,
    "daysAgo": 1,
    "note": "دفعة على الحساب"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 12,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 2,
    "qty": 20,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 1,
    "qty": 8,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 4,
    "qty": 10,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 3,
    "qty": 5,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "orders": [
    {
     "cname": "م. طارق",
     "cphone": "01011226677",
     "items": "6 متر مطبخ جرانيت أسود",
     "area": 6,
     "site": "شقة سموحة",
     "edge": "مشطوف",
     "status": "في القص",
     "price": 5400,
     "daysAgo": 2
    },
    {
     "cname": "فيلا العجمي",
     "cphone": "01122337788",
     "items": "20 متر رخام أرضيات",
     "area": 20,
     "site": "فيلا العجمي",
     "edge": "مستقيم",
     "status": "اتعتمد",
     "price": 16000,
     "daysAgo": 1
    }
   ],
   "samples": [
    {
     "name": "جرانيت أسود",
     "code": "GR-11",
     "note": "مع م. طارق",
     "status": "مع العميل",
     "daysAgo": 2
    }
   ],
   "install": [
    {
     "items": "6 متر مطبخ",
     "address": "شقة سموحة",
     "team": "فريق أ",
     "time": "11:00",
     "status": "مؤكد",
     "daysAgo": 0
    }
   ],
   "purchases": [
    {
     "supplier": "محجر الجلالة",
     "items": "50 متر بلوك رخام",
     "total": 40000,
     "status": "وصل",
     "daysAgo": 7
    }
   ],
   "suppliers": [
    {
     "name": "محجر الجلالة",
     "phone": "01000332288",
     "terms": "30 يوم"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "orders",
   "t": "flow",
   "label": "أوردرات القص والتركيب",
   "one": "أوردر",
   "home": true,
   "homeTitle": "أوردرات مفتوحة",
   "cust": true,
   "hint": "المتر المربع + القص + التركيب",
   "statuses": [
    {
     "k": "معاينة",
     "label": "معاينة",
     "tone": "new"
    },
    {
     "k": "اتعتمد",
     "label": "اتعتمد",
     "tone": "active"
    },
    {
     "k": "في القص",
     "label": "في القص",
     "tone": "active"
    },
    {
     "k": "جاهز",
     "label": "جاهز",
     "tone": "active"
    },
    {
     "k": "اترّكب",
     "label": "اترّكب",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "items",
     "label": "القطع"
    },
    {
     "k": "area",
     "label": "المساحة (متر مربع)",
     "type": "num"
    },
    {
     "k": "site",
     "label": "الموقع"
    },
    {
     "k": "edge",
     "label": "التشطيب",
     "type": "select",
     "options": [
      "مستقيم",
      "مشطوف",
      "نص دائرة"
     ]
    }
   ],
   "priceLabel": "قيمة الأوردر",
   "approval": true,
   "wa": "أهلاً {name}، أوردر {item} عند {shop}: «{status}». القيمة {price}."
  },
  {
   "k": "samples",
   "t": "list",
   "label": "العينات",
   "one": "عينة",
   "customer": false,
   "hint": "العينة اللي بتخرج مع العميل لازم تترجع",
   "statuses": [
    {
     "k": "مع العميل",
     "label": "مع العميل",
     "tone": "new"
    },
    {
     "k": "رجعت",
     "label": "رجعت",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "name",
     "label": "النوع",
     "req": true
    },
    {
     "k": "code",
     "label": "الكود"
    },
    {
     "k": "note",
     "label": "ملاحظة"
    }
   ]
  },
  {
   "k": "install",
   "t": "sched",
   "label": "التركيب",
   "one": "تركيب",
   "home": true,
   "homeTitle": "تركيبات النهاردة",
   "fields": [
    {
     "k": "items",
     "label": "القطع"
    },
    {
     "k": "address",
     "label": "العنوان"
    },
    {
     "k": "team",
     "label": "الفريق"
    }
   ]
  },
  {
   "k": "purchases",
   "t": "flow",
   "label": "توريد البلوكات",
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
     "label": "المحجر/المورد"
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
   "label": "المحاجر والموردين",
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
  "orders",
  "install"
 ],
 "pricing": {
  "units": [
   "متر مربع",
   "متر طولي"
  ]
 }
};
