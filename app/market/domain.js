window.DOMAIN = {
 "slug": "market",
 "name": "ماركت برو",
 demoName: 'سوبرماركت البركة',
 "sub": "بقالة ومخزون وبيع من الموبايل",
 "brand": "#15803d",
 "brandDark": "#166534",
 "brandSoft": "#dcfce7",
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
    "k": "exp",
    "label": "تاريخ الانتهاء",
    "type": "date"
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
  "min": "min",
  "exp": "exp"
 },
 "seed": {
  "records": [
   {
    "name": "أرز مصري كيلو",
    "price": 34,
    "cost": 27,
    "qty": 60,
    "min": 15,
    "inDays": 300
   },
   {
    "name": "سكر كيلو",
    "price": 38,
    "cost": 33,
    "qty": 45,
    "min": 12,
    "inDays": 300
   },
   {
    "name": "زيت عافية لتر",
    "price": 98,
    "cost": 84,
    "qty": 24,
    "min": 8,
    "inDays": 200
   },
   {
    "name": "مكرونة 400 جم",
    "price": 18,
    "cost": 13,
    "qty": 80,
    "min": 20,
    "inDays": 240
   },
   {
    "name": "شاي العروسة 250 جم",
    "price": 78,
    "cost": 66,
    "qty": 16,
    "min": 6,
    "inDays": 400
   },
   {
    "name": "لبن جهينة لتر",
    "price": 44,
    "cost": 37,
    "qty": 12,
    "min": 10,
    "inDays": 9
   },
   {
    "name": "بيض طبق 30",
    "price": 170,
    "cost": 152,
    "qty": 8,
    "min": 5,
    "inDays": 20
   },
   {
    "name": "جبنة رومي 250 جم",
    "price": 125,
    "cost": 98,
    "qty": 5,
    "min": 6,
    "inDays": 60
   },
   {
    "name": "صابون سائل 1 لتر",
    "price": 55,
    "cost": 42,
    "qty": 14,
    "min": 4,
    "inDays": 500
   },
   {
    "name": "مياه 1.5 لتر",
    "price": 8,
    "cost": 5,
    "qty": 0,
    "min": 24,
    "inDays": 365
   }
  ],
  "payments": [
   {
    "r": 6,
    "amount": 170,
    "daysAgo": 3,
    "note": "دفعة على الحساب"
   },
   {
    "r": 7,
    "amount": 60,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 6,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 2,
    "qty": 3,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 3,
    "qty": 10,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 6,
    "qty": 2,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 5,
    "qty": 4,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 1,
    "qty": 5,
    "pay": "cash",
    "daysAgo": 4
   }
  ],
  "att": []
 },
 "sellTab": true,
 "dailyPrice": true,
 "scale": {
  "enabled": true,
  "mode": "weight"
 }
};
