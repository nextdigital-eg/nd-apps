window.DOMAIN = {
  hero: '../../assets/hero/gifts.jpg',
  cats: [
    { k: 'boxes', label: 'بوكسات هدايا', img: '../../assets/cat/gifts/boxes.jpg' },
    { k: 'teddy', label: 'دباديب', img: '../../assets/cat/gifts/teddy.jpg' },
    { k: 'chocolate', label: 'شوكولاتة', img: '../../assets/cat/gifts/chocolate.jpg' },
    { k: 'cards', label: 'كروت معايدة', img: '../../assets/cat/gifts/cards.jpg' },
    { k: 'wrap', label: 'تغليف هدايا', img: '../../assets/cat/gifts/wrap.jpg' }
  ],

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
    "name": "بوكس هدايا كبير",
    "price": 350,
    "cost": 220,
    "qty": 15,
    "min": 5
   },
   {
    "name": "بوكس هدايا صغير",
    "price": 180,
    "cost": 110,
    "qty": 22,
    "min": 8
   },
   {
    "name": "دبدوب وسط",
    "price": 220,
    "cost": 140,
    "qty": 12,
    "min": 5
   },
   {
    "name": "لعبة سيارة",
    "price": 150,
    "cost": 90,
    "qty": 18,
    "min": 6
   },
   {
    "name": "طقم أكواب",
    "price": 280,
    "cost": 180,
    "qty": 8,
    "min": 4
   },
   {
    "name": "شمع معطر",
    "price": 95,
    "cost": 55,
    "qty": 25,
    "min": 8
   },
   {
    "name": "كارت معايدة",
    "price": 25,
    "cost": 10,
    "qty": 60,
    "min": 20
   },
   {
    "name": "بالونات طقم",
    "price": 60,
    "cost": 30,
    "qty": 30,
    "min": 10
   },
   {
    "name": "لعبة تعليمية",
    "price": 320,
    "cost": 210,
    "qty": 6,
    "min": 4
   },
   {
    "name": "بوكيه ورد صناعي",
    "price": 260,
    "cost": 150,
    "qty": 0,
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
