window.DOMAIN = {
 /* كرت الحلاقة: 8 أختام = حلاقة مجانية (QR) */
 "loyalty": { "enabled": true, "label": "كرت الحلاقة", "kind": "stamps", "target": 8, "reward": "حلاقة مجانية" },
 "slug": "barber",
 "name": "حلاق برو",
 demoName: 'حلاق الأناقة',
 "sub": "عميل دائم وحضور وحساب شهري من الموبايل",
 "brand": "#334155",
 "brandDark": "#1e293b",
 "brandSoft": "#e2e8f0",
 "units": {
  "one": "عميل",
  "two": "عميلين",
  "many": "عملاء"
 },
 "record": {
  "key": "clients",
  "label": "العملاء",
  "one": "عميل",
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
    "label": "الخدمة",
    "type": "text"
   },
   {
    "k": "fee",
    "label": "قيمة الحساب",
    "type": "num",
    "money": true
   },
   {
    "k": "lastVisit",
    "label": "آخر زيارة",
    "type": "date"
   },
   {
    "k": "pref",
    "label": "تفضيله",
    "type": "text"
   }
  ]
 },
 "attendance": {
  "enabled": true,
  "label": "زيارات النهاردة"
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
 "services": [
  {
    "name": "قص شعر رجالي",
    "price": 80,
    "on": true
  },
  {
    "name": "حلاقة ذقن بالموس",
    "price": 60,
    "img": "../../assets/food/barber/razor.webp",
    "on": true
  },
  {
    "name": "تصفيف بالسيشوار",
    "price": 70,
    "img": "../../assets/food/barber/dryer.webp",
    "on": true
  },
  {
    "name": "تمشيط وتصفيف",
    "price": 40,
    "img": "../../assets/food/barber/comb.webp",
    "on": true
  },
  {
    "name": "صبغة وتلوين",
    "price": 250,
    "img": "../../assets/food/barber/tint.webp",
    "on": true
  },
  {
    "name": "تنظيف بشرة",
    "price": 180,
    "img": "../../assets/food/barber/bowls.webp",
    "on": true
  },
  {
    "name": "قص أطفال",
    "price": 60,
    "on": true
  },
  {
    "name": "مساج رأس",
    "price": 100,
    "on": true
  }
],
 "seed": {
  "services": [
  {
    "name": "قص شعر رجالي",
    "price": 80,
    "on": true
  },
  {
    "name": "حلاقة ذقن بالموس",
    "price": 60,
    "img": "../../assets/food/barber/razor.webp",
    "on": true
  },
  {
    "name": "تصفيف بالسيشوار",
    "price": 70,
    "img": "../../assets/food/barber/dryer.webp",
    "on": true
  },
  {
    "name": "تمشيط وتصفيف",
    "price": 40,
    "img": "../../assets/food/barber/comb.webp",
    "on": true
  },
  {
    "name": "صبغة وتلوين",
    "price": 250,
    "img": "../../assets/food/barber/tint.webp",
    "on": true
  },
  {
    "name": "تنظيف بشرة",
    "price": 180,
    "img": "../../assets/food/barber/bowls.webp",
    "on": true
  },
  {
    "name": "قص أطفال",
    "price": 60,
    "on": true
  },
  {
    "name": "مساج رأس",
    "price": 100,
    "on": true
  }
],
 "records": [
  {
   "name": "أيمن حسن",
   "clientId": "cl1",
   "phone": "01020000000",
   "service": "قص",
   "fee": 80,
   "lastVisit": 0,
   "pref": "صباحاً"
  },
  {
   "name": "بسام رضا",
   "clientId": "cl2",
   "phone": "01020137731",
   "service": "قص + دقن",
   "fee": 120,
   "lastVisit": -1,
   "pref": "بعد الظهر"
  },
  {
   "name": "رفعت عمر",
   "clientId": "cl3",
   "phone": "01020275462",
   "service": "صبغة",
   "fee": 250,
   "lastVisit": -2,
   "pref": "صباحاً"
  },
  {
   "name": "رمضان صبري",
   "clientId": "cl4",
   "phone": "01020413193",
   "service": "قص",
   "fee": 80,
   "lastVisit": -3,
   "pref": "بعد الظهر"
  },
  {
   "name": "زكريا مصطفى",
   "clientId": "cl5",
   "phone": "01020550924",
   "service": "قص + دقن",
   "fee": 120,
   "lastVisit": -4,
   "pref": "صباحاً"
  },
  {
   "name": "عادل فتحي",
   "clientId": "cl6",
   "phone": "01020688655",
   "service": "صبغة",
   "fee": 250,
   "lastVisit": -5,
   "pref": "بعد الظهر"
  },
  {
   "name": "سيد ياسر",
   "clientId": "cl7",
   "phone": "01020826386",
   "service": "قص",
   "fee": 80,
   "lastVisit": -6,
   "pref": "صباحاً"
  },
  {
   "name": "نادر سعيد",
   "clientId": "cl8",
   "phone": "01020964117",
   "service": "قص + دقن",
   "fee": 120,
   "lastVisit": -7,
   "pref": "بعد الظهر"
  },
  {
   "name": "مهند زكي",
   "phone": "01021101848",
   "service": "صبغة",
   "fee": 250,
   "lastVisit": -8,
   "pref": "صباحاً"
  },
  {
   "name": "كمال شريف",
   "phone": "01021239579",
   "service": "قص",
   "fee": 80,
   "lastVisit": -9,
   "pref": "بعد الظهر"
  },
  {
   "name": "موسى حسن",
   "phone": "01021377310",
   "service": "قص + دقن",
   "fee": 120,
   "lastVisit": -10,
   "pref": "صباحاً"
  },
  {
   "name": "لطفي رضا",
   "phone": "01021515041",
   "service": "صبغة",
   "fee": 250,
   "lastVisit": -11,
   "pref": "بعد الظهر"
  },
  {
   "name": "صبري عمر",
   "phone": "01021652772",
   "service": "قص",
   "fee": 80,
   "lastVisit": -12,
   "pref": "صباحاً"
  },
  {
   "name": "حسن صبري",
   "phone": "01021790503",
   "service": "قص + دقن",
   "fee": 120,
   "lastVisit": -13,
   "pref": "بعد الظهر"
  },
  {
   "name": "طارق مصطفى",
   "phone": "01021928234",
   "service": "صبغة",
   "fee": 250,
   "lastVisit": -14,
   "pref": "صباحاً"
  },
  {
   "name": "عمرو فتحي",
   "phone": "01022065965",
   "service": "قص",
   "fee": 80,
   "lastVisit": -15,
   "pref": "بعد الظهر"
  },
  {
   "name": "شريف ياسر",
   "phone": "01022203696",
   "service": "قص + دقن",
   "fee": 120,
   "lastVisit": -16,
   "pref": "صباحاً"
  },
  {
   "name": "فارس سعيد",
   "phone": "01022341427",
   "service": "صبغة",
   "fee": 250,
   "lastVisit": -17,
   "pref": "بعد الظهر"
  },
  {
   "name": "أنس زكي",
   "phone": "01022479158",
   "service": "قص",
   "fee": 80,
   "lastVisit": -18,
   "pref": "صباحاً"
  },
  {
   "name": "زياد شريف",
   "phone": "01022616889",
   "service": "قص + دقن",
   "fee": 120,
   "lastVisit": -19,
   "pref": "بعد الظهر"
  },
  {
   "name": "ياسين حسن",
   "phone": "01022754620",
   "service": "صبغة",
   "fee": 250,
   "lastVisit": 0,
   "pref": "صباحاً"
  },
  {
   "name": "مالك رضا",
   "phone": "01022892351",
   "service": "قص",
   "fee": 80,
   "lastVisit": -1,
   "pref": "بعد الظهر"
  },
  {
   "name": "بدر عمر",
   "phone": "01023030082",
   "service": "قص + دقن",
   "fee": 120,
   "lastVisit": -2,
   "pref": "صباحاً"
  },
  {
   "name": "ريان صبري",
   "phone": "01023167813",
   "service": "صبغة",
   "fee": 250,
   "lastVisit": -3,
   "pref": "بعد الظهر"
  }
 ],
 "payments": [
  {
   "r": 1,
   "amount": 70,
   "daysAgo": 2,
   "note": "دفعة على الحساب"
  },
  {
   "r": 5,
   "amount": 200,
   "daysAgo": 1,
   "note": "دفعة جزئية"
  }
 ],
 "sales": [],
 "att": [{"r": 0, "daysAgo": 0}, {"r": 1, "daysAgo": 0}, {"r": 2, "daysAgo": 0}],
 "mods": {
   "clients": [
    {
     "id": "cl1",
     "name": "أيمن حسن",
     "clientId": "cl1",
     "phone": "01011223344",
     "since": "2024-03-12"
    },
    {
     "id": "cl2",
     "name": "بسام رضا",
     "clientId": "cl2",
     "phone": "01099887766",
     "since": "2024-07-01"
    },
    {
     "id": "cl3",
     "name": "رفعت عمر",
     "clientId": "cl3",
     "phone": "01144556677",
     "since": "2025-01-19"
    },
    {
     "id": "cl4",
     "name": "رمضان صبري",
     "clientId": "cl4",
     "phone": "01277889900",
     "since": "2025-04-06"
    },
    {
     "id": "cl5",
     "name": "زكريا مصطفى",
     "clientId": "cl5",
     "phone": "01066554433",
     "since": "2025-08-23"
    },
    {
     "id": "cl6",
     "name": "عادل فتحي",
     "clientId": "cl6",
     "phone": "01122334455",
     "since": "2025-11-11"
    },
    {
     "id": "cl7",
     "name": "سيد ياسر",
     "clientId": "cl7",
     "phone": "01288990011",
     "since": "2026-02-17"
    },
    {
     "id": "cl8",
     "name": "نادر سعيد",
     "clientId": "cl8",
     "phone": "01033445566",
     "since": "2026-06-29"
    }
   ],
  "appts": [
   {
    "r": 0,
    "customerName": "أيمن حسن",
    "clientId": "cl1",
    "service": "قص",
    "barber": "عم صابر",
    "chair": "كرسي ١",
    "price": 80,
    "time": "11:10",
    "status": "مؤكد",
    "daysAgo": -2,
    "summary": "قص · عم صابر · كرسي ١"
   },
   {
    "r": 1,
    "customerName": "بسام رضا",
    "clientId": "cl2",
    "service": "صبغة",
    "barber": "أحمد",
    "chair": "كرسي ٢",
    "price": 250,
    "time": "14:30",
    "status": "مؤكد",
    "daysAgo": -2,
    "summary": "صبغة · أحمد · كرسي ٢"
   },
   {
    "r": 2,
    "customerName": "رفعت عمر",
    "clientId": "cl3",
    "service": "قص + دقن",
    "barber": "عم صابر",
    "chair": "كرسي ١",
    "price": 120,
    "time": "17:10",
    "status": "مؤكد",
    "daysAgo": -2,
    "summary": "قص + دقن · عم صابر · كرسي ١"
   },
   {
    "r": 3,
    "customerName": "رمضان صبري",
    "clientId": "cl4",
    "service": "تقليم دقن",
    "barber": "محمد الحلاق",
    "chair": "كرسي ٣",
    "price": 50,
    "time": "17:50",
    "status": "حضر",
    "daysAgo": -2,
    "summary": "تقليم دقن · محمد الحلاق · كرسي ٣"
   },
   {
    "r": 4,
    "customerName": "زكريا مصطفى",
    "clientId": "cl5",
    "service": "قص + دقن",
    "barber": "أحمد",
    "chair": "كرسي ٢",
    "price": 120,
    "time": "12:30",
    "status": "مؤكد",
    "daysAgo": -1,
    "summary": "قص + دقن · أحمد · كرسي ٢"
   },
   {
    "r": 5,
    "customerName": "عادل فتحي",
    "clientId": "cl6",
    "service": "قص",
    "barber": "عم صابر",
    "chair": "كرسي ١",
    "price": 80,
    "time": "15:10",
    "status": "مؤكد",
    "daysAgo": -1,
    "summary": "قص · عم صابر · كرسي ١"
   },
   {
    "r": 6,
    "customerName": "سيد ياسر",
    "clientId": "cl7",
    "service": "تسريح",
    "barber": "محمد الحلاق",
    "chair": "كرسي ٣",
    "price": 60,
    "time": "15:50",
    "status": "حضر",
    "daysAgo": -1,
    "summary": "تسريح · محمد الحلاق · كرسي ٣"
   },
   {
    "r": 7,
    "customerName": "نادر سعيد",
    "clientId": "cl8",
    "service": "صبغة",
    "barber": "أحمد",
    "chair": "كرسي ٢",
    "price": 250,
    "time": "18:30",
    "status": "مؤكد",
    "daysAgo": -1,
    "summary": "صبغة · أحمد · كرسي ٢"
   },
   {
    "r": 8,
    "customerName": "مهند زكي",
    "service": "تقليم دقن",
    "barber": "عم صابر",
    "chair": "كرسي ١",
    "price": 50,
    "time": "13:10",
    "status": "مؤكد",
    "daysAgo": 0,
    "summary": "تقليم دقن · عم صابر · كرسي ١"
   },
   {
    "r": 9,
    "customerName": "كمال شريف",
    "service": "صبغة",
    "barber": "محمد الحلاق",
    "chair": "كرسي ٣",
    "price": 250,
    "time": "13:50",
    "status": "حضر",
    "daysAgo": 0,
    "summary": "صبغة · محمد الحلاق · كرسي ٣"
   },
   {
    "r": 10,
    "customerName": "موسى حسن",
    "service": "قص + دقن",
    "barber": "أحمد",
    "chair": "كرسي ٢",
    "price": 120,
    "time": "16:30",
    "status": "مؤكد",
    "daysAgo": 0,
    "summary": "قص + دقن · أحمد · كرسي ٢"
   },
   {
    "r": 11,
    "customerName": "لطفي رضا",
    "service": "تسريح",
    "barber": "محمد الحلاق",
    "chair": "كرسي ٣",
    "price": 60,
    "time": "19:50",
    "status": "حضر",
    "daysAgo": 0,
    "summary": "تسريح · محمد الحلاق · كرسي ٣"
   },
   {
    "r": 12,
    "customerName": "صبري عمر",
    "service": "تسريح",
    "barber": "عم صابر",
    "chair": "كرسي ١",
    "price": 60,
    "time": "11:00",
    "status": "مؤكد",
    "daysAgo": 1,
    "summary": "تسريح · عم صابر · كرسي ١"
   },
   {
    "r": 13,
    "customerName": "حسن صبري",
    "service": "قص",
    "barber": "أحمد",
    "chair": "كرسي ٢",
    "price": 80,
    "time": "14:20",
    "status": "مؤكد",
    "daysAgo": 1,
    "summary": "قص · أحمد · كرسي ٢"
   },
   {
    "r": 14,
    "customerName": "طارق مصطفى",
    "service": "صبغة",
    "barber": "محمد الحلاق",
    "chair": "كرسي ٣",
    "price": 250,
    "time": "17:40",
    "status": "حضر",
    "daysAgo": 1,
    "summary": "صبغة · محمد الحلاق · كرسي ٣"
   },
   {
    "r": 15,
    "customerName": "عمرو فتحي",
    "service": "تقليم دقن",
    "barber": "أحمد",
    "chair": "كرسي ٢",
    "price": 50,
    "time": "12:20",
    "status": "مؤكد",
    "daysAgo": 2,
    "summary": "تقليم دقن · أحمد · كرسي ٢"
   },
   {
    "r": 16,
    "customerName": "شريف ياسر",
    "service": "قص + دقن",
    "barber": "محمد الحلاق",
    "chair": "كرسي ٣",
    "price": 120,
    "time": "15:40",
    "status": "حضر",
    "daysAgo": 2,
    "summary": "قص + دقن · محمد الحلاق · كرسي ٣"
   },
   {
    "r": 17,
    "customerName": "فارس سعيد",
    "service": "تسريح",
    "barber": "عم صابر",
    "chair": "كرسي ١",
    "price": 60,
    "time": "17:00",
    "status": "مؤكد",
    "daysAgo": 2,
    "summary": "تسريح · عم صابر · كرسي ١"
   },
   {
    "r": 18,
    "customerName": "أنس زكي",
    "service": "قص",
    "barber": "محمد الحلاق",
    "chair": "كرسي ٣",
    "price": 80,
    "time": "13:40",
    "status": "حضر",
    "daysAgo": 3,
    "summary": "قص · محمد الحلاق · كرسي ٣"
   },
   {
    "r": 19,
    "customerName": "زياد شريف",
    "service": "صبغة",
    "barber": "عم صابر",
    "chair": "كرسي ١",
    "price": 250,
    "time": "15:00",
    "status": "مؤكد",
    "daysAgo": 3,
    "summary": "صبغة · عم صابر · كرسي ١"
   },
   {
    "r": 20,
    "customerName": "ياسين حسن",
    "service": "تقليم دقن",
    "barber": "أحمد",
    "chair": "كرسي ٢",
    "price": 50,
    "time": "18:20",
    "status": "مؤكد",
    "daysAgo": 3,
    "summary": "تقليم دقن · أحمد · كرسي ٢"
   },
   {
    "r": 21,
    "customerName": "مالك رضا",
    "service": "قص + دقن",
    "barber": "عم صابر",
    "chair": "كرسي ١",
    "price": 120,
    "time": "13:00",
    "status": "مؤكد",
    "daysAgo": 4,
    "summary": "قص + دقن · عم صابر · كرسي ١"
   },
   {
    "r": 22,
    "customerName": "بدر عمر",
    "service": "تسريح",
    "barber": "أحمد",
    "chair": "كرسي ٢",
    "price": 60,
    "time": "16:20",
    "status": "مؤكد",
    "daysAgo": 4,
    "summary": "تسريح · أحمد · كرسي ٢"
   },
   {
    "r": 23,
    "customerName": "ريان صبري",
    "service": "قص",
    "barber": "محمد الحلاق",
    "chair": "كرسي ٣",
    "price": 80,
    "time": "19:40",
    "status": "حضر",
    "daysAgo": 4,
    "summary": "قص · محمد الحلاق · كرسي ٣"
   }
  ],
  "visits": [
   {
    "r": 0,
    "service": "قص + دقن",
    "barber": "عم صابر",
    "tip": 20,
    "status": "بيتعمل",
    "price": 120,
    "daysAgo": 0,
    "chair": "كرسي ١"
   },
   {
    "r": 3,
    "service": "قص",
    "barber": "أحمد",
    "tip": 0,
    "status": "خلص",
    "price": 80,
    "daysAgo": 0,
    "chair": "كرسي ٢"
   }
  ],
  "packages": [
   {
    "r": 1,
    "plan": "4 قصات",
    "left": 1,
    "price": 300,
    "everyMonths": 2,
    "inDays": 5,
    "visits": 3
   },
   {
    "r": 4,
    "plan": "قص + دقن شهري",
    "left": 0,
    "price": 200,
    "everyMonths": 1,
    "inDays": -3,
    "visits": 1
   }
  ],
  "staff": [
   {
    "name": "إبراهيم فؤاد",
    "phone": "01099887711",
    "share": 50
   },
   {
    "name": "جرجس أنور",
    "phone": "01188776622",
    "share": 40
   }
  ],
  "expenses": [
   {
    "name": "إيجار المحل",
    "cost": 3500,
    "daysAgo": 5
   },
   {
    "name": "مستلزمات (ماكينة/أمواس)",
    "cost": 450,
    "daysAgo": 2
   }
  ]
 }
},
 "mods": [
  {
   "k": "appts",
   "title": "customerName",
   "sub": "summary",
   "t": "sched",
   "label": "المواعيد",
   "one": "ميعاد",
   "home": true,
   "homeTitle": "مواعيد النهاردة",
   "hint": "حجز بالوقت ومنع التعارض",
   "statuses": [
    {
     "k": "مؤكد",
     "label": "مؤكد",
     "tone": "new"
    },
    {
     "k": "حضر",
     "label": "حضر",
     "tone": "done"
    },
    {
     "k": "ملغي",
     "label": "ملغي",
     "tone": "cancel"
    }
   ],
   "fields": [
   {"k":"clientId","label":"العميل","type":"ref","mod":"clients"},
    {
     "k": "service",
     "label": "الخدمة",
     "type": "select",
     "options": [
      "قص",
      "قص + دقن",
      "دقن",
      "صبغة",
      "استشوار"
     ]
    },
    {
     "k": "barber",
     "label": "الحلاق"
    },
    {
     "k": "price",
     "label": "السعر",
     "type": "num"
    }
   ],
   "wa": "أهلاً {name}، ميعادك في {shop} {date} الساعة {time}. نأكده؟"
  },
  {
   "k": "visits",
   "t": "flow",
   "label": "تذاكر الزيارات",
   "one": "زيارة",
   "home": true,
   "homeTitle": "زيارات مفتوحة",
   "statuses": [
    {
     "k": "في الانتظار",
     "label": "في الانتظار",
     "tone": "new"
    },
    {
     "k": "بيتعمل",
     "label": "بيتعمل",
     "tone": "active"
    },
    {
     "k": "خلص",
     "label": "خلص",
     "tone": "done"
    }
   ],
   "fields": [
   {"k":"clientId","label":"العميل","type":"ref","mod":"clients"},
    {
     "k": "service",
     "label": "الخدمة"
    },
    {
     "k": "barber",
     "label": "الحلاق"
    },
    {
     "k": "tip",
     "label": "البقشيش",
     "type": "num"
    }
   ],
   "priceLabel": "قيمة الزيارة"
  },
  {
   "k": "packages",
   "t": "recur",
   "label": "الباقات المسبقة",
   "one": "باقة",
   "home": true,
   "homeTitle": "باقات قربت تخلص",
   "soonDays": 14,
   "hint": "5 قصات مقدمًا — أرخص للعميل وثابت لك",
   "fields": [
    {
     "k": "plan",
     "label": "الباقة",
     "type": "select",
     "options": [
      "4 قصات",
      "8 قصات",
      "قص + دقن شهري"
     ]
    },
    {
     "k": "left",
     "label": "الفاضل",
     "type": "num"
    }
   ],
   "priceLabel": "قيمة الباقة",
   "wa": "أهلاً {name}، باقتك في {shop} فاضل فيها {status}. تحب نحجزلك؟"
  },
  {
   "k": "staff",
   "t": "list",
   "label": "الحلاقين",
   "one": "حلاق",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "الاسم",
     "req": true
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    },
    {
     "k": "share",
     "label": "نسبة الحلاق %",
     "type": "num"
    }
   ]
  },
  {
   "k": "expenses",
   "t": "list",
   "label": "مصروفات",
   "one": "مصروف",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "البند",
     "req": true
    },
    {
     "k": "cost",
     "label": "المبلغ",
     "type": "num"
    }
   ]
  },
  {"seed": [
    {"name": "حلاقة شعر", "price": 80},
    {"name": "حلاقة دقن", "price": 50},
    {"name": "شعر ودقن", "price": 110},
    {"name": "ماسك وعلاج", "price": 120},
    {"name": "صبغة شعر", "price": 200}
   ], 
   "k": "procs",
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
  }
,
  {
   "k": "clients",
   "t": "customer",
   "label": "العملاء",
   "one": "عميل",
   "title": "name",
   "customer": true,
   "home": true,
   "homeTitle": "العملاء",
   "hint": "عميل مسجل، وطلباته وسجله",
   "fields": [
    {
     "k": "name",
     "label": "الاسم",
     "type": "text",
     "req": true
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    },
    {
     "k": "since",
     "label": "عميل من",
     "type": "date"
    }
   ],
   "short": "العملاء"
  } ],
 "tabs": [
  "appts",
  "visits",
  "packages"
 ]
};
