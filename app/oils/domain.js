window.DOMAIN = {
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
   },
   {
    "k": "oiltype",
    "label": "نوع الزيت",
    "type": "select",
    "options": [
     "تخليقي كامل",
     "نصف تخليقي",
     "معدني"
    ]
   },
   {
    "k": "api",
    "label": "درجة الزيت",
    "type": "text"
   },
   {
    "k": "volume",
    "label": "سعة العبوة",
    "type": "select",
    "options": [
     "١ لتر",
     "٤ لتر",
     "٥ لتر",
     "برميل ٢٠ لتر"
    ]
   },
   {
    "k": "usefor",
    "label": "الاستخدام",
    "type": "select",
    "options": [
     "موتور",
     "فتيس",
     "فرامل",
     "هيدروليك"
    ]
   },
   {
    "k": "km",
    "label": "يكفي كم كيلومتر",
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
    "img": "i1.jpg",
    "oiltype": "تخليقي كامل",
    "api": "SN",
    "volume": "٥ لتر",
    "usefor": "موتور",
    "km": 10000
   },
   {
    "name": "زيت شل هيليكس — ٤ لتر",
    "grade": "10W-40",
    "brand": "شل",
    "price": 980,
    "cost": 760,
    "qty": 24,
    "min": 6,
    "img": "i2.jpg",
    "oiltype": "نصف تخليقي",
    "api": "SL",
    "volume": "٤ لتر",
    "usefor": "موتور",
    "km": 7000
   },
   {
    "name": "زيت توتال — ٤ لتر",
    "grade": "5W-40",
    "brand": "توتال",
    "price": 1120,
    "cost": 880,
    "qty": 12,
    "min": 4,
    "img": "i3.jpg",
    "oiltype": "تخليقي كامل",
    "api": "SN Plus",
    "volume": "١ لتر",
    "usefor": "موتور",
    "km": 10000
   },
   {
    "name": "فلتر زيت كورولا",
    "grade": "90915",
    "brand": "تويوتا",
    "price": 180,
    "cost": 120,
    "qty": 40,
    "min": 10,
    "img": "i4.jpg",
    "oiltype": "معدني",
    "api": "SF",
    "volume": "برميل ٢٠ لتر",
    "usefor": "موتور",
    "km": 5000
   },
   {
    "name": "فلتر هواء إلنترا",
    "grade": "28113",
    "brand": "هيونداي",
    "price": 240,
    "cost": 170,
    "qty": 22,
    "min": 8,
    "img": "i5.jpg",
    "oiltype": "تخليقي كامل",
    "api": "ATF",
    "volume": "١ لتر",
    "usefor": "فتيس",
    "km": 60000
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
     "name": "توريد زيت 5W-٣٠",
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
   ],
   "procs": [
    {
     "name": "باقة تغيير زيت ٥ لتر",
     "price": 450,
     "unit": "عربية"
    },
    {
     "name": "باقة زيت + فلتر",
     "price": 620,
     "unit": "عربية"
    },
    {
     "name": "فلتر زيت أصلي",
     "price": 180,
     "unit": "فلتر"
    },
    {
     "name": "تغيير زيت فتيس",
     "price": 600,
     "unit": "عربية"
    },
    {
     "name": "تغيير زيت فرامل",
     "price": 250,
     "unit": "عربية"
    },
    {
     "name": "مصنعية تغيير زيت",
     "price": 80,
     "unit": "عربية"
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
    },
    {
     "k": "plate",
     "label": "رقم اللوحة",
     "type": "text"
    },
    {
     "k": "km",
     "label": "عداد الكيلومتر",
     "type": "num"
    },
    {
     "k": "nextkm",
     "label": "التغيير القادم عند (كم)",
     "type": "num"
    }
   ],
   "deviceLabel": "العربية",
   "wa": "أهلاً {name}، أمر تغيير زيت {device} حالته: {status}. القيمة {price}. — {shop}",
   "short": "تغيير زيت",
   "quick": [
    {
     "label": "باقة تغيير زيت ٥ لتر",
     "price": 450,
     "issue": "باقة تغيير زيت"
    },
    {
     "label": "فلتر زيت",
     "price": 180,
     "issue": "فلتر زيت"
    },
    {
     "label": "تغيير زيت فتيس",
     "price": 600,
     "issue": "زيت فتيس"
    },
    {
     "label": "تغيير زيت فرامل",
     "price": 250,
     "issue": "زيت فرامل"
    }
   ]
  },
  {
   "k": "procs",
   "t": "part",
   "label": "الباقات والأسعار",
   "short": "باقات",
   "one": "باقة",
   "title": "name",
   "price": "price",
   "priceLabel": "السعر",
   "nav": true,
   "fields": [
    {
     "k": "name",
     "label": "الخدمة",
     "type": "text",
     "req": true
    },
    {
     "k": "price",
     "label": "السعر",
     "type": "num",
     "money": true
    },
    {
     "k": "unit",
     "label": "الوحدة",
     "type": "text"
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
 ],
 "cats": [
  {
   "k": "engine",
   "label": "زيوت موتور",
   "img": "../../assets/cat/oils/engine.jpg"
  },
  {
   "k": "change",
   "label": "تغيير زيت",
   "img": "../../assets/cat/oils/change.jpg"
  },
  {
   "k": "drums",
   "label": "براميل جملة",
   "img": "../../assets/cat/oils/drums.jpg"
  },
  {
   "k": "service",
   "label": "صيانة وخدمة",
   "img": "../../assets/cat/oils/service.jpg"
  }
 ]
};
