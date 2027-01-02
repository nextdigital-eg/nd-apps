window.DOMAIN = {
  hero: '../../assets/hero/laundry.jpg',
  cats: [
    { k: 'wash', label: 'غسيل', img: '../../assets/cat/laundry/wash.jpg' },
    { k: 'iron', label: 'كي', img: '../../assets/cat/laundry/iron.jpg' },
    { k: 'dryclean', label: 'دراي كلين', img: '../../assets/cat/laundry/dryclean.jpg' },
    { k: 'folded', label: 'ملابس مطوية', img: '../../assets/cat/laundry/folded.jpg' },
    { k: 'supplies', label: 'منظفات', img: '../../assets/cat/laundry/supplies.jpg' }
  ],

 /* كرت الغسيل: 5 أختام = غسلة مجانية (QR) */
 "loyalty": { "enabled": true, "label": "كرت الغسيل", "kind": "stamps", "target": 5, "reward": "غسلة مجانية" },
 "slug": "laundry",
 "name": "مغسلة برو",
 demoName: 'مغسلة الملابس',
 "sub": "أوردرات الغسيل والتحصيل من الموبايل",
 "brand": "#0891b2",
 "brandDark": "#0e7490",
 "brandSoft": "#cffafe",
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
    "k": "plan",
    "label": "نوع العميل",
    "type": "select",
    "options": [
     "قطاعي",
     "عقد شركة",
     "فندق"
    ]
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
 "services": [
  {
    "name": "غسيل وكوي طقم",
    "price": 180,
    "img": "../../assets/food/laundry/liquid.webp",
    "on": true
  },
  {
    "name": "غسيل بطاطين",
    "price": 260,
    "img": "../../assets/food/laundry/softener.webp",
    "on": true
  },
  {
    "name": "كوي قمصان",
    "price": 90,
    "img": "../../assets/food/laundry/iron.webp",
    "on": true
  },
  {
    "name": "تنظيف جاف",
    "price": 220,
    "img": "../../assets/food/laundry/spray.webp",
    "on": true
  },
  {
    "name": "غسيل ستائر",
    "price": 320,
    "img": "../../assets/food/laundry/hangers.webp",
    "on": true
  },
  {
    "name": "غسيل مفارش",
    "price": 200,
    "img": "../../assets/food/laundry/rack.webp",
    "on": true
  },
  {
    "name": "مسحوق غسيل ٣ كيلو",
    "price": 210,
    "img": "../../assets/food/laundry/powder.webp",
    "on": true
  },
  {
    "name": "غسيل أحذية",
    "price": 120,
    "on": true
  }
],
 "seed": {
  "services": [
  {
    "name": "غسيل وكوي طقم",
    "price": 180,
    "img": "../../assets/food/laundry/liquid.webp",
    "on": true
  },
  {
    "name": "غسيل بطاطين",
    "price": 260,
    "img": "../../assets/food/laundry/softener.webp",
    "on": true
  },
  {
    "name": "كوي قمصان",
    "price": 90,
    "img": "../../assets/food/laundry/iron.webp",
    "on": true
  },
  {
    "name": "تنظيف جاف",
    "price": 220,
    "img": "../../assets/food/laundry/spray.webp",
    "on": true
  },
  {
    "name": "غسيل ستائر",
    "price": 320,
    "img": "../../assets/food/laundry/hangers.webp",
    "on": true
  },
  {
    "name": "غسيل مفارش",
    "price": 200,
    "img": "../../assets/food/laundry/rack.webp",
    "on": true
  },
  {
    "name": "مسحوق غسيل ٣ كيلو",
    "price": 210,
    "img": "../../assets/food/laundry/powder.webp",
    "on": true
  },
  {
    "name": "غسيل أحذية",
    "price": 120,
    "on": true
  }
],
  "records": [
   {
    "name": "منار زكي",
    "phone": "01011223344",
    "service": "غسيل وكوي",
    "total": 180
   },
   {
    "name": "ملك ياسر",
    "phone": "01277889900",
    "service": "بطاطين",
    "total": 260
   },
   {
    "name": "يارا شريف",
    "phone": "01155667788",
    "service": "كوي بس",
    "total": 90
   },
   {
    "name": "سلمى صبري",
    "phone": "01555443322",
    "service": "ستائر",
    "total": 320
   },
   {
    "name": "بوسي مصطفى",
    "phone": "01099887766",
    "service": "غسيل جاف",
    "total": 210
   },
   {
    "name": "عبد الستار شريف",
    "phone": "01233445566",
    "service": "سجاد",
    "total": 450
   }
  ],
  "payments": [
   {
    "r": 1,
    "amount": 100,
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
   "waste": [
    { "r": 0, "item": "قميص أبيض", "tag": "L-102", "qty": 1, "reason": "بقعة مش بتطلع", "comp": 120, "date": "2027-01-02" },
    { "r": 1, "item": "بنطلون جينز", "tag": "L-099", "qty": 1, "reason": "لون راح", "comp": 200, "date": "2027-01-01" },
    { "r": 2, "item": "ملاية فندق", "tag": "L-104", "qty": 2, "reason": "قطعة تلفت في الغسيل", "comp": 150, "date": "2026-12-31" }
   ],
   "tickets": [
    {
     "r": 0,
     "tag": "L-102",
     "shelf": "A3",
     "pieces": 8,
     "condition": "قميص بزر ناقص + بنطلون بقعة",
     "service": "غسيل وكوي",
     "status": "اتغسل",
     "price": 260,
     "daysAgo": 2
    },
    {
     "r": 1,
     "tag": "L-103",
     "shelf": "B1",
     "pieces": 3,
     "condition": "بدلة دراي كلين",
     "service": "دراي كلين",
     "status": "مكوي",
     "price": 450,
     "daysAgo": 1
    },
    {
     "r": 2,
     "tag": "L-104",
     "shelf": "C2",
     "pieces": 20,
     "condition": "ملايات فندق",
     "service": "غسيل وكوي",
     "status": "جاهز",
     "price": 600,
     "daysAgo": 3
    }
   ],
   "moves": [
    {
     "r": 2,
     "kind": "تسليم",
     "pieces": 20,
     "address": "فندق اللؤلؤة — المنتزه",
     "driver": "عماد",
     "time": "11:00",
     "status": "مؤكد",
     "daysAgo": 0
    }
   ],
   "prices": [
    {
     "name": "قميص — غسيل وكوي",
     "unit": "قطعة",
     "price": 25
    },
    {
     "name": "بنطلون — غسيل وكوي",
     "unit": "قطعة",
     "price": 30
    },
    {
     "name": "بدلة — دراي كلين",
     "unit": "قطعة",
     "price": 150
    },
    {
     "name": "ملاية — غسيل وكوي",
     "unit": "قطعة",
     "price": 20
    }
   ],
   "staff": [
    {
     "name": "سعاد",
     "phone": "01011228855",
     "role": "كوي"
    },
    {
     "name": "عماد",
     "phone": "01122339966",
     "role": "استلام وتسليم"
    }
   ],
   "supplies": [
    {
     "name": "منظف دراي كلين",
     "supplier": "مواد النظافة",
     "qty": 2,
     "min": 3,
     "cost": 350,
     "price": 0
    },
    {
     "name": "أكياس تغليف",
     "supplier": "مواد النظافة",
     "qty": 200,
     "min": 100,
     "cost": 1,
     "price": 0
    }
   ]
  }
 },
 "mods": [
  {
   "k": "waste",
   "t": "list",
   "label": "التالف والهالك",
   "one": "بند تالف",
   "short": "تالف",
   "nav": false,
   "title": "item",
   "fields": [
    { "k": "item", "label": "القطعة", "type": "text", "req": true },
    { "k": "tag", "label": "رقم الحيازة", "type": "text" },
    { "k": "qty", "label": "العدد", "type": "num" },
    { "k": "reason", "label": "السبب", "type": "select", "options": ["بقعة مش بتطلع", "قطعة تلفت في الغسيل", "لون راح", "قطعة ضاعت", "تلف من العميل"] },
    { "k": "comp", "label": "تعويض العميل", "type": "num", "money": true },
    { "k": "date", "label": "التاريخ", "type": "date" }
   ]
  },
  {
   "k": "tickets",
   "t": "flow",
   "label": "أوردرات المغسلة",
   "one": "أوردر",
   "home": true,
   "homeTitle": "أوردرات مفتوحة",
   "hint": "رقم حيازة ورف لكل أوردر",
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
     "k": "مكوي",
     "label": "مكوي",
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
     "k": "tag",
     "label": "رقم الحيازة"
    },
    {
     "k": "shelf",
     "label": "الرف"
    },
    {
     "k": "pieces",
     "label": "عدد القطع",
     "type": "num"
    },
    {
     "k": "condition",
     "label": "ملاحظات حالة القطع"
    },
    {
     "k": "service",
     "label": "الخدمة",
     "type": "select",
     "options": [
      "غسيل وكوي",
      "دراي كلين",
      "كوي فقط"
     ]
    },
    {
     "k": "promised",
     "label": "التسليم المتوقع",
     "type": "date"
    }
   ],
   "priceLabel": "قيمة الأوردر",
   "wa": "أهلاً {name}، أوردر {item} جاهز للاستلام في {shop}. رقم الحيازة معاك."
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
     "label": "النوع",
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
     "label": "المناديب"
    }
   ]
  },
  {
   "k": "prices",
   "t": "list",
   "label": "قايمة الأسعار",
   "one": "سعر",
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
    {"name": "غسيل وكي قميص", "price": 25},
    {"name": "طقم كامل", "price": 60},
    {"name": "تنظيف بدلة", "price": 80},
    {"name": "غسيل بطانية", "price": 100},
    {"name": "كي فقط", "price": 15}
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
