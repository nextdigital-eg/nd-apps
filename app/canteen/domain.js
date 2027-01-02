window.DOMAIN = {
 "slug": "canteen",
 "name": "Omnex Canteen",
 "demoName": "كانتين الأمانة",
 "sub": "ساندوتشات ومشروبات ومبيعات سريعة من الموبايل",
 "brand": "#0d9488",
 "brandDark": "#0f766e",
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
  "one": "صنف",
  "two": "صنفين",
  "many": "أصناف"
 },
 "record": {
  "key": "items",
  "label": "المنيو",
  "one": "صنف",
  "title": "name",
  "sub": "category",
  "fields": [
   {
    "k": "name",
    "label": "اسم الصنف",
    "type": "text",
    "req": true
   },
   {
    "k": "category",
    "label": "القسم",
    "type": "select",
    "options": [
     "ساندوتشات",
     "مشروبات",
     "سناكس",
     "حلويات"
    ]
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
    "name": "ساندوتش جبنة",
    "category": "ساندوتشات",
    "price": 25,
    "cost": 14,
    "qty": 40,
    "min": 10,
    "img": "i1.jpg"
   },
   {
    "name": "ساندوتش تونة",
    "category": "ساندوتشات",
    "price": 35,
    "cost": 22,
    "qty": 30,
    "min": 10,
    "img": "i2.jpg"
   },
   {
    "name": "عصير مانجا",
    "category": "مشروبات",
    "price": 20,
    "cost": 12,
    "qty": 48,
    "min": 12,
    "img": "i3.jpg"
   },
   {
    "name": "شيبسي",
    "category": "سناكس",
    "price": 15,
    "cost": 9,
    "qty": 60,
    "min": 20,
    "img": "i4.jpg"
   },
   {
    "name": "بسكويت شوكولاتة",
    "category": "حلويات",
    "price": 18,
    "cost": 11,
    "qty": 36,
    "min": 12,
    "img": "i5.jpg"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 12,
    "daysAgo": 1
   },
   {
    "r": 2,
    "qty": 20,
    "daysAgo": 1
   },
   {
    "r": 3,
    "qty": 25,
    "daysAgo": 2
   }
  ],
  "payments": [],
  "att": [],
  "mods": {
   "orders": [
    {
     "cname": "فصل ٣/٢",
     "cphone": "01011223344",
     "items": "١٠ ساندوتش جبنة + ١٠ عصير",
     "status": "اتجهز",
     "price": 450,
     "daysAgo": 0
    },
    {
     "cname": "مستر أحمد",
     "cphone": "01122334455",
     "items": "٥ ساندوتش تونة",
     "status": "جديد",
     "price": 175,
     "daysAgo": 0
    },
    {
     "cname": "ورشة الصيانة",
     "cphone": "01233445566",
     "items": "٢٠ شيبسي + ١٠ بسكويت",
     "status": "اتسلّم",
     "price": 480,
     "daysAgo": 1
    }
   ],
   "purchases": [
    {
     "name": "توريد شيبسي وعصاير",
     "qty": 100,
     "cost": 9,
     "status": "وصل",
     "daysAgo": 1
    }
   ],
   "suppliers": [
    {
     "name": "توزيع الأمانة",
     "phone": "01099887766"
    },
    {
     "name": "مخبز الصفا",
     "phone": "01155667788"
    }
   ],
   "stocktake": [
    {
     "name": "جرد يومي",
     "items": 5,
     "diff": -2,
     "daysAgo": 0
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
     "label": "العميل",
     "type": "ref"
    },
    {
     "k": "note",
     "label": "الأصناف",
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
