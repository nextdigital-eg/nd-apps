window.DOMAIN = {
 "slug": "mobile",
 "name": "موبايلات برو",
 "sub": "أجهزة وإكسسوارات ومخزون من الموبايل",
 "brand": "#1e293b",
 "brandDark": "#0f172a",
 "brandSoft": "#e2e8f0",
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
    "name": "شاشة حماية زجاج",
    "price": 150,
    "cost": 60,
    "qty": 40,
    "min": 10,
    "ago": {
     "nextService": -4
    }
   },
   {
    "name": "جراب سيليكون",
    "price": 120,
    "cost": 45,
    "qty": 35,
    "min": 10,
    "ago": {
     "nextService": -25
    }
   },
   {
    "name": "شاحن سريع ٢٥ واط",
    "price": 450,
    "cost": 300,
    "qty": 18,
    "min": 6,
    "ago": {
     "nextService": -11
    }
   },
   {
    "name": "كابل تايب سي",
    "price": 90,
    "cost": 40,
    "qty": 50,
    "min": 15
   },
   {
    "name": "سماعة بلوتوث",
    "price": 850,
    "cost": 610,
    "qty": 9,
    "min": 4
   },
   {
    "name": "باور بانك ١٠٠٠٠",
    "price": 700,
    "cost": 520,
    "qty": 7,
    "min": 4
   },
   {
    "name": "هاند فري سلك",
    "price": 75,
    "cost": 32,
    "qty": 30,
    "min": 10
   },
   {
    "name": "موبايل ١٢٨ جيجا",
    "price": 12500,
    "cost": 11200,
    "qty": 2,
    "min": 2
   },
   {
    "name": "ساعة ذكية",
    "price": 1900,
    "cost": 1450,
    "qty": 3,
    "min": 3
   },
   {
    "name": "ستاند موبايل",
    "price": 60,
    "cost": 22,
    "qty": 0,
    "min": 8
   }
  ],
  "payments": [
   {
    "r": 7,
    "amount": 2000,
    "daysAgo": 3,
    "note": "دفعة على الحساب"
   },
   {
    "r": 4,
    "amount": 300,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 4,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 3,
    "qty": 3,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 2,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 7,
    "qty": 1,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 1,
    "qty": 2,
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
