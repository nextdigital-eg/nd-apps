window.DOMAIN = {
 "slug": "dental",
 "name": "أسنان برو", "demoName": "عيادة ديمو",
 "sub": "مرضى وجلسات وحسابات من الموبايل",
 "brand": "#0d9488",
 "brandDark": "#0f766e",
 "brandSoft": "#ccfbf1",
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
    "k": "age",
    "label": "السن",
    "type": "num"
   },
   {
    "k": "notes",
    "label": "ملاحظات طبية",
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
    "name": "أحمد سمير",
    "phone": "01011223344",
    "case": "حشو ضرس",
    "fee": 800
   },
   {
    "name": "منى فتحي",
    "phone": "01277889900",
    "case": "تنظيف جير",
    "fee": 600
   },
   {
    "name": "خالد عمر",
    "phone": "01155667788",
    "case": "خلع ضرس عقل",
    "fee": 1500
   },
   {
    "name": "سارة ياسر",
    "phone": "01555443322",
    "case": "تركيب تاج",
    "fee": 3500
   },
   {
    "name": "مصطفى عادل",
    "phone": "01099887766",
    "case": "حشو عصب",
    "fee": 2500
   },
   {
    "name": "نورهان حسن",
    "phone": "01233445566",
    "case": "تقويم أسنان",
    "fee": 9000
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
    "r": 5,
    "amount": 3000,
    "daysAgo": 1,
    "note": "دفعة أولى تقويم"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "procs": [{"name": "كشف وتشخيص", "price": 200}, {"name": "حشو ضرس", "price": 800}, {"name": "علاج عصب", "price": 2500}, {"name": "تنظيف جير", "price": 600}, {"name": "خلع", "price": 450}, {"name": "تاج زيركون", "price": 4500}],
   
   "appts": [
    {
     "r": 0,
     "doctor": "د. هالة",
     "reason": "حشو ضرس",
     "duration": 45,
     "price": 800,
     "time": "12:00",
     "status": "مؤكد",
     "daysAgo": 0
    },
    {
     "r": 1,
     "doctor": "د. هالة",
     "reason": "تنظيف جير",
     "duration": 30,
     "price": 500,
     "time": "13:00",
     "status": "مؤكد",
     "daysAgo": 0
    },
    {
     "r": 2,
     "doctor": "د. كريم",
     "reason": "كشف",
     "duration": 20,
     "price": 200,
     "time": "14:00",
     "status": "حضر",
     "daysAgo": 0
    }
   ],
   "plans": [
    {
     "r": 0,
     "treatment": "حشو عصب + تاج",
     "teeth": "ضرس 6 سفلي",
     "doctor": "د. هالة",
     "sessions": 3,
     "status": "تحت التنفيذ",
     "price": 4500,
     "daysAgo": 2
    },
    {
     "r": 1,
     "treatment": "تقويم أسنان",
     "teeth": "الفك العلوي",
     "doctor": "د. كريم",
     "sessions": 12,
     "status": "عرض سعر",
     "price": 18000,
     "daysAgo": 0
    }
   ],
   "rx": [
    {
     "r": 0,
     "name": "أوجمنتين 1 جم",
     "dose": "قرص كل 12 ساعة",
     "days": 5,
     "doctor": "د. هالة",
     "daysAgo": 2
    },
    {
     "r": 1,
     "name": "بروفين 400",
     "dose": "قرص عند الألم",
     "days": 3,
     "doctor": "د. كريم",
     "daysAgo": 1
    }
   ],
   "recalls": [
    {
     "r": 2,
     "reason": "تنظيف دوري",
     "price": 500,
     "everyMonths": 6,
     "inDays": 4,
     "visits": 2
    },
    {
     "r": 4,
     "reason": "متابعة حشو",
     "price": 200,
     "everyMonths": 6,
     "inDays": -5,
     "visits": 1
    }
   ],
   "staff": [
    {
     "name": "د. هالة منصور",
     "phone": "01011229944",
     "role": "أسنان عام"
    },
    {
     "name": "د. كريم فؤاد",
     "phone": "01122330055",
     "role": "تقويم"
    },
    {
     "name": "أ. سهام",
     "phone": "01233441166",
     "role": "استقبال"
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
   "hint": "بالوقت — ومنع التعارض",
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
     "k": "doctor",
     "label": "الدكتور"
    },
    {
     "k": "reason",
     "label": "سبب الزيارة"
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
   "wa": "أهلاً {name}، ميعادك في {shop} {date} الساعة {time}. لو مش هتقدر تيجي بلغنا."
  },
  {
   "k": "plans",
   "t": "flow",
   "label": "خطط العلاج",
   "one": "خطة",
   "home": true,
   "homeTitle": "خطط بانتظار موافقة",
   "hint": "عرض سعر ← موافقة ← تنفيذ",
   "statuses": [
    {
     "k": "عرض سعر",
     "label": "عرض سعر",
     "tone": "new"
    },
    {
     "k": "اتوافق",
     "label": "اتوافق",
     "tone": "active"
    },
    {
     "k": "تحت التنفيذ",
     "label": "تحت التنفيذ",
     "tone": "active"
    },
    {
     "k": "خلصت",
     "label": "خلصت",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "treatment",
     "label": "العلاج"
    },
    {
     "k": "teeth",
     "label": "الأسنان"
    },
    {
     "k": "doctor",
     "label": "الدكتور"
    },
    {
     "k": "sessions",
     "label": "عدد الجلسات",
     "type": "num"
    }
   ],
   "priceLabel": "قيمة الخطة",
   "approval": true,
   "wa": "أهلاً {name}، خطة العلاج في {shop}: {price}. تحب نبدأ امتى؟"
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
    },
    {
     "k": "doctor",
     "label": "الدكتور"
    }
   ]
  },
  {
   "k": "recalls",
   "t": "recur",
   "label": "متابعة دورية",
   "one": "متابعة",
   "home": true,
   "homeTitle": "متابعة مستحقة",
   "soonDays": 14,
   "hint": "تنظيف كل 6 شهور — أرخص مصدر شغل",
   "fields": [
    {
     "k": "reason",
     "label": "نوع المتابعة",
     "type": "select",
     "options": [
      "تنظيف دوري",
      "متابعة حشو",
      "متابعة تقويم",
      "خلع ضرس عقل"
     ]
    }
   ],
   "priceLabel": "قيمة الزيارة",
   "wa": "أهلاً {name}، فاضل {date} على متابعة أسنانك في {shop}. نحجزلك؟"
  },
  {
   "k": "staff",
   "t": "list",
   "label": "الأطباء والمساعدين",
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
  "recalls"
 ]
};
