window.DOMAIN = {
 "slug": "juices",
 "name": "عصائر برو",
 demoName: 'عصائر فريش',
 "sub": "عصائر طازة ومخزون ومبيعات من الموبايل",
 "brand": "#0e7490",
 "brandDark": "#155e75",
 "brandSoft": "#cffafe",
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
    "label": "التكلفة",
    "type": "num",
    "money": true
   },
   {
    "k": "qty",
    "label": "المتاح",
    "type": "num"
   },
   {
    "k": "min",
    "label": "الحد الأدنى",
    "type": "num"
   },
   {
    "k": "size",
    "label": "الأحجام",
    "type": "text"
   },
   {
    "k": "recipeCost",
    "label": "تكلفة الكوب",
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
    "name": "عصير برتقال",
    "img": "../../assets/food/juices/orange.jpg",
    "price": 45,
    "cost": 20,
    "qty": 40,
    "min": 10
   },
   {
    "name": "عصير مانجو",
    "img": "../../assets/food/juices/mango.jpg",
    "price": 55,
    "cost": 25,
    "qty": 35,
    "min": 10
   },
   {
    "name": "عصير ليمون بالنعناع",
    "img": "../../assets/food/juices/lemon.jpg",
    "price": 40,
    "cost": 15,
    "qty": 40,
    "min": 12
   },
   {
    "name": "عصير فراولة",
    "img": "../../assets/food/juices/strawberry.jpg",
    "price": 50,
    "cost": 22,
    "qty": 30,
    "min": 10
   },
   {
    "name": "عصير قصب",
    "img": "../../assets/food/juices/sugarcane.jpg",
    "price": 30,
    "cost": 10,
    "qty": 45,
    "min": 15
   },
   {
    "name": "عصير أناناس",
    "img": "../../assets/food/juices/pineapple.jpg",
    "price": 60,
    "cost": 28,
    "qty": 25,
    "min": 8
   },
   {
    "name": "طبق فواكه مقطعة",
    "img": "../../assets/food/juices/cocktail.jpg",
    "price": 55,
    "cost": 24,
    "qty": 30,
    "min": 10
   },
   {
    "name": "عصير رمان",
    "img": "../../assets/food/juices/pomegranate.jpg",
    "price": 65,
    "cost": 30,
    "qty": 22,
    "min": 8
   },
   {
    "name": "ميلك شيك فراولة",
    "img": "../../assets/food/juices/shake.jpg",
    "price": 70,
    "cost": 32,
    "qty": 25,
    "min": 8
   },
   {
    "name": "عصير بطيخ",
    "img": "../../assets/food/juices/watermelon.jpg",
    "price": 40,
    "cost": 15,
    "qty": 30,
    "min": 10
   },
   {
    "name": "عصير تفاح",
    "img": "../../assets/food/juices/apple.jpg",
    "price": 50,
    "cost": 22,
    "qty": 28,
    "min": 10
   },
   {
    "name": "عصير جوافة",
    "img": "../../assets/food/juices/guava.jpg",
    "price": 45,
    "cost": 18,
    "qty": 30,
    "min": 10
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 200,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 4,
    "amount": 150,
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
    "r": 1,
    "qty": 4,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 3,
    "qty": 6,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 4,
    "qty": 2,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 2,
    "qty": 3,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "orders": [
    {
     "cname": "أ. رامي",
     "cphone": "01011220011",
     "items": "2 مانجو كبير",
     "size": "كبير",
     "sugar": "عادي",
     "status": "بيتجهز",
     "price": 130,
     "daysAgo": 0
    },
    {
     "cname": "أ. نور",
     "cphone": "01122330022",
     "items": "لتر برتقال",
     "size": "لتر",
     "sugar": "بدون",
     "status": "جديد",
     "price": 120,
     "daysAgo": 0
    }
   ],
   "recipes": [
    {
     "name": "عصير مانجو",
     "parts": "2 مانجو + سكر + مياه",
     "cost": 32,
     "price": 65
    },
    {
     "name": "برتقال لتر",
     "parts": "6 برتقالات",
     "cost": 30,
     "price": 60
    }
   ],
   "fruit": [
    {
     "name": "مانجو",
     "supplier": "فاكهة الشارع",
     "qty": 8,
     "min": 10,
     "cost": 55,
     "price": 0
    },
    {
     "name": "برتقال",
     "supplier": "فاكهة الشارع",
     "qty": 25,
     "min": 15,
     "cost": 12,
     "price": 0
    },
    {
     "name": "فراولة",
     "supplier": "فاكهة الشارع",
     "qty": 3,
     "min": 6,
     "cost": 45,
     "price": 0
    }
   ],
   "waste": [
    {
     "name": "فراولة",
     "reason": "تلف",
     "qty": 2,
     "cost": 90,
     "daysAgo": 1
    }
   ],
   "shifts": [
    {
     "staff": "سيف",
     "role": "عصّار",
     "time": "10:00",
     "status": "حضر",
     "daysAgo": 0
    }
   ]
  }
 },
 "mods": [
  {
   "k": "orders",
   "t": "flow",
   "label": "طلبات سريعة",
   "one": "طلب",
   "home": true,
   "homeTitle": "طلبات مفتوحة",
   "cust": true,
   "hint": "كاشير سريع — طلب ودفع في ثواني",
   "statuses": [
    {
     "k": "جديد",
     "label": "جديد",
     "tone": "new"
    },
    {
     "k": "بيتجهز",
     "label": "بيتجهز",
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
     "label": "الطلب"
    },
    {
     "k": "size",
     "label": "الحجم",
     "type": "select",
     "options": [
      "وسط",
      "كبير",
      "لتر"
     ]
    },
    {
     "k": "sugar",
     "label": "السكر",
     "type": "select",
     "options": [
      "عادي",
      "زيادة",
      "بدون"
     ]
    }
   ],
   "priceLabel": "قيمة الطلب"
  },
  {
   "k": "recipes",
   "t": "list",
   "label": "تكلفة الوصفات",
   "one": "وصفة",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "الصنف",
     "req": true
    },
    {
     "k": "parts",
     "label": "المكونات"
    },
    {
     "k": "cost",
     "label": "تكلفة المكونات",
     "type": "num"
    },
    {
     "k": "price",
     "label": "سعر البيع",
     "type": "num"
    }
   ]
  },
  {
   "k": "fruit",
   "t": "stock",
   "label": "فواكه وخامات",
   "one": "خامة",
   "unit": "كجم",
   "home": true,
   "homeTitle": "خامات ناقصة",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "الخامة",
     "req": true
    },
    {
     "k": "supplier",
     "label": "المورد"
    }
   ]
  },
  {
   "k": "waste",
   "t": "list",
   "label": "تالف",
   "one": "حركة",
   "customer": false,
   "hint": "الفاكهة بتتلف بسرعة — سجّل التالف يوميًا",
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
      "نضج زيادة",
      "كسر",
      "مرتجع"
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
   "k": "shifts",
   "t": "sched",
   "label": "ورديات الفريق",
   "one": "وردية",
   "customer": false,
   "fields": [
    {
     "k": "staff",
     "label": "الموظف"
    },
    {
     "k": "role",
     "label": "الدور",
     "type": "select",
     "options": [
      "عصّار",
      "كاشير"
     ]
    }
   ]
  }
 ],
 "tabs": [
  "orders",
  "fruit"
 ],
 "pricing": {
  "variants": true,
  "addons": true
 }
};







