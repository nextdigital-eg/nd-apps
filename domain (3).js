window.DOMAIN = {
 "slug": "carpenter",
 "name": "نجار برو",
 "demoName": "نجارة الأمانة",
 "sub": "موبيليا وأبواب ومقاسات وتنفيذ",
 "brand": "#92400e",
 "brandDark": "#78350f",
 "brandSoft": "#fef3c7",
 "hero": "../../assets/sectors/carpenter/hero.jpg",
 "attendance": {
  "enabled": false
 },
 "payments": {
  "enabled": true,
  "label": "الدفعات"
 },
 "sales": {
  "enabled": false
 },
 "stock": {
  "enabled": false
 },
 "units": {
  "one": "أوردر",
  "two": "أوردرين",
  "many": "أوردرات"
 },
 "record": {
  "key": "orders",
  "label": "أوردرات النجارة",
  "one": "أوردر",
  "title": "name",
  "sub": "item",
  "fields": [
   {
    "k": "name",
    "label": "اسم العميل",
    "type": "text",
    "req": true
   },
   {
    "k": "phone",
    "label": "الموبايل",
    "type": "tel"
   },
   {
    "k": "item",
    "label": "القطعة",
    "type": "text"
   },
   {
    "k": "material",
    "label": "الخامة",
    "type": "select",
    "options": [
     "كونتر",
     "ألواح مضغوطة",
     "خشب زان",
     "أرو"
    ]
   },
   {
    "k": "total",
    "label": "قيمة الأوردر",
    "type": "num",
    "money": true
   }
  ]
 },
 "seed": {
  "records": [
   {
    "name": "أ. محمود",
    "phone": "01011223344",
    "item": "مطبخ أرو",
    "material": "أرو",
    "total": 85000
   },
   {
    "name": "منى عبد الله",
    "phone": "01122334455",
    "item": "دولاب غرفة نوم",
    "material": "كونتر",
    "total": 32000
   },
   {
    "name": "شركة النور",
    "phone": "01233445566",
    "item": "١٢ باب شقة",
    "material": "خشب زان",
    "total": 48000
   },
   {
    "name": "هشام فتحي",
    "phone": "01099887766",
    "item": "مكتبة تلفزيون",
    "material": "ألواح مضغوطة",
    "total": 12000
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 30000,
    "daysAgo": 3,
    "note": "مقدم"
   },
   {
    "r": 2,
    "amount": 20000,
    "daysAgo": 1,
    "note": "دفعة"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "jobs": [
    {
     "name": "أ. محمود",
     "device": "مطبخ أرو",
     "issue": "تنفيذ",
     "tech": "أسطى سيد",
     "price": 85000,
     "dueIn": 12,
     "status": "قص وتجميع",
     "daysAgo": 4,
     "kind": "دولاب",
     "wood": "كونتر",
     "dims": "١٨٠×٦٠×٢٢٠",
     "qty": 1,
     "finish": "ورنيش مطفي",
     "installDay": "السبت"
    },
    {
     "name": "منى عبد الله",
     "device": "دولاب غرفة نوم",
     "issue": "تنفيذ",
     "tech": "أسطى سيد",
     "price": 32000,
     "dueIn": 6,
     "status": "دهان",
     "daysAgo": 2,
     "kind": "مطبخ",
     "wood": "ألواح مضغوطة",
     "dims": "٣٢٠×٦٠×٢٢٠",
     "qty": 1,
     "finish": "دهان دوكو",
     "installDay": "الثلاثاء"
    },
    {
     "name": "شركة النور",
     "device": "١٢ باب شقة",
     "issue": "تنفيذ",
     "tech": "أسطى رمضان",
     "price": 48000,
     "dueIn": 9,
     "status": "جديد",
     "daysAgo": 0,
     "kind": "باب",
     "wood": "موسكي",
     "dims": "٩٠×٢٠٠",
     "qty": 2,
     "finish": "ورنيش لامع",
     "installDay": "الأحد"
    }
   ],
   "units": [
    {
     "customerId": "#0",
     "kind": "دولاب",
     "dims": "١٨٠×٦٠×٢٢٠",
     "wood": "كونتر",
     "finish": "ورنيش مطفي",
     "warrantyYears": 2
    },
    {
     "customerId": "#1",
     "kind": "دولاب",
     "dims": "١٨٠×٦٠×٢٢٠",
     "wood": "كونتر",
     "finish": "ورنيش مطفي",
     "warrantyYears": 2
    }
   ],
   "parts": [
    {
     "name": "لوح كونتر ١٨مم",
     "qty": 24,
     "min": 8,
     "cost": 900,
     "price": 1200
    },
    {
     "name": "لوح مضغوط",
     "qty": 15,
     "min": 6,
     "cost": 700,
     "price": 950
    },
    {
     "name": "مفصلات (طقم)",
     "qty": 40,
     "min": 15,
     "cost": 35,
     "price": 70
    }
   ],
   "appts": [
    {
     "r": 0,
     "dateIn": 0,
     "time": "12:00",
     "service": "قياس مطبخ",
     "status": "مؤكد"
    }
   ],
   "staff": [
    {
     "name": "أسطى سيد",
     "phone": "01099887766",
     "role": "نجار موبيليا",
     "pct": 20
    },
    {
     "name": "أسطى رمضان",
     "phone": "01155667788",
     "role": "أبواب وديكور",
     "pct": 18
    }
   ],
   "quotes": [
    {
     "name": "دولاب ٣ ضلفة كونتر",
     "qty": 1,
     "unit": "قطعة",
     "price": 9500
    },
    {
     "name": "متر طول مطبخ ألمنيوم",
     "qty": 4,
     "unit": "متر",
     "price": 2200
    },
    {
     "name": "باب شقة موسكي",
     "qty": 2,
     "unit": "باب",
     "price": 3800
    },
    {
     "name": "تركيب ودهان",
     "qty": 1,
     "unit": "شغل",
     "price": 2500
    }
   ],
   "stages": [
    {
     "name": "قص الألواح",
     "worker": "أسطى رجب",
     "status": "خلص",
     "note": "كونتر ١٨ مم"
    },
    {
     "name": "تجميع الدولاب",
     "worker": "أسطى سيد",
     "status": "شغال",
     "note": "٣ ضلفة"
    },
    {
     "name": "دهان وورنيش",
     "worker": "أسطى منير",
     "status": "لسه",
     "note": "ورنيش مطفي"
    },
    {
     "name": "تركيب في الشقة",
     "worker": "فريق التركيب",
     "status": "لسه",
     "note": "الدور الرابع"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "jobs",
   "t": "job",
   "label": "التنفيذ",
   "one": "أوردر",
   "icon": "job",
   "kpi": "open",
   "kpiLabel": "أوردر مفتوح",
   "statuses": [
    "جديد",
    "قص وتجميع",
    "دهان",
    "جاهز",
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
     "type": "ref",
     "mod": "units"
    },
    {
     "k": "kind",
     "label": "نوع الشغل",
     "type": "select",
     "options": [
      "مطبخ",
      "دولاب",
      "باب",
      "سرير",
      "مكتب",
      "صيانة"
     ]
    },
    {
     "k": "wood",
     "label": "نوع الخشب",
     "type": "select",
     "options": [
      "كونتر",
      "موسكي",
      "زان",
      "أبيض",
      "ألواح مضغوطة"
     ]
    },
    {
     "k": "dims",
     "label": "المقاس (طول×عرض×ارتفاع)",
     "type": "text"
    },
    {
     "k": "qty",
     "label": "عدد الوحدات",
     "type": "num"
    },
    {
     "k": "finish",
     "label": "التشطيب",
     "type": "select",
     "options": [
      "ورنيش لامع",
      "ورنيش مطفي",
      "دهان دوكو",
      "بدون"
     ]
    },
    {
     "k": "installDay",
     "label": "يوم التركيب",
     "type": "text"
    }
   ],
   "deviceLabel": "القطعة",
   "wa": "أهلاً {name}، {device} حالته: {status}. وعد التسليم {due}. — {shop}",
   "title": "device",
   "quick": [
    {
     "label": "قياس وبروفة",
     "price": 150,
     "issue": "قياس"
    },
    {
     "label": "تركيب باب",
     "price": 400,
     "issue": "تركيب باب"
    },
    {
     "label": "إصلاح دولاب",
     "price": 300,
     "issue": "صيانة"
    }
   ],
   "short": "أوردرات"
  },
  {
   "k": "units",
   "t": "asset",
   "label": "القطع والمقاسات",
   "one": "قطعة",
   "icon": "asset",
   "title": "brand",
   "fields": [
    {
     "k": "customerId",
     "label": "العميل",
     "type": "ref"
    },
    {
     "k": "kind",
     "label": "القطعة",
     "type": "select",
     "options": [
      "مطبخ",
      "دولاب",
      "باب",
      "سرير",
      "مكتب"
     ]
    },
    {
     "k": "dims",
     "label": "المقاس",
     "type": "text"
    },
    {
     "k": "wood",
     "label": "الخشب",
     "type": "select",
     "options": [
      "كونتر",
      "موسكي",
      "زان",
      "أبيض",
      "ألواح مضغوطة"
     ]
    },
    {
     "k": "finish",
     "label": "التشطيب",
     "type": "text"
    },
    {
     "k": "warrantyYears",
     "label": "ضمان (سنة)",
     "type": "num"
    }
   ],
   "short": "القطع"
  },
  {
   "k": "parts",
   "t": "part",
   "label": "الخامات",
   "one": "خامة",
   "icon": "part",
   "kpi": "value",
   "kpiLabel": "قيمة المخزون",
   "fields": [
    {
     "k": "name",
     "label": "الخامة",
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
     "label": "المتاح",
     "type": "num"
    },
    {
     "k": "min",
     "label": "الحد الأدنى",
     "type": "num"
    },
    {
     "k": "kind",
     "label": "النوع",
     "type": "select",
     "options": [
      "لوح كونتر",
      "لوح موسكي",
      "زان",
      "ألواح مضغوطة",
      "أكسسوار",
      "دهان"
     ]
    },
    {
     "k": "size",
     "label": "المقاس/السُمك",
     "type": "text"
    }
   ],
   "short": "الخامات"
  },
  {
   "k": "appts",
   "t": "appt",
   "label": "قياسات وبروفات",
   "one": "ميعاد",
   "icon": "appt",
   "home": true,
   "homeTitle": "مواعيد النهاردة",
   "nav": false,
   "short": "مواعيد"
  },
  {
   "k": "staff",
   "t": "staff",
   "label": "الورشة",
   "one": "نجار",
   "icon": "staff",
   "nav": false,
   "short": "صنايعية"
  },
  {
   "k": "quotes",
   "t": "list",
   "label": "مقايسة النجارة",
   "one": "بند",
   "nav": false,
   "fields": [
    {
     "k": "name",
     "label": "البند",
     "type": "text",
     "req": true
    },
    {
     "k": "qty",
     "label": "الكمية",
     "type": "num"
    },
    {
     "k": "unit",
     "label": "الوحدة",
     "type": "text"
    },
    {
     "k": "price",
     "label": "سعر الوحدة",
     "type": "num",
     "money": true
    }
   ],
   "short": "مقايسة"
  },
  {
   "k": "stages",
   "t": "list",
   "label": "تشغيل الورشة",
   "one": "مرحلة",
   "nav": false,
   "fields": [
    {
     "k": "name",
     "label": "المرحلة",
     "type": "text",
     "req": true
    },
    {
     "k": "worker",
     "label": "الصنايعي",
     "type": "text"
    },
    {
     "k": "status",
     "label": "الحالة",
     "type": "select",
     "options": [
      "لسه",
      "شغال",
      "خلص"
     ]
    },
    {
     "k": "note",
     "label": "ملاحظة",
     "type": "text"
    }
   ],
   "short": "الورشة"
  }
 ],
 "tabs": [
  "jobs",
  "units",
  "parts"
 ]
};
