window.DOMAIN = {
 "slug": "nuts",
 "name": "مكسرات برو",
 "demoName": "مكسرات الأمانة",
 "sub": "مكسرات وياميش بالكيلو — مخزون وطلبات من الموبايل",
 "brand": "#a16207",
 "brandDark": "#854d0e",
 "brandSoft": "#fef9c3",
 "hero": "hero.jpg",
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
  "enabled": true
 },
 "units": {
  "one": "كيلو",
  "two": "كيلو",
  "many": "كيلو"
 },
 "record": {
  "key": "items",
  "label": "الأصناف",
  "one": "صنف",
  "title": "name",
  "sub": "kind",
  "fields": [
   {
    "k": "name",
    "label": "اسم الصنف",
    "type": "text",
    "req": true
   },
   {
    "k": "kind",
    "label": "النوع",
    "type": "text"
   },
   {
    "k": "price",
    "label": "سعر الكيلو",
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
    "label": "الكمية (كيلو)",
    "type": "num"
   },
   {
    "k": "min",
    "label": "الحد الأدنى",
    "type": "num"
   },
   {
    "k": "weight",
    "label": "الوزن",
    "type": "select",
    "options": [
     "٢٥٠ جم",
     "٥٠٠ جم",
     "كيلو",
     "٢ كيلو"
    ]
   },
   {
    "k": "roast",
    "label": "التحميص",
    "type": "select",
    "options": [
     "نيء",
     "محمص سادة",
     "محمص مملح",
     "محمر بالعسل"
    ]
   },
   {
    "k": "kilo",
    "label": "سعر الكيلو",
    "type": "num",
    "money": true
   },
   {
    "k": "fresh",
    "label": "تاريخ التحميص",
    "type": "text"
   },
   {
    "k": "expiry",
    "label": "الصلاحية (شهور)",
    "type": "num"
   },
   {
    "k": "wholesale",
    "label": "سعر الجملة",
    "type": "num",
    "money": true
   }
  ]
 },
 "seed": {
  "records": [
   {
    "name": "لوز محمص",
    "kind": "لوز",
    "price": 420,
    "cost": 340,
    "qty": 18,
    "min": 5,
    "img": "i1.jpg",
    "weight": "٥٠٠ جم",
    "roast": "محمص مملح",
    "kilo": 840,
    "fresh": "يناير",
    "expiry": 6,
    "wholesale": 357
   },
   {
    "name": "فستق حلبي",
    "kind": "فستق",
    "price": 620,
    "cost": 520,
    "qty": 10,
    "min": 4,
    "img": "i2.jpg",
    "weight": "كيلو",
    "roast": "محمص سادة",
    "kilo": 780,
    "fresh": "يناير",
    "expiry": 6,
    "wholesale": 527
   },
   {
    "name": "زبيب أحمر",
    "kind": "زبيب",
    "price": 260,
    "cost": 190,
    "qty": 22,
    "min": 6,
    "img": "i3.jpg",
    "weight": "٢٥٠ جم",
    "roast": "محمر بالعسل",
    "kilo": 960,
    "fresh": "ديسمبر",
    "expiry": 4,
    "wholesale": 221
   },
   {
    "name": "كاجو",
    "kind": "كاجو",
    "price": 560,
    "cost": 460,
    "qty": 14,
    "min": 5,
    "img": "i4.jpg",
    "weight": "٥٠٠ جم",
    "roast": "نيء",
    "kilo": 700,
    "fresh": "يناير",
    "expiry": 8,
    "wholesale": 476
   },
   {
    "name": "مكسرات مشكلة",
    "kind": "مشكل",
    "price": 480,
    "cost": 390,
    "qty": 16,
    "min": 5,
    "img": "i5.jpg",
    "weight": "كيلو",
    "roast": "محمص مملح",
    "kilo": 650,
    "fresh": "يناير",
    "expiry": 6,
    "wholesale": 408
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 2,
    "daysAgo": 1
   },
   {
    "r": 2,
    "qty": 3,
    "daysAgo": 2
   },
   {
    "r": 3,
    "qty": 1,
    "daysAgo": 3
   }
  ],
  "payments": [],
  "att": [],
  "mods": {
   "orders": [
    {
     "cname": "منى رشدي",
     "cphone": "01011223344",
     "items": "لوز ١ كيلو + كاجو نص",
     "status": "اتجهز",
     "price": 700,
     "daysAgo": 0
    },
    {
     "cname": "شركة النور",
     "cphone": "01122334455",
     "items": "مكسرات مشكلة ٣ كيلو",
     "status": "جديد",
     "price": 1440,
     "daysAgo": 0
    },
    {
     "cname": "هشام فتحي",
     "cphone": "01233445566",
     "items": "فستق كيلو",
     "status": "اتسلّم",
     "price": 620,
     "daysAgo": 2
    }
   ],
   "purchases": [
    {
     "name": "توريد لوز وكاجو",
     "qty": 20,
     "cost": 340,
     "status": "وصل",
     "daysAgo": 1
    }
   ],
   "suppliers": [
    {
     "name": "ياميش رمضان",
     "phone": "01099887766"
    },
    {
     "name": "الشرق للمكسرات",
     "phone": "01155667788"
    }
   ],
   "stocktake": [
    {
     "name": "جرد يناير",
     "items": 5,
     "diff": 0,
     "daysAgo": 3
    }
   ],
   "mixes": [
    {
     "name": "خلطة الأمانة",
     "price": 480,
     "mix": "لوز · كاجو · بندق · فستق"
    },
    {
     "name": "خلطة المكسرات المشكلة",
     "price": 420,
     "mix": "فول سوداني · لوز · بندق"
    },
    {
     "name": "خلطة الهدايا",
     "price": 560,
     "mix": "كاجو · فستق · لوز مقشر"
    },
    {
     "name": "خلطة طاقة",
     "price": 390,
     "mix": "لوز · زبيب · عين جمل"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "orders",
   "t": "flow",
   "label": "طلبات",
   "short": "طلبات",
   "one": "طلب",
   "icon": "job",
   "kpi": "open",
   "kpiLabel": "طلبات مفتوحة",
   "statuses": [
    "جديد",
    "اتجهز",
    "اتسلّم"
   ],
   "chips": [
    "n",
    "b",
    "g"
   ],
   "fields": [
    {
     "k": "unitId",
     "label": "العميل",
     "type": "ref"
    },
    {
     "k": "note",
     "label": "الأصناف",
     "type": "text"
    },
    {
     "k": "weight",
     "label": "الوزن المطلوب",
     "type": "text"
    },
    {
     "k": "pack",
     "label": "نوع العبوة",
     "type": "select",
     "options": [
      "كيس",
      "برطمان",
      "علبة هدية"
     ]
    }
   ],
   "deviceLabel": "الطلب",
   "wa": "أهلاً {name}، طلب {device} حالته: {status}. القيمة {price}. — {shop}",
   "quick": [
    {
     "label": "تعبئة علبة هدية",
     "price": 60,
     "issue": "علبة هدية"
    },
    {
     "label": "تقطيع/تحميص زيادة",
     "price": 40,
     "issue": "تحميص زيادة"
    }
   ]
  },
  {
   "k": "mixes",
   "t": "part",
   "label": "الخلطات",
   "short": "خلطات",
   "one": "خلطة",
   "title": "name",
   "price": "price",
   "priceLabel": "سعر الكيلو",
   "nav": true,
   "fields": [
    {
     "k": "name",
     "label": "اسم الخلطة",
     "type": "text",
     "req": true
    },
    {
     "k": "price",
     "label": "سعر الكيلو",
     "type": "num",
     "money": true
    },
    {
     "k": "mix",
     "label": "المكونات",
     "type": "text"
    }
   ]
  },
  {
   "k": "purchases",
   "t": "flow",
   "label": "التوريد",
   "short": "توريد",
   "one": "توريد",
   "icon": "box",
   "statuses": [
    "مطلوب",
    "وصل",
    "مدفوع"
   ],
   "chips": [
    "n",
    "b",
    "g"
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
  },
  {
   "k": "stocktake",
   "t": "list",
   "label": "جرد",
   "short": "جرد",
   "one": "جرد",
   "title": "name"
  }
 ],
 "tabs": [
  "orders",
  "purchases"
 ],
 "cats": [
  {
   "k": "almond",
   "label": "لوز",
   "img": "../../assets/cat/nuts/almond.jpg"
  },
  {
   "k": "pistachio",
   "label": "فستق",
   "img": "../../assets/cat/nuts/pistachio.jpg"
  },
  {
   "k": "cashew",
   "label": "كاجو",
   "img": "../../assets/cat/nuts/cashew.jpg"
  },
  {
   "k": "peanut",
   "label": "سوداني",
   "img": "../../assets/cat/nuts/peanut.jpg"
  },
  {
   "k": "gift",
   "label": "علب هدايا",
   "img": "../../assets/cat/nuts/gift.jpg"
  }
 ]
};
