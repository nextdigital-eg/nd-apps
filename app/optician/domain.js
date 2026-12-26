window.DOMAIN = {
 "slug": "optician",
 "name": "نظارات برو",
 "sub": "نظارات وعدسات ومخزون من الموبايل",
 "brand": "#4338ca",
 "brandDark": "#3730a3",
 "brandSoft": "#e0e7ff",
 "units": {
  "one": "موديل",
  "two": "موديلين",
  "many": "موديلات"
 },
 "record": {
  "key": "items",
  "label": "الموديلات",
  "one": "موديل",
  "title": "name",
  "sub": "",
  "fields": [
   {
    "k": "name",
    "label": "اسم الموديل",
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
    "name": "نظارة طبية رجالي",
    "price": 850,
    "cost": 560,
    "qty": 12,
    "min": 4,
    "ago": {
     "nextService": -4
    }
   },
   {
    "name": "نظارة طبية حريمي",
    "price": 900,
    "cost": 600,
    "qty": 10,
    "min": 4,
    "ago": {
     "nextService": -25
    }
   },
   {
    "name": "نظارة شمس رجالي",
    "price": 650,
    "cost": 420,
    "qty": 8,
    "min": 3,
    "ago": {
     "nextService": -11
    }
   },
   {
    "name": "نظارة شمس حريمي",
    "price": 700,
    "cost": 450,
    "qty": 6,
    "min": 3
   },
   {
    "name": "عدسات لاصقة شهرية",
    "price": 350,
    "cost": 220,
    "qty": 20,
    "min": 6
   },
   {
    "name": "عدسات ملونة",
    "price": 450,
    "cost": 300,
    "qty": 9,
    "min": 4
   },
   {
    "name": "جراب نظارة",
    "price": 60,
    "cost": 25,
    "qty": 30,
    "min": 10
   },
   {
    "name": "عدسة بلوريك",
    "price": 250,
    "cost": 160,
    "qty": 0,
    "min": 6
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
    "r": 2,
    "amount": 250,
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
    "r": 4,
    "qty": 2,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 2,
    "qty": 1,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 1,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 6,
    "qty": 3,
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
