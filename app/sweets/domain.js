window.DOMAIN = {
  hero: '../../assets/hero/sweets.jpg',
  cats: [
    { k: 'baklava', label: 'بقلاوة', img: '../../assets/cat/sweets/baklava.jpg' },
    { k: 'kunafa', label: 'كنافة وبسبوسة', img: '../../assets/cat/sweets/kunafa.jpg' },
    { k: 'omali', label: 'أم علي', img: '../../assets/cat/sweets/omali.jpg' },
    { k: 'halawa', label: 'حلاوة طحينية', img: '../../assets/cat/sweets/halawa.jpg' },
    { k: 'western', label: 'حلويات غربية', img: '../../assets/cat/sweets/western.jpg' },
    { k: 'maamoul', label: 'معمول', img: '../../assets/cat/sweets/maamoul.jpg' },
    { k: 'boxes', label: 'علب هدايا', img: '../../assets/cat/sweets/boxes.jpg' }
  ],

 /* كرت الحلويات: 10 أختام = علبة صغيرة هدية (QR) */
 "loyalty": { "enabled": true, "label": "كرت الحلويات", "kind": "stamps", "target": 10, "reward": "علبة صغيرة هدية" },
 "slug": "sweets",
 "name": "حلويات برو",
 demoName: 'حلويات الشرق',
 "sub": "حلويات شرقية وغربية ومخزون من الموبايل",
 "brand": "#7e22ce",
 "brandDark": "#6b21a8",
 "brandSoft": "#f3e8ff",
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
    "label": "سعر الكيلو",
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
    "label": "الكمية (كيلو)",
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
    "name": "بسبوسة",
    "price": 120,
    "cost": 75,
    "qty": 15,
    "min": 5,
    "inDays": 6
   },
   {
    "name": "كنافة نابلسية",
    "price": 180,
    "cost": 120,
    "qty": 10,
    "min": 4,
    "inDays": 4
   },
   {
    "name": "بقلاوة",
    "price": 260,
    "cost": 180,
    "qty": 8,
    "min": 3,
    "inDays": 20
   },
   {
    "name": "أم علي",
    "price": 140,
    "cost": 90,
    "qty": 6,
    "min": 3,
    "inDays": 3
   },
   {
    "name": "بلح الشام",
    "price": 110,
    "cost": 60,
    "qty": 12,
    "min": 4,
    "inDays": 5
   },
   {
    "name": "جلاش بالمكسرات",
    "price": 200,
    "cost": 130,
    "qty": 7,
    "min": 3,
    "inDays": 7
   },
   {
    "name": "بسكويت شاي",
    "price": 95,
    "cost": 55,
    "qty": 20,
    "min": 6,
    "inDays": 60
   },
   {
    "name": "كيك شوكولاتة",
    "price": 220,
    "cost": 140,
    "qty": 4,
    "min": 3,
    "inDays": 5
   },
   {
    "name": "حلاوة طحينية",
    "price": 80,
    "cost": 50,
    "qty": 0,
    "min": 5,
    "inDays": 90
   }
  ],
  "payments": [
   {
    "r": 2,
    "amount": 200,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 5,
    "amount": 150,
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
    "r": 1,
    "qty": 1,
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
    "r": 4,
    "qty": 2,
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
 "sellTab": true,
 "dailyPrice": true,
 "scale": {
  "enabled": true,
  "mode": "weight"
 }
};