/* ===== fnb: الطلبات والتحضير ===== */
(function () {
  var D = window.DOMAIN;
  D.fnb = {
    enabled: true, label: 'الطلبات والتحضير', short: 'الطلبات',
    menu: 'items', tables: '', raw: 'fruit', waste: 'waste', kdsLabel: 'شاشة العصائر',
    sizes: [{ k: 'cup', label: 'كوب', d: 0 }, { k: 'jug', label: 'براد', d: 30 }],
    extras: [{ k: 'lessugar', label: 'سكر خفيف', p: 0 }, { k: 'milk', label: 'حليب', p: 7 },
             { k: 'ice', label: 'آيس كريم', p: 12 }, { k: 'mint', label: 'نعناع', p: 3 }],
    features: [
      'طلب مفتوح باسم العميل ووقت استلام — يتزود على مراحل ويتقفل بيع',
      'كوب أو براد بسعر مختلف، وإضافات بسعر في نفس السطر',
      'شاشة العصائر: تذكرة لكل طلب — جديد ← بيتحضر ← جاهز',
      'تكلفة كل عصير من فاكهته، والفاكهة تتخصم لوحدها مع كل بيع',
      'سجل هالك بسبب، بيتخصم من المخزون وبيظهر بتكلفته',
      'تقسيم الفاتورة على الأفراد وطباعة نصيب كل واحد'
    ]
  };
  var raw = (D.mods || []).filter(function (m) { return m.k === 'fruit'; })[0];
  if (raw) {
    raw.t = 'stock';
    var have = {}; (raw.fields || []).forEach(function (f) { have[f.k] = 1; });
    if (!have.qty) raw.fields.push({ k: 'qty', label: 'المتاح', type: 'num' });
    if (!have.min) raw.fields.push({ k: 'min', label: 'الحد الأدنى', type: 'num' });
    if (!have.cost) raw.fields.push({ k: 'cost', label: 'تكلفة الوحدة', type: 'num', money: true });
  }
})();
