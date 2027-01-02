window.DOMAIN = {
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
    "name": "مكعبات بناء",
    "img": "../../assets/food/toys/blocks.jpg",
    "price": 250,
    "cost": 140,
    "qty": 20,
    "min": 6
   },
   {
    "name": "عربية لعبة (مقاس صغير وكبير)",
    "img": "../../assets/food/toys/car.jpg",
    "price": 180,
    "cost": 95,
    "qty": 22,
    "min": 7
   },
   {
    "name": "دبدوب (٣ مقاسات)",
    "img": "../../assets/food/toys/teddy.jpg",
    "price": 220,
    "cost": 110,
    "qty": 18,
    "min": 6
   },
   {
    "name": "عرايس",
    "img": "../../assets/food/toys/doll.jpg",
    "price": 150,
    "cost": 75,
    "qty": 20,
    "min": 6
   },
   {
    "name": "بازل",
    "img": "../../assets/food/toys/puzzle.jpg",
    "price": 130,
    "cost": 60,
    "qty": 24,
    "min": 8
   },
   {
    "name": "لعبة لوحية",
    "img": "../../assets/food/toys/boardgame.jpg",
    "price": 300,
    "cost": 170,
    "qty": 14,
    "min": 5
   },
   {
    "name": "ألوان خشبية",
    "img": "../../assets/food/toys/crayons.jpg",
    "price": 90,
    "cost": 40,
    "qty": 30,
    "min": 10
   },
   {
    "name": "مسدس مياه",
    "img": "../../assets/food/toys/watergun.jpg",
    "price": 75,
    "cost": 30,
    "qty": 28,
    "min": 9
   },
   {
    "name": "طائرة ورقية",
    "img": "../../assets/food/toys/kite.jpg",
    "price": 60,
    "cost": 22,
    "qty": 30,
    "min": 10
   },
   {
    "name": "مكعبات ملونة",
    "img": "../../assets/food/toys/blocks2.jpg",
    "price": 200,
    "cost": 110,
    "qty": 20,
    "min": 6
   },
   {
    "name": "صلصال",
    "price": 35,
    "cost": 20,
    "qty": 25,
    "min": 8,
    "img": "../../assets/food/toys/clay.webp"
   },
   {
    "name": "لعبة موسيقية",
    "price": 75,
    "cost": 45,
    "qty": 15,
    "min": 5,
    "img": "../../assets/food/toys/xylophone.webp"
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
   "clients": [
    {
     "id": "cl1",
     "name": "أ. منال",
     "phone": "01011223344",
     "since": "2024-03-12"
    },
    {
     "id": "cl2",
     "name": "أ. مروة عبد العال",
     "phone": "01099887766",
     "since": "2024-07-01"
    },
    {
     "id": "cl3",
     "name": "أ. أحمد شوقي",
     "phone": "01144556677",
     "since": "2025-01-19"
    },
    {
     "id": "cl4",
     "name": "أ. نورا حجازي",
     "phone": "01277889900",
     "since": "2025-04-06"
    },
    {
     "id": "cl5",
     "name": "أ. كريم الديب",
     "phone": "01066554433",
     "since": "2025-08-23"
    },
    {
     "id": "cl6",
     "name": "أ. هبة منصور",
     "phone": "01122334455",
     "since": "2025-11-11"
    }
   ],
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
     "clientId": "cl1",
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
   {"k":"clientId","label":"العميل","type":"ref","mod":"clients"},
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
  "purchases",
  "returns"
 ],
 "pricing": {
  "barcode": true
 }
};
