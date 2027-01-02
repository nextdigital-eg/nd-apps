window.DOMAIN = {
 "slug": "florist",
 "name": "زهور برو",
 demoName: 'ورد الجنة',
 "sub": "ورد وبوكيهات ومخزون من الموبايل",
 "brand": "#e11d48",
 "brandDark": "#be123c",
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
    "label": "وحدة البيع",
    "type": "select",
    "options": [
     "كيلو",
     "نصف كيلو",
     "ربع كيلو",
     "علبة",
     "كرتونة",
     "قطعة"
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
   {
    "name": "ورد بلدي أحمر",
    "img": "../../assets/food/florist/red-rose.jpg",
    "price": 350,
    "cost": 180,
    "qty": 15,
    "min": 5
   },
   {
    "name": "ورد أبيض",
    "img": "../../assets/food/florist/white-rose.jpg",
    "price": 380,
    "cost": 200,
    "qty": 12,
    "min": 4
   },
   {
    "name": "ورد جوري",
    "img": "../../assets/food/florist/pink-rose.jpg",
    "price": 320,
    "cost": 160,
    "qty": 15,
    "min": 5
   },
   {
    "name": "توليب",
    "img": "../../assets/food/florist/tulip.jpg",
    "price": 280,
    "cost": 140,
    "qty": 12,
    "min": 4
   },
   {
    "name": "عباد الشمس",
    "img": "../../assets/food/florist/sunflower.jpg",
    "price": 250,
    "cost": 120,
    "qty": 14,
    "min": 5
   },
   {
    "name": "أوركيد",
    "img": "../../assets/food/florist/orchid.jpg",
    "price": 550,
    "cost": 320,
    "qty": 8,
    "min": 3
   },
   {
    "name": "بوكيه مشكل",
    "img": "../../assets/food/florist/mixed-bouquet.jpg",
    "price": 400,
    "cost": 210,
    "qty": 10,
    "min": 3
   },
   {
    "name": "تنسيق زهور",
    "img": "../../assets/food/florist/arrangement.jpg",
    "price": 450,
    "cost": 240,
    "qty": 8,
    "min": 3
   },
   {
    "name": "نبتة زينة",
    "img": "../../assets/food/florist/potted.jpg",
    "price": 180,
    "cost": 90,
    "qty": 20,
    "min": 6
   },
   {
    "name": "صبّار في أصيص",
    "img": "../../assets/food/florist/cactus.jpg",
    "price": 120,
    "cost": 55,
    "qty": 25,
    "min": 8
   },
   {
    "name": "زنبق",
    "img": "../../assets/food/florist/daisies.jpg",
    "price": 300,
    "cost": 150,
    "qty": 12,
    "min": 4
   },
   {
    "name": "بوكيه عروس",
    "img": "../../assets/food/florist/bouquet-bridal.jpg",
    "price": 600,
    "cost": 350,
    "qty": 6,
    "min": 2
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
    "amount": 400,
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
    "qty": 10,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 4,
    "qty": 1,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 3,
    "qty": 8,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 7,
    "qty": 2,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "orders": [
    {
     "cname": "أ. كريم",
     "cphone": "01011227788",
     "items": "بوكيه ورد أحمر 50 وردة",
     "occasion": "عيد ميلاد",
     "address": "سموحة — عمارة 7",
     "card": "كل سنة وأنت حبيبي",
     "status": "بيتجهز",
     "price": 1500,
     "daysAgo": 0
    },
    {
     "cname": "شركة النور",
     "cphone": "01122338899",
     "items": "6 بوكيهات افتتاح",
     "occasion": "افتتاح فرع",
     "address": "سيدي بشر",
     "card": "بالتوفيق",
     "status": "جديد",
     "price": 3600,
     "daysAgo": 0
    }
   ],
   "occasions": [
    {
     "cname": "أ. كريم",
     "cphone": "01011227788",
     "occasion": "عيد ميلاد",
     "who": "مراته",
     "price": 1500,
     "everyMonths": 12,
     "inDays": 3,
     "visits": 2
    },
    {
     "cname": "م. سلمى",
     "cphone": "01233449900",
     "occasion": "ذكرى زواج",
     "who": "هي",
     "price": 900,
     "everyMonths": 12,
     "inDays": -2,
     "visits": 1
    }
   ],
   "waste": [
    {
     "name": "ورد جوري",
     "reason": "تلف",
     "qty": 30,
     "cost": 150,
     "daysAgo": 1
    }
   ],
   "deliveries": [
    {
     "items": "بوكيه ورد أحمر",
     "address": "سموحة — عمارة 7",
     "time": "20:00",
     "status": "مؤكد",
     "daysAgo": 0
    }
   ],
   "suppliers": [
    {
     "name": "مشتل النزهة",
     "phone": "01000445566",
     "terms": "كاش يومي"
    },
    {
     "name": "مشتل الأمل",
     "phone": "01111556677",
     "terms": "أسبوع"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "orders",
   "t": "flow",
   "label": "طلبات ومناسبات",
   "one": "طلب",
   "home": true,
   "homeTitle": "طلبات مستحقة",
   "cust": true,
   "statuses": [
    {
     "k": "جديد",
     "label": "جديد",
     "tone": "new"
    },
    {
     "k": "اتأكد",
     "label": "اتأكد",
     "tone": "active"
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
    {
     "k": "items",
     "label": "المطلوب"
    },
    {
     "k": "occasion",
     "label": "المناسبة"
    },
    {
     "k": "address",
     "label": "العنوان"
    },
    {
     "k": "card",
     "label": "كارت الإهداء"
    }
   ],
   "priceLabel": "قيمة الطلب",
   "approval": true,
   "wa": "أهلاً {name}، طلب {item} من {shop}: «{status}». هنوصّله {date}."
  },
  {
   "k": "occasions",
   "t": "recur",
   "label": "مناسبات العملاء",
   "one": "مناسبة",
   "home": true,
   "homeTitle": "مناسبات قريبة",
   "soonDays": 10,
   "hint": "عيد ميلاد/ذكرى — ذكّرهم قبلها",
   "fields": [
    {
     "k": "occasion",
     "label": "المناسبة",
     "type": "select",
     "options": [
      "عيد ميلاد",
      "ذكرى زواج",
      "تخرج",
      "سبوع"
     ]
    },
    {
     "k": "who",
     "label": "لمين"
    }
   ],
   "priceLabel": "آخر طلب",
   "wa": "أهلاً {name}، فاضل {date} على {item} — تحب نجهّز البوكيه زي كل سنة؟ {shop}"
  },
  {
   "k": "waste",
   "t": "list",
   "label": "تالف",
   "one": "حركة",
   "customer": false,
   "hint": "الزهور بتتلف بسرعة — سجّل التالف",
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
      "كسر",
      "انتهاء صلاحية",
      "مرتجع عميل",
      "وزن غلط",
      "فرق جرد"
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
   "k": "deliveries",
   "t": "sched",
   "label": "توصيل الطلبات",
   "one": "توصيل",
   "fields": [
    {
     "k": "items",
     "label": "الطلب"
    },
    {
     "k": "address",
     "label": "العنوان"
    }
   ]
  },
  {
   "k": "suppliers",
   "t": "list",
   "label": "المشاتل",
   "one": "مشتل",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "اسم المورد",
     "req": true
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    },
    {
     "k": "terms",
     "label": "طريقة السداد"
    }
   ]
  }
 ],
 "tabs": [
  "orders",
  "occasions"
 ],
 "pricing": {
  "units": [
   "بوكيه",
   "قطعة",
   "علبة"
  ],
  "wholesale": true
 }
};
