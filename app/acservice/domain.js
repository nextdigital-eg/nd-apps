window.DOMAIN = {
  hero: '../../assets/hero/acservice.jpg',
  cats: [
    { k: 'install', label: 'تركيب', img: '../../assets/cat/acservice/install.jpg' },
    { k: 'cleaning', label: 'تنظيف', img: '../../assets/cat/acservice/cleaning.jpg' },
    { k: 'split', label: 'تكييف سبليت', img: '../../assets/cat/acservice/split.jpg' },
    { k: 'parts', label: 'قطع غيار', img: '../../assets/cat/acservice/parts.jpg' },
    { k: 'repair', label: 'صيانة', img: '../../assets/cat/acservice/repair.jpg' },
  ],

 "slug": "acservice",
 "name": "صيانة تكييف برو",
 demoName: 'تكييف الأمانة',
 "sub": "أوردرات صيانة وقطع غيار وحسابات",
 "brand": "#57534e",
 "brandDark": "#44403c",
 "brandSoft": "#e7e5e4",
 "units": {
  "one": "أوردر",
  "two": "أوردرين",
  "many": "أوردرات"
 },
 "record": {
  "key": "orders",
  "label": "الأوردرات",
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
    "type": "text"
   },
   {
    "k": "service",
    "label": "نوع الخدمة",
    "type": "text"
   },
   {
    "k": "total",
    "label": "قيمة الأوردر",
    "type": "num",
    "money": true
   }
  ]
 },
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
 "seed": {
  "records": [
   {
    "name": "سيد شعبان",
    "phone": "01011223344",
    "service": "تنظيف وشحن فريون",
    "total": 450
   },
   {
    "name": "منى عمر",
    "phone": "01277889900",
    "service": "تركيب تكييف",
    "total": 900
   },
   {
    "name": "هبة طارق",
    "phone": "01155667788",
    "service": "صيانة دورية",
    "total": 300
   },
   {
    "name": "ريم جابر",
    "phone": "01555443322",
    "service": "تغيير كباس",
    "total": 2200
   },
   {
    "name": "نادية عبد الله",
    "phone": "01099887766",
    "service": "تنظيف وشحن فريون",
    "total": 450
   },
   {
    "name": "رانيا سمير",
    "phone": "01233445566",
    "service": "فك وتركيب",
    "total": 700
   }
  ],
  "payments": [
   {
    "r": 1,
    "amount": 400,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 5,
    "amount": 300,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [],
  "att": []
 },
 "mods": [
  {
   "k": "procs",
   "seed": [
    {"name": "تنظيف وشحن فريون", "price": 450, "unit": "تكييف"},
    {"name": "تركيب تكييف", "price": 900, "unit": "تكييف"},
    {"name": "صيانة دورية", "price": 300, "unit": "تكييف"},
    {"name": "تغيير كباس", "price": 2200, "unit": "تكييف"},
    {"name": "فك وتركيب", "price": 700, "unit": "تكييف"}
   ],
   "t": "part",
   "label": "الخدمات والأسعار",
   "one": "خدمة",
   "title": "name",
   "price": "price",
   "priceLabel": "السعر",
   "nav": true,
   "fields": [
    {"k": "name", "label": "اسم الخدمة", "type": "text", "req": true},
    {"k": "price", "label": "السعر", "type": "num", "money": true},
    {"k": "unit", "label": "الوحدة", "type": "text"}
   ]
  },
  {
   "k": "jobs",
   "t": "job",
   "label": "أوردرات الشغل",
   "one": "أوردر",
   "two": "أوردرين",
   "icon": "job",
   "kpi": "open",
   "kpiLabel": "أوردر مفتوح",
   "kpi2": "month",
   "statuses": [
    "جديد",
    "شغال",
    "مستني قطع",
    "خلص",
    "اتسلّم"
   ],
   "chips": [
    "n",
    "b",
    "y",
    "g",
    "n"
   ],
   "warrantyDays": 90,
   "fields": [
    {
     "k": "unitId",
     "label": "الوحدة",
     "type": "ref",
     "mod": "units"
    },
    {
     "k": "gas",
     "label": "نوع الشحنة (فريون)",
     "type": "text"
    },
    {
     "k": "units",
     "label": "عدد الوحدات",
     "type": "num"
    }
   ],
   "wa": "أهلاً {name}، أوردر {device} عندنا حالته: {status}. وعد التسليم {due}. القيمة {price}. — {shop}",
   "quick": [
    {
     "label": "شحن فريون",
     "price": 450,
     "issue": "شحن فريون"
    },
    {
     "label": "تنظيف وصيانة",
     "price": 300,
     "issue": "تنظيف وصيانة"
    },
    {
     "label": "تركيب وحدة",
     "price": 900,
     "issue": "تركيب وحدة جديدة"
    }
   ],
   "seed": [
    {
     "r": 0,
     "device": "تكييف شارب 1.5 حصان",
     "unitId": "#1",
     "issue": "مش ببرد",
     "tech": "محمد فني",
     "price": 450,
     "dueIn": 0,
     "status": "شغال",
     "gas": "R410",
     "units": 1,
     "daysAgo": 1
    },
    {
     "r": 1,
     "device": "تكييف كاريير 2.25",
     "unitId": "#2",
     "issue": "تركيب وحدة جديدة",
     "tech": "أحمد فني",
     "price": 900,
     "dueIn": 1,
     "status": "جديد",
     "gas": "R32",
     "units": 1,
     "daysAgo": 0
    },
    {
     "r": 3,
     "device": "تكييف ٣ حصان",
     "issue": "تغيير كباس",
     "tech": "محمد فني",
     "price": 2200,
     "dueIn": 2,
     "status": "مستني قطع",
     "units": 1,
     "daysAgo": 3
    },
    {
     "r": 4,
     "device": "تكييف شارب 1.5",
     "issue": "تنظيف وصيانة",
     "tech": "أحمد فني",
     "price": 300,
     "status": "اتسلّم",
     "deliveredAgo": 2,
     "warrantyDays": 90,
     "units": 1,
     "daysAgo": 5
    }
   ],
   "deviceLabel": "التكييف / الوحدة"
  },
  {
   "k": "units",
   "t": "asset",
   "label": "وحدات العملاء",
   "one": "وحدة",
   "icon": "asset",
   "title": "brand",
   "fields": [
    {
     "k": "customerId",
     "label": "العميل",
     "type": "ref",
     "mod": "orders"
    },
    {
     "k": "brand",
     "label": "الماركة",
     "type": "text"
    },
    {
     "k": "model",
     "label": "الموديل",
     "type": "text"
    },
    {
     "k": "serial",
     "label": "الرقم المسلسل",
     "type": "text"
    },
    {
     "k": "btu",
     "label": "القدرة (حصان)",
     "type": "text"
    },
    {
     "k": "gasType",
     "label": "نوع الشحنة",
     "type": "text"
    },
    {
     "k": "installDate",
     "label": "تاريخ التركيب",
     "type": "date"
    },
    {
     "k": "warrantyYears",
     "label": "سنوات الضمان",
     "type": "num"
    }
   ],
   "seed": [
    {
     "customerId": "#0",
     "brand": "شارب",
     "model": "١٢٠٠٠ وحدة",
     "serial": "88231",
     "btu": "1.5",
     "gasType": "R410",
     "installDate": "2024-06-12",
     "warrantyYears": 5
    },
    {
     "customerId": "#3",
     "brand": "ماركة معروفة",
     "model": "S4-Q12",
     "serial": "55210",
     "btu": "3",
     "gasType": "R32",
     "installDate": "2023-05-02",
     "warrantyYears": 3
    },
    {
     "customerId": "#5",
     "brand": "كاريير",
     "model": "42QHC",
     "serial": "11902",
     "btu": "2.25",
     "gasType": "R410",
     "installDate": "2025-07-20",
     "warrantyYears": 5
    }
   ]
  },
  {
   "k": "contracts",
   "t": "contract",
   "label": "عقود الصيانة",
   "one": "عقد",
   "icon": "contract",
   "kpi": "urgent",
   "kpiLabel": "عقود مستحقة",
   "every": 6,
   "seed": [
    {
     "r": 0,
     "every": 6,
     "nextIn": 3,
     "price": 1200,
     "visits": 2
    },
    {
     "r": 2,
     "every": 6,
     "nextIn": 20,
     "price": 900,
     "visits": 1
    }
   ]
  },
  {
   "k": "parts",
   "t": "part",
   "label": "قطع الغيار",
   "one": "قطعة",
   "icon": "part",
   "kpi": "value",
   "kpiLabel": "قيمة قطع الغيار",
   "seed": [
    {
     "name": "كباس ١.٥ حصان",
     "qty": 3,
     "min": 2,
     "cost": 1400,
     "price": 2200,
     "supplier": "الشرق للتكييف"
    },
    {
     "name": "شحنة فريون R410 (كجم)",
     "qty": 8,
     "min": 4,
     "cost": 280,
     "price": 450,
     "supplier": "الشرق للتكييف"
    },
    {
     "name": "موتور مروحة خارجي",
     "qty": 2,
     "min": 3,
     "cost": 520,
     "price": 850,
     "supplier": "الخليج"
    },
    {
     "name": "فلتر هواء",
     "qty": 15,
     "min": 5,
     "cost": 40,
     "price": 120,
     "supplier": "الخليج"
    },
    {
     "name": "ريموت شارب أصلي",
     "qty": 4,
     "min": 2,
     "cost": 90,
     "price": 200,
     "supplier": "الشرق للتكييف"
    }
   ]
  },
  {
   "k": "appts",
   "t": "appt",
   "label": "زيارات ميدانية",
   "one": "زيارة",
   "icon": "appt",
   "seed": [
    {
     "r": 2,
     "dateIn": 0,
     "time": "11:00",
     "service": "فحص دوري",
     "status": "مؤكد"
    },
    {
     "r": 5,
     "dateIn": 0,
     "time": "16:30",
     "service": "شحن فريون",
     "status": "مؤكد"
    },
    {
     "r": 1,
     "dateIn": 1,
     "time": "10:00",
     "service": "تركيب",
     "status": "مؤكد"
    }
   ]
  },
  {
   "k": "staff",
   "t": "staff",
   "label": "الفنيين",
   "one": "فني",
   "icon": "staff",
   "seed": [
    {
     "name": "محمد فني",
     "phone": "01099887766",
     "role": "فني تكييفات",
     "pct": 15
    },
    {
     "name": "أحمد فني",
     "phone": "01155667788",
     "role": "فني تركيب",
     "pct": 12
    },
    {
     "name": "سيد مساعد",
     "phone": "01233445566",
     "role": "مساعد",
     "pct": 8
    }
   ]
  }
 ]
};
