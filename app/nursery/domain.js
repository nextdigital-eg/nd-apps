window.DOMAIN = {
 "slug": "nursery",
 "name": "حضانة برو", "demoName": "حضانة ديمو",
 "sub": "أطفال وحضور واشتراك شهري من الموبايل",
 "brand": "#7c3aed",
 "brandDark": "#5b21b6",
 "brandSoft": "#ede9fe",
 "units": {
  "one": "طفل",
  "two": "طفلين",
  "many": "أطفال"
 },
 "record": {
  "key": "kids",
  "label": "الأطفال",
  "one": "طفل",
  "title": "name",
  "sub": "phone",
  "fields": [
   {
    "k": "name",
    "label": "اسم الطفل",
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
    "type": "select",
    "options": [
     "حضانة",
     "KG1",
     "KG2"
    ]
   },
   {
    "k": "fee",
    "label": "الاشتراك الشهري",
    "type": "num",
    "money": true
   },
   {
    "k": "age",
    "label": "السن",
    "type": "num"
   },
   {
    "k": "guardian",
    "label": "ولي الأمر",
    "type": "text"
   },
   {
    "k": "allergy",
    "label": "حساسية/ملاحظات صحية",
    "type": "text"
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
    "group": "KG1",
    "fee": 1200,
    "daysAgo": 70
   },
   {
    "name": "ملك حسن",
    "phone": "01277889900",
    "group": "حضانة",
    "fee": 1000,
    "daysAgo": 45
   },
   {
    "name": "عمر سامي",
    "phone": "01155667788",
    "group": "KG2",
    "fee": 1400,
    "daysAgo": 30
   },
   {
    "name": "لينا محمود",
    "phone": "01555443322",
    "group": "KG1",
    "fee": 1200,
    "daysAgo": 12
   },
   {
    "name": "زياد فؤاد",
    "phone": "01099887766",
    "group": "حضانة",
    "fee": 1000,
    "daysAgo": 5
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 2400,
    "daysAgo": 20,
    "note": "شهرين"
   },
   {
    "r": 1,
    "amount": 1000,
    "daysAgo": 15,
    "note": "كاش"
   },
   {
    "r": 2,
    "amount": 1400,
    "daysAgo": 3,
    "note": "كاش"
   }
  ],
  "att": [
   {
    "r": 0
   },
   {
    "r": 1
   },
   {
    "r": 3,
    "daysAgo": 1
   }
  ],
  "sales": [],
  "mods": {
   "daily": [
    {
     "r": 0,
     "meal": "أكل كويس",
     "sleep": "نام كويس",
     "mood": "مبسوط",
     "note": "شارك في النشاط",
     "daysAgo": 0
    },
    {
     "r": 1,
     "meal": "أكل نص",
     "sleep": "نام قليل",
     "mood": "عادي",
     "note": "كان تعبان شوية",
     "daysAgo": 0
    }
   ],
   "pickup": [
    {
     "r": 0,
     "by": "والدته — أ. منى",
     "relation": "أم",
     "card": "بطاقة 12",
     "time": "14:30",
     "daysAgo": 0
    },
    {
     "r": 2,
     "by": "عمه — م. أشرف",
     "relation": "عم",
     "card": "بطاقة 7",
     "time": "15:00",
     "daysAgo": 0
    }
   ],
   "fees": [
    {
     "r": 0,
     "plan": "مصروفات شهرية",
     "price": 2500,
     "everyMonths": 1,
     "inDays": 5,
     "visits": 3
    },
    {
     "r": 3,
     "plan": "أنشطة",
     "price": 400,
     "everyMonths": 3,
     "inDays": -2,
     "visits": 1
    }
   ],
   "incidents": [
    {
     "r": 1,
     "name": "خبط في ركبته",
     "kind": "إصابة بسيطة",
     "action": "كمادة + إبلاغ الأم",
     "by": "أ. سارة",
     "daysAgo": 1
    }
   ],
   "staff": [
    {
     "name": "أ. سارة",
     "phone": "01011226600",
     "role": "فصل صغير"
    },
    {
     "name": "أ. هبة",
     "phone": "01122337711",
     "role": "فصل كبير"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "daily",
   "t": "list",
   "label": "التقرير اليومي",
   "one": "تقرير",
   "home": true,
   "homeTitle": "تقارير النهاردة",
   "hint": "أكل ونوم ومزاج — بيتابعت لولي الأمر",
   "fields": [
    {
     "k": "meal",
     "label": "الأكل",
     "type": "select",
     "options": [
      "أكل كويس",
      "أكل نص",
      "رفض"
     ]
    },
    {
     "k": "sleep",
     "label": "النوم",
     "type": "select",
     "options": [
      "نام كويس",
      "نام قليل",
      "مش نام"
     ]
    },
    {
     "k": "mood",
     "label": "المزاج",
     "type": "select",
     "options": [
      "مبسوط",
      "عادي",
      "متضايق"
     ]
    },
    {
     "k": "note",
     "label": "ملاحظة"
    }
   ]
  },
  {
   "k": "pickup",
   "t": "list",
   "label": "الاستلام الآمن",
   "one": "استلام",
   "home": true,
   "homeTitle": "استلام النهاردة",
   "hint": "مين استلم الطفل وامتى",
   "fields": [
    {
     "k": "by",
     "label": "استلمه مين",
     "req": true
    },
    {
     "k": "relation",
     "label": "صلة القرابة"
    },
    {
     "k": "card",
     "label": "بطاقة الاستلام"
    },
    {
     "k": "time",
     "label": "الوقت"
    }
   ]
  },
  {
   "k": "fees",
   "t": "recur",
   "label": "المصروفات والأقساط",
   "one": "قسط",
   "home": true,
   "homeTitle": "أقساط مستحقة",
   "soonDays": 10,
   "fields": [
    {
     "k": "plan",
     "label": "النوع",
     "type": "select",
     "options": [
      "مصروفات شهرية",
      "قسط ترم",
      "أنشطة"
     ]
    }
   ],
   "priceLabel": "قيمة القسط",
   "wa": "أهلاً {name}، مصروفات {item} في {shop} مستحقة {date} بمبلغ {price}."
  },
  {
   "k": "incidents",
   "t": "list",
   "label": "ملاحظات وحوادث",
   "one": "ملاحظة",
   "hint": "أي حادث أو حرارة أو دواء — يتسجل فورًا",
   "fields": [
    {
     "k": "name",
     "label": "الملاحظة",
     "req": true
    },
    {
     "k": "kind",
     "label": "النوع",
     "type": "select",
     "options": [
      "إصابة بسيطة",
      "حرارة",
      "دواء",
      "سلوك",
      "شكوى"
     ]
    },
    {
     "k": "action",
     "label": "الإجراء"
    },
    {
     "k": "by",
     "label": "المسؤول"
    }
   ]
  },
  {
   "k": "staff",
   "t": "list",
   "label": "المدرسات",
   "one": "مدرسة",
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
     "k": "role",
     "label": "الدور"
    }
   ]
  },
  {"seed": [
    {"name": "اشتراك شهري", "price": 2500},
    {"name": "نصف يوم", "price": 1600},
    {"name": "رسوم تسجيل", "price": 500},
    {"name": "وجبات — شهر", "price": 600},
    {"name": "أنشطة إضافية", "price": 400}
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
  "daily",
  "pickup",
  "fees"
 ]
};
