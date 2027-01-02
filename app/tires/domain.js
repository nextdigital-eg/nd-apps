window.DOMAIN = {
 "slug": "tires",
 "name": "إطارات برو",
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
   },
   {
    "k": "cond",
    "label": "نوع الإطار",
    "type": "select",
    "options": [
     "جديد",
     "مستعمل مضمون"
    ]
   },
   {
    "k": "year",
    "label": "سنة الصنع",
    "type": "num"
   },
   {
    "k": "tread",
    "label": "عمق النقشة (مم)",
    "type": "num"
   },
   {
    "k": "warranty",
    "label": "الضمان (شهور)",
    "type": "num"
   },
   {
    "k": "car",
    "label": "يناسب عربية",
    "type": "text"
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
    "img": "i1.jpg",
    "cond": "جديد",
    "year": 2025,
    "tread": 8,
    "warranty": 12,
    "car": "تويوتا · هيونداي · نيسان"
   },
   {
    "name": "إطار 205/55 R16",
    "size": "205/55 R16",
    "brand": "ميشلان",
    "price": 2400,
    "cost": 1950,
    "qty": 16,
    "min": 4,
    "img": "i2.jpg",
    "cond": "جديد",
    "year": 2024,
    "tread": 7,
    "warranty": 10,
    "car": "كيا · سبورتاج"
   },
   {
    "name": "إطار 225/45 R17",
    "size": "225/45 R17",
    "brand": "كونتيننتال",
    "price": 3100,
    "cost": 2600,
    "qty": 8,
    "min": 4,
    "img": "i3.jpg",
    "cond": "مستعمل مضمون",
    "year": 2023,
    "tread": 5,
    "warranty": 3,
    "car": "فيات · أوبترا"
   },
   {
    "name": "إطار 265/70 R16",
    "size": "265/70 R16",
    "brand": "يوكوهاما",
    "price": 3400,
    "cost": 2800,
    "qty": 6,
    "min": 4,
    "img": "i4.jpg",
    "cond": "جديد",
    "year": 2025,
    "tread": 8,
    "warranty": 12,
    "car": "كل الموديلات"
   },
   {
    "name": "إطار 185/70 R14",
    "size": "185/70 R14",
    "brand": "نيكسن",
    "price": 1450,
    "cost": 1150,
    "qty": 30,
    "min": 8,
    "img": "i5.jpg",
    "cond": "جديد",
    "year": 2024,
    "tread": 7,
    "warranty": 10,
    "car": "كل الموديلات"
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
  ],
  "mods": {
   "fit": [
    {
     "cname": "محمد سيد",
     "cphone": "01011223344",
     "items": "فك وتركيب ٢ إطار 195/65",
     "plate": "س ن ص ٤٥٢",
     "status": "ترصيص",
     "price": 200,
     "daysAgo": 0
    },
    {
     "cname": "ورشة النور",
     "cphone": "01122334455",
     "items": "ميزان زوايا ٤ فرد",
     "plate": "ر ط ب ١١٨",
     "status": "جديد",
     "price": 150,
     "daysAgo": 0
    },
    {
     "cname": "أحمد فتحي",
     "cphone": "01233445566",
     "items": "تركيب ٤ إطار 205/55",
     "plate": "ع م د ٧٧١",
     "status": "اتسلّم",
     "price": 400,
     "daysAgo": 2
    }
   ],
   "purchases": [
    {
     "name": "توريد بريدجستون 195/65",
     "qty": 12,
     "cost": 1500,
     "status": "وصل المخزن",
     "daysAgo": 1
    }
   ],
   "suppliers": [
    {
     "name": "شركة الإطارات المصرية",
     "phone": "01001234567",
     "brands": "بريدجستون · ميشلان"
    },
    {
     "name": "النور للتوريدات",
     "phone": "01122334455",
     "brands": "نيكسن · يوكوهاما"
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
   "fitment": [
    {
     "name": "تويوتا كورولا ٢٠٢٠",
     "size": "205/55 R16",
     "rim": 16,
     "press": "2.3"
    },
    {
     "name": "هيونداي إلنترا ٢٠١٩",
     "size": "205/55 R16",
     "rim": 16,
     "press": "2.3"
    },
    {
     "name": "نيسان صني ٢٠٢١",
     "size": "185/65 R15",
     "rim": 15,
     "press": "2.2"
    },
    {
     "name": "شيفروليه أوبترا ٢٠١٨",
     "size": "195/65 R15",
     "rim": 15,
     "press": "2.2"
    },
    {
     "name": "كيا سبورتاج ٢٠٢٢",
     "size": "225/60 R17",
     "rim": 17,
     "press": "2.4"
    },
    {
     "name": "فيات تيبو ٢٠٢٠",
     "size": "205/55 R16",
     "rim": 16,
     "press": "2.3"
    }
   ],
   "procs": [
    {
     "name": "تركيب إطار جنط ١٣–١٤",
     "price": 60,
     "unit": "إطار"
    },
    {
     "name": "تركيب إطار جنط ١٥–١٦",
     "price": 80,
     "unit": "إطار"
    },
    {
     "name": "تركيب إطار جنط ١٧+",
     "price": 110,
     "unit": "إطار"
    },
    {
     "name": "ترصيص فردة",
     "price": 75,
     "unit": "فردة"
    },
    {
     "name": "ميزان زوايا (٤ فرد)",
     "price": 150,
     "unit": "عربية"
    },
    {
     "name": "تدوير إطارات",
     "price": 100,
     "unit": "عربية"
    }
   ]
  },
  "payments": [],
  "att": []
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
    },
    {
     "label": "ميزان زوايا",
     "price": 150,
     "issue": "ميزان زوايا"
    },
    {
     "label": "تدوير إطارات",
     "price": 100,
     "issue": "تدوير إطارات"
    },
    {
     "label": "فحص إطار",
     "price": 50,
     "issue": "فحص إطار"
    }
   ],
   "short": "تركيب"
  },
  {
   "k": "fitment",
   "t": "list",
   "label": "دليل المقاسات",
   "short": "مقاسات",
   "one": "موديل",
   "title": "name",
   "nav": true,
   "fields": [
    {
     "k": "name",
     "label": "الموديل",
     "type": "text",
     "req": true
    },
    {
     "k": "size",
     "label": "المقاس",
     "type": "text"
    },
    {
     "k": "rim",
     "label": "الجنط",
     "type": "num"
    },
    {
     "k": "press",
     "label": "ضغط الهوا (بار)",
     "type": "text"
    }
   ]
  },
  {
   "k": "procs",
   "t": "part",
   "label": "خدمات وأسعار",
   "short": "خدمات",
   "one": "خدمة",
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
    "وصل المخزن",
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
    },
    {
     "k": "brands",
     "label": "الماركات",
     "type": "text"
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
  "fit",
  "purchases"
 ],
 "cats": [
  {
   "k": "tires",
   "label": "إطارات",
   "img": "../../assets/cat/tires/tires.jpg"
  },
  {
   "k": "truck",
   "label": "إطارات نقل",
   "img": "../../assets/cat/tires/truck.jpg"
  },
  {
   "k": "rims",
   "label": "جنوط",
   "img": "../../assets/cat/tires/rims.jpg"
  },
  {
   "k": "battery",
   "label": "بطاريات",
   "img": "../../assets/cat/tires/battery.jpg"
  },
  {
   "k": "align",
   "label": "ميزان",
   "img": "../../assets/cat/tires/align.jpg"
  }
 ]
};
