window.DOMAIN = {
  hero: '../../assets/hero/oils.jpg',
  cats: [
    { k: 'oil', label: 'زيوت وإضافات', img: '../../assets/cat/oils/oil.jpg' },
    { k: 'change', label: 'تغيير زيت', img: '../../assets/cat/oils/change.jpg' },
    { k: 'filters', label: 'فلاتر', img: '../../assets/cat/oils/filters.jpg' },
    { k: 'express', label: 'خدمة سريعة', img: '../../assets/cat/oils/express.jpg' },
    { k: 'supply', label: 'توريد', img: '../../assets/cat/oils/supply.jpg' },
  ],
 "slug": "oils",
 "name": "زيوت برو",
 "demoName": "زيوت الأمانة",
 "sub": "زيوت وفلاتر وتغيير زيت — مخزون وخدمة من الموبايل",
 "brand": "#b45309",
 "brandDark": "#92400e",
 "brandSoft": "#fef3c7",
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
  "one": "برميل",
  "two": "برميلين",
  "many": "براميل"
 },
 "record": {
  "key": "items",
  "label": "الزيوت والفلاتر",
  "one": "صنف",
  "title": "name",
  "sub": "grade",
  "fields": [
   {
    "k": "name",
    "label": "اسم الصنف",
    "type": "text",
    "req": true
   },
   {
    "k": "grade",
    "label": "اللزوجة / المقاس",
    "type": "text"
   },
   {
    "k": "brand",
    "label": "الماركة",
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
    "name": "زيت موبيل ١ — ٥ لتر",
    "grade": "5W-30",
    "brand": "موبيل",
    "price": 1450,
    "cost": 1150,
    "qty": 18,
    "min": 5,
    "img": "i1.jpg"
   },
   {
    "name": "زيت شل هيليكس — ٤ لتر",
    "grade": "10W-40",
    "brand": "شل",
    "price": 980,
    "cost": 760,
    "qty": 24,
    "min": 6,
    "img": "i2.jpg"
   },
   {
    "name": "زيت توتال — ٤ لتر",
    "grade": "5W-40",
    "brand": "توتال",
    "price": 1120,
    "cost": 880,
    "qty": 12,
    "min": 4,
    "img": "i3.jpg"
   },
   {
    "name": "فلتر زيت كورولا",
    "grade": "90915",
    "brand": "تويوتا",
    "price": 180,
    "cost": 120,
    "qty": 40,
    "min": 10,
    "img": "i4.jpg"
   },
   {
    "name": "فلتر هواء إلنترا",
    "grade": "28113",
    "brand": "هيونداي",
    "price": 240,
    "cost": 170,
    "qty": 22,
    "min": 8,
    "img": "i5.jpg"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 2,
    "daysAgo": 1
   },
   {
    "r": 1,
    "qty": 3,
    "daysAgo": 2
   },
   {
    "r": 3,
    "qty": 4,
    "daysAgo": 3
   }
  ],
  "payments": [],
  "att": [],
  "mods": {
   "change": [
    {
     "cname": "محمد سيد",
     "cphone": "01011223344",
     "items": "تغيير زيت موبيل ٥ لتر + فلتر",
     "car": "كورولا ٢٠١٨",
     "status": "اتعمل",
     "price": 1630,
     "daysAgo": 0
    },
    {
     "cname": "هدى كمال",
     "cphone": "01122334455",
     "items": "تغيير زيت شل ٤ لتر",
     "car": "إلنترا ٢٠٢١",
     "status": "شغال",
     "price": 980,
     "daysAgo": 0
    },
    {
     "cname": "تاكسي النور",
     "cphone": "01233445566",
     "items": "زيت + فلتر هواء",
     "car": "لانوس",
     "status": "اتسلّم",
     "price": 1220,
     "daysAgo": 2
    }
   ],
   "purchases": [
    {
     "name": "توريد موبيل 5W-30",
     "qty": 12,
     "cost": 1150,
     "status": "وصل",
     "daysAgo": 1
    }
   ],
   "suppliers": [
    {
     "name": "الشرق للزيوت",
     "phone": "01099887766"
    },
    {
     "name": "موبيل مصر",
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
   "k": "change",
   "t": "flow",
   "label": "تغيير زيت",
   "one": "أمر تغيير",
   "icon": "job",
   "kpi": "open",
   "kpiLabel": "أوامر مفتوحة",
   "statuses": [
    "جديد",
    "شغال",
    "اتعمل",
    "اتسلّم"
   ],
   "chips": [
    "n",
    "y",
    "g",
    "b"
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
     "label": "الشغل",
     "type": "text"
    }
   ],
   "deviceLabel": "العربية",
   "wa": "أهلاً {name}، أمر تغيير زيت {device} حالته: {status}. القيمة {price}. — {shop}",
   "short": "تغيير زيت"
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
  "change",
  "purchases"
 ]
};
