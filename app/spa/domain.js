window.DOMAIN = {
 "slug": "spa",
 "name": "سبا برو",
 "demoName": "سبا الياسمين",
 "sub": "سبا برو — مساج وجلسات وكروت اشتراك من الموبايل",
 "brand": "#7e22ce",
 "brandDark": "#6b21a8",
 "brandSoft": "#f3e8ff",
 "hero": "../../assets/sectors/spa/hero.jpg",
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
    "type": "tel"
   },
   {
    "k": "prefer",
    "label": "الخدمة المفضلة",
    "type": "text"
   },
   {
    "k": "notes",
    "label": "ملاحظات (حساسية / ضغط)",
    "type": "text"
   }
  ]
 },
 "attendance": {
  "enabled": true,
  "label": "جلسات النهاردة"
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
    "name": "منى عبد الرحمن",
    "phone": "01011223344",
    "prefer": "مساج استرخائي ٦٠",
    "notes": "ضغط منخفض"
   },
   {
    "name": "هالة سمير",
    "phone": "01122334455",
    "prefer": "مساج بالأحجار",
    "notes": ""
   },
   {
    "name": "أحمد فتحي",
    "phone": "01233445566",
    "prefer": "مساج رياضي",
    "notes": "إصابة قديمة في الكتف"
   },
   {
    "name": "سارة منير",
    "phone": "01099887766",
    "prefer": "تنظيف بشرة",
    "notes": "بشرة حساسة"
   },
   {
    "name": "نيفين رضا",
    "phone": "01155667788",
    "prefer": "كارت ١٠ جلسات",
    "notes": ""
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 600,
    "daysAgo": 2,
    "note": "جلسة"
   },
   {
    "r": 4,
    "amount": 4500,
    "daysAgo": 1,
    "note": "كارت ١٠ جلسات"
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
    "r": 2,
    "daysAgo": 0,
    "status": "present"
   },
   {
    "r": 1,
    "daysAgo": 1,
    "status": "present"
   },
   {
    "r": 3,
    "daysAgo": 1,
    "status": "absent"
   }
  ],
  "mods": {
   "appts": [
    {
     "r": 0,
     "dateIn": 0,
     "time": "13:00",
     "service": "مساج استرخائي ٦٠",
     "status": "مؤكد",
     "who": "أ. هدى"
    },
    {
     "r": 1,
     "dateIn": 0,
     "time": "16:00",
     "service": "مساج بالأحجار",
     "status": "مؤكد",
     "who": "أ. منال"
    },
    {
     "r": 2,
     "dateIn": 1,
     "time": "18:30",
     "service": "مساج رياضي",
     "status": "مؤكد",
     "who": "أ. كريم"
    },
    {
     "r": 3,
     "dateIn": 1,
     "time": "12:00",
     "service": "تنظيف بشرة",
     "status": "مؤكد",
     "who": "أ. سلمى"
    }
   ],
   "cards": [
    {
     "cname": "نيفين رضا",
     "cphone": "01155667788",
     "pack": "كارت ١٠ مساج",
     "price": 4500,
     "everyMonths": 1,
     "inDays": 20,
     "visits": 6
    },
    {
     "cname": "هالة سمير",
     "cphone": "01122334455",
     "pack": "كارت ٥ جلسات",
     "price": 2500,
     "everyMonths": 1,
     "inDays": 12,
     "visits": 3
    }
   ],
   "services": [
    {
     "name": "مساج استرخائي ٦٠ دقيقة",
     "price": 600,
     "mins": 60
    },
    {
     "name": "مساج استرخائي ٩٠ دقيقة",
     "price": 850,
     "mins": 90
    },
    {
     "name": "مساج بالأحجار الساخنة",
     "price": 750,
     "mins": 75
    },
    {
     "name": "مساج رياضي",
     "price": 700,
     "mins": 60
    },
    {
     "name": "تنظيف بشرة عميق",
     "price": 500,
     "mins": 45
    },
    {
     "name": "حمام مغربي",
     "price": 650,
     "mins": 60
    }
   ],
   "staff": [
    {
     "name": "هدى",
     "phone": "01000223344",
     "role": "أخصائية مساج",
     "pct": 20
    },
    {
     "name": "منال",
     "phone": "01111334455",
     "role": "أخصائية بشرة",
     "pct": 20
    },
    {
     "name": "كريم",
     "phone": "01222445566",
     "role": "أخصائي مساج رياضي",
     "pct": 18
    }
   ]
  }
 },
 "mods": [
  {
   "k": "appts",
   "t": "sched",
   "label": "المواعيد",
   "one": "ميعاد",
   "home": true,
   "homeTitle": "مواعيد النهاردة",
   "fields": [
    {
     "k": "service",
     "label": "الخدمة"
    },
    {
     "k": "who",
     "label": "الأخصائي"
    }
   ],
   "wa": "أهلاً {name}، ميعادك {date} الساعة {time} لـ {service}. — {shop}"
  },
  {
   "k": "cards",
   "t": "recur",
   "label": "كروت الجلسات",
   "one": "كارت",
   "home": true,
   "homeTitle": "كروت قربت تخلص",
   "soonDays": 15,
   "hint": "كارت مدفوع مقدمًا ورصيد جلساته",
   "fields": [
    {
     "k": "pack",
     "label": "نوع الكارت",
     "type": "select",
     "options": [
      "كارت ٥ جلسات",
      "كارت ١٠ جلسات",
      "كارت ١٠ مساج"
     ]
    },
    {
     "k": "visits",
     "label": "الجلسات المتاحة",
     "type": "num"
    }
   ],
   "priceLabel": "قيمة الكارت",
   "wa": "أهلاً {name}، رصيد كارت {pack} باقي له {visits} جلسة. — {shop}"
  },
  {
   "k": "services",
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
     "k": "mins",
     "label": "المدة (دقيقة)",
     "type": "num"
    }
   ]
  },
  {
   "k": "staff",
   "t": "list",
   "label": "الأخصائيين",
   "one": "أخصائي",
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
    },
    {
     "k": "pct",
     "label": "نسبة الأخصائي %",
     "type": "num"
    }
   ]
  }
 ],
 "tabs": [
  "appts",
  "cards",
  "services"
 ]
};
