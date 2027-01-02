window.DOMAIN = {
  hero: '../../assets/hero/mobile.jpg',
  cats: [
    { k: 'phones', label: 'موبايلات', img: '../../assets/cat/mobile/phones.jpg' },
    { k: 'chargers', label: 'شواحن وإكسسوارات', img: '../../assets/cat/mobile/chargers.jpg' },
    { k: 'repair', label: 'صيانة', img: '../../assets/cat/mobile/repair.jpg' },
    { k: 'screens', label: 'شاشات', img: '../../assets/cat/mobile/screens.jpg' },
  ],

 "slug": "mobile",
 "name": "موبايلات برو",
 demoName: 'موبايلات المصرية',
 "sub": "أجهزة وإكسسوارات ومخزون من الموبايل",
 "brand": "#1e293b",
 "brandDark": "#0f172a",
 "brandSoft": "#e2e8f0",
 "units": {
  "one": "جهاز",
  "two": "جهازين",
  "many": "أجهزة"
 },
 "record": {
  "key": "items",
  "label": "الأجهزة",
  "one": "جهاز",
  "title": "name",
  "sub": "",
  "fields": [
   {
    "k": "name",
    "label": "اسم الجهاز",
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
  "enabled": true,
  "qty": "qty",
  "price": "price",
  "cost": "cost",
  "min": "min"
 },
 "seed": {
  "records": [
   {
    "name": "شاشة حماية زجاج",
    "price": 150,
    "cost": 60,
    "qty": 40,
    "min": 10
   },
   {
    "name": "جراب سيليكون",
    "price": 120,
    "cost": 45,
    "qty": 35,
    "min": 10
   },
   {
    "name": "شاحن سريع 25 واط",
    "price": 450,
    "cost": 300,
    "qty": 18,
    "min": 6
   },
   {
    "name": "كابل تايب سي",
    "price": 90,
    "cost": 40,
    "qty": 50,
    "min": 15
   },
   {
    "name": "سماعة بلوتوث",
    "price": 850,
    "cost": 610,
    "qty": 9,
    "min": 4
   },
   {
    "name": "باور بانك 10000",
    "price": 700,
    "cost": 520,
    "qty": 7,
    "min": 4
   },
   {
    "name": "هاند فري سلك",
    "price": 75,
    "cost": 32,
    "qty": 30,
    "min": 10
   },
   {
    "name": "موبايل 128 جيجا",
    "price": 12500,
    "cost": 11200,
    "qty": 2,
    "min": 2
   },
   {
    "name": "ساعة ذكية",
    "price": 1900,
    "cost": 1450,
    "qty": 3,
    "min": 3
   },
   {
    "name": "ستاند موبايل",
    "price": 60,
    "cost": 22,
    "qty": 0,
    "min": 8
   }
  ],
  "payments": [
   {
    "r": 7,
    "amount": 2000,
    "daysAgo": 3,
    "note": "دفعة على الحساب"
   },
   {
    "r": 4,
    "amount": 300,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 4,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 3,
    "qty": 3,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 2,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 7,
    "qty": 1,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 1,
    "qty": 2,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": []
 },
 "mods": [
  {
   "k": "repairs",
   "t": "job",
   "noRec": true,
   "label": "استلام صيانة",
   "one": "جهاز",
   "kpi": "open",
   "kpiLabel": "جهاز في الصيانة",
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
   "warrantyDays": 30,
   "fields": [
    {
     "k": "cname",
     "label": "اسم العميل",
     "type": "text",
     "req": true
    },
    {
     "k": "phone",
     "label": "موبايل العميل",
     "type": "tel"
    },
    {
     "k": "imei",
     "label": "السيريال",
     "type": "text"
    },
    {
     "k": "issue",
     "label": "العطل",
     "type": "text"
    },
    {
     "k": "partPrice",
     "label": "تكلفة القطعة",
     "type": "num",
     "money": true
    }
   ],
   "wa": "أهلاً {name}، جهازك في {shop} حالته: {status}. التسليم {due}. التكلفة {price}.",
   "quick": [
    {
     "label": "تغيير شاشة",
     "price": 900,
     "issue": "تغيير شاشة"
    },
    {
     "label": "تغيير بطارية",
     "price": 350,
     "issue": "تغيير بطارية"
    },
    {
     "label": "فحص جهاز",
     "price": 100,
     "issue": "فحص"
    }
   ],
   "seed": [
    {
     "cname": "محمد سعيد",
     "phone": "01011223344",
     "device": "آيفون 11",
     "imei": "356789112233445",
     "issue": "شاشة مكسورة",
     "tech": "أيمن",
     "price": 1800,
     "dueIn": 1,
     "status": "شغال",
     "daysAgo": 1
    },
    {
     "cname": "هدى مصطفى",
     "phone": "01277889900",
     "device": "سامسونج A52",
     "imei": "357811223344556",
     "issue": "بطارية بتنفد بسرعة",
     "tech": "أيمن",
     "price": 350,
     "status": "اتسلّم",
     "deliveredAgo": 1,
     "warrantyDays": 30,
     "daysAgo": 3
    },
    {
     "cname": "كريم عادل",
     "phone": "01155667788",
     "device": "شاومي ريدمي",
     "imei": "358922334455667",
     "issue": "مش بيفتح",
     "tech": "أيمن",
     "price": 400,
     "dueIn": 2,
     "status": "مستني قطع",
     "daysAgo": 2
    }
   ],
   "deviceLabel": "الجهاز"
  },
  {
   "k": "parts",
   "t": "part",
   "label": "قطع غيار الصيانة",
   "one": "قطعة",
   "kpi": "value",
   "kpiLabel": "قيمة قطع الغيار",
   "seed": [
    {
     "name": "شاشة آيفون 11",
     "qty": 2,
     "min": 1,
     "cost": 1100,
     "price": 1800,
     "supplier": "مورد الشاشات"
    },
    {
     "name": "بطارية سامسونج A52",
     "qty": 5,
     "min": 2,
     "cost": 180,
     "price": 350,
     "supplier": "مورد البطاريات"
    },
    {
     "name": "كونكتر شحن تايب سي",
     "qty": 8,
     "min": 3,
     "cost": 40,
     "price": 120,
     "supplier": "مورد الإكسسوار"
    }
   ]
  },
  {
   "k": "appts",
   "t": "appt",
   "label": "مواعيد العملاء",
   "one": "ميعاد",
   "icon": "appt",
   "noRec": true,
   "fields": [
    {
     "k": "name",
     "label": "اسم العميل",
     "type": "text"
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    }
   ],
   "seed": [
    {
     "name": "محمد سعيد",
     "phone": "01011223344",
     "dateIn": 0,
     "time": "14:00",
     "service": "استلام جهاز بعد الصيانة",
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
   "sub": "role",
   "seed": [
    {
     "name": "أيمن",
     "phone": "01099887766",
     "role": "فني موبايلات",
     "pct": 15
    }
   ]
  }
 ]
};
