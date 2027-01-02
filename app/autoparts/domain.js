window.DOMAIN = {
  hero: '../../assets/hero/autoparts.jpg',
  cats: [
    { k: 'engine', label: 'محرك', img: '../../assets/cat/autoparts/engine.jpg' },
    { k: 'brakes', label: 'فرامل', img: '../../assets/cat/autoparts/brakes.jpg' },
    { k: 'electric', label: 'كهرباء', img: '../../assets/cat/autoparts/electric.jpg' },
    { k: 'workshop', label: 'ورشة', img: '../../assets/cat/autoparts/workshop.jpg' },
    { k: 'parts', label: 'قطع صغيرة', img: '../../assets/cat/autoparts/parts.jpg' },
  ],
 "slug": "autoparts",
 "name": "قطع غيار برو",
 "demoName": "قطع غيار الأمانة",
 "sub": "قطع غيار ومخزون وطلبات ورش من الموبايل",
 "brand": "#0f766e",
 "brandDark": "#115e59",
 "brandSoft": "#ccfbf1",
 "hero": "hero.jpg",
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
  "enabled": true
 },
 "units": {
  "one": "قطعة",
  "two": "قطعتين",
  "many": "قطع"
 },
 "record": {
  "key": "items",
  "label": "قطع الغيار",
  "one": "قطعة",
  "title": "name",
  "sub": "car",
  "fields": [
   {
    "k": "name",
    "label": "اسم القطعة",
    "type": "text",
    "req": true
   },
   {
    "k": "car",
    "label": "الموديل",
    "type": "text"
   },
   {
    "k": "oem",
    "label": "الكود",
    "type": "text"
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
   }
  ]
 },
 "seed": {
  "records": [
   {
    "name": "فلتر زيت كورولا",
    "car": "تويوتا كورولا 2014-2019",
    "oem": "90915-YZZE1",
    "price": 180,
    "cost": 120,
    "qty": 40,
    "min": 10,
    "img": "i1.jpg"
   },
   {
    "name": "تيل فرامل أمامي",
    "car": "هيونداي إلنترا",
    "oem": "58101-2DA00",
    "price": 650,
    "cost": 480,
    "qty": 14,
    "min": 6,
    "img": "i2.jpg"
   },
   {
    "name": "بوجيهات (طقم)",
    "car": "متعدد",
    "oem": "قياسي",
    "price": 420,
    "cost": 300,
    "qty": 22,
    "min": 8,
    "img": "i3.jpg"
   },
   {
    "name": "بطارية 70 أمبير",
    "car": "متعدد",
    "oem": "70AH",
    "price": 2600,
    "cost": 2150,
    "qty": 7,
    "min": 4,
    "img": "i4.jpg"
   },
   {
    "name": "طلمبة بنزين",
    "car": "فيات 128",
    "oem": "فلتر أصلي",
    "price": 900,
    "cost": 700,
    "qty": 5,
    "min": 3,
    "img": "i5.jpg"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 3,
    "daysAgo": 1
   },
   {
    "r": 1,
    "qty": 2,
    "daysAgo": 2
   },
   {
    "r": 2,
    "qty": 4,
    "daysAgo": 4
   }
  ],
  "mods": {
   "orders": [
    {
     "cname": "ورشة الأمانة",
     "cphone": "01099887766",
     "items": "فلتر زيت + بوجيهات",
     "car": "كورولا ٢٠١٧",
     "status": "جديد",
     "price": 600,
     "daysAgo": 0
    },
    {
     "cname": "عمرو ميكانيكا",
     "cphone": "01155667788",
     "items": "تيل فرامل أمامي",
     "car": "إلنترا ٢٠٢٠",
     "status": "اتجهز",
     "price": 650,
     "daysAgo": 1
    },
    {
     "cname": "مركز الصفا",
     "cphone": "01277889900",
     "items": "بطارية ٧٠ أمبير",
     "car": "سيراتو",
     "status": "اتسلّم",
     "price": 2600,
     "daysAgo": 3
    }
   ],
   "purchases": [
    {
     "name": "توريد فلاتر وبوجيهات",
     "qty": 40,
     "cost": 120,
     "status": "وصل",
     "daysAgo": 2
    }
   ],
   "suppliers": [
    {
     "name": "الأهرام لقطع الغيار",
     "phone": "01098765432"
    },
    {
     "name": "التقوى للتوريدات",
     "phone": "01233445566"
    }
   ],
   "stocktake": [
    {
     "name": "جرد يناير",
     "items": 5,
     "diff": -1,
     "daysAgo": 4
    }
   ]
  },
  "payments": [],
  "att": []
 },
 "mods": [
  {
   "k": "orders",
   "t": "flow",
   "label": "طلبات الورش",
   "one": "طلب",
   "icon": "job",
   "kpi": "open",
   "kpiLabel": "طلبات مفتوحة",
   "statuses": [
    "جديد",
    "اتجهز",
    "اتسلّم"
   ],
   "chips": [
    "n",
    "b",
    "g"
   ],
   "fields": [
    {
     "k": "unitId",
     "label": "العميل",
     "type": "ref"
    },
    {
     "k": "car",
     "label": "العربية",
     "type": "text"
    },
    {
     "k": "note",
     "label": "القطعة",
     "type": "text"
    }
   ],
   "deviceLabel": "الطلب",
   "wa": "أهلاً {name}، طلب {device} حالته: {status}. القيمة {price}. — {shop}",
   "short": "طلبات"
  },
  {
   "k": "purchases",
   "t": "flow",
   "label": "التوريد",
   "one": "توريد",
   "icon": "box",
   "statuses": [
    "مطلوب",
    "وصل",
    "مدفوع"
   ],
   "chips": [
    "n",
    "b",
    "g"
   ],
   "short": "توريد"
  },
  {
   "k": "suppliers",
   "t": "list",
   "label": "الموردين",
   "one": "مورد",
   "title": "name",
   "fields": [
    {
     "k": "name",
     "label": "المورد",
     "type": "text",
     "req": true
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    }
   ],
   "short": "موردين"
  },
  {
   "k": "stocktake",
   "t": "list",
   "label": "جرد",
   "one": "جرد",
   "title": "name",
   "short": "جرد"
  }
 ],
 "tabs": [
  "orders",
  "purchases"
 ]
};
