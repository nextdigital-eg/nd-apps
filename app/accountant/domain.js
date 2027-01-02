window.DOMAIN = {
 "slug": "accountant",
 "name": "محاسب برو",
 "demoName": "مكتب النور للمحاسبة",
 "sub": "عملاء واشتراكات وإقرارات ومستندات",
 "brand": "#334155",
 "brandDark": "#1e293b",
 "brandSoft": "#e2e8f0",
 "hero": "../../assets/sectors/accounting/hero.jpg",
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
  "sub": "kind",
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
    "k": "kind",
    "label": "النوع",
    "type": "select",
    "options": [
     "فردي",
     "شركة",
     "شركة صغيرة",
     "مؤسسة"
    ]
   },
   {
    "k": "fee",
    "label": "الاشتراك الشهري",
    "type": "num",
    "money": true
   },
   {
    "k": "tax",
    "label": "الرقم الضريبي",
    "type": "text"
   },
   {
    "k": "notes",
    "label": "ملاحظات",
    "type": "text"
   },
   {
    "k": "activity",
    "label": "النشاط",
    "type": "text"
   },
   {
    "k": "taxfile",
    "label": "رقم الملف الضريبي",
    "type": "text"
   },
   {
    "k": "period",
    "label": "دورة الإقرار",
    "type": "select",
    "options": [
     "شهري",
     "ربع سنوي",
     "سنوي"
    ]
   },
   {
    "k": "started",
    "label": "بداية التعامل",
    "type": "text"
   }
  ]
 },
 "attendance": {
  "enabled": false
 },
 "payments": {
  "enabled": true,
  "label": "التحصيل"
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
    "name": "شركة النور للتجارة",
    "phone": "01011223344",
    "kind": "شركة",
    "fee": 3500,
    "tax": "٥٤٢-١١٩-٨٨٧",
    "activity": "مطعم",
    "taxfile": "٤٥٦-١٢٣",
    "period": "شهري",
    "started": "يناير ٢٠٢٥"
   },
   {
    "name": "مطعم الأصيل",
    "phone": "01122334455",
    "kind": "شركة صغيرة",
    "fee": 2200,
    "tax": "٤٤١-٧٧٢-٣٣٠",
    "activity": "مقاولات",
    "taxfile": "٧٨٩-٤٥٦",
    "period": "ربع سنوي",
    "started": "مارس ٢٠٢٤"
   },
   {
    "name": "أ. محمود رضا",
    "phone": "01233445566",
    "kind": "فردي",
    "fee": 900,
    "tax": "",
    "activity": "تجارة إلكترونية",
    "taxfile": "٣٢١-٩٨٧",
    "period": "شهري",
    "started": "أغسطس ٢٠٢٥"
   },
   {
    "name": "عيادة د. سلمى",
    "phone": "01099887766",
    "kind": "مؤسسة",
    "fee": 2800,
    "tax": "٧٧١-٣٣٨-١٢٢",
    "activity": "عيادة",
    "taxfile": "٦٥٤-٣٢١",
    "period": "سنوي",
    "started": "مايو ٢٠٢٣"
   },
   {
    "name": "ورشة الأمانة",
    "phone": "01155667788",
    "kind": "شركة صغيرة",
    "fee": 1800,
    "tax": "",
    "activity": "مطعم",
    "taxfile": "٤٥٦-١٢٣",
    "period": "شهري",
    "started": "يناير ٢٠٢٥"
   },
   {
    "name": "شركة دلتا للمقاولات",
    "phone": "01277889900",
    "kind": "شركة",
    "fee": 5000,
    "tax": "٢٢٣-٩٩١-٥٥٤",
    "activity": "مقاولات",
    "taxfile": "٧٨٩-٤٥٦",
    "period": "ربع سنوي",
    "started": "مارس ٢٠٢٤"
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 3500,
    "daysAgo": 3,
    "note": "اشتراك يناير"
   },
   {
    "r": 3,
    "amount": 2800,
    "daysAgo": 1,
    "note": "اشتراك يناير"
   },
   {
    "r": 1,
    "amount": 1500,
    "daysAgo": 5,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "subs": [
    {
     "cname": "شركة النور للتجارة",
     "cphone": "01011223344",
     "plan": "اشتراك شهري",
     "price": 3500,
     "everyMonths": 1,
     "inDays": 4,
     "visits": 0
    },
    {
     "cname": "مطعم الأصيل",
     "cphone": "01122334455",
     "plan": "اشتراك شهري",
     "price": 2200,
     "everyMonths": 1,
     "inDays": 9,
     "visits": 0
    },
    {
     "cname": "عيادة د. سلمى",
     "cphone": "01099887766",
     "plan": "اشتراك شهري",
     "price": 2800,
     "everyMonths": 1,
     "inDays": -3,
     "visits": 0
    },
    {
     "cname": "شركة دلتا للمقاولات",
     "cphone": "01277889900",
     "plan": "اشتراك ربع سنوي",
     "price": 15000,
     "everyMonths": 3,
     "inDays": 20,
     "visits": 0
    }
   ],
   "declarations": [
    {
     "name": "شركة النور للتجارة",
     "phone": "01011223344",
     "kind": "إقرار ضريبة القيمة المضافة",
     "due": "2027-01-15",
     "price": 800,
     "status": "شغال",
     "daysAgo": 2
    },
    {
     "name": "مطعم الأصيل",
     "phone": "01122334455",
     "kind": "إقرار كسب عمل",
     "due": "2027-01-20",
     "price": 600,
     "status": "جديد",
     "daysAgo": 0
    },
    {
     "name": "شركة دلتا للمقاولات",
     "phone": "01277889900",
     "kind": "إقرار ضريبة دخل",
     "due": "2027-01-31",
     "price": 1500,
     "status": "جديد",
     "daysAgo": 1
    },
    {
     "name": "عيادة د. سلمى",
     "phone": "01099887766",
     "kind": "إقرار قيمة مضافة",
     "due": "2026-12-31",
     "price": 700,
     "status": "اتقدم",
     "daysAgo": 5
    }
   ],
   "tasks": [
    {
     "name": "مراجعة دفاتر ديسمبر",
     "who": "أ. سامي",
     "due": "2027-01-10",
     "status": "شغال",
     "daysAgo": 1
    },
    {
     "name": "تسوية بنك شركة النور",
     "who": "أ. هدى",
     "due": "2027-01-08",
     "status": "جديد",
     "daysAgo": 0
    },
    {
     "name": "إعداد قوائم مالية ٢٠٢٦",
     "who": "أ. سامي",
     "due": "2027-02-15",
     "status": "جديد",
     "daysAgo": 0
    },
    {
     "name": "تسليم مستندات مطعم الأصيل",
     "who": "أ. هدى",
     "due": "2027-01-06",
     "status": "خلص",
     "daysAgo": 3
    }
   ],
   "docs": [
    {
     "name": "فواتير مشتريات ديسمبر",
     "client": "شركة النور للتجارة",
     "status": "ناقص",
     "daysAgo": 2
    },
    {
     "name": "كشف حساب بنكي",
     "client": "مطعم الأصيل",
     "status": "وصل",
     "daysAgo": 1
    },
    {
     "name": "عقود إيجار",
     "client": "عيادة د. سلمى",
     "status": "وصل",
     "daysAgo": 4
    },
    {
     "name": "إيصالات مرتبات",
     "client": "ورشة الأمانة",
     "status": "ناقص",
     "daysAgo": 1
    }
   ],
   "appts": [
    {
     "r": 0,
     "dateIn": 0,
     "time": "11:00",
     "service": "مراجعة شهرية",
     "status": "مؤكد"
    },
    {
     "r": 3,
     "dateIn": 1,
     "time": "16:00",
     "service": "توقيع إقرار",
     "status": "مؤكد"
    }
   ],
   "services": [
    {
     "name": "مسك دفاتر شهري",
     "price": 2500,
     "unit": "شهر"
    },
    {
     "name": "إقرار ضريبة قيمة مضافة",
     "price": 800,
     "unit": "إقرار"
    },
    {
     "name": "مراجعة سنوية",
     "price": 12000,
     "unit": "سنة"
    },
    {
     "name": "تأسيس شركة",
     "price": 6000,
     "unit": "ملف"
    },
    {
     "name": "استشارة محاسبية",
     "price": 500,
     "unit": "ساعة"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "subs",
   "t": "recur",
   "label": "الاشتراكات الشهرية",
   "one": "اشتراك",
   "home": true,
   "homeTitle": "اشتراكات مستحقة",
   "soonDays": 10,
   "fields": [
    {
     "k": "plan",
     "label": "نوع الاشتراك",
     "type": "select",
     "options": [
      "اشتراك شهري",
      "اشتراك ربع سنوي",
      "اشتراك سنوي"
     ]
    }
   ],
   "priceLabel": "قيمة الاشتراك",
   "wa": "أهلاً {name}، اشتراك {plan} مستحق {date} بمبلغ {price}. — {shop}",
   "short": "اشتراكات"
  },
  {
   "k": "declarations",
   "t": "flow",
   "label": "الإقرارات والمواعيد",
   "one": "إقرار",
   "home": true,
   "homeTitle": "إقرارات قربت",
   "cust": true,
   "hint": "كل إقرار بموعده النهائي قبل ما يتأخر",
   "statuses": [
    {
     "k": "جديد",
     "label": "جديد",
     "tone": "new"
    },
    {
     "k": "شغال",
     "label": "شغال",
     "tone": "active"
    },
    {
     "k": "اتقدم",
     "label": "اتقدم",
     "tone": "done"
    },
    {
     "k": "متأخر",
     "label": "متأخر",
     "tone": "noshow"
    }
   ],
   "fields": [
    {
     "k": "kind",
     "label": "نوع الإقرار",
     "type": "select",
     "options": [
      "ضريبة دخل",
      "ضريبة قيمة مضافة",
      "تأمينات اجتماعية",
      "إقرار سنوي",
      "إقرار شهري"
     ]
    },
    {
     "k": "due",
     "label": "آخر ميعاد",
     "type": "date"
    }
   ],
   "priceLabel": "أتعاب الإقرار",
   "wa": "أهلاً {name}، إقرار {kind} ميعاده {due} وحالته {status}. — {shop}",
   "short": "إقرارات"
  },
  {
   "k": "tasks",
   "t": "flow",
   "label": "مهام المكتب",
   "one": "مهمة",
   "home": true,
   "homeTitle": "مهام مفتوحة",
   "customer": false,
   "statuses": [
    {
     "k": "جديد",
     "label": "جديد",
     "tone": "new"
    },
    {
     "k": "شغال",
     "label": "شغال",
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
     "k": "who",
     "label": "المسؤول"
    },
    {
     "k": "due",
     "label": "الميعاد",
     "type": "date"
    }
   ],
   "nav": false,
   "short": "مهام"
  },
  {
   "k": "docs",
   "t": "list",
   "label": "المستندات",
   "one": "مستند",
   "customer": false,
   "hint": "اللي وصل واللي لسه ناقص من كل عميل",
   "fields": [
    {
     "k": "name",
     "label": "المستند",
     "type": "text",
     "req": true
    },
    {
     "k": "client",
     "label": "العميل"
    },
    {
     "k": "status",
     "label": "الحالة",
     "type": "select",
     "options": [
      "وصل",
      "ناقص",
      "مرفوض"
     ]
    }
   ],
   "nav": false,
   "short": "مستندات"
  },
  {
   "k": "appts",
   "t": "sched",
   "label": "المواعيد",
   "one": "ميعاد",
   "fields": [
    {
     "k": "service",
     "label": "الموضوع"
    }
   ],
   "nav": false,
   "short": "مواعيد"
  },
  {
   "k": "services",
   "t": "part",
   "label": "الخدمات والأسعار",
   "one": "خدمة",
   "title": "name",
   "price": "price",
   "priceLabel": "السعر",
   "nav": false,
   "short": "خدمات"
  }
 ],
 "tabs": [
  "subs",
  "declarations",
  "tasks"
 ]
};
