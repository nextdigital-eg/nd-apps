window.DOMAIN = {
  hero: '../../assets/hero/sandwiches.jpg',
  cats: [
    { k: 'shawarma', label: 'شاورما', img: '../../assets/food/sandwiches/sandwich_shawarma.jpg' },
    { k: 'burger', label: 'برجر', img: '../../assets/food/sandwiches/beef_burger.jpg' },
    { k: 'falafel', label: 'فلافل وطعمية', img: '../../assets/food/sandwiches/sandwich_falafel.jpg' },
    { k: 'fries', label: 'بطاطس', img: '../../assets/food/sandwiches/french_fries.jpg' },
    { k: 'drinks', label: 'مشروبات', img: '../../assets/food/sandwiches/mango_juice.jpg' }
  ],
  itemImages: {
    "ساندوتش فلافل": {
      "img": "../../assets/food/sandwiches/sandwich_falafel.jpg"
    },
    "ساندوتش شاورما": {
      "img": "../../assets/food/sandwiches/sandwich_shawarma.jpg"
    },
    "ساندوتش سجق": {
      "img": "../../assets/food/sandwiches/sandwich_sausage.jpg"
    },
    "برجر لحم": {
      "img": "../../assets/food/sandwiches/beef_burger.jpg"
    },
    "بطاطس مقلية": {
      "img": "../../assets/food/sandwiches/french_fries.jpg"
    },
    "عصير مانجا": {
      "img": "../../assets/food/sandwiches/mango_juice.jpg"
    },
    "مياه ٦٠٠ مل": {
      "img": "../../assets/food/sandwiches/small_water_600ml.jpg"
    },
    "سلطة صغيرة": {
      "img": "../../assets/food/sandwiches/small_salad.jpg"
    }
  },

 "slug": "sandwiches",
 "name": "ساندوتشات برو",
 demoName: 'سندوتشات الشارع',
 "sub": "ساندوتشات ووجبات سريعة ومخزون",
 "brand": "#d97706",
 "brandDark": "#b45309",
 "brandSoft": "#fef3c7",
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
    "k": "addons",
    "label": "إضافات",
    "type": "text"
   },
   {
    "k": "recipeCost",
    "label": "تكلفة الساندوتش",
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
   { "img": "../../assets/food/sandwiches/snd_falafel.jpg",
    "name": "ساندوتش فلافل",
    "price": 20,
    "cost": 9,
    "qty": 60,
    "min": 20
   },
   { "img": "../../assets/food/sandwiches/snd_shawarma.jpg",
    "name": "ساندوتش شاورما",
    "price": 75,
    "cost": 48,
    "qty": 30,
    "min": 10
   },
   { "img": "../../assets/food/sandwiches/snd_liver.jpg",
    "name": "ساندوتش كبدة",
    "price": 45,
    "cost": 25,
    "qty": 35,
    "min": 12
   },
   { "img": "../../assets/food/sandwiches/snd_sausage.jpg",
    "name": "ساندوتش سجق",
    "price": 40,
    "cost": 22,
    "qty": 40,
    "min": 12
   },
   { "img": "../../assets/food/sandwiches/snd_beef_burger.jpg",
    "name": "برجر لحم",
    "price": 90,
    "cost": 58,
    "qty": 20,
    "min": 8
   },
   { "img": "../../assets/food/sandwiches/snd_fries.jpg",
    "name": "بطاطس مقلية",
    "price": 35,
    "cost": 15,
    "qty": 45,
    "min": 15
   },
   { "img": "../../assets/food/sandwiches/snd_mango_juice.jpg",
    "name": "عصير مانجا",
    "price": 30,
    "cost": 14,
    "qty": 25,
    "min": 10
   },
   { "img": "../../assets/food/sandwiches/snd_water.jpg",
    "name": "مياه ٦٠٠ مل",
    "price": 10,
    "cost": 5,
    "qty": 80,
    "min": 24
   },
   { "img": "../../assets/food/sandwiches/snd_salad.jpg",
    "name": "سلطة صغيرة",
    "price": 25,
    "cost": 10,
    "qty": 9,
    "min": 10
   },
   {
    "name": "ساندوتش جبنة",
    "price": 35,
    "cost": 18,
    "qty": 50,
    "min": 15,
    "img": "../../assets/food/sandwiches/snd_cheese.jpg"
   },
   {
    "name": "ساندوتش تونة",
    "price": 55,
    "cost": 32,
    "qty": 35,
    "min": 12,
    "img": "../../assets/food/sandwiches/snd_tuna.jpg"
   },
   {
    "name": "ساندوتش فراخ",
    "price": 70,
    "cost": 42,
    "qty": 30,
    "min": 10,
    "img": "../../assets/food/sandwiches/snd_chicken.jpg"
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 100,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 4,
    "amount": 90,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 15,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 1,
    "qty": 6,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 4,
    "qty": 3,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 2,
    "qty": 5,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 5,
    "qty": 8,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "clients": [
    {
     "id": "cl1",
     "name": "أ. عمرو",
     "phone": "01011223344",
     "since": "2024-03-12"
    },
    {
     "id": "cl2",
     "name": "أ. سارة",
     "phone": "01099887766",
     "since": "2024-07-01"
    },
    {
     "id": "cl3",
     "name": "أ. مروة عبد العال",
     "phone": "01144556677",
     "since": "2025-01-19"
    },
    {
     "id": "cl4",
     "name": "أ. أحمد شوقي",
     "phone": "01277889900",
     "since": "2025-04-06"
    },
    {
     "id": "cl5",
     "name": "أ. نورا حجازي",
     "phone": "01066554433",
     "since": "2025-08-23"
    },
    {
     "id": "cl6",
     "name": "أ. كريم الديب",
     "phone": "01122334455",
     "since": "2025-11-11"
    }
   ],
   "orders": [
    {
     "cname": "أ. عمرو",
     "clientId": "cl1",
     "cphone": "01011223311",
     "items": "2 شاورما + بطاطس",
     "type": "دليفري",
     "address": "سموحة — شقة 3",
     "addons": "جبنة زيادة",
     "status": "بيتجهز",
     "price": 175,
     "daysAgo": 0
    },
    {
     "cname": "أ. سارة",
     "clientId": "cl2",
     "cphone": "01122334422",
     "items": "ساندوتش فلافل",
     "type": "تيك أواي",
     "addons": "بدون",
     "status": "جاهز",
     "price": 35,
     "daysAgo": 0
    }
   ],
   "delivery": [
    {
     "items": "2 شاورما + بطاطس",
     "address": "سموحة — شقة 3",
     "rider": "محمد",
     "time": "13:30",
     "status": "مؤكد",
     "daysAgo": 0
    }
   ],
   "recipes": [
    {
     "name": "شاورما",
     "parts": "خبز + فراخ + صوص + مخلل",
     "cost": 45,
     "price": 80
    },
    {
     "name": "فلافل",
     "parts": "خبز + طعمية + طحينة",
     "cost": 12,
     "price": 35
    }
   ],
   "raw": [
    {
     "name": "فراخ شاورما",
     "supplier": "دواجن البركة",
     "qty": 5,
     "min": 8,
     "cost": 110,
     "price": 0
    },
    {
     "name": "خبز صاج",
     "supplier": "مخبز النور",
     "qty": 60,
     "min": 40,
     "cost": 3,
     "price": 0
    }
   ],
   "waste": [
    {
     "name": "خبز",
     "reason": "تلف",
     "qty": 10,
     "cost": 30,
     "daysAgo": 1
    }
   ]
  }
 },
 "mods": [
  {
   "k": "orders",
   "t": "flow",
   "label": "الطلبات",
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
     "k": "بيتجهز",
     "label": "بيتجهز",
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
   {"k":"clientId","label":"العميل","type":"ref","mod":"clients"},
    {
     "k": "items",
     "label": "الطلب"
    },
    {
     "k": "type",
     "label": "النوع",
     "type": "select",
     "options": [
      "تيك أواي",
      "دليفري",
      "صالة"
     ]
    },
    {
     "k": "address",
     "label": "العنوان"
    },
    {
     "k": "addons",
     "label": "إضافات (جبنة/بطاطس)"
    }
   ],
   "priceLabel": "قيمة الطلب",
   "wa": "أهلاً {name}، طلبك من {shop} «{status}». الإجمالي {price}."
  },
  {
   "k": "delivery",
   "t": "sched",
   "label": "مواعيد الدليفري",
   "one": "دليفري",
   "home": true,
   "homeTitle": "دليفري النهاردة",
   "fields": [
    {
     "k": "items",
     "label": "الطلب"
    },
    {
     "k": "address",
     "label": "العنوان"
    },
    {
     "k": "rider",
     "label": "المناديب"
    }
   ]
  },
  {
   "k": "recipes",
   "t": "list",
   "label": "تكلفة الساندوتشات",
   "one": "ساندوتش",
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
   "k": "raw",
   "t": "stock",
   "label": "خامات",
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
      "مرتجع",
      "خطأ تحضير"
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
  }
