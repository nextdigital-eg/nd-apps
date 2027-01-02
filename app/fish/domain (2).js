window.DOMAIN = {
  hero: '../../assets/hero/fish.jpg',
  cats: [
    { k: 'fresh', label: 'سمك طازج', img: '../../assets/food/fish/tilapia.jpg' },
    { k: 'shrimp', label: 'جمبري', img: '../../assets/food/fish/medium_shrimp.jpg' },
    { k: 'crab', label: 'كابوريا', img: '../../assets/cat/fish/crab.jpg' },
    { k: 'shellfish', label: 'محار', img: '../../assets/cat/fish/shellfish.jpg' },
    { k: 'frozen', label: 'سمك مجمد', img: '../../assets/cat/fish/frozen.jpg' }
  ],
  itemImages: {
    "بلطي": {
      "img": "../../assets/food/fish/tilapia.jpg"
    },
    "قاروص": {
      "img": "../../assets/food/fish/sea_bass.jpg"
    },
    "جمبري وسط": {
      "img": "../../assets/food/fish/medium_shrimp.jpg"
    },
    "سبيط": {
      "img": "../../assets/food/fish/squid.jpg"
    },
    "كاليماري": {
      "img": "../../assets/food/fish/calamari.jpg"
    },
    "سردين": {
      "img": "../../assets/food/fish/sardines.jpg"
    },
    "ماكريل": {
      "img": "../../assets/food/fish/mackerel.jpg"
    }
  },

 "slug": "fish",
 "name": "أسماك برو",
 demoName: 'أسماك البحر الأحمر',
 "sub": "أسماك طازة بالكيلو ومخزون من الموبايل",
 "brand": "#0284c7",
 "brandDark": "#075985",
 "brandSoft": "#e0f2fe",
 "units": {
  "one": "نوع",
  "two": "نوعين",
  "many": "أنواع"
 },
 "record": {
  "key": "items",
  "label": "الأنواع",
  "one": "نوع",
  "title": "name",
  "sub": "",
  "fields": [
   {
    "k": "name",
    "label": "اسم النوع",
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
   { "img": "../../assets/food/fish/tilapia.jpg",
    "name": "بلطي",
    "price": 85,
    "cost": 65,
    "qty": 40,
    "min": 10
   },
   { "img": "../../assets/food/fish/mullet.jpg",
    "name": "بوري",
    "price": 140,
    "cost": 110,
    "qty": 25,
    "min": 8
   },
   { "img": "../../assets/food/fish/seabass.jpg",
    "name": "قاروص",
    "price": 190,
    "cost": 150,
    "qty": 15,
    "min": 6
   },
   { "img": "../../assets/food/fish/shrimp.jpg",
    "name": "جمبري وسط",
    "price": 380,
    "cost": 310,
    "qty": 10,
    "min": 4
   },
   { "img": "../../assets/food/fish/cuttlefish.jpg",
    "name": "سبيط",
    "price": 260,
    "cost": 200,
    "qty": 8,
    "min": 4
   },
   { "img": "../../assets/food/fish/calamari.jpg",
    "name": "كاليماري",
    "price": 220,
    "cost": 170,
    "qty": 6,
    "min": 3
   },
   { "img": "../../assets/food/fish/sardine.jpg",
    "name": "سردين",
    "price": 90,
    "cost": 65,
    "qty": 20,
    "min": 8
   },
   { "img": "../../assets/food/fish/mackerel.jpg",
    "name": "ماكريل",
    "price": 120,
    "cost": 90,
    "qty": 12,
    "min": 6
   },
   {
    "name": "سمك كامل طازج",
    "price": 130,
    "cost": 100,
    "qty": 20,
    "min": 6,
    "img": "../../assets/food/fish/whole_fish.jpg"
   },
   {
    "name": "سمك صغير طازج",
    "price": 95,
    "cost": 70,
    "qty": 25,
    "min": 8,
    "img": "../../assets/food/fish/small_fish.jpg"
   },
   { "img": "../../assets/food/fish/smoked_herring.jpg",
    "name": "رنجة",
    "price": 160,
    "cost": 120,
    "qty": 15,
    "min": 5
   },
   { "img": "../../assets/food/fish/salted_fish.jpg",
    "name": "فسيخ",
    "price": 220,
    "cost": 170,
    "qty": 10,
    "min": 4
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 200,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 3,
    "amount": 150,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 5,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 1,
    "qty": 3,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 3,
    "qty": 1,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 2,
    "qty": 2,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 6,
    "qty": 4,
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
