window.DOMAIN = {
  hero: '../../assets/hero/electrician.jpg',
  cats: [
    { k: 'wiring', label: 'أسلاك', img: '../../assets/cat/electrician/wiring.jpg' },
    { k: 'panel', label: 'لوحة كهرباء', img: '../../assets/cat/electrician/panel.jpg' },
    { k: 'lighting', label: 'إضاءة', img: '../../assets/cat/electrician/lighting.jpg' },
    { k: 'tools', label: 'عدة', img: '../../assets/cat/electrician/tools.jpg' },
    { k: 'sockets', label: 'مفاتيح', img: '../../assets/cat/electrician/sockets.jpg' }
  ],

 "slug": "electrician",
 "name": "Omnex Electrician",
 "demoName": "كهرباء الأمانة",
 "sub": "كهربائي برو — أعطال وتركيبات ومقايسات وعقود صيانة",
 "brand": "#ca8a04",
 "brandDark": "#a16207",
 "brandSoft": "#fef9c3",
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
     "عطل كهرباء",
     "تركيب لوحة",
     "تمديدات شقة",
     "صيانة دورية",
     "إنارة"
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
    "name": "سامي عبد الله",
    "phone": "01011223344",
    "address": "سموحة — عمارة ١٢",
    "job": "عطل كهرباء",
    "total": 450
   },
   {
    "name": "منى رشدي",
    "phone": "01122334455",
    "address": "سيدي جابر",
    "job": "تمديدات شقة",
    "total": 8500
   },
   {
    "name": "شركة النور",
    "phone": "01233445566",
    "address": "المندرة",
    "job": "تركيب لوحة",
    "total": 3200
   },
   {
    "name": "هشام فتحي",
    "phone": "01099887766",
    "address": "العجمي",
    "job": "إنارة خارجية",
    "total": 1800
   },
   {
    "name": "عيادة د. سلمى",
    "phone": "01155667788",
    "address": "سموحة",
    "job": "صيانة دورية",
    "total": 900
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 300,
    "daysAgo": 1,
    "note": "دفعة"
   },
   {
    "r": 2,
    "amount": 1500,
    "daysAgo": 3,
    "note": "مقدم"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "jobs": [
    {
     "name": "سامي عبد الله",
     "device": "عطل في لوحة الشقة",
     "issue": "قاطع بيقطع",
     "tech": "أسطى كريم",
     "price": 450,
     "dueIn": 0,
     "status": "شغال",
     "daysAgo": 1
    },
    {
     "name": "منى رشدي",
     "device": "تمديدات شقة ١٤٠م",
     "issue": "تمديدات كاملة",
     "tech": "أسطى كريم",
     "price": 8500,
     "dueIn": 5,
     "status": "جديد",
     "daysAgo": 0
    },
    {
     "name": "شركة النور",
     "device": "لوحة توزيع جديدة",
     "issue": "تركيب لوحة",
     "tech": "م. طارق",
     "price": 3200,
     "dueIn": 2,
     "status": "مستني قطع",
     "daysAgo": 2
    }
   ],
   "procs": [
    {
     "name": "زيارة فحص",
     "price": 200,
     "unit": "زيارة"
    },
    {
     "name": "تركيب نقطة إنارة",
     "price": 180,
     "unit": "نقطة"
    },
    {
     "name": "تركيب لوحة توزيع",
     "price": 2500,
     "unit": "لوحة"
    },
    {
     "name": "تمديدات شقة (نقطة)",
     "price": 150,
     "unit": "نقطة"
    }
   ],
   "parts": [
    {
     "name": "قاطع ٣٢ أمبير",
     "qty": 12,
     "min": 4,
     "cost": 180,
     "price": 280,
     "supplier": "الكهرباء الحديثة"
    },
    {
     "name": "سلك ٢ مم (لفة)",
     "qty": 6,
     "min": 3,
     "cost": 900,
     "price": 1300,
     "supplier": "الكهرباء الحديثة"
    },
    {
     "name": "مفتاح إنارة",
     "qty": 30,
     "min": 10,
     "cost": 35,
     "price": 70,
     "supplier": "الأدوات"
    }
   ],
   "appts": [
    {
     "r": 0,
     "dateIn": 0,
     "time": "10:00",
     "service": "فحص عطل",
     "status": "مؤكد"
    },
    {
     "r": 3,
     "dateIn": 1,
     "time": "13:00",
     "service": "تركيب إنارة",
     "status": "مؤكد"
    }
   ],
   "contracts": [
    {
     "r": 2,
     "every": 6,
     "nextIn": 10,
     "price": 1200,
     "visits": 1
    }
   ],
   "staff": [
    {
     "name": "أسطى كريم",
     "phone": "01099887766",
     "role": "كهربائي منازل",
     "pct": 20
    },
    {
     "name": "م. طارق",
     "phone": "01155667788",
     "role": "لوحات وتمديدات",
     "pct": 15
    }
   ]
  }
 },
 "mods": [
  {
   "k": "jobs",
   "t": "job",
   "label": "أوردرات الشغل",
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
   "warrantyDays": 90,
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
     "label": "زيارة فحص",
     "price": 200,
     "issue": "فحص عطل"
    },
    {
     "label": "تركيب نقطة",
     "price": 180,
     "issue": "تركيب نقطة إنارة"
    }
   ],
   "title": "device"
  },
  {
   "k": "procs",
   "t": "part",
   "label": "الخدمات والأسعار",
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
   "k": "appts",
   "t": "appt",
   "label": "زيارات",
   "one": "زيارة",
   "icon": "appt",
   "home": true,
   "homeTitle": "زيارات النهاردة"
  },
  {
   "k": "contracts",
   "t": "contract",
   "label": "عقود الصيانة",
   "one": "عقد",
   "icon": "contract",
   "kpi": "urgent",
   "kpiLabel": "عقود مستحقة",
   "every": 6
  },
  {
   "k": "staff",
   "t": "staff",
   "label": "الفنيين",
   "one": "فني",
   "icon": "staff"
  }
 ],
 "tabs": [
  "jobs",
  "appts",
  "parts"
 ]
};
