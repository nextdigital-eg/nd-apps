window.DOMAIN = {
  hero: '../../assets/hero/butcher.jpg',
  cats: [
    { k: 'meat', label: 'لحوم', img: '../../assets/cat/butcher/meat.jpg' },
    { k: 'chicken', label: 'دواجن', img: '../../assets/cat/butcher/chicken.jpg' },
    { k: 'kofta', label: 'كفتة', img: '../../assets/cat/butcher/kofta.jpg' },
    { k: 'sausage', label: 'سجق', img: '../../assets/cat/butcher/sausage.jpg' },
    { k: 'lamb', label: 'ضأن', img: '../../assets/cat/butcher/lamb.jpg' }
  ],

 "slug": "butcher",
 "name": "جزارة برو",
 demoName: 'جزارة الأصالة',
 "sub": "لحوم بالكيلو ومخزون وحسابات من الموبايل",
 "brand": "#b91c1c",
 "brandDark": "#991b1b",
 "brandSoft": "#fee2e2",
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
   { "img": "../../assets/food/butcher/beef.jpg",
    "name": "لحمة بتلو",
    "price": 420,
    "cost": 360,
    "qty": 25,
    "min": 8
   },
   { "img": "../../assets/food/butcher/lamb.jpg",
    "name": "لحمة ضاني",
    "price": 480,
    "cost": 410,
    "qty": 14,
    "min": 6
   },
   { "img": "../../assets/food/butcher/minced.jpg",
    "name": "كفتة مفرومة",
    "price": 400,
    "cost": 340,
    "qty": 18,
    "min": 6
   },
   { "img": "../../assets/food/butcher/bw_chicken.jpg",
    "name": "فراخ بلدي كيلو",
    "price": 165,
    "cost": 135,
    "qty": 30,
    "min": 10
   },
   { "img": "../../assets/food/butcher/sausage.jpg",
    "name": "سجق بلدي",
    "price": 380,
    "cost": 320,
    "qty": 10,
    "min": 5
   },
   { "img": "../../assets/food/butcher/pastirma.jpg",
    "name": "بسطرمة كيلو",
    "price": 620,
    "cost": 520,
    "qty": 4,
    "min": 3
   },
   {
    "name": "كبدة",
    "price": 300,
    "cost": 240,
    "qty": 7,
    "min": 4
   },
   { "img": "../../assets/food/butcher/bw_chops.jpg",
    "name": "ريش ضاني",
    "price": 560,
    "cost": 470,
    "qty": 0,
    "min": 4
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 500,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 2,
    "amount": 200,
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
    "r": 3,
    "qty": 4,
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
    "qty": 2,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 4,
    "qty": 1,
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
