window.DOMAIN = {
  hero: '../../assets/hero/bags.jpg',
  cats: [
    { k: 'hand', label: 'شنط حريمي', img: '../../assets/cat/bags/hand.jpg' },
    { k: 'wallets', label: 'محافظ', img: '../../assets/cat/bags/wallets.jpg' },
    { k: 'travel', label: 'شنط سفر', img: '../../assets/cat/bags/travel.jpg' },
    { k: 'shoulder', label: 'شنط كتف', img: '../../assets/cat/bags/shoulder.jpg' },
    { k: 'cards', label: 'كروت وأكياس', img: '../../assets/cat/bags/cards.jpg' },
  ],
 "slug": "bags",
 "name": "Omnex Bags",
 "demoName": "شنط الأمانة",
 "sub": "شنط وحقائب ومخزون وطلبات من الموبايل",
 "brand": "#7c3aed",
 "brandDark": "#5b21b6",
 "brandSoft": "#ede9fe",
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
  "one": "شنطة",
  "two": "شنطتين",
  "many": "شنط"
 },
 "record": {
  "key": "items",
  "label": "الموديلات",
  "one": "شنطة",
  "title": "name",
  "sub": "color",
  "fields": [
   {
    "k": "name",
    "label": "اسم الموديل",
    "type": "text",
    "req": true
   },
   {
    "k": "color",
    "label": "اللون",
    "type": "text"
   },
   {
    "k": "material",
    "label": "الخامة",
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
    "name": "شنطة كتف جلد",
    "color": "أسود",
    "material": "جلد طبيعي",
    "price": 1250,
    "cost": 850,
    "qty": 12,
    "min": 4,
    "img": "i1.jpg"
   },
   {
    "name": "شنطة يد سهرة",
    "color": "تيل",
    "material": "جلد صناعي",
    "price": 780,
    "cost": 520,
    "qty": 18,
    "min": 5,
    "img": "i2.jpg"
   },
   {
    "name": "توتة كبيرة",
    "color": "بيج",
    "material": "قماش",
    "price": 450,
    "cost": 280,
    "qty": 26,
    "min": 8,
    "img": "i3.jpg"
   },
   {
    "name": "شنطة ظهر",
    "color": "بني",
    "material": "جلد طبيعي",
    "price": 980,
    "cost": 690,
    "qty": 9,
    "min": 3,
    "img": "i4.jpg"
   },
   {
    "name": "كروس صغيرة",
    "color": "أحمر",
    "material": "جلد صناعي",
    "price": 520,
    "cost": 340,
    "qty": 20,
    "min": 6,
    "img": "i5.jpg"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 1,
    "daysAgo": 1
   },
   {
    "r": 2,
    "qty": 3,
    "daysAgo": 2
   },
   {
    "r": 1,
    "qty": 2,
    "daysAgo": 4
   }
  ],
  "payments": [],
  "att": [],
  "mods": {
   "orders": [
    {
     "cname": "نورهان سامي",
     "cphone": "01011223344",
     "items": "شنطة كتف جلد أسود",
     "status": "اتجهز",
     "price": 1250,
     "daysAgo": 0
    },
    {
     "cname": "سارة فؤاد",
     "cphone": "01122334455",
     "items": "توتة بيج + كروس أحمر",
     "status": "جديد",
     "price": 970,
     "daysAgo": 0
    },
    {
     "cname": "هدى منير",
     "cphone": "01233445566",
     "items": "شنطة سهرة تيل",
     "status": "اتسلّم",
     "price": 780,
     "daysAgo": 2
    }
   ],
   "purchases": [
    {
     "name": "توريد شنط جلد",
     "qty": 12,
     "cost": 850,
     "status": "وصل",
     "daysAgo": 1
    }
   ],
   "suppliers": [
    {
     "name": "القاهرة للجلود",
     "phone": "01099887766"
    },
    {
     "name": "بيت الشنط",
     "phone": "01155667788"
    }
   ],
   "stocktake": [
    {
     "name": "جرد يناير",
     "items": 5,
     "diff": 0,
     "daysAgo": 3
    }
   ]
  }
 },
 "mods": [
  {
   "k": "orders",
   "t": "flow",
   "label": "طلبات",
   "short": "طلبات",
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
     "label": "العميلة",
     "type": "ref"
    },
    {
     "k": "note",
     "label": "الموديل",
     "type": "text"
    }
   ],
   "deviceLabel": "الطلب",
   "wa": "أهلاً {name}، طلب {device} حالته: {status}. القيمة {price}. — {shop}"
  },
  {
   "k": "purchases",
   "t": "flow",
   "label": "التوريد",
   "short": "توريد",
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
   ]
  },
  {
   "k": "suppliers",
   "t": "list",
   "label": "الموردين",
   "short": "موردين",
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
   ]
  },
  {
   "k": "stocktake",
   "t": "list",
   "label": "جرد",
   "short": "جرد",
   "one": "جرد",
   "title": "name"
  }
 ],
 "tabs": [
  "orders",
  "purchases"
 ]
};
