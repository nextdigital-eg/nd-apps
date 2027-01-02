window.DOMAIN = {
  hero: '../../assets/hero/training.jpg',
  cats: [
    { k: 'lectures', label: 'محاضرات', img: '../../assets/cat/training/lectures.jpg' },
    { k: 'halls', label: 'قاعات', img: '../../assets/cat/training/halls.jpg' },
    { k: 'certs', label: 'شهادات', img: '../../assets/cat/training/certs.jpg' },
    { k: 'trainers', label: 'مدربين', img: '../../assets/cat/training/trainers.jpg' },
    { k: 'workshops', label: 'ورش', img: '../../assets/cat/training/workshops.jpg' },
  ],
 "slug": "training",
 "name": "مركز تدريب برو",
 demoName: 'مركز التدريب',
 "sub": "متدربين وحضور واشتراك شهري من الموبايل",
 "brand": "#f97316",
 "brandDark": "#ea580c",
 "brandSoft": "#ffedd5",
 "units": {
  "one": "متدرب",
  "two": "متدربين",
  "many": "متدربين"
 },
 "record": {
  "key": "trainees",
  "label": "المتدربين",
  "one": "متدرب",
  "title": "name",
  "sub": "phone",
  "fields": [
   {
    "k": "name",
    "label": "اسم المتدرب",
    "type": "text",
    "req": true
   },
   {
    "k": "phone",
    "label": "الموبايل",
    "type": "text"
   },
   {
    "k": "group",
    "label": "المجموعة",
    "type": "text"
   },
   {
    "k": "fee",
    "label": "الاشتراك الشهري",
    "type": "num",
    "money": true
   },
   {
    "k": "job",
    "label": "الوظيفة/النشاط",
    "type": "text"
   },
   {
    "k": "level",
    "label": "المستوى",
    "type": "select",
    "options": [
     "مبتدئ",
     "متوسط",
     "متقدم"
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
    "name": "هبة جابر",
    "phone": "01011223344",
    "group": "كورة قدم",
    "fee": 500
   },
   {
    "name": "ريم عبد الله",
    "phone": "01277889900",
    "group": "سباحة",
    "fee": 800
   },
   {
    "name": "نادية سمير",
    "phone": "01155667788",
    "group": "كاراتيه",
    "fee": 450
   },
   {
    "name": "رانيا صلاح",
    "phone": "01555443322",
    "group": "جمباز",
    "fee": 600
   },
   {
    "name": "مي رضا",
    "phone": "01099887766",
    "group": "كورة قدم",
    "fee": 500
   },
   {
    "name": "لبنى رمضان",
    "phone": "01233445566",
    "group": "سباحة",
    "fee": 800
   }
  ],
  "payments": [
   {
    "r": 1,
    "amount": 400,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 5,
    "amount": 300,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "courses": [
    {
     "name": "أساسيات التسويق الرقمي",
     "trainer": "أ. هاني",
     "hours": 24,
     "fee": 2500
    },
    {
     "name": "إكسل للمحاسبين",
     "trainer": "أ. مروة",
     "hours": 16,
     "fee": 1500
    }
   ],
   "sessions": [
    {
     "r": 0,
     "course": "أساسيات التسويق الرقمي",
     "trainer": "أ. هاني",
     "room": "قاعة A",
     "time": "18:00",
     "status": "مجدولة",
     "daysAgo": 0
    }
   ],
   "subs": [
    {
     "r": 0,
     "course": "أساسيات التسويق الرقمي",
     "plan": "قسطين",
     "price": 1250,
     "everyMonths": 1,
     "inDays": 4,
     "visits": 1
    },
    {
     "r": 2,
     "course": "إكسل للمحاسبين",
     "plan": "كاش",
     "price": 1500,
     "everyMonths": 1,
     "inDays": -2,
     "visits": 1
    }
   ],
   "certs": [
    {
     "name": "شهادة إتمام",
     "course": "إكسل للمحاسبين",
     "grade": "امتياز",
     "issued": "2026-12-20",
     "daysAgo": 6
    }
   ],
   "trainers": [
    {
     "name": "أسماء ماهر",
     "phone": "01011225599",
     "role": "تسويق رقمي"
    },
    {
     "name": "دعاء حسن",
     "phone": "01122336600",
     "role": "محاسبة وإكسل"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "courses",
   "t": "list",
   "label": "الدورات",
   "one": "دورة",
   "customer": false,
   "home": true,
   "homeTitle": "الدورات",
   "hint": "دورة بمدة وسعر وشهادة",
   "fields": [
    {
     "k": "name",
     "label": "اسم الدورة",
     "req": true
    },
    {
     "k": "trainer",
     "label": "المدرب"
    },
    {
     "k": "hours",
     "label": "عدد الساعات",
     "type": "num"
    },
    {
     "k": "fee",
     "label": "السعر",
     "type": "num"
    }
   ]
  },
  {
   "k": "sessions",
   "t": "sched",
   "label": "المحاضرات",
   "one": "محاضرة",
   "home": true,
   "homeTitle": "محاضرات النهاردة",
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
     "k": "course",
     "label": "الدورة"
    },
    {
     "k": "trainer",
     "label": "المدرب"
    },
    {
     "k": "room",
     "label": "القاعة"
    }
   ]
  },
  {
   "k": "subs",
   "t": "recur",
   "label": "الاشتراكات والأقساط",
   "one": "اشتراك",
   "home": true,
   "homeTitle": "أقساط مستحقة",
   "soonDays": 10,
   "fields": [
    {
     "k": "course",
     "label": "الدورة"
    },
    {
     "k": "plan",
     "label": "نظام الدفع",
     "type": "select",
     "options": [
      "كاش",
      "قسطين",
      "3 أقساط"
     ]
    }
   ],
   "priceLabel": "قيمة القسط",
   "wa": "أهلاً {name}، قسط دورة {item} مستحق {date} بمبلغ {price}. — {shop}"
  },
  {
   "k": "certs",
   "t": "list",
   "label": "الشهادات",
   "one": "شهادة",
   "fields": [
    {
     "k": "name",
     "label": "اسم الشهادة",
     "req": true
    },
    {
     "k": "course",
     "label": "الدورة"
    },
    {
     "k": "grade",
     "label": "التقدير"
    },
    {
     "k": "issued",
     "label": "تاريخ الإصدار",
     "type": "date"
    }
   ]
  },
  {
   "k": "trainers",
   "t": "list",
   "label": "المدربين",
   "one": "مدرب",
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
    {"name": "دورة إدارة", "price": 2500},
    {"name": "تسويق رقمي", "price": 1800},
    {"name": "محادثة إنجليزي", "price": 900},
    {"name": "مهارات بيع", "price": 1200},
    {"name": "تدريب فرق — يوم", "price": 3000}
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
  "courses",
  "sessions",
  "subs"
 ]
};
