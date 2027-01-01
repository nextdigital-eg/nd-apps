window.DOMAIN = {
  hero: '../../assets/hero/toys.jpg',
  cats: [
    { k: 'cars', label: 'عربيات', img: '../../assets/cat/toys/cars.jpg' },
    { k: 'dolls', label: 'عرايس', img: '../../assets/cat/toys/dolls.jpg' },
    { k: 'blocks', label: 'مكعبات', img: '../../assets/cat/toys/blocks.jpg' },
    { k: 'educational', label: 'ألعاب تعليمية', img: '../../assets/cat/toys/educational.jpg' },
    { k: 'ball', label: 'كور', img: '../../assets/cat/toys/ball.jpg' }
  ],

 "slug": "toys",
 "name": "ألعاب أطفال برو",
 demoName: 'ألعاب الأطفال',
 "sub": "ألعاب أطفال ومخزون وبيع من الموبايل",
 "brand": "#f43f5e",
 "brandDark": "#e11d48",
 "brandSoft": "#ffe4e6",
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
    "label": "اسم اللعبة",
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
    "k": "age",
    "label": "السن المناسب",
    "type": "text"
   },
   {
    "k": "barcode",
    "label": "الباركود",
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
    "name": "عروسة باربي",
    "price": 350,
    "cost": 220,
    "qty": 15,
    "min": 5
   },
   {
    "name": "سيارة تحكم",
    "price": 650,
    "cost": 450,
    "qty": 8,
    "min": 3
   },
   {
    "name": "مكعبات بناء 100 قطعة",
    "price": 420,
    "cost": 280,
    "qty": 12,
    "min": 4
   },
   {
    "name": "بازل 500 قطعة",
    "price": 180,
    "cost": 100,
    "qty": 20,
    "min": 6
   },
   {
    "name": "عجلة توازن",
    "price": 1200,
    "cost": 880,
    "qty": 5,
    "min": 2
   },
   {
    "name": "صلصال تعليمي",
    "price": 90,
    "cost": 45,
    "qty": 30,
    "min": 10
   },
   {
    "name": "لعبة تعليم حروف",
    "price": 220,
    "cost": 130,
    "qty": 18,
    "min": 6
   },
   {
    "name": "دبدوب كبير",
    "price": 480,
    "cost": 320,
    "qty": 7,
    "min": 3
   },
   {
    "name": "لعبة مياه صيفية",
    "price": 160,
    "cost": 90,
    "qty": 0,
    "min": 8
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
    "r": 2,
    "amount": 150,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 1,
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
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 5,
    "qty": 5,
    "pay": "cash",
    "daysAgo": 1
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
   "purchases": [
    {
     "supplier": "توريد اللعب",
     "items": "50 لعبة تعليمية + 30 عروسة",
     "total": 18000,
     "season": "العودة للمدارس",
     "status": "وصل",
     "daysAgo": 5
    }
   ],
   "returns": [
    {
     "cname": "أ. منال",
     "cphone": "01011228833",
     "item": "لعبة تعليمية",
     "reason": "هدية مكررة",
     "barcode": "TY-1102",
     "status": "اتبدل",
     "price": 350,
     "daysAgo": 1
    }
   ],
   "stocktake": [
    {
     "name": "عروسة باربي",
     "sys": 15,
     "counted": 13,
     "daysAgo": 2
    }
   ],
   "suppliers": [
    {
     "name": "توريد اللعب",
     "phone": "01000336611",
     "terms": "30 يوم"
    }
   ],
   "offers": [
    {
     "name": "2 لعبة بـ 500",
     "rule": "2 بـ 500",
     "until": "2026-12-31",
     "daysAgo": 1
    }
   ]
  }
 },
 "mods": [
  {
   "k": "purchases",
   "t": "flow",
   "label": "توريد اللعب",
   "one": "توريد",
   "customer": false,
   "home": true,
   "homeTitle": "توريد مفتوح",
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
     "k": "season",
     "label": "الموسم",
     "type": "select",
     "options": [
      "رمضان",
      "عيد",
      "العودة للمدارس",
      "عادي"
     ]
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
     "label": "اللعبة"
    },
    {
     "k": "reason",
     "label": "السبب",
     "type": "select",
     "options": [
      "عيب",
      "مش عاجبه",
      "مقاس غلط",
      "هدية مكررة"
     ]
    },
    {
     "k": "barcode",
     "label": "الباركود"
    }
   ],
   "priceLabel": "قيمة المرتجع"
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
  },
  {
   "k": "offers",
   "t": "list",
   "label": "عروض",
   "one": "عرض",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "العرض",
     "req": true
    },
    {
     "k": "rule",
     "label": "الشرط"
    },
    {
     "k": "until",
     "label": "لحد تاريخ",
     "type": "date"
    }
   ]
  }
 ],
 "tabs": [
  "purchases",
  "returns"
 ],
 "pricing": {
  "barcode": true
 }
};
