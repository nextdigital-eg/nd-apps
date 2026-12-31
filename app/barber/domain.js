window.DOMAIN = {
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
 "seed": {
 "records": [
  {
   "name": "نادر ياسر",
   "phone": "01020000000",
   "service": "قص",
   "fee": 80,
   "lastVisit": 0,
   "pref": "صباحاً"
  },
  {
   "name": "رفعت مصطفى",
   "phone": "01020137731",
   "service": "قص + دقن",
   "fee": 120,
   "lastVisit": -1,
   "pref": "بعد الظهر"
  },
  {
   "name": "صبري زكي",
   "phone": "01020275462",
   "service": "صبغة",
   "fee": 250,
   "lastVisit": -2,
   "pref": "صباحاً"
  },
  {
   "name": "لطفي حسن",
   "phone": "01020413193",
   "service": "قص",
   "fee": 80,
   "lastVisit": -3,
   "pref": "بعد الظهر"
  },
  {
   "name": "مهند صبري",
   "phone": "01020550924",
   "service": "قص + دقن",
   "fee": 120,
   "lastVisit": -4,
   "pref": "صباحاً"
  },
  {
   "name": "بسام سعيد",
   "phone": "01020688655",
   "service": "صبغة",
   "fee": 250,
   "lastVisit": -5,
   "pref": "بعد الظهر"
  },
  {
   "name": "رمضان عمر",
   "phone": "01020826386",
   "service": "قص",
   "fee": 80,
   "lastVisit": -6,
   "pref": "صباحاً"
  },
  {
   "name": "عبد الله شريف",
   "phone": "01020964117",
   "service": "قص + دقن",
   "fee": 120,
   "lastVisit": -7,
   "pref": "بعد الظهر"
  },
  {
   "name": "كمال رضا",
   "phone": "01021101848",
   "service": "صبغة",
   "fee": 250,
   "lastVisit": -8,
   "pref": "صباحاً"
  },
  {
   "name": "موسى فتحي",
   "phone": "01021239579",
   "service": "قص",
   "fee": 80,
   "lastVisit": -9,
   "pref": "بعد الظهر"
  },
  {
   "name": "زكريا ياسر",
   "phone": "01021377310",
   "service": "قص + دقن",
   "fee": 120,
   "lastVisit": -10,
   "pref": "صباحاً"
  },
  {
   "name": "عادل مصطفى",
   "phone": "01021515041",
   "service": "صبغة",
   "fee": 250,
   "lastVisit": -11,
   "pref": "بعد الظهر"
  },
  {
   "name": "سيد زكي",
   "phone": "01021652772",
   "service": "قص",
   "fee": 80,
   "lastVisit": -12,
   "pref": "صباحاً"
  },
  {
   "name": "أيمن حسن",
   "phone": "01021790503",
   "service": "قص + دقن",
   "fee": 120,
   "lastVisit": -13,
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
 "att": [],
 "mods": {
  "appts": [
   {
    "r": 0,
    "customerName": "نادر ياسر",
    "service": "قص",
    "barber": "عم صابر",
    "chair": "كرسي ١",
    "price": 80,
    "time": "11:00",
    "status": "مؤكد",
    "daysAgo": -2,
    "summary": "قص · عم صابر · كرسي ١"
   },
   {
    "r": 5,
    "customerName": "بسام سعيد",
    "service": "قص + دقن",
    "barber": "أحمد",
    "chair": "كرسي ٢",
    "price": 120,
    "time": "12:20",
    "status": "مؤكد",
    "daysAgo": -1,
    "summary": "قص + دقن · أحمد · كرسي ٢"
   },
   {
    "r": 10,
    "customerName": "زكريا ياسر",
    "service": "صبغة",
    "barber": "محمد الحلاق",
    "chair": "كرسي ٣",
    "price": 250,
    "time": "13:40",
    "status": "حضر",
    "daysAgo": 0,
    "summary": "صبغة · محمد الحلاق · كرسي ٣"
   },
   {
    "r": 1,
    "customerName": "رفعت مصطفى",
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
    "r": 6,
    "customerName": "رمضان عمر",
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
    "r": 11,
    "customerName": "عادل مصطفى",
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
    "r": 2,
    "customerName": "صبري زكي",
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
    "r": 7,
    "customerName": "عبد الله شريف",
    "service": "صبغة",
    "barber": "أحمد",
    "chair": "كرسي ٢",
    "price": 250,
    "time": "14:20",
    "status": "مؤكد",
    "daysAgo": -2,
    "summary": "صبغة · أحمد · كرسي ٢"
   },
   {
    "r": 12,
    "customerName": "سيد زكي",
    "service": "تسريح",
    "barber": "محمد الحلاق",
    "chair": "كرسي ٣",
    "price": 60,
    "time": "15:40",
    "status": "حضر",
    "daysAgo": -1,
    "summary": "تسريح · محمد الحلاق · كرسي ٣"
   },
   {
    "r": 3,
    "customerName": "لطفي حسن",
    "service": "تقليم دقن",
    "barber": "عم صابر",
    "chair": "كرسي ١",
    "price": 50,
    "time": "13:00",
    "status": "مؤكد",
    "daysAgo": 0,
    "summary": "تقليم دقن · عم صابر · كرسي ١"
   },
   {
    "r": 8,
    "customerName": "كمال رضا",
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
    "r": 13,
    "customerName": "أيمن حسن",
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
    "r": 4,
    "customerName": "مهند صبري",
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
    "r": 9,
    "customerName": "موسى فتحي",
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
    "r": 0,
    "customerName": "نادر ياسر",
    "service": "تقليم دقن",
    "barber": "محمد الحلاق",
    "chair": "كرسي ٣",
    "price": 50,
    "time": "17:40",
    "status": "حضر",
    "daysAgo": -2,
    "summary": "تقليم دقن · محمد الحلاق · كرسي ٣"
   },
   {
    "r": 5,
    "customerName": "بسام سعيد",
    "service": "قص",
    "barber": "عم صابر",
    "chair": "كرسي ١",
    "price": 80,
    "time": "15:00",
    "status": "مؤكد",
    "daysAgo": -1,
    "summary": "قص · عم صابر · كرسي ١"
   },
   {
    "r": 10,
    "customerName": "زكريا ياسر",
    "service": "قص + دقن",
    "barber": "أحمد",
    "chair": "كرسي ٢",
    "price": 120,
    "time": "16:20",
    "status": "مؤكد",
    "daysAgo": 0,
    "summary": "قص + دقن · أحمد · كرسي ٢"
   },
   {
    "r": 1,
    "customerName": "رفعت مصطفى",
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
    "r": 6,
    "customerName": "رمضان عمر",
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
    "r": 11,
    "customerName": "عادل مصطفى",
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
    "r": 2,
    "customerName": "صبري زكي",
    "service": "قص",
    "barber": "محمد الحلاق",
    "chair": "كرسي ٣",
    "price": 80,
    "time": "19:40",
    "status": "حضر",
    "daysAgo": 4,
    "summary": "قص · محمد الحلاق · كرسي ٣"
   },
   {
    "r": 7,
    "customerName": "عبد الله شريف",
    "service": "قص + دقن",
    "barber": "عم صابر",
    "chair": "كرسي ١",
    "price": 120,
    "time": "17:00",
    "status": "مؤكد",
    "daysAgo": -2,
    "summary": "قص + دقن · عم صابر · كرسي ١"
   },
   {
    "r": 12,
    "customerName": "سيد زكي",
    "service": "صبغة",
    "barber": "أحمد",
    "chair": "كرسي ٢",
    "price": 250,
    "time": "18:20",
    "status": "مؤكد",
    "daysAgo": -1,
    "summary": "صبغة · أحمد · كرسي ٢"
   },
   {
    "r": 3,
    "customerName": "لطفي حسن",
    "service": "تسريح",
    "barber": "محمد الحلاق",
    "chair": "كرسي ٣",
    "price": 60,
    "time": "19:40",
    "status": "حضر",
    "daysAgo": 0,
    "summary": "تسريح · محمد الحلاق · كرسي ٣"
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
     "tone": "active"
    },
    {
     "k": "ملغي",
     "label": "ملغي",
     "tone": "done"
    }
   ],
   "fields": [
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
 ],
 "tabs": [
  "appts",
  "visits",
  "packages"
 ]
};
