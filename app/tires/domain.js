window.DOMAIN = {
 "slug": "tires",
 "name": "Omnex Tires",
 "demoName": "إطارات الأمانة",
 "sub": "إطارات وترصيص وميزان — مخزون ومقاسات وطلبات من الموبايل",
 "brand": "#334155",
 "brandDark": "#1e293b",
 "brandSoft": "#e2e8f0",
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
  "one": "إطار",
  "two": "إطارين",
  "many": "إطارات"
 },
 "record": {
  "key": "items",
  "label": "الإطارات",
  "one": "إطار",
  "title": "name",
  "sub": "size",
  "fields": [
   {
    "k": "name",
    "label": "اسم الإطار",
    "type": "text",
    "req": true
   },
   {
    "k": "size",
    "label": "المقاس",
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
    "name": "إطار 195/65 R15",
    "size": "195/65 R15",
    "brand": "بريدجستون",
    "price": 1850,
    "cost": 1500,
    "qty": 24,
    "min": 6,
    "img": "i1.jpg"
   },
   {
    "name": "إطار 205/55 R16",
    "size": "205/55 R16",
    "brand": "ميشلان",
    "price": 2400,
    "cost": 1950,
    "qty": 16,
    "min": 4,
    "img": "i2.jpg"
   },
   {
    "name": "إطار 225/45 R17",
    "size": "225/45 R17",
    "brand": "كونتيننتال",
    "price": 3100,
    "cost": 2600,
    "qty": 8,
    "min": 4,
    "img": "i3.jpg"
   },
   {
    "name": "إطار 265/70 R16",
    "size": "265/70 R16",
    "brand": "يوكوهاما",
    "price": 3400,
    "cost": 2800,
    "qty": 6,
    "min": 4,
    "img": "i4.jpg"
   },
   {
    "name": "إطار 185/70 R14",
    "size": "185/70 R14",
    "brand": "نيكسن",
    "price": 1450,
    "cost": 1150,
    "qty": 30,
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
    "qty": 4,
    "daysAgo": 2
   },
   {
    "r": 4,
    "qty": 2,
    "daysAgo": 3
   }
  ]
 },
 "mods": [
  {
   "k": "fit",
   "t": "flow",
   "label": "تركيب وترصيص",
   "one": "أمر تركيب",
   "icon": "job",
   "kpi": "open",
   "kpiLabel": "أوامر مفتوحة",
   "statuses": [
    "جديد",
    "فك وتركيب",
    "ترصيص",
    "ميزان",
    "اتسلّم"
   ],
   "chips": [
    "n",
    "y",
    "b",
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
     "k": "plate",
     "label": "رقم العربية",
     "type": "text"
    },
    {
     "k": "note",
     "label": "الشغل",
     "type": "text"
    }
   ],
   "deviceLabel": "العربية",
   "wa": "أهلاً {name}، أمر تركيب {device} حالته: {status}. القيمة {price}. — {shop}",
   "quick": [
    {
     "label": "تركيب ٢ إطار",
     "price": 200,
     "issue": "فك وتركيب"
    },
    {
     "label": "ترصيص ٤ فرد",
     "price": 300,
     "issue": "ترصيص"
    }
   ]
  },
  {
   "k": "purchases",
   "t": "flow",
   "label": "التوريد",
   "one": "توريد",
   "icon": "box",
   "statuses": [
    "مطلوب",
    "وصل المخزن",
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
    },
    {
     "k": "brands",
     "label": "الماركات",
     "type": "text"
    }
   ]
  },
  {
   "k": "stocktake",
   "t": "list",
   "label": "جرد",
   "one": "جرد",
   "title": "name"
  }
 ],
 "tabs": [
  "fit",
  "purchases"
 ]
};
