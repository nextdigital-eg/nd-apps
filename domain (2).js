window.DOMAIN = {
 "slug": "halls",
 "name": "قاعات برو",
 "demoName": "قاعة الأفراح الكبرى",
 "sub": "قاعات برو — قاعات ومناسبات وحجز وعربون وباقات",
 "brand": "#be123c",
 "brandDark": "#9f1239",
 "brandSoft": "#ffe4e6",
 "hero": "../../assets/sectors/halls/hero.jpg",
 "units": {
  "one": "قاعة",
  "two": "قاعتين",
  "many": "قاعات"
 },
 "record": {
  "key": "halls",
  "label": "القاعات",
  "one": "قاعة",
  "title": "name",
  "sub": "place",
  "fields": [
   {
    "k": "name",
    "label": "اسم القاعة",
    "type": "text",
    "req": true
   },
   {
    "k": "place",
    "label": "المكان",
    "type": "text"
   },
   {
    "k": "capacity",
    "label": "السعة (فرد)",
    "type": "num"
   },
   {
    "k": "price",
    "label": "سعر الليلة",
    "type": "num",
    "money": true
   },
   {
    "k": "deposit",
    "label": "العربون",
    "type": "num",
    "money": true
   },
   {
    "k": "phone",
    "label": "موبايل الحجز",
    "type": "tel"
   },
   {
    "k": "kind",
    "label": "نوع القاعة",
    "type": "select",
    "options": [
     "قاعة أفراح",
     "قاعة مؤتمرات",
     "حديقة مناسبات",
     "قاعة صغيرة"
    ]
   },
   {
    "k": "equip",
    "label": "تجهيزات القاعة",
    "type": "select",
    "options": [
     "كوشة",
     "إضاءة",
     "صوت",
     "تكييف",
     "شاشة عرض"
    ]
   },
   {
    "k": "catering",
    "label": "البوفيه",
    "type": "select",
    "options": [
     "بوفيه مفتوح",
     "وجبات كاملة",
     "مشروبات وحلويات",
     "بدون"
    ]
   },
   {
    "k": "hours",
    "label": "مدة الحجز",
    "type": "text"
   }
  ]
 },
 "attendance": {
  "enabled": false
 },
 "payments": {
  "enabled": true,
  "label": "العربون والدفعات"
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
    "name": "القاعة الكبرى",
    "place": "سموحة",
    "capacity": 400,
    "price": 18000,
    "deposit": 5000,
    "phone": "01011223344",
    "kind": "قاعة أفراح",
    "equip": "كوشة",
    "catering": "بوفيه مفتوح",
    "hours": "٦ ساعات"
   },
   {
    "name": "قاعة الياسمين",
    "place": "سموحة",
    "capacity": 200,
    "price": 11000,
    "deposit": 3000,
    "phone": "01011223344",
    "kind": "قاعة مؤتمرات",
    "equip": "شاشة عرض",
    "catering": "وجبات كاملة",
    "hours": "٤ ساعات"
   },
   {
    "name": "قاعة الحديقة",
    "place": "العجمي",
    "capacity": 120,
    "price": 7500,
    "deposit": 2000,
    "phone": "01122334455",
    "kind": "حديقة مناسبات",
    "equip": "إضاءة",
    "catering": "مشروبات وحلويات",
    "hours": "١٠ ساعات"
   },
   {
    "name": "قاعة المؤتمرات",
    "place": "سيدي جابر",
    "capacity": 80,
    "price": 4500,
    "deposit": 1500,
    "phone": "01233445566",
    "kind": "قاعة صغيرة",
    "equip": "صوت",
    "catering": "بوفيه مفتوح",
    "hours": "٣ ساعات"
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 5000,
    "daysAgo": 2,
    "note": "عربون فرح"
   },
   {
    "r": 2,
    "amount": 2000,
    "daysAgo": 1,
    "note": "عربون كتب كتاب"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "bookings": [
    {
     "name": "أحمد ومريم",
     "phone": "01011223355",
     "hall": "القاعة الكبرى",
     "date": "2027-02-14",
     "guests": 350,
     "package": "باقة الفرح الكاملة",
     "price": 42000,
     "status": "محجوز",
     "daysAgo": 4,
     "from": "٧ م",
     "to": "١ ص",
     "deposit": 5000,
     "notes": "فرقة موسيقى"
    },
    {
     "name": "سلمى حسن",
     "phone": "01122334466",
     "hall": "قاعة الياسمين",
     "date": "2027-01-22",
     "guests": 180,
     "package": "باقة كتب كتاب",
     "price": 16000,
     "status": "عربون",
     "daysAgo": 2,
     "from": "١٠ ص",
     "to": "٢ م",
     "deposit": 3000,
     "notes": "مؤتمر شركة"
    },
    {
     "name": "شركة النور",
     "phone": "01233445577",
     "hall": "قاعة المؤتمرات",
     "date": "2027-01-12",
     "guests": 60,
     "package": "باقة مؤتمر",
     "price": 9000,
     "status": "استفسار",
     "daysAgo": 0,
     "from": "٦ م",
     "to": "١٢ ص",
     "deposit": 6000,
     "notes": "فرح عائلي"
    },
    {
     "name": "كريم ونهى",
     "phone": "01099887700",
     "hall": "قاعة الحديقة",
     "date": "2027-03-05",
     "guests": 110,
     "package": "باقة عقيقة",
     "price": 12000,
     "status": "معاينة",
     "daysAgo": 1,
     "from": "٢ م",
     "to": "٥ م",
     "deposit": 2000,
     "notes": "عقد قران"
    },
    {
     "name": "أ. فاطمة",
     "phone": "01155667711",
     "hall": "قاعة الياسمين",
     "date": "2026-12-30",
     "guests": 150,
     "package": "باقة كتب كتاب",
     "price": 15000,
     "status": "اتأكد",
     "daysAgo": 8
    }
   ],
   "packages": [
    {
     "name": "باقة الفرح الكاملة",
     "includes": "قاعة + ديكور + دي جي + ضيافة",
     "price": 42000
    },
    {
     "name": "باقة كتب كتاب",
     "includes": "قاعة + ديكور + تصوير",
     "price": 16000
    },
    {
     "name": "باقة عقيقة",
     "includes": "قاعة + ضيافة + توزيعات",
     "price": 12000
    },
    {
     "name": "باقة مؤتمر",
     "includes": "قاعة + شاشة + صوت + بوفيه",
     "price": 9000
    }
   ],
   "services": [
    {
     "name": "تصوير فوتوغرافي",
     "provider": "استوديو لايت",
     "price": 4500
    },
    {
     "name": "دي جي",
     "provider": "دي جي كريم",
     "price": 3000
    },
    {
     "name": "ضيافة إضافية (فرد)",
     "provider": "مطبخ القاعة",
     "price": 120
    },
    {
     "name": "توزيعات وشوكولاتة",
     "provider": "شوكو لاين",
     "price": 2500
    },
    {
     "name": "كوشة وديكور",
     "provider": "ديكور الأمل",
     "price": 6000
    }
   ],
   "staff": [
    {
     "name": "أستاذ رجب",
     "phone": "01000223344",
     "role": "مدير القاعة"
    },
    {
     "name": "أم محمد",
     "phone": "01111334455",
     "role": "مسؤول الضيافة"
    },
    {
     "name": "مصطفى",
     "phone": "01222445566",
     "role": "فني صوت وإضاءة"
    }
   ],
   "payments": [
    {
     "cname": "منى عبد الرحمن",
     "cphone": "01099887766",
     "hall": "قاعة النخبة",
     "plan": "عربون الحجز",
     "price": 5000,
     "everyMonths": 1,
     "inDays": 2,
     "visits": 0
    },
    {
     "cname": "شركة دلتا للتجارة",
     "cphone": "01188776655",
     "hall": "قاعة المؤتمرات",
     "plan": "باقي الحجز",
     "price": 13000,
     "everyMonths": 1,
     "inDays": 12,
     "visits": 0
    },
    {
     "cname": "كريم فؤاد",
     "cphone": "01277665544",
     "hall": "حديقة المناسبات",
     "plan": "عربون الحجز",
     "price": 4000,
     "everyMonths": 1,
     "inDays": 5,
     "visits": 0
    }
   ]
  }
 },
 "mods": [
  {
   "k": "bookings",
   "t": "flow",
   "label": "حجوزات المناسبات",
   "one": "حجز",
   "home": true,
   "homeTitle": "حجوزات مفتوحة",
   "cust": true,
   "hint": "استفسار → معاينة → عربون → محجوز → اتأكد",
   "statuses": [
    {
     "k": "استفسار",
     "label": "استفسار",
     "tone": "new"
    },
    {
     "k": "معاينة",
     "label": "معاينة",
     "tone": "active"
    },
    {
     "k": "عربون",
     "label": "عربون",
     "tone": "active"
    },
    {
     "k": "محجوز",
     "label": "محجوز",
     "tone": "active"
    },
    {
     "k": "اتأكد",
     "label": "اتأكد",
     "tone": "done"
    },
    {
     "k": "اتلغى",
     "label": "اتلغى",
     "tone": "cancel"
    }
   ],
   "fields": [
    {
     "k": "hall",
     "label": "القاعة"
    },
    {
     "k": "date",
     "label": "تاريخ المناسبة",
     "type": "date"
    },
    {
     "k": "guests",
     "label": "عدد الأفراد",
     "type": "num"
    },
    {
     "k": "package",
     "label": "الباقة"
    },
    {
     "k": "from",
     "label": "من الساعة",
     "type": "text"
    },
    {
     "k": "to",
     "label": "لحد الساعة",
     "type": "text"
    },
    {
     "k": "deposit",
     "label": "العربون",
     "type": "num",
     "money": true
    },
    {
     "k": "notes",
     "label": "ملاحظات",
     "type": "text"
    }
   ],
   "priceLabel": "قيمة الحجز",
   "wa": "أهلاً {name}، حجز {hall} يوم {date} حالته: {status}. الإجمالي {price}. — {shop}",
   "quick": [
    {
     "label": "حجز قاعة كاملة",
     "price": 18000,
     "issue": "قاعة"
    },
    {
     "label": "حجز نصف قاعة",
     "price": 9500,
     "issue": "نصف"
    }
   ],
   "short": "حجوزات"
  },
  {
   "k": "packages",
   "t": "part",
   "label": "الباقات",
   "one": "باقة",
   "nav": true,
   "title": "name",
   "price": "price",
   "priceLabel": "سعر الباقة",
   "home": true,
   "homeTitle": "باقات المناسبات",
   "fields": [
    {
     "k": "name",
     "label": "اسم الباقة",
     "type": "text",
     "req": true
    },
    {
     "k": "price",
     "label": "السعر",
     "type": "num",
     "money": true
    },
    {
     "k": "includes",
     "label": "بتشمل إيه",
     "type": "text"
    }
   ],
   "short": "باقات"
  },
  {
   "k": "services",
   "t": "list",
   "label": "خدمات المناسبة",
   "one": "خدمة",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "الخدمة",
     "type": "text",
     "req": true
    },
    {
     "k": "provider",
     "label": "مقدّم الخدمة"
    },
    {
     "k": "price",
     "label": "السعر",
     "type": "num",
     "money": true
    }
   ],
   "nav": false,
   "short": "خدمات"
  },
  {
   "k": "payments",
   "t": "recur",
   "label": "عربون وأقساط",
   "one": "دفعة",
   "home": true,
   "homeTitle": "دفعات مستحقة",
   "soonDays": 7,
   "fields": [
    {
     "k": "hall",
     "label": "القاعة"
    },
    {
     "k": "plan",
     "label": "نوع الدفعة",
     "type": "select",
     "options": [
      "عربون",
      "قبل المناسبة",
      "باقي الحساب"
     ]
    }
   ],
   "priceLabel": "قيمة الدفعة",
   "wa": "أهلاً {name}، دفعة {hall} مستحقة {date} بمبلغ {price}. — {shop}",
   "nav": false,
   "short": "مدفوعات"
  },
  {
   "k": "staff",
   "t": "list",
   "label": "فريق القاعة",
   "one": "موظف",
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
     "label": "الدور"
    }
   ],
   "nav": false,
   "short": "فريق"
  }
 ],
 "tabs": [
  "bookings",
  "packages",
  "payments"
 ]
};
