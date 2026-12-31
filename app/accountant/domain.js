window.DOMAIN = {
 "slug": "accountant",
 "name": "محاسب برو",
 demoName: 'مكتب النور للمحاسبة',
 "sub": "عملاء واشتراك شهري وتحصيل من الموبايل",
 "brand": "#4338ca",
 "brandDark": "#3730a3",
 "brandSoft": "#e0e7ff",
 "units": {
  "one": "عميل",
  "two": "عميلين",
  "many": "عملاء"
 },
 "record": {
  "key": "clients",
  "label": "العملاء",
  "one": "عميل",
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
    "type": "tel"
   },
   {
    "k": "activity",
    "label": "النشاط",
    "type": "text"
   },
   {
    "k": "fee",
    "label": "الاشتراك الشهري",
    "type": "num",
    "money": true
   },
   {
    "k": "taxNo",
    "label": "الرقم الضريبي",
    "type": "text"
   },
   {
    "k": "period",
    "label": "الدورة المحاسبية",
    "type": "select",
    "options": [
     "شهري",
     "ربع سنوي",
     "سنوي"
    ]
   }
  ]
 },
 "attendance": {
  "enabled": false
 },
 "payments": {
  "enabled": true,
  "label": "التحصيل الشهري"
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
    "name": "مؤسسة النور للتوريدات",
    "phone": "01001234567",
    "activity": "توريدات",
    "fee": 1500,
    "daysAgo": 95
   },
   {
    "name": "كافيه سموحة",
    "phone": "01123456789",
    "activity": "كافيه",
    "fee": 900,
    "daysAgo": 70
   },
   {
    "name": "ورشة الأمانة",
    "phone": "01234567891",
    "activity": "ورشة",
    "fee": 700,
    "daysAgo": 60
   },
   {
    "name": "صيدلية الشفا",
    "phone": "01567891234",
    "activity": "صيدلية",
    "fee": 1200,
    "daysAgo": 45
   },
   {
    "name": "ماركت المدينة",
    "phone": "01098765432",
    "activity": "ماركت",
    "fee": 800,
    "daysAgo": 30
   },
   {
    "name": "مركز د. سامي",
    "phone": "01287654321",
    "activity": "عيادة",
    "fee": 1000,
    "daysAgo": 14
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 4500,
    "daysAgo": 20,
    "note": "تسوية 3 شهور"
   },
   {
    "r": 1,
    "amount": 900,
    "daysAgo": 12,
    "note": "كاش"
   },
   {
    "r": 2,
    "amount": 700,
    "daysAgo": 9,
    "note": "تحويل"
   },
   {
    "r": 3,
    "amount": 1200,
    "daysAgo": 4,
    "note": "كاش"
   },
   {
    "r": 4,
    "amount": 800,
    "daysAgo": 2,
    "note": "فودافون كاش"
   }
  ],
  "att": [],
  "sales": [],
  "mods": {
   "procs": [{"name": "إقرار ضريبي", "price": 1500}, {"name": "محاسبة شهرية", "price": 2500}, {"name": "تأسيس شركة", "price": 6000}, {"name": "مراجعة سنوية", "price": 4000}],
   "declarations": [
    {
     "r": 0,
     "kind": "قيمة مضافة",
     "period": "نوفمبر 2026",
     "price": 0,
     "everyMonths": 1,
     "inDays": 4,
     "visits": 11
    },
    {
     "r": 1,
     "kind": "مرتبات",
     "period": "ديسمبر 2026",
     "price": 0,
     "everyMonths": 1,
     "inDays": -2,
     "visits": 9
    }
   ],
   "invoices": [
    {
     "r": 0,
     "number": "INV-2211",
     "client": "شركة النور",
     "total": 50000,
     "vat": 7000,
     "status": "اتبعتها",
     "daysAgo": 1
    },
    {
     "r": 1,
     "number": "INV-2212",
     "client": "مطعم أبو طارق",
     "total": 18000,
     "vat": 2520,
     "status": "اتعملت",
     "daysAgo": 0
    }
   ],
   "docs": [
    {
     "r": 0,
     "name": "فواتير المشتريات نوفمبر",
     "status": "وصل",
     "daysAgo": 2
    },
    {
     "r": 1,
     "name": "كشف حساب بنكي نوفمبر",
     "status": "ناقص",
     "daysAgo": 0
    }
   ],
   "payroll": [
    {
     "name": "هدى جابر",
     "gross": 9000,
     "tax": 450,
     "net": 8550,
     "daysAgo": 5
    },
    {
     "name": "سهام عبد الله",
     "gross": 12000,
     "tax": 900,
     "net": 11100,
     "daysAgo": 5
    }
   ],
   "tasks": [
    {
     "task": "تقديم إقرار القيمة المضافة",
     "owner": "أ. رامي",
     "time": "11:00",
     "status": "مؤكد",
     "daysAgo": 0
    }
   ]
  }
 },
 "mods": [
  {
   "k": "declarations",
   "t": "recur",
   "label": "الإقرارات الضريبية",
   "one": "إقرار",
   "home": true,
   "homeTitle": "إقرارات مستحقة",
   "soonDays": 10,
   "hint": "مواعيد القيمة المضافة والمرتبات — لو فاتت غرامة",
   "fields": [
    {
     "k": "kind",
     "label": "نوع الإقرار",
     "type": "select",
     "options": [
      "قيمة مضافة",
      "خصم وإضافة",
      "مرتبات",
      "إقرار سنوي"
     ]
    },
    {
     "k": "period",
     "label": "الفترة"
    }
   ],
   "priceLabel": "قيمة الإقرار",
   "wa": "أهلاً {name}، إقرار {item} مستحق {date}. محتاجين المستندات قبلها."
  },
  {
   "k": "invoices",
   "t": "flow",
   "label": "الفواتير الإلكترونية",
   "one": "فاتورة",
   "home": true,
   "homeTitle": "فواتير مفتوحة",
   "statuses": [
    {
     "k": "اتعملت",
     "label": "اتعملت",
     "tone": "new"
    },
    {
     "k": "اتبعتها",
     "label": "اتبعتها",
     "tone": "active"
    },
    {
     "k": "اتقبلت",
     "label": "اتقبلت",
     "tone": "active"
    },
    {
     "k": "مرفوضة",
     "label": "مرفوضة",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "number",
     "label": "رقم الفاتورة"
    },
    {
     "k": "client",
     "label": "العميل"
    },
    {
     "k": "total",
     "label": "الإجمالي",
     "type": "num"
    },
    {
     "k": "vat",
     "label": "ضريبة 14٪",
     "type": "num"
    }
   ],
   "priceLabel": "قيمة الفاتورة"
  },
  {
   "k": "docs",
   "t": "list",
   "label": "المستندات المطلوبة",
   "one": "مستند",
   "home": true,
   "homeTitle": "مستندات ناقصة",
   "hint": "العميل لازم يبعت إيه قبل الإقرار",
   "fields": [
    {
     "k": "name",
     "label": "المستند",
     "req": true
    },
    {
     "k": "status",
     "label": "الحالة",
     "type": "select",
     "options": [
      "مطلوب",
      "وصل",
      "ناقص"
     ]
    },
    {
     "k": "note",
     "label": "ملاحظة"
    }
   ]
  },
  {
   "k": "payroll",
   "t": "list",
   "label": "المرتبات",
   "one": "مرتب",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "الموظف",
     "req": true
    },
    {
     "k": "gross",
     "label": "الإجمالي",
     "type": "num"
    },
    {
     "k": "tax",
     "label": "الضريبة",
     "type": "num"
    },
    {
     "k": "net",
     "label": "الصافي",
     "type": "num"
    }
   ]
  },
  {
   "k": "tasks",
   "t": "sched",
   "label": "مواعيد التسليم",
   "one": "مهمة",
   "customer": false,
   "fields": [
    {
     "k": "task",
     "label": "المهمة"
    },
    {
     "k": "owner",
     "label": "المسؤول"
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
  "declarations",
  "invoices",
  "docs"
 ]
};
