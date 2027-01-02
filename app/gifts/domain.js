window.DOMAIN = {
 "slug": "gifts",
 "name": "هدايا برو",
 demoName: 'هدايا المناسبات',
 "sub": "هدايا وألعاب ومخزون من الموبايل",
 "brand": "#c026d3",
 "brandDark": "#a21caf",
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
    "k": "occasion",
    "label": "المناسبة",
    "type": "select",
    "options": [
     "عيد ميلاد",
     "زفاف",
     "سبوع",
     "تخرج",
     "عيد"
    ]
   },
   {
    "k": "wrap",
    "label": "التغليف",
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
    "name": "علبة هدايا",
    "img": "../../assets/food/gifts/box.jpg",
    "price": 180,
    "cost": 90,
    "qty": 20,
    "min": 6
   },
   {
    "name": "شمعة معطرة",
    "img": "../../assets/food/gifts/candle.jpg",
    "price": 220,
    "cost": 110,
    "qty": 18,
    "min": 6
   },
   {
    "name": "مج سيراميك",
    "img": "../../assets/food/gifts/mug.jpg",
    "price": 150,
    "cost": 70,
    "qty": 24,
    "min": 8
   },
   {
    "name": "بالونات",
    "img": "../../assets/food/gifts/balloons.jpg",
    "price": 90,
    "cost": 35,
    "qty": 30,
    "min": 10
   },
   {
    "name": "دبدوب",
    "img": "../../assets/food/gifts/teddy.jpg",
    "price": 350,
    "cost": 180,
    "qty": 10,
    "min": 3
   },
   {
    "name": "كارت معايدة",
    "img": "../../assets/food/gifts/card.jpg",
    "price": 40,
    "cost": 15,
    "qty": 40,
    "min": 12
   },
   {
    "name": "إطار صور",
    "img": "../../assets/food/gifts/frame.jpg",
    "price": 200,
    "cost": 90,
    "qty": 16,
    "min": 5
   },
   {
    "name": "سلسلة مفاتيح",
    "img": "../../assets/food/gifts/keychain.jpg",
    "price": 75,
    "cost": 30,
    "qty": 35,
    "min": 10
   },
   {
    "name": "محفظة جلد",
    "img": "../../assets/food/gifts/wallet.jpg",
    "price": 420,
    "cost": 240,
    "qty": 12,
    "min": 4
   },
   {
    "name": "دفتر ملاحظات",
    "img": "../../assets/food/gifts/notebook.jpg",
    "price": 110,
    "cost": 50,
    "qty": 28,
    "min": 8
   },
   {
    "name": "مزهرية صغيرة",
    "img": "../../assets/food/gifts/vase.jpg",
    "price": 160,
    "cost": 80,
    "qty": 18,
    "min": 6
   },
   {
    "name": "علبة شوكولاتة",
    "img": "../../assets/food/gifts/chocolate.jpg",
    "price": 260,
    "cost": 140,
    "qty": 14,
    "min": 5
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 150,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 4,
    "amount": 100,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 2,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 2,
    "qty": 1,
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
    "r": 1,
    "qty": 2,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 5,
    "qty": 4,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "orders": [
    {
     "cname": "أ. دينا",
     "cphone": "01011227744",
     "items": "بوكس هدايا + شمعة معطرة",
     "occasion": "عيد ميلاد",
     "wrap": "تغليف فاخر",
     "card": "كل سنة وأنت طيب",
     "status": "اتغلف",
     "price": 650,
     "daysAgo": 1
    }
   ],
   "delivery": [
    {
     "items": "بوكس هدايا",
     "address": "سموحة — عمارة 3",
     "rider": "محمد",
     "time": "17:00",
     "status": "مؤكد",
     "daysAgo": 0
    }
   ],
   "extras": [
    {
     "name": "تغليف فاخر",
     "price": 50
    },
    {
     "name": "كارت مطبوع",
     "price": 15
    },
    {
     "name": "بالون",
     "price": 25
    }
   ],
   "occasions": [
    {
     "cname": "أ. دينا",
     "cphone": "01011227744",
     "occasion": "عيد ميلاد",
     "who": "والدتها",
     "price": 650,
     "everyMonths": 12,
     "inDays": 6,
     "visits": 1
    }
   ],
   "purchases": [
    {
     "supplier": "توريد الهدايا",
     "items": "100 بوكس + شمع",
     "total": 12000,
     "status": "وصل",
     "daysAgo": 8
    }
   ]
  }
 },
 "mods": [
  {
   "k": "orders",
   "t": "flow",
   "label": "طلبات الهدايا",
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
     "k": "اتغلف",
     "label": "اتغلف",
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
     "k": "items",
     "label": "الهدية"
    },
    {
     "k": "occasion",
     "label": "المناسبة"
    },
    {
     "k": "wrap",
     "label": "التغليف"
    },
    {
     "k": "card",
     "label": "كارت الإهداء"
    }
   ],
   "priceLabel": "قيمة الطلب",
   "approval": true,
   "wa": "أهلاً {name}، هديتك من {shop} «{status}». جاهزة للاستلام."
  },
  {
   "k": "delivery",
   "t": "sched",
   "label": "توصيل الهدايا",
   "one": "توصيل",
   "home": true,
   "homeTitle": "توصيل النهاردة",
   "fields": [
    {
     "k": "items",
     "label": "الهدية"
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
   "k": "extras",
   "t": "list",
   "label": "الإضافات والتغليف",
   "one": "إضافة",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "الإضافة",
     "req": true
    },
    {
     "k": "price",
     "label": "السعر",
     "type": "num"
    }
   ]
  },
  {
   "k": "occasions",
   "t": "recur",
   "label": "مناسبات العملاء",
   "one": "مناسبة",
   "home": true,
   "homeTitle": "مناسبات قريبة",
   "soonDays": 10,
   "fields": [
    {
     "k": "occasion",
     "label": "المناسبة",
     "type": "select",
     "options": [
      "عيد ميلاد",
      "ذكرى زواج",
      "سبوع"
     ]
    },
    {
     "k": "who",
     "label": "لمين"
    }
   ],
   "priceLabel": "آخر طلب"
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
  }
 ],
 "tabs": [
  "orders",
  "delivery",
  "occasions"
 ]
};
