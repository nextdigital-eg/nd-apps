window.DOMAIN = {
  hero: '../../assets/hero/carpenter.jpg',
  cats: [
    { k: 'doors', label: 'أبواب', img: '../../assets/cat/carpenter/doors.jpg' },
    { k: 'kitchens', label: 'مطابخ', img: '../../assets/cat/carpenter/kitchens.jpg' },
    { k: 'wardrobe', label: 'دواليب', img: '../../assets/cat/carpenter/wardrobe.jpg' },
    { k: 'furniture', label: 'أثاث خشب', img: '../../assets/cat/carpenter/furniture.jpg' },
    { k: 'tools', label: 'عدد وورشة', img: '../../assets/cat/carpenter/tools.jpg' },
  ],

 "slug": "carpenter",
 "name": "نجار برو",
 "demoName": "نجارة الأمانة",
 "sub": "نجار برو — موبيليا وأبواب ومقاسات وتنفيذ",
 "brand": "#92400e",
 "brandDark": "#78350f",
 "brandSoft": "#fef3c7",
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
     "خشب مضغوط",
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
    "material": "خشب مضغوط",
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
     "daysAgo": 4
    },
    {
     "name": "منى عبد الله",
     "device": "دولاب غرفة نوم",
     "issue": "تنفيذ",
     "tech": "أسطى سيد",
     "price": 32000,
     "dueIn": 6,
     "status": "دهان",
     "daysAgo": 2
    },
    {
     "name": "شركة النور",
     "device": "١٢ باب شقة",
     "issue": "تنفيذ",
     "tech": "أسطى رمضان",
     "price": 48000,
     "dueIn": 9,
     "status": "جديد",
     "daysAgo": 0
    }
   ],
   "units": [
    {
     "customerId": "#0",
     "brand": "مطبخ أرو",
     "model": "أرو",
     "serial": "101",
     "btu": "٣٢٠×٢٤٠",
     "gasType": "لاكيه",
     "installDate": "2027-01-01",
     "warrantyYears": 12
    },
    {
     "customerId": "#1",
     "brand": "دولاب",
     "model": "كونتر",
     "serial": "102",
     "btu": "٢٠٠×٦٠",
     "gasType": "دهان",
     "installDate": "2027-01-02",
     "warrantyYears": 12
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
     "name": "لوح خشب مضغوط",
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
    }
   ],
   "deviceLabel": "القطعة",
   "wa": "أهلاً {name}، {device} حالته: {status}. وعد التسليم {due}. — {shop}",
   "title": "device"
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
     "type": "ref",
     "mod": "orders"
    },
    {
     "k": "brand",
     "label": "القطعة",
     "type": "text"
    },
    {
     "k": "model",
     "label": "الخامة",
     "type": "text"
    },
    {
     "k": "serial",
     "label": "رقم الأوردر",
     "type": "text"
    },
    {
     "k": "btu",
     "label": "المقاس",
     "type": "text"
    },
    {
     "k": "gasType",
     "label": "التشطيب",
     "type": "text"
    },
    {
     "k": "installDate",
     "label": "تاريخ الاستلام",
     "type": "date"
    },
    {
     "k": "warrantyYears",
     "label": "ضمان (شهور)",
     "type": "num"
    }
   ]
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
    }
   ]
  },
  {
   "k": "appts",
   "t": "appt",
   "label": "قياسات وبروفات",
   "one": "ميعاد",
   "icon": "appt",
   "home": true,
   "homeTitle": "مواعيد النهاردة"
  },
  {
   "k": "staff",
   "t": "staff",
   "label": "الورشة",
   "one": "نجار",
   "icon": "staff"
  }
 ],
 "tabs": [
  "jobs",
  "units",
  "parts"
 ]
};
