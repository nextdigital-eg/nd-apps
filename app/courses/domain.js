window.DOMAIN = {
  hero: '../../assets/hero/courses.jpg',
  cats: [
    { k: 'programming', label: 'برمجة', img: '../../assets/cat/courses/programming.jpg' },
    { k: 'design', label: 'تصميم', img: '../../assets/cat/courses/design.jpg' },
    { k: 'marketing', label: 'تسويق', img: '../../assets/cat/courses/marketing.jpg' },
    { k: 'languages', label: 'لغات', img: '../../assets/cat/courses/languages.jpg' },
    { k: 'certificates', label: 'شهادات', img: '../../assets/cat/courses/certificates.jpg' }
  ],

 "slug": "courses",
 "name": "كورسات برو",
 demoName: 'أكاديمية التفوق',
 "sub": "طلبة وحضور واشتراك شهري من الموبايل",
 "brand": "#1d4ed8",
 "brandDark": "#1e40af",
 "brandSoft": "#dbeafe",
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
    "k": "grade",
    "label": "الصف/المستوى",
    "type": "text"
   },
   {
    "k": "guardian",
    "label": "ولي الأمر",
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
    "name": "أيمن زكي",
    "phone": "01011223344",
    "group": "مجموعة السبت",
    "fee": 600
   },
   {
    "name": "هبة عبد العزيز",
    "phone": "01277889900",
    "group": "مجموعة السبت",
    "fee": 600
   },
   {
    "name": "سامح عبد العزيز",
    "phone": "01155667788",
    "group": "مجموعة الأحد",
    "fee": 750
   },
   {
    "name": "متولي ياسر",
    "phone": "01555443322",
    "group": "مجموعة الأحد",
    "fee": 750
   },
   {
    "name": "عاشور شريف",
    "phone": "01099887766",
    "group": "مجموعة السبت",
    "fee": 600
   },
   {
    "name": "عبد الستار صبري",
    "phone": "01233445566",
    "group": "مجموعة الثلاثاء",
    "fee": 500
   }
  ],
  "payments": [
   {
    "r": 1,
    "amount": 300,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 3,
    "amount": 200,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "groups": [
    {
     "name": "أولى ثانوي — رياضيات",
     "teacher": "أ. سامي",
     "days": "سبت/ثلاثاء",
     "capacity": 20,
     "fee": 450
    },
    {
     "name": "ثانية ثانوي — فيزياء",
     "teacher": "أ. هدى",
     "days": "أحد/أربع",
     "capacity": 18,
     "fee": 500
    },
    {
     "name": "ثالثة إعدادي — علوم",
     "teacher": "أ. سامي",
     "days": "اثنين/خميس",
     "capacity": 25,
     "fee": 400
    }
   ],
   "sessions": [
    {
     "r": 0,
     "group": "أولى ثانوي — رياضيات",
     "teacher": "أ. سامي",
     "room": "قاعة 1",
     "topic": "المتتابعات",
     "time": "16:00",
     "status": "مجدولة",
     "daysAgo": 0
    },
    {
     "r": 1,
     "group": "ثانية ثانوي — فيزياء",
     "teacher": "أ. هدى",
     "room": "قاعة 2",
     "topic": "الحركة الدائرية",
     "time": "18:00",
     "status": "مجدولة",
     "daysAgo": 0
    }
   ],
   "subs": [
    {
     "r": 0,
     "group": "أولى ثانوي — رياضيات",
     "plan": "شهري",
     "price": 450,
     "everyMonths": 1,
     "inDays": 3,
     "visits": 3
    },
    {
     "r": 2,
     "group": "ثالثة إعدادي — علوم",
     "plan": "ترم",
     "price": 1200,
     "everyMonths": 4,
     "inDays": -4,
     "visits": 1
    }
   ],
   "teachers": [
    {
     "name": "سامي عبد الله",
     "phone": "01011223399",
     "subject": "رياضيات وعلوم",
     "share": 50
    },
    {
     "name": "محمد مصطفى",
     "phone": "01122334400",
     "subject": "فيزياء",
     "share": 55
    }
   ],
   "certs": [
    {
     "name": "شهادة تفوق",
     "group": "أولى ثانوي — رياضيات",
     "grade": "امتياز",
     "daysAgo": 20
    }
   ]
  }
 },
 "mods": [
  {
   "k": "groups",
   "t": "list",
   "label": "المجموعات",
   "one": "مجموعة",
   "customer": false,
   "home": true,
   "homeTitle": "المجموعات",
   "hint": "مجموعة بمدرس ويوم وسعة",
   "fields": [
    {
     "k": "name",
     "label": "اسم المجموعة",
     "req": true
    },
    {
     "k": "teacher",
     "label": "المدرس"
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
     "label": "سعر الاشتراك",
     "type": "num"
    }
   ]
  },
  {
   "k": "sessions",
   "t": "sched",
   "label": "الحصص",
   "one": "حصة",
   "home": true,
   "homeTitle": "حصص النهاردة",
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
     "k": "group",
     "label": "المجموعة"
    },
    {
     "k": "teacher",
     "label": "المدرس"
    },
    {
     "k": "room",
     "label": "القاعة"
    },
    {
     "k": "topic",
     "label": "الدرس"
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
   "soonDays": 10,
   "hint": "شهري — والمتأخرات بتظهر لوحدها",
   "fields": [
    {
     "k": "group",
     "label": "المجموعة"
    },
    {
     "k": "plan",
     "label": "نوع الاشتراك",
     "type": "select",
     "options": [
      "شهري",
      "ترم",
      "سنوي"
     ]
    }
   ],
   "priceLabel": "قيمة الاشتراك",
   "wa": "أهلاً {name}، اشتراك {item} في {shop} مستحق {date} بمبلغ {price}."
  },
  {
   "k": "teachers",
   "t": "list",
   "label": "المدرسين",
   "one": "مدرس",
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
     "k": "subject",
     "label": "المادة"
    },
    {
     "k": "share",
     "label": "نسبة المدرس %",
     "type": "num"
    }
   ]
  },
  {
   "k": "certs",
   "t": "list",
   "label": "الشهادات",
   "one": "شهادة",
   "hint": "شهادة نهاية الترم لكل طالب",
   "fields": [
    {
     "k": "name",
     "label": "اسم الشهادة",
     "req": true
    },
    {
     "k": "group",
     "label": "المجموعة"
    },
    {
     "k": "grade",
     "label": "التقدير"
    }
   ]
  },
  {"seed": [
    {"name": "دورة إنجليزي — شهر", "price": 600},
    {"name": "محادثة", "price": 450},
    {"name": "دورة حاسب دولية", "price": 800},
    {"name": "إكسل للمحاسبين", "price": 1500},
    {"name": "تأسيس أطفال", "price": 400}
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
  "groups",
  "sessions",
  "subs"
 ]
};
