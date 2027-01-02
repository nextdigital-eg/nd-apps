window.DOMAIN = {
  hero: '../../assets/hero/physio.jpg',
  cats: [
    { k: 'session', label: 'جلسات', img: '../../assets/cat/physio/session.jpg' },
    { k: 'rehab', label: 'تأهيل', img: '../../assets/cat/physio/rehab.jpg' },
    { k: 'assessment', label: 'تقييم', img: '../../assets/cat/physio/assessment.jpg' },
    { k: 'exercise', label: 'تمارين', img: '../../assets/cat/physio/exercise.jpg' },
    { k: 'equipment', label: 'أدوات تأهيل', img: '../../assets/cat/physio/equipment.jpg' },
  ],
 "slug": "physio",
 "name": "علاج طبيعي برو",
 demoName: 'مركز العلاج الطبيعي',
 "sub": "مرضى وجلسات وحسابات من الموبايل",
 "brand": "#15803d",
 "brandDark": "#166534",
 "brandSoft": "#dcfce7",
 "units": {
  "one": "مريض",
  "two": "مريضين",
  "many": "مرضى"
 },
 "record": {
  "key": "patients",
  "label": "المرضى",
  "one": "مريض",
  "title": "name",
  "sub": "phone",
  "fields": [
   {
    "k": "name",
    "label": "اسم المريض",
    "type": "text",
    "req": true
   },
   {
    "k": "phone",
    "label": "الموبايل",
    "type": "text"
   },
   {
    "k": "case",
    "label": "نوع الحالة",
    "type": "text"
   },
   {
    "k": "fee",
    "label": "قيمة الجلسة",
    "type": "num",
    "money": true
   },
   {
    "k": "diagnosis",
    "label": "التشخيص",
    "type": "text"
   },
   {
    "k": "doctor",
    "label": "الدكتور المحوّل",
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
    "name": "وسام طارق",
    "phone": "01011223344",
    "case": "آلام أسفل الظهر",
    "fee": 350
   },
   {
    "name": "مالك جابر",
    "phone": "01277889900",
    "case": "تأهيل بعد جراحة",
    "fee": 500
   },
   {
    "name": "فارس عبد الله",
    "phone": "01155667788",
    "case": "خشونة ركبة",
    "fee": 400
   },
   {
    "name": "ياسمين عبد الرحمن",
    "phone": "01555443322",
    "case": "شد عضلي",
    "fee": 300
   },
   {
    "name": "حمزة عبد الرحمن",
    "phone": "01099887766",
    "case": "تأهيل كتف",
    "fee": 450
   },
   {
    "name": "سيف سمير",
    "phone": "01233445566",
    "case": "آلام رقبة",
    "fee": 350
   }
  ],
  "payments": [
   {
    "r": 2,
    "amount": 300,
    "daysAgo": 95,
    "note": "زيارة قديمة"
   },
   {
    "r": 3,
    "amount": 450,
    "daysAgo": 130,
    "note": "زيارة قديمة"
   },
   {
    "r": 4,
    "amount": 250,
    "daysAgo": 75,
    "note": "زيارة قديمة"
   },
   {
    "r": 1,
    "amount": 250,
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
   "procs": [{"name": "جلسة كهرباء", "price": 300}, {"name": "علاج يدوي", "price": 350}, {"name": "تقييم أول", "price": 200}, {"name": "جلسة مائية", "price": 400}, {"name": "برنامج منزلي", "price": 250}],
   
   "appts": [
    {
     "r": 0,
     "therapist": "أ. رانيا",
     "session": "كهرباء",
     "duration": 45,
     "price": 300,
     "time": "11:00",
     "status": "مؤكد",
     "daysAgo": 0
    },
    {
     "r": 1,
     "therapist": "أ. رانيا",
     "session": "تمارين",
     "duration": 40,
     "price": 250,
     "time": "12:00",
     "status": "مؤكد",
     "daysAgo": 0
    },
    {
     "r": 2,
     "therapist": "أ. محمود",
     "session": "مساج علاجي",
     "duration": 30,
     "price": 200,
     "time": "13:00",
     "status": "حضر",
     "daysAgo": 0
    }
   ],
   "plans": [
    {
     "r": 0,
     "problem": "خشونة ركبة",
     "sessions": 10,
     "therapist": "أ. رانيا",
     "progress": "4 جلسات — تحسن بسيط",
     "status": "تحت التنفيذ",
     "price": 3000,
     "daysAgo": 3
    },
    {
     "r": 1,
     "problem": "شد عضلي في الظهر",
     "sessions": 6,
     "therapist": "أ. محمود",
     "progress": "لسه التقييم",
     "status": "تقييم",
     "price": 1500,
     "daysAgo": 0
    }
   ],
   "packages": [
    {
     "r": 2,
     "plan": "10 جلسات",
     "left": 2,
     "price": 2500,
     "everyMonths": 1,
     "inDays": 3,
     "visits": 8
    }
   ],
   "exercises": [
    {
     "name": "تمديد الركبة",
     "reps": "3 × 10",
     "note": "مرتين يوميًا"
    },
    {
     "name": "رفع الساق مستقيمة",
     "reps": "2 × 12",
     "note": "على السرير"
    }
   ],
   "staff": [
    {
     "name": "أ. رانيا سامي",
     "phone": "01011223388",
     "role": "علاج طبيعي"
    },
    {
     "name": "أ. محمود عيد",
     "phone": "01122334499",
     "role": "مساج علاجي"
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
   "homeTitle": "جلسات النهاردة",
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
     "k": "therapist",
     "label": "الأخصائي"
    },
    {
     "k": "session",
     "label": "نوع الجلسة",
     "type": "select",
     "options": [
      "كهرباء",
      "تمارين",
      "مساج علاجي",
      "ليزر"
     ]
    },
    {
     "k": "duration",
     "label": "المدة (دقيقة)",
     "type": "num"
    },
    {
     "k": "price",
     "label": "السعر",
     "type": "num"
    }
   ],
   "wa": "أهلاً {name}، جلسة العلاج الطبيعي في {shop} {date} الساعة {time}."
  },
  {
   "k": "plans",
   "t": "flow",
   "label": "برامج العلاج",
   "one": "برنامج",
   "home": true,
   "homeTitle": "برامج جارية",
   "statuses": [
    {
     "k": "تقييم",
     "label": "تقييم",
     "tone": "new"
    },
    {
     "k": "تحت التنفيذ",
     "label": "تحت التنفيذ",
     "tone": "active"
    },
    {
     "k": "مراجعة",
     "label": "مراجعة",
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
     "k": "problem",
     "label": "المشكلة"
    },
    {
     "k": "sessions",
     "label": "عدد الجلسات",
     "type": "num"
    },
    {
     "k": "therapist",
     "label": "الأخصائي"
    },
    {
     "k": "progress",
     "label": "التقدم"
    }
   ],
   "priceLabel": "قيمة البرنامج",
   "approval": true
  },
  {
   "k": "packages",
   "t": "recur",
   "label": "باقات الجلسات",
   "one": "باقة",
   "home": true,
   "homeTitle": "باقات قربت تخلص",
   "soonDays": 14,
   "fields": [
    {
     "k": "plan",
     "label": "الباقة",
     "type": "select",
     "options": [
      "10 جلسات",
      "6 جلسات",
      "جلسة شهرية"
     ]
    },
    {
     "k": "left",
     "label": "الفاضل",
     "type": "num"
    }
   ],
   "priceLabel": "قيمة الباقة",
   "wa": "أهلاً {name}، باقتك في {shop} فاضل فيها {status} جلسة."
  },
  {
   "k": "exercises",
   "t": "list",
   "label": "تمارين منزلية",
   "one": "تمرين",
   "hint": "تمارين تتبعت للعميل",
   "fields": [
    {
     "k": "name",
     "label": "التمرين",
     "req": true
    },
    {
     "k": "reps",
     "label": "العدد/التكرار"
    },
    {
     "k": "note",
     "label": "ملاحظة"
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
     "req": true
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    },
    {
     "k": "role",
     "label": "الشغل"
    }
   ]
  },
  {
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
  "plans",
  "packages"
 ]
};
