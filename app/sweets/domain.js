window.DOMAIN = {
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
    "k": "unit",
    "label": "الوحدة",
    "type": "select",
    "options": ["كيلو", "نص كيلو", "قطعة"]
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
    "name": "كنافة بالكريمة",
    "price": 320,
    "cost": 260,
    "qty": 12,
    "min": 4,
    "inDays": 3,
    "unit": "كيلو",
    "img": "../../assets/food/sweets/kunafa.webp"
   },
   {
    "name": "بسبوسة سادة",
    "price": 180,
    "cost": 130,
    "qty": 15,
    "min": 5,
    "inDays": 4,
    "unit": "كيلو",
    "img": "../../assets/food/sweets/basbousa.webp"
   },
   {
    "name": "بسبوسة بالقشطة",
    "price": 260,
    "cost": 190,
    "qty": 10,
    "min": 3,
    "inDays": 3,
    "unit": "كيلو",
    "img": "../../assets/food/sweets/basbousa2.webp"
   },
   {
    "name": "بقلاوة مشكلة",
    "price": 420,
    "cost": 320,
    "qty": 8,
    "min": 3,
    "inDays": 10,
    "unit": "كيلو",
    "img": "../../assets/food/sweets/baklava.webp"
   },
   {
    "name": "بلح الشام",
    "price": 240,
    "cost": 170,
    "qty": 10,
    "min": 4,
    "inDays": 4,
    "unit": "كيلو",
    "img": "../../assets/food/sweets/balah.webp"
   },
   {
    "name": "غريبة",
    "price": 280,
    "cost": 200,
    "qty": 12,
    "min": 4,
    "inDays": 14,
    "unit": "كيلو",
    "img": "../../assets/food/sweets/ghorayeba.webp"
   },
   {
    "name": "بيتي فور",
    "price": 360,
    "cost": 260,
    "qty": 9,
    "min": 3,
    "inDays": 14,
    "unit": "كيلو",
    "img": "../../assets/food/sweets/petitfour.webp"
   },
   {
    "name": "حلاوة طحينية",
    "price": 200,
    "cost": 150,
    "qty": 14,
    "min": 5,
    "inDays": 30,
    "unit": "كيلو",
    "img": "../../assets/food/sweets/halawa.webp"
   },
   {
    "name": "مشكل حلويات صغيرة",
    "price": 380,
    "cost": 290,
    "qty": 7,
    "min": 3,
    "inDays": 5,
    "unit": "كيلو",
    "img": "../../assets/food/sweets/mini.webp"
   },
   {
    "name": "قطايف",
    "price": 220,
    "cost": 160,
    "qty": 11,
    "min": 4,
    "inDays": 3,
    "unit": "كيلو",
    "img": "../../assets/food/sweets/qatayef.webp"
   },
   {
    "name": "تورتة سلايس",
    "price": 65,
    "cost": 42,
    "qty": 24,
    "min": 8,
    "inDays": 3,
    "unit": "قطعة",
    "img": "../../assets/food/sweets/turta.webp"
   },
   {
    "name": "كحك عيد",
    "price": 300,
    "cost": 220,
    "qty": 9,
    "min": 3,
    "inDays": 14,
    "unit": "كيلو",
    "img": "../../assets/food/sweets/kahk.webp"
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
