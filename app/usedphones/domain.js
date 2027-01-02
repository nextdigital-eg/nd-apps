window.DOMAIN = {
  hero: '../../assets/hero/usedphones.jpg',
  cats: [
    { k: 'buy', label: 'شراء', img: '../../assets/cat/usedphones/buy.jpg' },
    { k: 'sell', label: 'بيع', img: '../../assets/cat/usedphones/sell.jpg' },
    { k: 'warranty', label: 'ضمان', img: '../../assets/cat/usedphones/warranty.jpg' },
    { k: 'tradein', label: 'استبدال', img: '../../assets/cat/usedphones/tradein.jpg' },
    { k: 'chargers', label: 'شواحن', img: '../../assets/cat/usedphones/chargers.jpg' },
  ],

 "slug": "usedphones",
 "name": "موبايلات مستعملة برو",
 demoName: 'موبايلات مستعملة',
 "sub": "موبايلات مستعملة ومخزون وبيع من الموبايل",
 "brand": "#0e7490",
 "brandDark": "#155e75",
 "brandSoft": "#cffafe",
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
    "name": "آيفون 11 64 جيجا",
    "price": 9500,
    "cost": 8200,
    "qty": 3,
    "min": 2
   },
   {
    "name": "آيفون 12 128 جيجا",
    "price": 14500,
    "cost": 12800,
    "qty": 2,
    "min": 2
   },
   {
    "name": "سامسونج A52",
    "price": 5200,
    "cost": 4300,
    "qty": 4,
    "min": 2
   },
   {
    "name": "شاومي نوت 11",
    "price": 3800,
    "cost": 3100,
    "qty": 5,
    "min": 2
   },
   {
    "name": "أوبو A57",
    "price": 3400,
    "cost": 2800,
    "qty": 3,
    "min": 2
   },
   {
    "name": "تابلت سامسونج",
    "price": 6500,
    "cost": 5400,
    "qty": 2,
    "min": 2
   },
   {
    "name": "آيفون X 64 جيجا",
    "price": 6200,
    "cost": 5200,
    "qty": 0,
    "min": 2
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 2000,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 2,
    "amount": 1500,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 3,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 4,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 0,
    "qty": 1,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 1,
    "qty": 1,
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
   "label": "فحص وصيانة",
   "one": "جهاز",
   "kpi": "open",
   "kpiLabel": "جهاز تحت الفحص",
   "kpi2": "month",
   "statuses": [
    "جديد",
    "فحص",
    "شغال",
    "مستني قطع",
    "اتسلّم"
   ],
   "chips": [
    "n",
    "b",
    "y",
    "r",
    "g"
   ],
   "warrantyDays": 90,
   "fields": [
    {
     "k": "cname",
     "label": "اسم العميل / البائع",
     "type": "text",
     "req": true
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    },
    {
     "k": "imei",
     "label": "السيريال",
     "type": "text"
    },
    {
     "k": "battery",
     "label": "صحة البطارية ٪",
     "type": "num"
    },
    {
     "k": "source",
     "label": "مصدر الجهاز (شراء من عميل / مخزني)",
     "type": "text"
    },
    {
     "k": "issue",
     "label": "ملاحظات الفحص",
     "type": "text"
    },
    {
     "k": "price",
     "label": "المبلغ",
     "type": "num",
     "money": true,
     "req": false
    }
   ],
   "wa": "أهلاً {name}، جهازك عند {shop}: {status}. التسليم {due}. القيمة {price}. والضمان بعد التسليم 3 شهور.",
   "quick": [
    {
     "label": "فحص جهاز مستعمل",
     "price": 0,
     "issue": "فحص شامل"
    },
    {
     "label": "تغيير بطارية",
     "price": 400,
     "issue": "تغيير بطارية"
    }
   ],
   "seed": [
    {
     "cname": "عمرو الشربيني",
     "phone": "01011223344",
     "device": "آيفون 12 برو",
     "imei": "351234567890123",
     "battery": 86,
     "source": "شراء من عميل",
     "issue": "فحص قبل البيع",
     "tech": "أيمن",
     "price": 0,
     "dueIn": 0,
     "status": "فحص",
     "daysAgo": 0
    },
    {
     "cname": "سلمى حسن",
     "phone": "01277889900",
     "device": "أوبو A78",
     "imei": "352345678901234",
     "battery": 74,
     "source": "مخزني",
     "issue": "تغيير بطارية",
     "tech": "أيمن",
     "price": 400,
     "status": "اتسلّم",
     "deliveredAgo": 2,
     "warrantyDays": 90,
     "daysAgo": 4
    }
   ],
   "deviceLabel": "الجهاز",
   "price": "price"
  },
  {
   "k": "parts",
   "t": "part",
   "label": "قطع غيار",
   "one": "قطعة",
   "kpi": "value",
   "kpiLabel": "قيمة قطع الغيار",
   "seed": [
    {
     "name": "بطارية آيفون 12",
     "qty": 3,
     "min": 2,
     "cost": 420,
     "price": 700,
     "supplier": "مورد البطاريات"
    },
    {
     "name": "شاشة أوبو A78",
     "qty": 2,
     "min": 1,
     "cost": 380,
     "price": 650,
     "supplier": "مورد الشاشات"
    }
   ],
   "fields": [
    {
     "k": "price",
     "label": "المبلغ",
     "type": "num",
     "money": true,
     "req": false
    }
   ],
   "price": "price"
  },
  {
   "k": "appts",
   "t": "appt",
   "label": "مواعيد",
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
    },
    {
     "k": "price",
     "label": "المبلغ",
     "type": "num",
     "money": true,
     "req": false
    }
   ],
   "seed": [
    {
     "name": "عمرو الشربيني",
     "phone": "01011223344",
     "dateIn": 1,
     "time": "13:00",
     "service": "استلام الجهاز بعد الفحص",
     "status": "مؤكد"
    }
   ],
   "price": "price"
  },
  {
   "k": "staff",
   "t": "staff",
   "label": "الفنيين",
   "one": "فني",
   "icon": "staff",
   "seed": [
    {
     "name": "أيمن",
     "phone": "01099887766",
     "role": "فني فحص وصيانة",
     "pct": 15
    }
   ],
   "fields": [
    {
     "k": "price",
     "label": "المبلغ",
     "type": "num",
     "money": true,
     "req": false
    }
   ],
   "price": "price"
  }
 ]
};
