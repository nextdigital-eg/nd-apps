window.DOMAIN = {
  hero: '../../assets/hero/seeds.jpg',
  cats: [
    { k: 'seeds', label: 'بذور', img: '../../assets/cat/seeds/seeds.jpg' },
    { k: 'fert', label: 'أسمدة', img: '../../assets/cat/seeds/fert.jpg' },
    { k: 'grains', label: 'تقاوي', img: '../../assets/cat/seeds/grains.jpg' },
    { k: 'season', label: 'المواسم', img: '../../assets/cat/seeds/season.jpg' },
    { k: 'supply', label: 'توريد', img: '../../assets/cat/seeds/supply.jpg' },
  ],
 "slug": "seeds",
 "name": "بذور وأسمدة برو",
 demoName: 'بذور الخير',
 "sub": "بذور وأسمدة ومخزون من الموبايل",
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
    "label": "وحدة البيع",
    "type": "select",
    "options": [
     "كيلو",
     "نصف كيلو",
     "ربع كيلو",
     "علبة",
     "كرتونة",
     "قطعة"
    ]
   },
   {
    "k": "wholesale",
    "label": "سعر الجملة",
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
    "name": "تقاوي طماطم",
    "price": 350,
    "cost": 240,
    "qty": 30,
    "min": 10
   },
   {
    "name": "تقاوي خيار",
    "price": 280,
    "cost": 190,
    "qty": 25,
    "min": 8
   },
   {
    "name": "سماد يوريا شيكارة",
    "price": 950,
    "cost": 820,
    "qty": 12,
    "min": 4
   },
   {
    "name": "سماد مركب شيكارة",
    "price": 1100,
    "cost": 950,
    "qty": 8,
    "min": 3
   },
   {
    "name": "مبيد حشري لتر",
    "price": 420,
    "cost": 320,
    "qty": 14,
    "min": 5
   },
   {
    "name": "مبيد فطري",
    "price": 380,
    "cost": 280,
    "qty": 10,
    "min": 4
   },
   {
    "name": "خرطوم ري ٥٠ متر",
    "price": 650,
    "cost": 480,
    "qty": 6,
    "min": 3
   },
   {
    "name": "رشاش ظهر",
    "price": 550,
    "cost": 400,
    "qty": 4,
    "min": 3
   },
   {
    "name": "بذور برسيم كيلو",
    "price": 180,
    "cost": 130,
    "qty": 0,
    "min": 10
   }
  ],
  "payments": [
   {
    "r": 2,
    "amount": 800,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 3,
    "amount": 500,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 5,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 2,
    "qty": 2,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 4,
    "qty": 3,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 1,
    "qty": 4,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 5,
    "qty": 2,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "seasons": [
    {
     "name": "طماطم",
     "area": 2,
     "plant": "2026-12-20",
     "harvest": "2027-03-15"
    },
    {
     "name": "قمح",
     "area": 5,
     "plant": "2026-11-15",
     "harvest": "2027-04-20"
    },
    {
     "name": "بطاطس",
     "area": 1.5,
     "plant": "2027-01-10",
     "harvest": "2027-04-25"
    }
   ],
   "orders": [
    {
     "cname": "مزارع أبو زيد",
     "cphone": "01011228899",
     "items": "5 شكاير بذور طماطم + 10 شكاير سماد",
     "crop": "طماطم",
     "address": "طريق مصر إسكندرية — ك34",
     "status": "اتجهز",
     "price": 4200,
     "daysAgo": 1
    },
    {
     "cname": "جمعية النهضة",
     "cphone": "01122339900",
     "items": "20 شيكارة سماد",
     "crop": "قمح",
     "address": "البحيرة",
     "status": "جديد",
     "price": 8000,
     "daysAgo": 0
    }
   ],
   "purchases": [
    {
     "supplier": "شركة البذور المصرية",
     "items": "50 شيكارة بذور",
     "total": 32000,
     "status": "وصل",
     "daysAgo": 3
    }
   ],
   "waste": [
    {
     "name": "بذور خيار",
     "reason": "تلف",
     "qty": 3,
     "cost": 450,
     "daysAgo": 5
    }
   ],
   "suppliers": [
    {
     "name": "شركة البذور المصرية",
     "phone": "01000556677",
     "terms": "30 يوم"
    },
    {
     "name": "مصانع الأسمدة",
     "phone": "01111667788",
     "terms": "أسبوع"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "seasons",
   "t": "list",
   "label": "المواسم",
   "one": "موسم",
   "home": true,
   "homeTitle": "مواسم جاية",
   "hint": "محصول وميعاد زراعة وحصاد",
   "fields": [
    {
     "k": "name",
     "label": "المحصول",
     "req": true
    },
    {
     "k": "area",
     "label": "المساحة (فدان)",
     "type": "num"
    },
    {
     "k": "plant",
     "label": "ميعاد الزراعة",
     "type": "date"
    },
    {
     "k": "harvest",
     "label": "ميعاد الحصاد",
     "type": "date"
    }
   ]
  },
  {
   "k": "orders",
   "t": "flow",
   "label": "طلبات المزارعين",
   "one": "طلب",
   "home": true,
   "homeTitle": "طلبات مفتوحة",
   "cust": true,
   "statuses": [
    {
     "k": "جديد",
     "label": "جديد",
     "tone": "new"
    },
    {
     "k": "اتأكد",
     "label": "اتأكد",
     "tone": "active"
    },
    {
     "k": "اتجهز",
     "label": "اتجهز",
     "tone": "active"
    },
    {
     "k": "اتسلّم",
     "label": "اتسلّم",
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
     "k": "items",
     "label": "المطلوب"
    },
    {
     "k": "crop",
     "label": "المحصول"
    },
    {
     "k": "address",
     "label": "الأرض / المكان"
    }
   ],
   "priceLabel": "قيمة الطلب",
   "approval": true
  },
  {
   "k": "purchases",
   "t": "flow",
   "label": "توريد",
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
   "k": "waste",
   "t": "list",
   "label": "تالف",
   "one": "حركة",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "الصنف",
     "req": true
    },
    {
     "k": "reason",
     "label": "السبب",
     "type": "select",
     "options": [
      "تلف",
      "كسر",
      "انتهاء صلاحية",
      "مرتجع عميل",
      "وزن غلط",
      "فرق جرد"
     ]
    },
    {
     "k": "qty",
     "label": "الكمية",
     "type": "num"
    },
    {
     "k": "cost",
     "label": "التكلفة",
     "type": "num"
    }
   ]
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
     "label": "اسم المورد",
     "req": true
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    },
    {
     "k": "terms",
     "label": "طريقة السداد"
    }
   ]
  }
 ],
 "tabs": [
  "seasons",
  "orders"
 ],
 "pricing": {
  "units": [
   "كيلو",
   "شيكارة",
   "علبة",
   "جركن"
  ],
  "wholesale": true
 }
};
