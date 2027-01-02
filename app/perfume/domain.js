window.DOMAIN = {
  hero: '../../assets/hero/perfume.jpg',
  cats: [
    { k: 'men', label: 'عطور رجالي', img: '../../assets/cat/perfume/men.jpg' },
    { k: 'women', label: 'عطور حريمي', img: '../../assets/cat/perfume/women.jpg' },
    { k: 'oud', label: 'بخور وعود', img: '../../assets/cat/perfume/oud.jpg' },
    { k: 'care', label: 'عناية', img: '../../assets/cat/perfume/care.jpg' },
    { k: 'gifts', label: 'علب هدايا عطور', img: '../../assets/cat/perfume/gifts.jpg' }
  ],

 "slug": "perfume",
 "name": "عطور برو",
 demoName: 'عطور الشرق',
 "sub": "عطور ومستحضرات ومخزون من الموبايل",
 "brand": "#a21caf",
 "brandDark": "#86198f",
 "brandSoft": "#fae8ff",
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
    "k": "size",
    "label": "الأحجام",
    "type": "text"
   },
   {
    "k": "brand",
    "label": "الماركة",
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
    "name": "عطر رجالي ١٠٠ مل",
    "price": 850,
    "cost": 560,
    "qty": 12,
    "min": 4
   },
   {
    "name": "عطر حريمي ١٠٠ مل",
    "price": 950,
    "cost": 640,
    "qty": 10,
    "min": 4
   },
   {
    "name": "عطر صغير ٣٠ مل",
    "price": 350,
    "cost": 210,
    "qty": 20,
    "min": 6
   },
   {
    "name": "مسك عربي",
    "price": 180,
    "cost": 95,
    "qty": 25,
    "min": 8
   },
   {
    "name": "بخور عود",
    "price": 420,
    "cost": 280,
    "qty": 8,
    "min": 4
   },
   {
    "name": "دريج مكياج",
    "price": 650,
    "cost": 430,
    "qty": 5,
    "min": 3
   },
   {
    "name": "لوشن جسم",
    "price": 220,
    "cost": 130,
    "qty": 15,
    "min": 5
   },
   {
    "name": "طقم هدايا عطور",
    "price": 1200,
    "cost": 820,
    "qty": 4,
    "min": 2
   },
   {
    "name": "معطر جو",
    "price": 95,
    "cost": 50,
    "qty": 0,
    "min": 10
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 400,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 4,
    "amount": 200,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 1,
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
    "r": 3,
    "qty": 3,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 5,
    "qty": 1,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 6,
    "qty": 2,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "batches": [
    {
     "name": "مسك الطهارة",
     "batch": "P-11",
     "exp": "2028-05-01",
     "supplier": "زيوت الشرق",
     "qty": 500,
     "min": 200,
     "cost": 1.2,
     "price": 3
    },
    {
     "name": "عود كمبودي",
     "batch": "P-19",
     "exp": "2027-11-01",
     "supplier": "زيوت الشرق",
     "qty": 120,
     "min": 150,
     "cost": 6,
     "price": 14
    }
   ],
   "orders": [
    {
     "cname": "محل عطورات النور",
     "cphone": "01011220066",
     "items": "100 عبوة مسك + 50 عود",
     "qty": 150,
     "discount": 20,
     "status": "اتجهز",
     "price": 1400,
     "daysAgo": 1
    }
   ],
   "returns": [
    {
     "item": "عود كمبودي 12 مل",
     "reason": "كسر",
     "qty": 2,
     "daysAgo": 2
    }
   ],
   "suppliers": [
    {
     "name": "زيوت الشرق",
     "phone": "01000338833",
     "terms": "كاش"
    }
   ],
   "stocktake": [
    {
     "name": "مسك الطهارة",
     "sys": 480,
     "counted": 470,
     "daysAgo": 2
    }
   ]
  }
 },
 "mods": [
  {
   "k": "batches",
   "t": "stock",
   "label": "التعبئة والخلطات",
   "one": "تشغيلة",
   "unit": "مل",
   "home": true,
   "homeTitle": "قرب ينتهي",
   "customer": false,
   "hint": "زيوت بتتعبأ في أحجام",
   "fields": [
    {
     "k": "name",
     "label": "الصنف",
     "req": true
    },
    {
     "k": "batch",
     "label": "التشغيلة"
    },
    {
     "k": "exp",
     "label": "الصلاحية",
     "type": "date"
    },
    {
     "k": "supplier",
     "label": "المورد"
    }
   ]
  },
  {
   "k": "orders",
   "t": "flow",
   "label": "طلبات الجملة",
   "one": "طلب",
   "home": true,
   "homeTitle": "طلبات جملة",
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
     "k": "qty",
     "label": "الكمية",
     "type": "num"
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
   "t": "list",
   "label": "المرتجع",
   "one": "مرتجع",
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
      "عيب",
      "مش عاجبه",
      "كسر"
     ]
    },
    {
     "k": "qty",
     "label": "الكمية",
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
  }
 ],
 "tabs": [
  "batches",
  "orders"
 ],
 "pricing": {
  "variants": true,
  "units": [
   "مل",
   "علبة"
  ]
 }
};
