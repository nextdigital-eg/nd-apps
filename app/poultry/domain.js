window.DOMAIN = {
  hero: '../../assets/hero/poultry.jpg',
  cats: [
    { k: 'chicks', label: 'كتاكيت', img: '../../assets/cat/poultry/chicks.jpg' },
    { k: 'hens', label: 'فراخ', img: '../../assets/cat/poultry/hens.jpg' },
    { k: 'farm', label: 'المزرعة', img: '../../assets/cat/poultry/farm.jpg' },
    { k: 'feed', label: 'أعلاف', img: '../../assets/cat/poultry/feed.jpg' },
    { k: 'eggs', label: 'بيض', img: '../../assets/cat/poultry/eggs.jpg' },
  ],
 "slug": "poultry",
 "name": "مزرعة فراخ برو",
 demoName: 'دواجن الفلاح',
 "sub": "فراخ وبيض ومخزون وحسابات من الموبايل",
 "brand": "#166534",
 "brandDark": "#14532d",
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
    "label": "التكلفة",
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
   { "img": "../../assets/cat/poultry/py_chicken.jpg",
    "name": "فراخ بيضاء كيلو",
    "price": 95,
    "cost": 74,
    "qty": 60,
    "min": 20
   },
   { "img": "../../assets/cat/poultry/py_baladi.jpg",
    "name": "فراخ بلدي كيلو",
    "price": 165,
    "cost": 135,
    "qty": 25,
    "min": 8
   },
   { "img": "../../assets/cat/poultry/py_eggred.jpg",
    "name": "بيض أحمر طبق",
    "price": 165,
    "cost": 145,
    "qty": 30,
    "min": 10
   },
   { "img": "../../assets/cat/poultry/py_eggwhite.jpg",
    "name": "بيض أبيض طبق",
    "price": 155,
    "cost": 138,
    "qty": 28,
    "min": 10
   },
   { "img": "../../assets/cat/poultry/py_chicks.jpg",
    "name": "كتاكيت عمر يوم",
    "price": 22,
    "cost": 17,
    "qty": 200,
    "min": 50
   },
   { "img": "../../assets/cat/poultry/py_feed.jpg",
    "name": "علف نامي شيكارة",
    "price": 850,
    "cost": 760,
    "qty": 12,
    "min": 4
   },
   {
    "name": "علف بادي شيكارة",
    "price": 880,
    "cost": 790,
    "qty": 9,
    "min": 4
   },
   { "img": "../../assets/cat/poultry/py_frozen.jpg",
    "name": "فراخ مجمدة كرتونة",
    "price": 1450,
    "cost": 1280,
    "qty": 15,
    "min": 3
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
    "r": 5,
    "amount": 400,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 10,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 2,
    "qty": 4,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 4,
    "qty": 50,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 1,
    "qty": 5,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 3,
    "qty": 6,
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
