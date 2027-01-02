window.DOMAIN = {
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
    "name": "موبايل ذكي ١٢٨ جيجا",
    "img": "../../assets/food/mobile/phone.jpg",
    "price": 6500,
    "cost": 5100,
    "qty": 6,
    "min": 2
   },
   {
    "name": "موبايل ٢٥٦ جيجا",
    "img": "../../assets/food/mobile/phone2.jpg",
    "price": 9800,
    "cost": 7900,
    "qty": 4,
    "min": 1
   },
   {
    "name": "شاحن سريع ٢٥ واط",
    "img": "../../assets/food/mobile/charger.jpg",
    "price": 250,
    "cost": 160,
    "qty": 30,
    "min": 8
   },
   {
    "name": "كابل شحن تايب سي",
    "img": "../../assets/food/mobile/cable.jpg",
    "price": 75,
    "cost": 40,
    "qty": 60,
    "min": 15
   },
   {
    "name": "كابل شحن مايكرو",
    "img": "../../assets/food/mobile/micro.jpg",
    "price": 65,
    "cost": 35,
    "qty": 60,
    "min": 15
   },
   {
    "name": "باور بانك ١٠٠٠٠",
    "img": "../../assets/food/mobile/powerbank.jpg",
    "price": 450,
    "cost": 300,
    "qty": 20,
    "min": 6
   },
   {
    "name": "سماعة بلوتوث",
    "img": "../../assets/food/mobile/earbuds.jpg",
    "price": 680,
    "cost": 470,
    "qty": 16,
    "min": 5
   },
   {
    "name": "سماعة أذن سلكية",
    "img": "../../assets/food/mobile/earphones.jpg",
    "price": 120,
    "cost": 70,
    "qty": 40,
    "min": 10
   },
   {
    "name": "ساعة ذكية",
    "img": "../../assets/food/mobile/watch.jpg",
    "price": 950,
    "cost": 700,
    "qty": 10,
    "min": 3
   },
   {
    "name": "حامل موبايل",
    "img": "../../assets/food/mobile/holder.jpg",
    "price": 110,
    "cost": 60,
    "qty": 35,
    "min": 10
   },
   {
    "name": "جراب سيليكون",
    "img": "../../assets/food/mobile/case.jpg",
    "price": 90,
    "cost": 45,
    "qty": 45,
    "min": 12
   },
   {
    "name": "سكرين حماية",
    "img": "../../assets/food/mobile/protector.jpg",
    "price": 60,
    "cost": 25,
    "qty": 50,
    "min": 15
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
     "label": "IMEI",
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
     "device": "آيفون ١١",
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
     "name": "شاشة آيفون ١١",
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
