window.DOMAIN = {
  hero: '../../assets/hero/quran.jpg',
  cats: [
    { k: 'halaqat', label: 'حلقات', img: '../../assets/cat/quran/halaqat.jpg' },
    { k: 'hifz', label: 'حفظ', img: '../../assets/cat/quran/hifz.jpg' },
    { k: 'review', label: 'مراجعة', img: '../../assets/cat/quran/review.jpg' },
    { k: 'teachers', label: 'الشيوخ', img: '../../assets/cat/quran/teachers.jpg' },
    { k: 'hall', label: 'المصلى', img: '../../assets/cat/quran/hall.jpg' },
  ],
 "slug": "quran",
 "name": "مركز تحفيظ برو",
 demoName: 'كتّاب النور',
 "sub": "طلبة وحضور واشتراك شهري من الموبايل",
 "brand": "#92400e",
 "brandDark": "#78350f",
 "brandSoft": "#fef3c7",
 "units": {
  "one": "طالب",
  "two": "طالبين",
  "many": "طلبة"
 },
 "record": {
  "key": "students",
  "label": "الطلبة",
  "one": "طالب",
  "title": "name",
  "sub": "phone",
  "fields": [
   {
    "k": "name",
    "label": "اسم الطالب",
    "type": "text",
    "req": true
   },
   {
    "k": "phone",
    "label": "موبايل ولي الأمر",
    "type": "text"
   },
   {
    "k": "group",
    "label": "الحلقة",
    "type": "text"
   },
   {
    "k": "fee",
    "label": "الاشتراك الشهري",
    "type": "num",
    "money": true
   },
   {
    "k": "guardian",
    "label": "ولي الأمر",
    "type": "text"
   },
   {
    "k": "level",
    "label": "المستوى",
    "type": "select",
    "options": [
     "مبتدئ",
     "متوسط",
     "متقدم",
     "حفظ كامل"
    ]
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
    "name": "إيمان صبري",
    "phone": "01011223344",
    "group": "حلقة الفجر",
    "fee": 300
   },
   {
    "name": "فاطمة مصطفى",
    "phone": "01277889900",
    "group": "حلقة الفجر",
    "fee": 300
   },
   {
    "name": "غادة فتحي",
    "phone": "01155667788",
    "group": "حلقة العصر",
    "fee": 250
   },
   {
    "name": "بسمة فؤاد",
    "phone": "01555443322",
    "group": "حلقة العصر",
    "fee": 250
   },
   {
    "name": "سمر أنور",
    "phone": "01099887766",
    "group": "حلقة المغرب",
    "fee": 200
   },
   {
    "name": "تامر السيد",
    "phone": "01233445566",
    "group": "حلقة المغرب",
    "fee": 200
   }
  ],
  "payments": [
   {
    "r": 1,
    "amount": 150,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 5,
    "amount": 100,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "halaqat": [
    {
     "name": "حلقة النور",
     "sheikh": "الشيخ أحمد",
     "days": "سبت/اثنين/أربع",
     "capacity": 15,
     "fee": 250
    },
    {
     "name": "حلقة الفرقان",
     "sheikh": "الشيخ محمود",
     "days": "أحد/ثلاثاء/خميس",
     "capacity": 12,
     "fee": 300
    }
   ],
   "sessions": [
    {
     "r": 0,
     "halaqa": "حلقة النور",
     "sheikh": "الشيخ أحمد",
     "part": "جزء تبارك",
     "time": "15:00",
     "status": "مجدولة",
     "daysAgo": 0
    },
    {
     "r": 1,
     "halaqa": "حلقة الفرقان",
     "sheikh": "الشيخ محمود",
     "part": "جزء عم",
     "time": "17:00",
     "status": "مجدولة",
     "daysAgo": 0
    }
   ],
   "fees": [
    {
     "r": 0,
     "halaqa": "حلقة النور",
     "plan": "شهري",
     "price": 250,
     "everyMonths": 1,
     "inDays": 2,
     "visits": 4
    },
    {
     "r": 3,
     "halaqa": "حلقة الفرقان",
     "plan": "شهري",
     "price": 300,
     "everyMonths": 1,
     "inDays": -3,
     "visits": 2
    }
   ],
   "progress": [
    {
     "r": 0,
     "name": "سورة الملك 1-10",
     "review": "جزء تبارك",
     "grade": "ممتاز",
     "daysAgo": 1
    },
    {
     "r": 1,
     "name": "سورة النبأ",
     "review": "جزء عم",
     "grade": "جيد جدًا",
     "daysAgo": 1
    }
   ],
   "teachers": [
    {
     "name": "الشيخ أحمد عبد الرحمن",
     "phone": "01011224477",
     "share": 50
    },
    {
     "name": "الشيخ محمود سيد",
     "phone": "01122335588",
     "share": 50
    }
   ]
  }
 },
 "mods": [
  {
   "k": "halaqat",
   "t": "list",
   "label": "الحلقات",
   "one": "حلقة",
   "customer": false,
   "home": true,
   "homeTitle": "الحلقات",
   "fields": [
    {
     "k": "name",
     "label": "اسم الحلقة",
     "req": true
    },
    {
     "k": "sheikh",
     "label": "الشيخ"
    },
    {
     "k": "days",
     "label": "الأيام"
    },
    {
     "k": "capacity",
     "label": "السعة",
     "type": "num"
    },
    {
     "k": "fee",
     "label": "المصاريف الشهرية",
     "type": "num"
    }
   ]
  },
  {
   "k": "sessions",
   "t": "sched",
   "label": "الحلقات اليومية",
   "one": "حلقة",
   "home": true,
   "homeTitle": "حلقات النهاردة",
   "statuses": [
    {
     "k": "مجدولة",
     "label": "مجدولة",
     "tone": "new"
    },
    {
     "k": "اتعملت",
     "label": "اتعملت",
     "tone": "active"
    },
    {
     "k": "ملغية",
     "label": "ملغية",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "halaqa",
     "label": "الحلقة"
    },
    {
     "k": "sheikh",
     "label": "الشيخ"
    },
    {
     "k": "part",
     "label": "الجزء/السورة"
    }
   ]
  },
  {
   "k": "fees",
   "t": "recur",
   "label": "المصاريف",
   "one": "اشتراك",
   "home": true,
   "homeTitle": "مصاريف مستحقة",
   "soonDays": 10,
   "fields": [
    {
     "k": "halaqa",
     "label": "الحلقة"
    },
    {
     "k": "plan",
     "label": "النوع",
     "type": "select",
     "options": [
      "شهري",
      "ترم"
     ]
    }
   ],
   "priceLabel": "قيمة الاشتراك",
   "wa": "أهلاً {name}، مصاريف حلقة {item} مستحقة {date} بمبلغ {price}. — {shop}"
  },
  {
   "k": "progress",
   "t": "list",
   "label": "الحفظ والمراجعة",
   "one": "سجل",
   "hint": "كل طالب: حفظ جديد + مراجعة",
   "fields": [
    {
     "k": "name",
     "label": "الحفظ الجديد",
     "req": true
    },
    {
     "k": "review",
     "label": "المراجعة"
    },
    {
     "k": "grade",
     "label": "التقدير",
     "type": "select",
     "options": [
      "ممتاز",
      "جيد جدًا",
      "جيد",
      "محتاج مراجعة"
     ]
    }
   ]
  },
  {
   "k": "teachers",
   "t": "list",
   "label": "الشيوخ",
   "one": "شيخ",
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
     "label": "النسبة %",
     "type": "num"
    }
   ]
  },
  {"seed": [
    {"name": "حلقة تحفيظ — شهر", "price": 300},
    {"name": "تصحيح تلاوة", "price": 250},
    {"name": "دورة تجويد", "price": 400},
    {"name": "إجازة حفظ", "price": 600},
    {"name": "جلسة فردية", "price": 100}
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
  "halaqat",
  "sessions",
  "fees"
 ]
};
