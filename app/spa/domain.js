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
   },
   {
    "k": "gender",
    "label": "النوع",
    "type": "select",
    "options": [
     "سيدة",
     "رجل"
    ]
   },
   {
    "k": "member",
    "label": "العضوية",
    "type": "select",
    "options": [
     "عادية",
     "فضية",
     "ذهبية"
    ]
   },
   {
    "k": "health",
    "label": "ملاحظات صحية",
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
  "label": "الدفعات",
  "deposit": {
   "enabled": true,
   "pct": 30,
   "amount": 50,
   "label": "عربون الحجز"
  }
 },
 "sales": {
  "enabled": false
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
    "name": "منى عبد الرحمن",
    "phone": "01011223344",
    "prefer": "مساج استرخائي ٦٠",
    "notes": "ضغط منخفض",
    "gender": "سيدة",
    "member": "ذهبية",
    "health": "حساسية زيوت"
   },
   {
    "name": "هالة سمير",
    "phone": "01122334455",
    "prefer": "مساج بالأحجار",
    "notes": "",
    "gender": "رجل",
    "member": "فضية",
    "health": "ضغط مرتفع"
   },
   {
    "name": "أحمد فتحي",
    "phone": "01233445566",
    "prefer": "مساج رياضي",
    "notes": "إصابة قديمة في الكتف",
    "gender": "سيدة",
    "member": "عادية",
    "health": "لا يوجد"
   },
   {
    "name": "سارة منير",
    "phone": "01099887766",
    "prefer": "تنظيف بشرة",
    "notes": "بشرة حساسة",
    "gender": "سيدة",
    "member": "ذهبية",
    "health": "حامل"
   },
   {
    "name": "نيفين رضا",
    "phone": "01155667788",
    "prefer": "كارت ١٠ جلسات",
    "notes": "",
    "gender": "رجل",
    "member": "عادية",
    "health": "لا يوجد"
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
   "supplies": [
    {
     "name": "زيت مساج",
     "supplier": "مواد السبا",
     "qty": 4,
     "min": 6,
     "cost": 180,
     "price": 0
    },
    {
     "name": "مناشف سبا",
     "supplier": "أدوات",
     "qty": 14,
     "min": 8,
     "cost": 60,
     "price": 0
    },
    {
     "name": "كريمات عناية",
     "supplier": "مواد السبا",
     "qty": 7,
     "min": 4,
     "cost": 120,
     "price": 0
    },
    {
     "name": "شمع مساج",
     "supplier": "مواد السبا",
     "qty": 2,
     "min": 3,
     "cost": 95,
     "price": 0
    }
   ],
   "appts": [
    {
     "r": 0,
     "dateIn": 0,
     "time": "13:00",
     "service": "مساج استرخائي ٦٠",
     "status": "مؤكد",
     "who": "أ. هدى",
     "room": "كابينة ١",
     "therapist": "هبة"
    },
    {
     "r": 1,
     "dateIn": 0,
     "time": "16:00",
     "service": "مساج بالأحجار",
     "status": "مؤكد",
     "who": "أ. منال",
     "room": "كابينة ٢",
     "therapist": "سارة"
    },
    {
     "r": 2,
     "dateIn": 1,
     "time": "18:30",
     "service": "مساج رياضي",
     "status": "مؤكد",
     "who": "أ. كريم",
     "room": "كابينة ٣",
     "therapist": "منى"
    },
    {
     "r": 3,
     "dateIn": 1,
     "time": "12:00",
     "service": "تنظيف بشرة",
     "status": "مؤكد",
     "who": "أ. سلمى",
     "room": "كابينة ١",
     "therapist": "هبة"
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
     "visits": 6,
     "left": 3,
     "expiry": "٣٠ يونيو"
    },
    {
     "cname": "هالة سمير",
     "cphone": "01122334455",
     "pack": "كارت ٥ جلسات",
     "price": 2500,
     "everyMonths": 1,
     "inDays": 12,
     "visits": 3,
     "left": 6,
     "expiry": "٣١ يوليو"
    }
   ],
   "services": [
    {
     "name": "مساج استرخائي ٦٠ دقيقة",
     "price": 600,
     "mins": 60,
     "kind": "مساج",
     "sessions": 1
    },
    {
     "name": "مساج استرخائي ٩٠ دقيقة",
     "price": 850,
     "mins": 90,
     "kind": "عناية بالبشرة",
     "sessions": 1
    },
    {
     "name": "مساج بالأحجار الساخنة",
     "price": 750,
     "mins": 75,
     "kind": "ساونا",
     "sessions": 1
    },
    {
     "name": "مساج رياضي",
     "price": 700,
     "mins": 60,
     "kind": "بخار",
     "sessions": 1
    },
    {
     "name": "تنظيف بشرة عميق",
     "price": 500,
     "mins": 45,
     "kind": "عناية بالشعر",
     "sessions": 1
    },
    {
     "name": "حمام مغربي",
     "price": 650,
     "mins": 60,
     "kind": "مساج",
     "sessions": 1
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
 ,
  "services": [
   {
    "name": "مساج استرخائي ٦٠ دقيقة",
    "price": 450,
    "img": "../../assets/food/spa/oil.webp",
    "on": true
   },
   {
    "name": "مساج بالحجر الساخن",
    "price": 550,
    "img": "../../assets/food/spa/stones.webp",
    "on": true
   },
   {
    "name": "مساج سويدي",
    "price": 500,
    "img": "../../assets/food/spa/oil2.webp",
    "on": true
   },
   {
    "name": "مساج بالزيوت العطرية",
    "price": 480,
    "img": "../../assets/food/spa/aromatic.webp",
    "on": true
   },
   {
    "name": "تقشير للجسم",
    "price": 350,
    "img": "../../assets/food/spa/scrub.webp",
    "on": true
   },
   {
    "name": "حمام مغربي",
    "price": 400,
    "img": "../../assets/food/spa/salt.webp",
    "on": true
   },
   {
    "name": "ماسك طين",
    "price": 250,
    "img": "../../assets/food/spa/clay.webp",
    "on": true
   },
   {
    "name": "جلسة شمع واسترخاء",
    "price": 300,
    "img": "../../assets/food/spa/candle.webp",
    "on": true
   },
   {
    "name": "لف بالأزهار",
    "price": 320,
    "img": "../../assets/food/spa/flowers.webp",
    "on": true
   },
   {
    "name": "زيت أرغان للجسم",
    "price": 220,
    "img": "../../assets/food/spa/argan.webp",
    "on": true
   },
   {
    "name": "جلسة بخور",
    "price": 180,
    "img": "../../assets/food/spa/incense.webp",
    "on": true
   },
   {
    "name": "باكدج الروب والمنشفة",
    "price": 120,
    "img": "../../assets/food/spa/towel.webp",
    "on": true
   }
  ]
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
    },
    {
     "k": "room",
     "label": "الكابينة",
     "type": "text"
    },
    {
     "k": "therapist",
     "label": "الأخصائي",
     "type": "text"
    }
   ],
   "wa": "أهلاً {name}، ميعادك {date} الساعة {time} لـ {service}. — {shop}",
   "quick": [
    {
     "label": "جلسة مساج ٦٠ د",
     "price": 450,
     "issue": "مساج"
    },
    {
     "label": "تنظيف بشرة",
     "price": 600,
     "issue": "بشرة"
    }
   ],
   "short": "مواعيد"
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
    },
    {
     "k": "left",
     "label": "الجلسات المتبقية",
     "type": "num"
    },
    {
     "k": "expiry",
     "label": "ينتهي في",
     "type": "text"
    }
   ],
   "priceLabel": "قيمة الكارت",
   "wa": "أهلاً {name}، رصيد كارت {pack} باقي له {visits} جلسة. — {shop}",
   "short": "كروت"
  },
  {
   "k": "services",
   "t": "part",
   "label": "الخدمات والأسعار",
   "one": "خدمة",
   "title": "name",
   "price": "price",
   "priceLabel": "السعر",
   "nav": false,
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
    },
    {
     "k": "kind",
     "label": "نوع الخدمة",
     "type": "select",
     "options": [
      "مساج",
      "عناية بالبشرة",
      "ساونا",
      "بخار",
      "عناية بالشعر"
     ]
    },
    {
     "k": "sessions",
     "label": "عدد الجلسات",
     "type": "num"
    }
   ],
   "short": "خدمات"
  },
  {
   "k": "supplies",
   "t": "stock",
   "label": "مواد ومستلزمات",
   "short": "المستلزمات",
   "one": "مستلزم",
   "unit": "علبة",
   "home": true,
   "homeTitle": "مستلزمات ناقصة",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "المستلزم",
     "req": true
    },
    {
     "k": "supplier",
     "label": "المورد"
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
   ],
   "nav": false,
   "short": "فريق"
  }
 ],
 "tabs": [
  "appts",
  "cards",
  "services"
 ],
 "services": [
   {
    "name": "مساج استرخائي ٦٠ دقيقة",
    "price": 450,
    "img": "../../assets/food/spa/oil.webp",
    "on": true
   },
   {
    "name": "مساج بالحجر الساخن",
    "price": 550,
    "img": "../../assets/food/spa/stones.webp",
    "on": true
   },
   {
    "name": "مساج سويدي",
    "price": 500,
    "img": "../../assets/food/spa/oil2.webp",
    "on": true
   },
   {
    "name": "مساج بالزيوت العطرية",
    "price": 480,
    "img": "../../assets/food/spa/aromatic.webp",
    "on": true
   },
   {
    "name": "تقشير للجسم",
    "price": 350,
    "img": "../../assets/food/spa/scrub.webp",
    "on": true
   },
   {
    "name": "حمام مغربي",
    "price": 400,
    "img": "../../assets/food/spa/salt.webp",
    "on": true
   },
   {
    "name": "ماسك طين",
    "price": 250,
    "img": "../../assets/food/spa/clay.webp",
    "on": true
   },
   {
    "name": "جلسة شمع واسترخاء",
    "price": 300,
    "img": "../../assets/food/spa/candle.webp",
    "on": true
   },
   {
    "name": "لف بالأزهار",
    "price": 320,
    "img": "../../assets/food/spa/flowers.webp",
    "on": true
   },
   {
    "name": "زيت أرغان للجسم",
    "price": 220,
    "img": "../../assets/food/spa/argan.webp",
    "on": true
   },
   {
    "name": "جلسة بخور",
    "price": 180,
    "img": "../../assets/food/spa/incense.webp",
    "on": true
   },
   {
    "name": "باكدج الروب والمنشفة",
    "price": 120,
    "img": "../../assets/food/spa/towel.webp",
    "on": true
   }
  ]
};
