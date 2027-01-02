window.DOMAIN = {
  hero: '../../assets/hero/plumbing.jpg',
  cats: [
    { k: 'pipes', label: 'مواسير', img: '../../assets/cat/plumbing/pipes.jpg' },
    { k: 'faucet', label: 'خلاطات', img: '../../assets/cat/plumbing/faucet.jpg' },
    { k: 'bathroom', label: 'حمامات', img: '../../assets/cat/plumbing/bathroom.jpg' },
    { k: 'tools', label: 'عدة سباكة', img: '../../assets/cat/plumbing/tools.jpg' }
  ],

 "slug": "plumbing",
 "name": "مستلزمات سباكة برو",
 demoName: 'سباكة الإسكندرية',
 "sub": "أدوات سباكة ومخزون وبيع من الموبايل",
 "brand": "#0f766e",
 "brandDark": "#115e59",
 "brandSoft": "#ccfbf1",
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
     "متر",
     "كرتونة",
     "لفة"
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
   { "img": "../../assets/cat/plumbing/pl_pipe.jpg",
    "name": "مواسير بلاستيك ٢ بوصة",
    "price": 120,
    "cost": 80,
    "qty": 40,
    "min": 12
   },
   { "img": "../../assets/cat/plumbing/pl_elbow.jpg",
    "name": "كوع ٢ بوصة",
    "price": 25,
    "cost": 12,
    "qty": 80,
    "min": 25
   },
   { "img": "../../assets/cat/plumbing/pl_valve.jpg",
    "name": "محبس مياه",
    "price": 180,
    "cost": 110,
    "qty": 25,
    "min": 8
   },
   { "img": "../../assets/cat/plumbing/pl_mixer.jpg",
    "name": "خلاط حوض",
    "price": 450,
    "cost": 320,
    "qty": 12,
    "min": 4
   },
   { "img": "../../assets/cat/plumbing/pl_siphon.jpg",
    "name": "سيفون",
    "price": 320,
    "cost": 210,
    "qty": 15,
    "min": 5
   },
   { "img": "../../assets/cat/plumbing/pl_hose.jpg",
    "name": "خرطوم دش",
    "price": 90,
    "cost": 45,
    "qty": 30,
    "min": 10
   },
   { "img": "../../assets/cat/plumbing/pl_pump.jpg",
    "name": "طلمبة مياه",
    "price": 2800,
    "cost": 2200,
    "qty": 3,
    "min": 2
   },
   { "img": "../../assets/cat/plumbing/pl_heater.jpg",
    "name": "سخان كهربائي",
    "price": 3600,
    "cost": 2900,
    "qty": 4,
    "min": 2
   },
   {
    "name": "شريط تفلون",
    "price": 15,
    "cost": 6,
    "qty": 60,
    "min": 20
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 300,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 6,
    "amount": 500,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 1,
    "qty": 10,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 3,
    "qty": 2,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 5,
    "qty": 4,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 0,
    "qty": 5,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 4,
    "qty": 2,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "orders": [
    {
     "cname": "سباك المحطة",
     "cphone": "01011225544",
     "items": "٢٠ متر مواسير PPR + ١٠ كوع",
     "site": "عمارة المنتزه",
     "discount": 10,
     "status": "اتجهز",
     "price": 3400,
     "daysAgo": 1
    }
   ],
   "returns": [
    {
     "cname": "سباك المحطة",
     "cphone": "01011225544",
     "item": "كوع ١ بوصة",
     "reason": "زيادة شغل",
     "qty": 4,
     "status": "اتبدل",
     "price": 120,
     "daysAgo": 0
    }
   ],
   "purchases": [
    {
     "supplier": "مواسير النيل",
     "items": "١٠٠ متر مواسير",
     "total": 14000,
     "status": "وصل",
     "daysAgo": 4
    }
   ],
   "stocktake": [
    {
     "name": "مواسير ١ بوصة",
     "sys": 60,
     "counted": 55,
     "daysAgo": 2
    }
   ],
   "suppliers": [
    {
     "name": "مواسير النيل",
     "phone": "01000331177",
     "terms": "أسبوع"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "orders",
   "t": "flow",
   "label": "طلبات السباكين",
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
     "label": "الأصناف"
    },
    {
     "k": "site",
     "label": "الموقع"
    },
    {
     "k": "discount",
     "label": "خصم الجملة %",
     "type": "num"
    }
   ],
   "priceLabel": "قيمة الطلب",
   "approval": true
  },
  {
   "k": "returns",
   "t": "flow",
   "label": "المرتجع",
   "one": "مرتجع",
   "home": true,
   "homeTitle": "مرتجعات مفتوحة",
   "statuses": [
    {
     "k": "مستلم",
     "label": "مستلم",
     "tone": "new"
    },
    {
     "k": "اتفحص",
     "label": "اتفحص",
     "tone": "active"
    },
    {
     "k": "اتبدل",
     "label": "اتبدل",
     "tone": "active"
    },
    {
     "k": "اترجّع فلوس",
     "label": "اترجّع فلوس",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "item",
     "label": "الصنف"
    },
    {
     "k": "reason",
     "label": "السبب",
     "type": "select",
     "options": [
      "مقاس غلط",
      "عيب",
      "زيادة شغل"
     ]
    },
    {
     "k": "qty",
     "label": "الكمية",
     "type": "num"
    }
   ],
   "priceLabel": "قيمة المرتجع"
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
   "k": "stocktake",
   "t": "list",
   "label": "جرد",
   "one": "جرد",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "الصنف",
     "req": true
    },
    {
     "k": "sys",
     "label": "في النظام",
     "type": "num"
    },
    {
     "k": "counted",
     "label": "المعدود",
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
  "returns"
 ],
 "pricing": {
  "wholesale": true
 }
};