,
  {
   "k": "clients",
   "t": "customer",
   "label": "العملاء",
   "one": "عميل",
   "title": "name",
   "customer": true,
   "home": true,
   "homeTitle": "العملاء",
   "hint": "عميل مسجل، وطلباته وسجله",
   "fields": [
    {
     "k": "name",
     "label": "الاسم",
     "type": "text",
     "req": true
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    },
    {
     "k": "since",
     "label": "عميل من",
     "type": "date"
    }
   ],
   "short": "العملاء"
  } ],
 "tabs": [
  "orders",
  "delivery",
  "raw"
 ],
 "pricing": {
  "addons": true
 }
};







/* ===== fnb: الطلبات والتحضير ===== */
(function () {
  var D = window.DOMAIN;
  D.fnb = {
    enabled: true, label: 'الطلبات والتحضير', short: 'الطلبات',
    menu: 'items', tables: '', raw: 'raw', waste: 'waste', kdsLabel: 'شاشة التحضير',
    sizes: [{ k: 'single', label: 'ساندوتش', d: 0 }, { k: 'meal', label: 'وجبة (بطاطس + مشروب)', d: 25 }],
    extras: [{ k: 'cheese', label: 'جبنة زيادة', p: 7 }, { k: 'fries', label: 'بطاطس', p: 15 },
             { k: 'drink', label: 'مشروب', p: 10 }, { k: 'spicy', label: 'حار', p: 0 }],
    features: [
      'طلب مفتوح باسم العميل ووقت استلام — يتزود على مراحل ويتقفل بيع',
      'ساندوتش أو وجبة بسعر مختلف، وإضافات بسعر في نفس السطر',
      'شاشة تحضير: تذكرة لكل طلب — جديد ← بيتحضر ← جاهز ← اتسلم',
      'تكلفة الساندوتش من خاماته، والخامات تتخصم لوحدها مع كل بيع',
      'سجل هالك بسبب، بيتخصم من المخزون وبيظهر بتكلفته',
      'تقسيم الفاتورة على الأفراد وطباعة نصيب كل واحد'
    ]
  };
  var raw = (D.mods || []).filter(function (m) { return m.k === 'raw'; })[0];
  if (raw) {
    raw.t = 'stock';
    var have = {}; (raw.fields || []).forEach(function (f) { have[f.k] = 1; });
    if (!have.qty) raw.fields.push({ k: 'qty', label: 'المتاح', type: 'num' });
    if (!have.min) raw.fields.push({ k: 'min', label: 'الحد الأدنى', type: 'num' });
    if (!have.cost) raw.fields.push({ k: 'cost', label: 'تكلفة الوحدة', type: 'num', money: true });
  }
})();
