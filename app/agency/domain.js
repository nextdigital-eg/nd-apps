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
     "daysAgo": 3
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
     "daysAgo": 5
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
     "daysAgo": 20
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
     "daysAgo": 12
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
     "customerId": "#0",
     "brand": "مطعم الأصيل",
     "model": "سوشيال",
     "serial": "ACC-101",
     "btu": "منذ ٨/٢٠٢٦",
     "gasType": "شهري",
     "installDate": "2026-08-01",
     "warrantyYears": 1
    },
    {
     "customerId": "#1",
     "brand": "عيادة د. سلمى",
     "model": "إعلانات",
     "serial": "ACC-102",
     "btu": "منذ ٩/٢٠٢٦",
     "gasType": "شهري",
     "installDate": "2026-09-15",
     "warrantyYears": 1
    },
    {
     "customerId": "#2",
     "brand": "شركة النور",
     "model": "موقع",
     "serial": "ACC-103",
     "btu": "مشروع",
     "gasType": "مرة واحدة",
     "installDate": "2026-11-01",
     "warrantyYears": 1
    },
    {
     "customerId": "#3",
     "brand": "مركز الأمانة",
     "model": "تطبيق",
     "serial": "ACC-104",
     "btu": "مشروع",
     "gasType": "مرحلتين",
     "installDate": "2026-12-01",
     "warrantyYears": 1
    }
   ],
   "contracts": [
    {
     "r": 0,
     "every": 1,
     "nextIn": 4,
     "price": 6000,
     "visits": 0
    },
    {
     "r": 1,
     "every": 1,
     "nextIn": 9,
     "price": 4500,
     "visits": 0
    },
    {
     "r": 4,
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
     "k": "unitId",
     "label": "العميل",
     "type": "ref",
     "mod": "units"
    },
    {
     "k": "tech",
     "label": "المسؤول"
    }
   ],
   "deviceLabel": "المشروع",
   "wa": "أهلاً {name}، {device} حالته: {status}. وعد التسليم {due}. — {shop}"
  },
  {
   "k": "units",
   "t": "asset",
   "label": "ملفات العملاء",
   "one": "عميل",
   "icon": "asset",
   "title": "brand",
   "fields": [
    {
     "k": "customerId",
     "label": "العميل",
     "type": "ref",
     "mod": "orders"
    },
    {
     "k": "brand",
     "label": "الاسم"
    },
    {
     "k": "model",
     "label": "الخدمة"
    },
    {
     "k": "serial",
     "label": "كود الملف"
    },
    {
     "k": "btu",
     "label": "بداية التعامل"
    },
    {
     "k": "gasType",
     "label": "طريقة الفوترة"
    },
    {
     "k": "installDate",
     "label": "تاريخ البدء",
     "type": "date"
    },
    {
     "k": "warrantyYears",
     "label": "سنوات التعامل",
     "type": "num"
    }
   ]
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
   "homeTitle": "عقود مستحقة"
  },
  {
   "k": "parts",
   "t": "part",
   "label": "الباقات والأسعار",
   "one": "باقة",
   "icon": "part",
   "kpi": "value",
   "kpiLabel": "قيمة الباقات"
  },
  {
   "k": "appts",
   "t": "appt",
   "label": "مواعيد ومراجعات",
   "one": "ميعاد",
   "icon": "appt"
  },
  {
   "k": "staff",
   "t": "staff",
   "label": "الفريق",
   "one": "عضو",
   "icon": "staff"
  }
 ],
 "tabs": [
  "jobs",
  "contracts",
  "units"
 ]
};
