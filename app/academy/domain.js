window.DOMAIN = {
 "slug": "academy",
 "name": "أكاديمية برو",
 "demoName": "أكاديمية النجوم",
 "sub": "أكاديمية برو — كورسات ومجموعات وحضور واشتراك شهري",
 "brand": "#15803d",
 "brandDark": "#166534",
 "brandSoft": "#dcfce7",
 "hero": "../../assets/sectors/academy/hero.jpg",
 "units": {
  "one": "لاعب",
  "two": "لاعبين",
  "many": "لاعبين"
 },
 "record": {
  "key": "trainees",
  "label": "اللاعبين",
  "one": "لاعب",
  "title": "name",
  "sub": "phone",
  "fields": [
   {
    "k": "name",
    "label": "اسم اللاعب",
    "type": "text",
    "req": true
   },
   {
    "k": "phone",
    "label": "موبايل ولي الأمر",
    "type": "tel"
   },
   {
    "k": "group",
    "label": "المجموعة",
    "type": "text"
   },
   {
    "k": "birth",
    "label": "سنة الميلاد",
    "type": "num"
   },
   {
    "k": "sport",
    "label": "اللعبة",
    "type": "select",
    "options": [
     "كورة قدم",
     "سباحة",
     "كرة سلة",
     "جمباز",
     "تنس"
    ]
   },
   {
    "k": "fee",
    "label": "الاشتراك الشهري",
    "type": "num",
    "money": true
   }
  ]
 },
 "attendance": {
  "enabled": true,
  "label": "حضور النهاردة"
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
    "name": "يوسف أحمد",
    "phone": "01011223344",
    "group": "مواليد ٢٠١٤ — أ",
    "birth": 2014,
    "sport": "كورة قدم",
    "fee": 600
   },
   {
    "name": "عمر سامي",
    "phone": "01122334455",
    "group": "مواليد ٢٠١٤ — أ",
    "birth": 2014,
    "sport": "كورة قدم",
    "fee": 600
   },
   {
    "name": "مالك حسام",
    "phone": "01233445566",
    "group": "مواليد ٢٠١٦ — ب",
    "birth": 2016,
    "sport": "كورة قدم",
    "fee": 550
   },
   {
    "name": "ليلى منير",
    "phone": "01099887766",
    "group": "سباحة — بنات",
    "birth": 2013,
    "sport": "سباحة",
    "fee": 800
   },
   {
    "name": "زياد فتحي",
    "phone": "01155667788",
    "group": "سباحة — أولاد",
    "birth": 2012,
    "sport": "سباحة",
    "fee": 800
   },
   {
    "name": "حبيبة رضا",
    "phone": "01277889900",
    "group": "جمباز",
    "birth": 2015,
    "sport": "جمباز",
    "fee": 700
   },
   {
    "name": "سيف طارق",
    "phone": "01000223344",
    "group": "مواليد ٢٠١٦ — ب",
    "birth": 2016,
    "sport": "كورة قدم",
    "fee": 550
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 600,
    "daysAgo": 3,
    "note": "اشتراك يناير"
   },
   {
    "r": 3,
    "amount": 800,
    "daysAgo": 1,
    "note": "اشتراك يناير"
   },
   {
    "r": 1,
    "amount": 300,
    "daysAgo": 5,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [],
  "att": [
   {
    "r": 0,
    "daysAgo": 0,
    "status": "present"
   },
   {
    "r": 1,
    "daysAgo": 0,
    "status": "present"
   },
   {
    "r": 2,
    "daysAgo": 0,
    "status": "absent"
   },
   {
    "r": 0,
    "daysAgo": 1,
    "status": "present"
   },
   {
    "r": 4,
    "daysAgo": 1,
    "status": "present"
   },
   {
    "r": 5,
    "daysAgo": 1,
    "status": "late"
   }
  ],
  "mods": {
   "courses": [
    {
     "name": "مواليد ٢٠١٤ — أ",
     "coach": "كابتن أحمد",
     "days": "السبت والثلاثاء",
     "time": "5 م",
     "capacity": 20,
     "price": 600
    },
    {
     "name": "مواليد ٢٠١٦ — ب",
     "coach": "كابتن محمود",
     "days": "الأحد والأربع",
     "time": "4 م",
     "capacity": 18,
     "price": 550
    },
    {
     "name": "سباحة — بنات",
     "coach": "كابتن هبة",
     "days": "الجمعة والسبت",
     "time": "10 ص",
     "capacity": 12,
     "price": 800
    },
    {
     "name": "سباحة — أولاد",
     "coach": "كابتن كريم",
     "days": "الجمعة والسبت",
     "time": "11 ص",
     "capacity": 12,
     "price": 800
    },
    {
     "name": "جمباز",
     "coach": "كابتن سلمى",
     "days": "الاثنين والخميس",
     "time": "5 م",
     "capacity": 15,
     "price": 700
    }
   ],
   "sessions": [
    {
     "r": 0,
     "dateIn": 0,
     "time": "17:00",
     "service": "تمرين مجموعة ٢٠١٤",
     "status": "مؤكد"
    },
    {
     "r": 3,
     "dateIn": 1,
     "time": "10:00",
     "service": "تمرين سباحة",
     "status": "مؤكد"
    },
    {
     "r": 5,
     "dateIn": 2,
     "time": "17:00",
     "service": "تمرين جمباز",
     "status": "مؤكد"
    }
   ],
   "subs": [
    {
     "cname": "يوسف أحمد",
     "cphone": "01011223344",
     "plan": "اشتراك شهري",
     "price": 600,
     "everyMonths": 1,
     "inDays": 5,
     "visits": 0
    },
    {
     "cname": "ليلى منير",
     "cphone": "01099887766",
     "plan": "اشتراك شهري",
     "price": 800,
     "everyMonths": 1,
     "inDays": 9,
     "visits": 0
    },
    {
     "cname": "عمر سامي",
     "cphone": "01122334455",
     "plan": "اشتراك شهري",
     "price": 600,
     "everyMonths": 1,
     "inDays": -2,
     "visits": 0
    }
   ],
   "coaches": [
    {
     "name": "كابتن أحمد",
     "phone": "01099887766",
     "role": "مدرب كورة قدم"
    },
    {
     "name": "كابتن هبة",
     "phone": "01155667788",
     "role": "مدربة سباحة"
    },
    {
     "name": "كابتن سلمى",
     "phone": "01233445566",
     "role": "مدربة جمباز"
    }
   ],
   "services": [
    {
     "name": "اشتراك شهري كورة",
     "price": 600,
     "unit": "شهر"
    },
    {
     "name": "اشتراك شهري سباحة",
     "price": 800,
     "unit": "شهر"
    },
    {
     "name": "حصة فردية",
     "price": 250,
     "unit": "حصة"
    },
    {
     "name": "طقم تدريب",
     "price": 450,
     "unit": "طقم"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "courses",
   "t": "list",
   "label": "المجموعات",
   "one": "مجموعة",
   "home": true,
   "homeTitle": "المجموعات",
   "fields": [
    {
     "k": "name",
     "label": "اسم المجموعة",
     "type": "text",
     "req": true
    },
    {
     "k": "coach",
     "label": "المدرب"
    },
    {
     "k": "days",
     "label": "الأيام"
    },
    {
     "k": "time",
     "label": "الميعاد"
    },
    {
     "k": "capacity",
     "label": "السعة",
     "type": "num"
    },
    {
     "k": "price",
     "label": "الاشتراك",
     "type": "num",
     "money": true
    }
   ]
  },
  {
   "k": "sessions",
   "t": "sched",
   "label": "التمارين",
   "one": "تمرين",
   "home": true,
   "homeTitle": "تمارين النهاردة",
   "fields": [
    {
     "k": "service",
     "label": "التمرين"
    }
   ]
  },
  {
   "k": "subs",
   "t": "recur",
   "label": "الاشتراكات",
   "one": "اشتراك",
   "home": true,
   "homeTitle": "اشتراكات مستحقة",
   "soonDays": 7,
   "fields": [
    {
     "k": "plan",
     "label": "نوع الاشتراك",
     "type": "select",
     "options": [
      "اشتراك شهري",
      "اشتراك ربع سنوي",
      "حصة فردية"
     ]
    }
   ],
   "priceLabel": "قيمة الاشتراك",
   "wa": "أهلاً {name}، اشتراك {plan} مستحق {date} بمبلغ {price}. — {shop}"
  },
  {
   "k": "coaches",
   "t": "list",
   "label": "المدربين",
   "one": "مدرب",
   "customer": false,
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
     "k": "role",
     "label": "التخصص"
    }
   ]
  },
  {
   "k": "services",
   "t": "part",
   "label": "الأسعار",
   "one": "خدمة",
   "title": "name",
   "price": "price",
   "priceLabel": "السعر",
   "nav": true
  }
 ],
 "tabs": [
  "courses",
  "sessions",
  "subs"
 ]
};
