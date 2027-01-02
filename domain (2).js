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
    "label": "المجموعة/الكورس",
    "type": "text"
   },
   {
    "k": "birth",
    "label": "سنة الميلاد",
    "type": "num"
   },
   {
    "k": "level",
    "label": "المستوى",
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
    "name": "منة الله سامي",
    "phone": "01011223344",
    "group": "كورس المحادثة — أ",
    "birth": 2001,
    "level": "مبتدئ",
    "fee": 600
   },
   {
    "name": "أحمد فتحي",
    "phone": "01122334455",
    "group": "كورس المحادثة — أ",
    "birth": 1999,
    "level": "متوسط",
    "fee": 600
   },
   {
    "name": "ملك حسام",
    "phone": "01233445566",
    "group": "كورس الجرامر — ب",
    "birth": 2003,
    "level": "مبتدئ",
    "fee": 550
   },
   {
    "name": "يوسف عادل",
    "phone": "01099887766",
    "group": "كورس الامتحانات — ج",
    "birth": 2000,
    "level": "متقدم",
    "fee": 800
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
     "name": "كورس المحادثة — أ",
     "coach": "مس هدى",
     "days": "الأحد والثلاثاء",
     "time": "5 م",
     "capacity": 12,
     "price": 600,
     "level": "مبتدئ",
     "age": "١٨+",
     "sessions": 8
    },
    {
     "name": "كورس الجرامر — ب",
     "coach": "مستر علي",
     "days": "السبت والاثنين",
     "time": "7 م",
     "capacity": 10,
     "price": 550,
     "level": "متوسط",
     "age": "١٦+",
     "sessions": 8
    },
    {
     "name": "كورس الامتحانات — ج",
     "coach": "مس نهى",
     "days": "الجمعة",
     "time": "4 م",
     "capacity": 15,
     "price": 800,
     "level": "متقدم",
     "age": "١٨+",
     "sessions": 6
    }
   ],
   "sessions": [
    {
     "r": 0,
     "dateIn": 0,
     "time": "17:00",
     "service": "حصة محادثة",
     "status": "مؤكد"
    },
    {
     "r": 2,
     "dateIn": 1,
     "time": "19:00",
     "service": "حصة جرامر",
     "status": "مؤكد"
    },
    {
     "r": 3,
     "dateIn": 2,
     "time": "16:00",
     "service": "مراجعة امتحان",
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
     "name": "مس هدى",
     "phone": "01011112222",
     "role": "محادثة"
    },
    {
     "name": "مستر علي",
     "phone": "01033334444",
     "role": "جرامر"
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
   ],
   "exams": [
    {
     "name": "امتحان المستوى الأول",
     "group": "مجموعة الأحد",
     "date": "١٢ يناير",
     "max": 100
    },
    {
     "name": "اختبار نصف الكورس",
     "group": "مجموعة الثلاثاء",
     "date": "٢٦ يناير",
     "max": 50
    }
   ],
   "certs": [
    {
     "name": "منة الله سامي",
     "course": "كورس المحادثة",
     "date": "٢ يناير",
     "grade": "امتياز"
    },
    {
     "name": "أحمد فتحي",
     "course": "كورس الجرامر",
     "date": "٢ يناير",
     "grade": "جيد جدًا"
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
    },
    {
     "k": "age",
     "label": "السن",
     "type": "text"
    },
    {
     "k": "sessions",
     "label": "عدد الحصص",
     "type": "num"
    }
   ],
   "short": "مجموعات"
  },
  {
   "k": "sessions",
   "t": "sched",
   "label": "حصص",
   "one": "تمرين",
   "home": true,
   "homeTitle": "تمارين النهاردة",
   "fields": [
    {
     "k": "service",
     "label": "التمرين"
    }
   ],
   "short": "حصص"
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
   "wa": "أهلاً {name}، اشتراك {plan} مستحق {date} بمبلغ {price}. — {shop}",
   "short": "اشتراكات"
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
   ],
   "nav": false,
   "short": "مدربين"
  },
  {
   "k": "services",
   "t": "part",
   "label": "الأسعار",
   "one": "خدمة",
   "title": "name",
   "price": "price",
   "priceLabel": "السعر",
   "nav": false,
   "short": "أسعار"
  },
  {
   "k": "exams",
   "t": "list",
   "label": "الامتحانات",
   "one": "امتحان",
   "nav": false,
   "fields": [
    {
     "k": "name",
     "label": "الامتحان",
     "type": "text",
     "req": true
    },
    {
     "k": "group",
     "label": "المجموعة",
     "type": "text"
    },
    {
     "k": "date",
     "label": "التاريخ",
     "type": "text"
    },
    {
     "k": "max",
     "label": "من كام",
     "type": "num"
    }
   ],
   "short": "امتحانات"
  },
  {
   "k": "certs",
   "t": "list",
   "label": "الشهادات",
   "one": "شهادة",
   "nav": false,
   "fields": [
    {
     "k": "name",
     "label": "اسم الطالب",
     "type": "text",
     "req": true
    },
    {
     "k": "course",
     "label": "الكورس",
     "type": "text"
    },
    {
     "k": "date",
     "label": "تاريخ الإصدار",
     "type": "text"
    },
    {
     "k": "grade",
     "label": "التقدير",
     "type": "select",
     "options": [
      "امتياز",
      "جيد جدًا",
      "جيد",
      "مقبول"
     ]
    }
   ],
   "short": "شهادات"
  }
 ],
 "tabs": [
  "courses",
  "sessions",
  "subs"
 ]
};
