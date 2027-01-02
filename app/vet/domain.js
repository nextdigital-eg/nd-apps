window.DOMAIN = {
 "slug": "vet",
 "name": "عيادة بيطرية برو",
 demoName: 'عيادة الحيوانات',
 "sub": "حالات وحيوانات وتحصيل من الموبايل",
 "brand": "#064e3b",
 "brandDark": "#022c22",
 "brandSoft": "#d1fae5",
 "units": {
  "one": "حالة",
  "two": "حالتين",
  "many": "حالات"
 },
 "record": {
  "key": "cases",
  "label": "الحالات",
  "one": "حالة",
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
    "k": "animal",
    "label": "نوع الحيوان",
    "type": "text"
   },
   {
    "k": "fee",
    "label": "قيمة الكشف",
    "type": "num",
    "money": true
   },
   {
    "k": "breed",
    "label": "الفصيلة",
    "type": "text"
   },
   {
    "k": "age",
    "label": "السن",
    "type": "text"
   }
  ]
 },
 "attendance": {
  "enabled": true,
  "label": "كشوفات النهاردة"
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
    "name": "يارا عبد الله",
    "phone": "01011223344",
    "animal": "كلب",
    "fee": 300,
    "owner": "أ. هشام فؤاد"
   },
   {
    "name": "سلمى سمير",
    "phone": "01277889900",
    "animal": "قطة",
    "fee": 250,
    "owner": "أ. منى صابر"
   },
   {
    "name": "بوسي صلاح",
    "phone": "01155667788",
    "animal": "عصفور",
    "fee": 150,
    "owner": "أ. عميل"
   },
   {
    "name": "كارول رضا",
    "phone": "01555443322",
    "animal": "قطة",
    "fee": 250,
    "owner": "أ. منى صابر"
   },
   {
    "name": "سيد عبد الله",
    "phone": "01099887766",
    "animal": "كلب",
    "fee": 400,
    "owner": "أ. هشام فؤاد"
   },
   {
    "name": "زياد عبد الله",
    "phone": "01233445566",
    "animal": "أرنب",
    "fee": 200,
    "owner": "أ. سارة لبيب"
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
   "procs": [{"name": "كشف", "price": 150}, {"name": "تحصين سنوي", "price": 300}, {"name": "تعقيم", "price": 1200}, {"name": "تحليل دم", "price": 250}, {"name": "أشعة", "price": 400}],
   
   "appts": [
   {
    "r": 0,
    "animal": "كلب",
    "reason": "تطعيم سنوي",
    "doctor": "د. عمرو",
    "price": 300,
    "time": "12:00",
    "status": "مؤكد",
    "daysAgo": 0,
    "owner": "أ. هشام فؤاد"
   },
   {
    "r": 1,
    "animal": "قطة",
    "reason": "كشف — قيء",
    "doctor": "د. عمرو",
    "price": 200,
    "time": "13:30",
    "status": "مؤكد",
    "daysAgo": 0,
    "owner": "أ. منى صابر"
   }
  ],
   "vaccines": [
    {
     "r": 0,
     "vaccine": "تحصين سنوي",
     "owner": "أ. هشام فؤاد",
     "pet": "كلب — روكي",
     "price": 300,
     "everyMonths": 12,
     "inDays": 2,
     "visits": 1
    },
    {
     "r": 2,
     "vaccine": "دودة",
     "owner": "أ. منى صابر",
     "pet": "قطة — لونا",
     "price": 100,
     "everyMonths": 3,
     "inDays": -1,
     "visits": 2
    }
   ],
   "visits": [
   {
    "r": 1,
    "animal": "قطة",
    "problem": "قيء متكرر",
    "doctor": "د. عمرو",
    "weight": 3.2,
    "status": "مع الدكتور",
    "price": 200,
    "daysAgo": 0,
    "owner": "أ. منى صابر"
   },
   {
    "r": 3,
    "animal": "طير",
    "problem": "رفض أكل",
    "doctor": "د. سلمى",
    "weight": 0.4,
    "status": "في الانتظار",
    "price": 150,
    "daysAgo": 0,
    "owner": "أ. كريم عادل"
   }
  ],
   "rx": [
    {
     "r": 1,
     "name": "مضاد قيء",
     "dose": "0.5 مل مرتين",
     "days": 3,
     "daysAgo": 0
    }
   ],
   "staff": [
    {
     "name": "د. عمرو فتحي",
     "phone": "01011227700",
     "role": "باطنة"
    },
    {
     "name": "د. سلمى",
     "phone": "01122338811",
     "role": "طيور"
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
     "k": "owner",
     "label": "صاحب الحيوان",
     "type": "text"
    },
    {
     "k": "animal",
     "label": "الحيوان"
    },
    {
     "k": "reason",
     "label": "سبب الزيارة"
    },
    {
     "k": "doctor",
     "label": "الدكتور"
    },
    {
     "k": "price",
     "label": "السعر",
     "type": "num"
    }
   ]
  },
  {
   "k": "vaccines",
   "t": "recur",
   "label": "التحصينات",
   "one": "تحصين",
   "home": true,
   "homeTitle": "تحصينات مستحقة",
   "soonDays": 14,
   "hint": "تذكير تلقائي لكل تحصين",
   "fields": [
    {
     "k": "vaccine",
     "label": "التحصين",
     "type": "select",
     "options": [
      "تحصين سنوي",
      "داء الكلب",
      "دودة",
      "قراد"
     ]
    },
    {
     "k": "pet",
     "label": "الحيوان"
    }
   ],
   "priceLabel": "قيمة التحصين",
   "wa": "أهلاً {name}، تحصين {item} في {shop} مستحق {date}. نحدد ميعاد؟"
  },
  {
   "k": "visits",
   "t": "flow",
   "label": "تذاكر الزيارة",
   "one": "تذكرة",
   "home": true,
   "homeTitle": "حالات في العيادة",
   "statuses": [
    {
     "k": "في الانتظار",
     "label": "في الانتظار",
     "tone": "new"
    },
    {
     "k": "مع الدكتور",
     "label": "مع الدكتور",
     "tone": "active"
    },
    {
     "k": "خلص",
     "label": "خلص",
     "tone": "active"
    },
    {
     "k": "اتسلّم",
     "label": "اتسلّم",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "owner",
     "label": "صاحب الحيوان",
     "type": "text"
    },
    {
     "k": "animal",
     "label": "الحيوان"
    },
    {
     "k": "problem",
     "label": "الشكوى"
    },
    {
     "k": "doctor",
     "label": "الدكتور"
    },
    {
     "k": "weight",
     "label": "الوزن (كجم)",
     "type": "num"
    }
   ],
   "priceLabel": "قيمة الزيارة"
  },
  {
   "k": "rx",
   "t": "list",
   "label": "الروشتات",
   "one": "روشتة",
   "fields": [
    {
     "k": "name",
     "label": "الدواء",
     "req": true
    },
    {
     "k": "dose",
     "label": "الجرعة"
    },
    {
     "k": "days",
     "label": "عدد الأيام",
     "type": "num"
    }
   ]
  },
  {
   "k": "staff",
   "t": "list",
   "label": "الأطباء",
   "one": "دكتور",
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
  "vaccines",
  "visits"
 ]
};
