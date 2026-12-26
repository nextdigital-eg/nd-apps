window.DOMAIN = {
 "slug": "electronics",
 "name": "أجهزة كهربائية برو",
 "sub": "أجهزة منزلية ومخزون وبيع من الموبايل",
 "brand": "#1e40af",
 "brandDark": "#1e3a8a",
 "brandSoft": "#dbeafe",
 "units": {
  "one": "جهاز",
  "two": "جهازين",
  "many": "أجهزة"
 },
 "record": {
  "key": "items",
  "label": "الأجهزة",
  "one": "جهاز",
  "title": "name",
  "sub": "",
  "fields": [
   {
    "k": "name",
    "label": "اسم الجهاز",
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
    "k": "nextService",
    "label": "تذكير الصيانة الجاية",
    "type": "date"
   },
   {
    "k": "min",
    "label": "الحد الأدنى",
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
    "name": "غسالة أتوماتيك ٧ كيلو",
    "price": 12500,
    "cost": 10800,
    "qty": 3,
    "min": 2,
    "ago": {
     "nextService": -4
    }
   },
   {
    "name": "تلاجة ١٤ قدم",
    "price": 18500,
    "cost": 16000,
    "qty": 2,
    "min": 2,
    "ago": {
     "nextService": -25
    }
   },
   {
    "name": "بوتاجاز ٥ شعلة",
    "price": 9800,
    "cost": 8300,
    "qty": 4,
    "min": 2,
    "ago": {
     "nextService": -11
    }
   },
   {
    "name": "مكيف ١.٥ حصان",
    "price": 22000,
    "cost": 19500,
    "qty": 2,
    "min": 2
   },
   {
    "name": "ميكروويف",
    "price": 4200,
    "cost": 3400,
    "qty": 6,
    "min": 3
   },
   {
    "name": "خلاط كهربائي",
    "price": 1400,
    "cost": 1000,
    "qty": 9,
    "min": 4
   },
   {
    "name": "مروحة ستاند",
    "price": 1200,
    "cost": 850,
    "qty": 12,
    "min": 4
   },
   {
    "name": "سخان مياه",
    "price": 3600,
    "cost": 2900,
    "qty": 5,
    "min": 3
   },
   {
    "name": "مكواة بخار",
    "price": 900,
    "cost": 620,
    "qty": 0,
    "min": 5
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 3000,
    "daysAgo": 3,
    "note": "مقدم"
   },
   {
    "r": 2,
    "amount": 2000,
    "daysAgo": 1,
    "note": "دفعة على الحساب"
   }
  ],
  "sales": [
   {
    "r": 4,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 5,
    "qty": 2,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 6,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 0,
    "qty": 1,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 7,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": []
 },
 "ext": {
  "maintenance": {
   "mod": "items",
   "field": "nextService",
   "label": "صيانة مستحقة"
  }
 }
};
