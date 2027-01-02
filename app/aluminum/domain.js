window.DOMAIN = {
 "slug": "aluminum",
 "name": "ألومنيوم برو",
 "demoName": "ألومنيوم الأمانة",
 "sub": "ورشة ألومنيوم ومطابخ — مقاسات وتركيب ومخزون من الموبايل",
 "brand": "#475569",
 "brandDark": "#334155",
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
  "label": "أوردرات الشغل",
  "one": "أوردر",
  "title": "name",
  "sub": "phone",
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
    "k": "address",
    "label": "العنوان",
    "type": "text"
   },
   {
    "k": "job",
    "label": "نوع الشغل",
    "type": "select",
    "options": [
     "شبابيك ألومنيوم",
     "مطبخ ألومنيوم",
     "باب ألومنيوم",
     "حماية وشيش",
     "صيانة"
    ]
   },
   {
    "k": "size",
    "label": "المقاسات",
    "type": "text"
   },
   {
    "k": "total",
    "label": "قيمة الأوردر",
    "type": "num",
    "money": true
   },
   {
    "k": "profile",
    "label": "نوع القطاع",
    "type": "select",
    "options": [
     "ألومنيوم أبيض",
     "ألومنيوم أسود",
     "ألومنيوم خشبي",
     "بولي فينيل"
    ]
   },
   {
    "k": "glass",
    "label": "نوع الزجاج",
    "type": "select",
    "options": [
     "سيكوريت ٦ مم",
     "سيكوريت ٨ مم",
     "دوبل جلاس",
     "عاكس",
     "بدون زجاج"
    ]
   },
   {
    "k": "units",
    "label": "عدد الوحدات",
    "type": "num"
   },
   {
    "k": "area",
    "label": "المساحة (م²)",
    "type": "num"
   },
   {
    "k": "color",
    "label": "اللون",
    "type": "text"
   }
  ]
 },
 "seed": {
  "records": [
   {
    "name": "سامي عبد الله",
    "phone": "01011223344",
    "address": "سموحة — عمارة ١٢",
    "job": "شبابيك ألومنيوم",
    "size": "٣ شبابيك ١٥٠×١٢٠",
    "total": 9600,
    "profile": "ألومنيوم أبيض",
    "glass": "سيكوريت ٦ مم",
    "units": 3,
    "area": 6.5,
    "color": "أبيض"
   },
   {
    "name": "منى رشدي",
    "phone": "01122334455",
    "address": "سيدي جابر",
    "job": "مطبخ ألومنيوم",
    "size": "مطبخ ٣ متر",
    "total": 24500,
    "profile": "ألومنيوم أسود",
    "glass": "سيكوريت ٨ مم",
    "units": 1,
    "area": 9.0,
    "color": "أسود"
   },
   {
    "name": "شركة النور",
    "phone": "01233445566",
    "address": "المندرة",
    "job": "حماية وشيش",
    "size": "بلكونة ٤ متر",
    "total": 5200,
    "profile": "ألومنيوم خشبي",
    "glass": "دوبل جلاس",
    "units": 2,
    "area": 8.0,
    "color": "خشبي"
   },
   {
    "name": "هشام فتحي",
    "phone": "01099887766",
    "address": "العجمي",
    "job": "باب ألومنيوم",
    "size": "باب ٩٠×٢٢٠",
    "total": 4300,
    "profile": "بولي فينيل",
    "glass": "سيكوريت ٦ مم",
    "units": 1,
    "area": 2.0,
    "color": "أبيض"
   },
   {
    "name": "عيادة د. سلمى",
    "phone": "01155667788",
    "address": "سموحة",
    "job": "صيانة",
    "size": "ضبط ٤ شبابيك",
    "total": 900,
    "profile": "ألومنيوم أبيض",
    "glass": "بدون زجاج",
    "units": 4,
    "area": 3.5,
    "color": "رمادي"
   },
   {
    "name": "مطعم البحر",
    "phone": "01277889900",
    "address": "المنتزه",
    "job": "حماية وشيش",
    "size": "واجهة ٦ متر",
    "total": 7800,
    "profile": "ألومنيوم أسود",
    "glass": "عاكس",
    "units": 2,
    "area": 12.0,
    "color": "أسود"
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 3000,
    "daysAgo": 1,
    "note": "مقدم"
   },
   {
    "r": 2,
    "amount": 1500,
    "daysAgo": 3,
    "note": "مقدم"
   },
   {
    "r": 5,
    "amount": 2500,
    "daysAgo": 0,
    "note": "دفعة"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "jobs": [
    {
     "cname": "سامي عبد الله",
     "cphone": "01011223344",
     "items": "شبابيك ألومنيوم ٣ قطع",
     "site": "سموحة",
     "status": "شغال",
     "price": 9600,
     "daysAgo": 1
    },
    {
     "cname": "منى رشدي",
     "cphone": "01122334455",
     "items": "مطبخ ألومنيوم ٣ متر",
     "site": "سيدي جابر",
     "status": "جديد",
     "price": 24500,
     "daysAgo": 0
    },
    {
     "cname": "شركة النور",
     "cphone": "01233445566",
     "items": "حماية وشيش بلكونة",
     "site": "المندرة",
     "status": "مستني قطع",
     "price": 5200,
     "daysAgo": 2
    }
   ],
   "suppliers": [
    {
     "name": "القطاعات المصرية",
     "phone": "01001234567"
    },
    {
     "name": "الألوميتال الحديث",
     "phone": "01122334455"
    }
   ],
   "procs": [
    {
     "name": "شباك ألومنيوم (المتر)",
     "price": 1200,
     "unit": "متر"
    },
    {
     "name": "مطبخ ألومنيوم (المتر)",
     "price": 2800,
     "unit": "متر"
    },
    {
     "name": "باب ألومنيوم",
     "price": 4300,
     "unit": "باب"
    },
    {
     "name": "حماية وشيش (المتر)",
     "price": 950,
     "unit": "متر"
    },
    {
     "name": "تركيب وشبك ناموسية",
     "price": 650,
     "unit": "قطعة"
    },
    {
     "name": "زيارة مقاسات",
     "price": 150,
     "unit": "زيارة"
    }
   ],
   "parts": [
    {
     "name": "قطاع ألومنيوم أبيض",
     "price": 420,
     "cost": 330,
     "qty": 46,
     "min": 20
    },
    {
     "name": "قطاع ألومنيوم أسود",
     "price": 470,
     "cost": 370,
     "qty": 28,
     "min": 15
    },
    {
     "name": "زجاج سيكوريت 6 مل",
     "price": 520,
     "cost": 420,
     "qty": 18,
     "min": 10
    },
    {
     "name": "شبك ناموسية",
     "price": 180,
     "cost": 120,
     "qty": 34,
     "min": 15
    },
    {
     "name": "أوكرال (زوج)",
     "price": 260,
     "cost": 190,
     "qty": 22,
     "min": 10
    },
    {
     "name": "سيلكون ومحابس",
     "price": 90,
     "cost": 55,
     "qty": 60,
     "min": 25
    }
   ],
   "purchases": [
    {
     "name": "توريد قطاع أبيض",
     "supplier": "القطاعات المصرية",
     "item": "قطاع أبيض ٦ سم",
     "qty": 120,
     "cost": 330,
     "status": "وصل المخزن",
     "daysAgo": 2
    },
    {
     "name": "توريد زجاج سيكوريت",
     "supplier": "الألوميتال الحديث",
     "item": "سيكوريت ٦ مم",
     "qty": 40,
     "cost": 420,
     "status": "اتطلب من المورد",
     "daysAgo": 0
    }
   ]
  }
 },
 "mods": [
  {
   "k": "jobs",
   "t": "job",
   "label": "أوردرات الشغل",
   "short": "أوردرات",
   "one": "أوردر",
   "icon": "job",
   "kpi": "open",
   "kpiLabel": "أوردر مفتوح",
   "statuses": [
    "جديد",
    "شغال",
    "مستني قطع",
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
   "warrantyDays": 365,
   "fields": [
    {
     "k": "unitId",
     "label": "العميل",
     "type": "ref"
    }
   ],
   "deviceLabel": "الشغل",
   "wa": "أهلاً {name}، أوردر {device} حالته: {status}. وعد التنفيذ {due}. القيمة {price}. — {shop}",
   "quick": [
    {
     "label": "زيارة مقاس",
     "price": 150,
     "issue": "زيارة مقاسات"
    },
    {
     "label": "تركيب شباك",
     "price": 300,
     "issue": "تركيب شباك"
    },
    {
     "label": "صيانة وضبط",
     "price": 250,
     "issue": "صيانة"
    },
    {
     "label": "تغيير زجاج",
     "price": 450,
     "issue": "تغيير زجاج"
    },
    {
     "label": "زيارة مقاسات",
     "price": 150,
     "issue": "زيارة مقاسات"
    }
   ]
  },
  {
   "k": "procs",
   "t": "part",
   "label": "الخدمات والأسعار",
   "short": "خدمات",
   "one": "خدمة",
   "title": "name",
   "price": "price",
   "priceLabel": "السعر",
   "nav": true,
   "fields": [
    {
     "k": "name",
     "label": "اسم الخدمة",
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
   "k": "parts",
   "t": "part",
   "label": "المستلزمات",
   "short": "مستلزمات",
   "one": "صنف",
   "icon": "part",
   "kpi": "value",
   "kpiLabel": "قيمة المخزون",
   "fields": [
    {
     "k": "name",
     "label": "الصنف",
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
    }
   ]
  },
  {
   "k": "purchases",
   "t": "flow",
   "label": "توريد القطاعات",
   "short": "توريد",
   "one": "توريد",
   "statuses": [
    "مطلوب",
    "اتطلب من المورد",
    "وصل المخزن"
   ],
   "chips": [
    "n",
    "y",
    "g"
   ],
   "fields": [
    {
     "k": "supplier",
     "label": "المورد",
     "type": "text"
    },
    {
     "k": "item",
     "label": "الصنف",
     "type": "text"
    },
    {
     "k": "qty",
     "label": "الكمية (متر)",
     "type": "num"
    }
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
  }
 ],
 "tabs": [
  "jobs",
  "procs"
 ],
 "cats": [
  {
   "k": "windows",
   "label": "شبابيك",
   "img": "../../assets/cat/aluminum/windows.jpg"
  },
  {
   "k": "doors",
   "label": "أبواب",
   "img": "../../assets/cat/aluminum/doors.jpg"
  },
  {
   "k": "kitchen",
   "label": "مطابخ",
   "img": "../../assets/cat/aluminum/kitchen.jpg"
  },
  {
   "k": "facade",
   "label": "واجهات",
   "img": "../../assets/cat/aluminum/facade.jpg"
  },
  {
   "k": "canopy",
   "label": "مظلات وسواتر",
   "img": "../../assets/cat/aluminum/canopy.jpg"
  }
 ]
};
