window.DOMAIN = {
 "slug": "agency",
 "name": "وكالة برو",
 "demoName": "استوديو نكست",
 "sub": "وكالة برو — عملاء ومشاريع وعقود ومهام الفريق",
 "brand": "#4f46e5",
 "brandDark": "#4338ca",
 "brandSoft": "#e0e7ff",
 "hero": "../../assets/sectors/agency/hero.jpg",
 "units": {
  "one": "عميل",
  "two": "عميلين",
  "many": "عملاء"
 },
 "record": {
  "key": "orders",
  "label": "العملاء",
  "one": "عميل",
  "title": "name",
  "sub": "service",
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
    "k": "service",
    "label": "الخدمة",
    "type": "select",
    "options": [
     "سوشيال ميديا",
     "تصميم",
     "موقع",
     "تطبيق",
     "إعلانات مدفوعة",
     "محتوى"
    ]
   },
   {
    "k": "retainer",
    "label": "الاشتراك الشهري",
    "type": "num",
    "money": true
   },
   {
    "k": "since",
    "label": "عميل من",
    "type": "date"
   }
  ]
 },
 "attendance": {
  "enabled": false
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
    "name": "مطعم الأصيل",
    "phone": "01011223344",
    "service": "سوشيال ميديا",
    "retainer": 6000,
    "since": "2026-08-01"
   },
   {
    "name": "عيادة د. سلمى",
    "phone": "01122334455",
    "service": "إعلانات مدفوعة",
    "retainer": 4500,
    "since": "2026-09-15"
   },
   {
    "name": "شركة النور",
    "phone": "01233445566",
    "service": "موقع",
    "retainer": 0,
    "since": "2026-11-01"
   },
   {
    "name": "مركز الأمانة",
    "phone": "01099887766",
    "service": "تطبيق",
    "retainer": 0,
    "since": "2026-12-01"
   },
   {
    "name": "كافيه الياسمين",
    "phone": "01155667788",
    "service": "محتوى",
    "retainer": 3500,
    "since": "2026-10-10"
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 6000,
    "daysAgo": 3,
    "note": "اشتراك يناير"
   },
   {
    "r": 1,
    "amount": 4500,
    "daysAgo": 1,
    "note": "اشتراك يناير"
   },
   {
    "r": 2,
    "amount": 15000,
    "daysAgo": 6,
    "note": "دفعة موقع"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
  "clients": [
   {
    "id": "cl1",
    "name": "كافيه سمارت",
    "phone": "01011223344",
    "since": "2025-03-01"
   },
   {
    "id": "cl2",
    "name": "مطعم النخيل",
    "phone": "01099887766",
    "since": "2025-06-15"
   },
   {
    "id": "cl3",
    "name": "صيدلية العافية",
    "phone": "01144556677",
    "since": "2025-09-02"
   },
   {
    "id": "cl4",
    "name": "جيم باور",
    "phone": "01277889900",
    "since": "2026-01-20"
   },
   {
    "id": "cl5",
    "name": "براند أزياء نون",
    "phone": "01066554433",
    "since": "2026-04-11"
   },
   {
    "id": "cl6",
    "name": "عيادة سمايل",
    "phone": "01122334455",
    "since": "2026-08-05"
   }
  ],
   "jobs": [
    {
     "r": 0,
     "device": "خطة محتوى يناير",
     "unitId": "#1",
     "issue": "محتوى شهري",
     "tech": "سارة",
     "price": 6000,
     "dueIn": 2,
     "status": "شغال",
     "daysAgo": 3,
     "kind": "سوشيال ميديا",
     "progress": 60,
     "posts": 24,
     "deliver": "٢٨ يناير"
    },
    {
     "r": 1,
     "device": "حملة إعلانات يناير",
     "unitId": "#2",
     "issue": "إدارة حملة",
     "tech": "أحمد",
     "price": 4500,
     "dueIn": 0,
     "status": "شغال",
     "daysAgo": 5,
     "kind": "تصميم",
     "progress": 85,
     "posts": 0,
     "deliver": "٥ فبراير"
    },
    {
     "r": 2,
     "device": "موقع شركة النور",
     "unitId": "#3",
     "issue": "تسليم الموقع",
     "tech": "محمود",
     "price": 45000,
     "dueIn": 9,
     "status": "شغال",
     "daysAgo": 20,
     "kind": "موقع",
     "progress": 40,
     "posts": 0,
     "deliver": "١٥ فبراير"
    },
    {
     "r": 3,
     "device": "تطبيق مركز الأمانة",
     "unitId": "#4",
     "issue": "نسخة تجريبية",
     "tech": "محمود",
     "price": 60000,
     "dueIn": 15,
     "status": "مستني قطع",
     "daysAgo": 12,
     "kind": "إعلانات مدفوعة",
     "progress": 25,
     "posts": 8,
     "deliver": "١٠ يناير"
    },
    {
     "r": 4,
     "device": "تصوير كافيه الياسمين",
     "unitId": "#5",
     "issue": "جلسة تصوير",
     "tech": "سارة",
     "price": 3500,
     "status": "اتسلّم",
     "daysAgo": 7
    }
   ],
   "units": [
    {
     "customerId": "#1",
     "industry": "كافيه",
     "contact": "أحمد",
     "scope": "سوشيال + محتوى",
     "monthly": 6000,
     "started": "مارس ٢٠٢٦"
    },
    {
     "customerId": "#2",
     "industry": "عيادة",
     "contact": "د. هالة",
     "scope": "هوية + موقع",
     "monthly": 9000,
     "started": "أكتوبر ٢٠٢٦"
    }
   ],
   "contracts": [
    {
      "r": 0,
      "name": "كافيه سمارت",
      "clientId": "cl1",
      "every": 1,
      "nextIn": 4,
      "price": 6000,
      "visits": 0
    },
    {
      "r": 1,
      "name": "مطعم النخيل",
      "clientId": "cl2",
      "every": 1,
      "nextIn": 9,
      "price": 4500,
      "visits": 0
    },
    {
      "r": 4,
      "name": "صيدلية العافية",
      "clientId": "cl3",
      "every": 1,
      "nextIn": -2,
      "price": 3500,
      "visits": 0
    }
  ],
   "parts": [
    {
     "name": "باقة سوشيال ميديا (شهر)",
     "qty": 1,
     "min": 0,
     "cost": 0,
     "price": 6000,
     "supplier": "فريق الوكالة"
    },
    {
     "name": "تصميم هوية بصرية",
     "qty": 1,
     "min": 0,
     "cost": 0,
     "price": 12000,
     "supplier": "فريق الوكالة"
    },
    {
     "name": "موقع ٥ صفحات",
     "qty": 1,
     "min": 0,
     "cost": 0,
     "price": 25000,
     "supplier": "فريق الوكالة"
    },
    {
     "name": "إدارة حملة إعلانية (شهر)",
     "qty": 1,
     "min": 0,
     "cost": 0,
     "price": 4500,
     "supplier": "فريق الوكالة"
    }
   ],
   "appts": [
    {
     "r": 0,
     "dateIn": 0,
     "time": "12:00",
     "service": "مراجعة محتوى",
     "status": "مؤكد"
    },
    {
     "r": 2,
     "dateIn": 1,
     "time": "15:00",
     "service": "تسليم موقع — مراجعة",
     "status": "مؤكد"
    }
   ],
   "staff": [
    {
     "name": "سارة — محتوى",
     "phone": "01099887766",
     "role": "محتوى وسوشيال",
     "pct": 0
    },
    {
     "name": "أحمد — إعلانات",
     "phone": "01155667788",
     "role": "إعلانات مدفوعة",
     "pct": 0
    },
    {
     "name": "محمود — تطوير",
     "phone": "01233445566",
     "role": "مواقع وتطبيقات",
     "pct": 0
    }
   ],
   "tasks": [
    {
     "name": "٢٤ بوست يناير",
     "project": "كافيه سمارت",
     "who": "منة",
     "status": "شغال"
    },
    {
     "name": "تصميم الهوية",
     "project": "عيادة النور",
     "who": "كريم",
     "status": "للمراجعة"
    },
    {
     "name": "تقارير الإعلانات",
     "project": "متجر لونا",
     "who": "سارة",
     "status": "خلص"
    },
    {
     "name": "سكريبت فيديو",
     "project": "كافيه سمارت",
     "who": "منة",
     "status": "لسه"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "jobs",
   "t": "job",
   "label": "المشاريع",
   "one": "مشروع",
   "icon": "job",
   "kpi": "open",
   "kpiLabel": "مشروع مفتوح",
   "statuses": [
    "جديد",
    "شغال",
    "مراجعة",
    "مستني العميل",
    "اتسلّم"
   ],
   "chips": [
    "n",
    "y",
    "b",
    "b",
    "g"
   ],
   "fields": [
    {
     "k": "device",
     "label": "المشروع",
     "type": "text",
     "req": true
    },
    {
     "k": "unitId",
     "label": "العميل",
     "type": "ref",
     "mod": "units"
    },
    {
     "k": "tech",
     "label": "المسؤول"
    },
    {
     "k": "kind",
     "label": "نوع الخدمة",
     "type": "select",
     "options": [
      "سوشيال ميديا",
      "تصميم",
      "موقع",
      "تطبيق",
      "إعلانات مدفوعة",
      "محتوى"
     ]
    },
    {
     "k": "progress",
     "label": "نسبة الإنجاز %",
     "type": "num"
    },
    {
     "k": "posts",
     "label": "بوستات/فيديوهات الشهر",
     "type": "num"
    },
    {
     "k": "deliver",
     "label": "تاريخ التسليم",
     "type": "text"
    }
   ],
   "deviceLabel": "المشروع",
   "wa": "أهلاً {name}، {device} حالته: {status}. وعد التسليم {due}. — {shop}",
   "quick": [
    {
     "label": "بوست واحد",
     "price": 350,
     "issue": "بوست"
    },
    {
     "label": "تصميم بروفايل",
     "price": 2500,
     "issue": "تصميم"
    },
    {
     "label": "حملة إعلانية",
     "price": 5000,
     "issue": "إعلانات"
    }
   ],
   "short": "مشاريع",
   "title": "device"
  },
  {
   "k": "units",
   "t": "asset",
   "label": "ملفات العملاء",
   "one": "ملف",
   "icon": "asset",
   "title": "brand",
   "fields": [
    {
     "k": "customerId",
     "label": "العميل",
     "type": "ref"
    },
    {
     "k": "industry",
     "label": "النشاط",
     "type": "text"
    },
    {
     "k": "contact",
     "label": "المسؤول",
     "type": "text"
    },
    {
     "k": "scope",
     "label": "نطاق العمل",
     "type": "text"
    },
    {
     "k": "monthly",
     "label": "قيمة الشهر",
     "type": "num",
     "money": true
    },
    {
     "k": "started",
     "label": "بداية التعامل",
     "type": "text"
    }
   ],
   "short": "عملاء"
  },
  {
   "k": "contracts",
   "t": "contract",
   "label": "العقود والاشتراكات",
   "one": "عقد",
   "icon": "contract",
   "kpi": "urgent",
   "kpiLabel": "عقود مستحقة",
   "every": 1,
   "home": true,
   "homeTitle": "عقود مستحقة",
   "nav": false,
   "short": "عقود",
   "fields": [
    {"k": "name", "label": "اسم العميل", "type": "text", "req": true},
    {"k": "clientId", "label": "العميل", "type": "ref", "mod": "clients"},
    {"k": "price", "label": "قيمة العقد", "type": "num", "money": true}
   ]
  },
  {
   "k": "parts",
   "t": "part",
   "label": "الباقات والأسعار",
   "one": "باقة",
   "icon": "part",
   "kpi": "value",
   "kpiLabel": "قيمة الباقات",
   "nav": false,
   "short": "باقات"
  },
  {
   "k": "appts",
   "t": "appt",
   "label": "مواعيد ومراجعات",
   "one": "ميعاد",
   "icon": "appt",
   "nav": false,
   "short": "مواعيد"
  },
  {
   "k": "staff",
   "t": "staff",
   "label": "الفريق",
   "one": "عضو",
   "icon": "staff",
   "nav": false,
   "short": "فريق"
  },
  {
   "k": "tasks",
   "t": "list",
   "label": "مهام المشاريع",
   "one": "مهمة",
   "nav": false,
   "fields": [
    {
     "k": "name",
     "label": "المهمة",
     "type": "text",
     "req": true
    },
    {
     "k": "project",
     "label": "المشروع",
     "type": "text"
    },
    {
     "k": "who",
     "label": "المسؤول",
     "type": "text"
    },
    {
     "k": "status",
     "label": "الحالة",
     "type": "select",
     "options": [
      "لسه",
      "شغال",
      "للمراجعة",
      "خلص"
     ]
    }
   ],
   "short": "مهام"
  },
  {"k": "clients", "t": "customer", "label": "العملاء", "one": "عميل", "title": "name", "customer": true, "home": true, "homeTitle": "العملاء", "hint": "عميل الوكالة وعقوده", "fields": [{"k": "name", "label": "الاسم", "type": "text", "req": true}, {"k": "phone", "label": "الموبايل", "type": "tel"}, {"k": "since", "label": "عميل من", "type": "date"}], "short": "العملاء"}
 ],
 "tabs": [
  "jobs",
  "contracts",
  "units"
 ]
};
