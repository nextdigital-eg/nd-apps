window.DOMAIN = {
 "slug": "autoparts",
 "name": "قطع غيار برو",
 "demoName": "قطع غيار الأمانة",
 "sub": "قطع غيار ومخزون وطلبات ورش من الموبايل",
 "brand": "#0f766e",
 "brandDark": "#115e59",
 "brandSoft": "#ccfbf1",
 "hero": "hero.jpg",
 "cats": [
  {
   "k": "brakes",
   "label": "فرامل",
   "img": "../../assets/cat/autoparts/brakes.jpg"
  },
  {
   "k": "filters",
   "label": "فلاتر",
   "img": "../../assets/cat/autoparts/filters.jpg"
  },
  {
   "k": "susp",
   "label": "مساعدين",
   "img": "../../assets/cat/autoparts/susp.jpg"
  },
  {
   "k": "elec",
   "label": "كهربا وبطاريات",
   "img": "../../assets/cat/autoparts/elec.jpg"
  },
  {
   "k": "parts",
   "label": "قطع عامة",
   "img": "../../assets/cat/autoparts/parts.jpg"
  }
 ],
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
   },
   {
    "k": "kind",
    "label": "نوع القطعة",
    "type": "select",
    "options": [
     "أصلي",
     "بديل",
     "استيراد"
    ]
   },
   {
    "k": "warranty",
    "label": "الضمان (شهور)",
    "type": "num"
   },
   {
    "k": "wholesale",
    "label": "سعر الجملة",
    "type": "num",
    "money": true
   },
   {
    "k": "side",
    "label": "ناحية التركيب",
    "type": "select",
    "options": [
     "يمين",
     "شمال",
     "أمامي",
     "خلفي",
     "عام"
    ]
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
    "img": "i1.jpg",
    "kind": "أصلي",
    "warranty": 12,
    "side": "يمين",
    "wholesale": 153
   },
   {
    "name": "تيل فرامل أمامي",
    "car": "هيونداي إلنترا",
    "oem": "58101-2DA00",
    "price": 650,
    "cost": 480,
    "qty": 14,
    "min": 6,
    "img": "i2.jpg",
    "kind": "بديل",
    "warranty": 6,
    "side": "عام",
    "wholesale": 552
   },
   {
    "name": "بوجيهات (طقم)",
    "car": "متعدد",
    "oem": "BKR6E-11",
    "price": 420,
    "cost": 300,
    "qty": 22,
    "min": 8,
    "img": "i3.jpg",
    "kind": "استيراد",
    "warranty": 3,
    "side": "شمال",
    "wholesale": 357
   },
   {
    "name": "بطارية 70 أمبير",
    "car": "متعدد",
    "oem": "70AH",
    "price": 2600,
    "cost": 2150,
    "qty": 7,
    "min": 4,
    "img": "i4.jpg",
    "kind": "أصلي",
    "warranty": 12,
    "side": "أمامي",
    "wholesale": 2210
   },
   {
    "name": "طلمبة بنزين",
    "car": "فيات 128",
    "oem": "FP-128",
    "price": 900,
    "cost": 700,
    "qty": 5,
    "min": 3,
    "img": "i5.jpg",
    "kind": "بديل",
    "warranty": 6,
    "side": "خلفي",
    "wholesale": 765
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
   ],
   "requests": [
    {
     "cname": "ورشة الأمانة",
     "cphone": "01011223344",
     "items": "كمبروسر تكييف",
     "part": "كمبروسر تكييف",
     "oem": "88310-02340",
     "car": "تويوتا كورولا ٢٠١٦",
     "vin": "JTDBR32E40J012345",
     "status": "اتكلم مع المورد",
     "price": 4200,
     "daysAgo": 1
    },
    {
     "cname": "محمد سيد",
     "cphone": "01122334455",
     "items": "طرمبة بنزين",
     "part": "طرمبة بنزين",
     "oem": "23220-0T050",
     "car": "كيا سيراتو ٢٠١٧",
     "vin": "KNAFK41ABHK123456",
     "status": "مطلوب",
     "price": 2600,
     "daysAgo": 0
    },
    {
     "cname": "ورشة النور",
     "cphone": "01233445566",
     "items": "ردياتير",
     "part": "ردياتير",
     "oem": "16400-28650",
     "car": "هيونداي إلنترا ٢٠١٥",
     "vin": "KMHD35LH5FU234567",
     "status": "وصل",
     "price": 3100,
     "daysAgo": 3
    }
   ],
   "returns": [
    {
     "cname": "أحمد فتحي",
     "cphone": "01099887766",
     "items": "فلتر زيت",
     "part": "فلتر زيت كورولا",
     "reason": "المقاس مش مطابق",
     "status": "اتقبل",
     "price": 180,
     "daysAgo": 2
    },
    {
     "cname": "ورشة السلام",
     "cphone": "01155667788",
     "items": "تيل فرامل",
     "part": "تيل فرامل أمامي",
     "reason": "العميل غيّر رأيه",
     "status": "اتفحص",
     "price": 750,
     "daysAgo": 1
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
    },
    {
     "k": "vin",
     "label": "رقم الشاسيه",
     "type": "text"
    },
    {
     "k": "plate",
     "label": "رقم اللوحة",
     "type": "text"
    }
   ],
   "deviceLabel": "الطلب",
   "wa": "أهلاً {name}، طلب {device} حالته: {status}. القيمة {price}. — {shop}",
   "short": "الورش",
   "quick": [
    {
     "label": "استبدال قطعة",
     "price": 0,
     "issue": "استبدال"
    },
    {
     "label": "طلب قطعة غير متوفرة",
     "price": 0,
     "issue": "طلب توريد"
    }
   ]
  },
  {
   "k": "requests",
   "t": "flow",
   "label": "طلبات قطع",
   "short": "طلبات",
   "one": "طلب",
   "statuses": [
    "مطلوب",
    "اتكلم مع المورد",
    "وصل",
    "اتسلّم"
   ],
   "chips": [
    "n",
    "y",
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
     "k": "part",
     "label": "اسم القطعة",
     "type": "text"
    },
    {
     "k": "oem",
     "label": "كود القطعة",
     "type": "text"
    },
    {
     "k": "car",
     "label": "الموديل",
     "type": "text"
    },
    {
     "k": "vin",
     "label": "رقم الشاسيه",
     "type": "text"
    }
   ]
  },
  {
   "k": "returns",
   "t": "flow",
   "label": "مرتجعات",
   "short": "مرتجع",
   "one": "مرتجع",
   "statuses": [
    "مطلوب",
    "اتفحص",
    "اتقبل",
    "مرفوض"
   ],
   "chips": [
    "n",
    "y",
    "g",
    "r"
   ],
   "fields": [
    {
     "k": "unitId",
     "label": "العميل",
     "type": "ref"
    },
    {
     "k": "part",
     "label": "القطعة",
     "type": "text"
    },
    {
     "k": "reason",
     "label": "السبب",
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
  "orders",
  "purchases"
 ]
};
