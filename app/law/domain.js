window.DOMAIN = {
  hero: '../../assets/hero/law.jpg',
  cats: [
    { k: 'cases', label: 'قضايا', img: '../../assets/cat/law/cases.jpg' },
    { k: 'contracts', label: 'عقود', img: '../../assets/cat/law/contracts.jpg' },
    { k: 'consultation', label: 'استشارات', img: '../../assets/cat/law/consultation.jpg' },
    { k: 'court', label: 'محكمة', img: '../../assets/cat/law/court.jpg' },
    { k: 'research', label: 'أبحاث', img: '../../assets/cat/law/research.jpg' }
  ],

 "slug": "law",
 "name": "محاماة برو",
 demoName: 'مكتب العدالة',
 "sub": "قضايا وعملاء وأتعاب من الموبايل",
 "brand": "#1f2937",
 "brandDark": "#111827",
 "brandSoft": "#e5e7eb",
 "units": {
  "one": "قضية",
  "two": "قضيتين",
  "many": "قضايا"
 },
 "record": {
  "key": "cases",
  "label": "القضايا",
  "one": "قضية",
  "title": "name",
   "price": "fee",   /* الأتعاب: منها بتتبني فاتورة الأتعاب */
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
    "k": "subject",
    "label": "موضوع القضية",
    "type": "text"
   },
   {
    "k": "fee",
    "label": "الأتعاب",
    "type": "num",
    "money": true
   },
   {
    "k": "court",
    "label": "المحكمة",
    "type": "text"
   },
   {
    "k": "opponent",
    "label": "الخصم",
    "type": "text"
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
    "name": "تامر رمضان",
    "phone": "01011223344",
    "subject": "نزاع عقاري",
    "fee": 25000
   },
   {
    "name": "نبيل ماهر",
    "phone": "01277889900",
    "subject": "قضية أحوال شخصية",
    "fee": 15000
   },
   {
    "name": "منال حسن",
    "phone": "01155667788",
    "subject": "قضية عمالية",
    "fee": 12000
   },
   {
    "name": "عفاف سعيد",
    "phone": "01555443322",
    "subject": "تأسيس شركة",
    "fee": 20000
   },
   {
    "name": "رجاء إبراهيم",
    "phone": "01099887766",
    "subject": "نزاع تجاري",
    "fee": 30000
   },
   {
    "name": "عبير زكي",
    "phone": "01233445566",
    "subject": "عقد بيع",
    "fee": 8000
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 10000,
    "daysAgo": 3,
    "note": "دفعة أولى"
   },
   {
    "r": 4,
    "amount": 20000,
    "daysAgo": 1,
    "note": "دفعة على الحساب"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "sessions": [
    {
     "r": 0,
     "case": "قضية 1234 لسنة 2026",
     "court": "محكمة الإسكندرية",
     "room": "قاعة 4",
     "lawyer": "أ. فؤاد",
     "purpose": "مرافعة",
     "time": "10:00",
     "status": "مؤكدة",
     "daysAgo": 0
    },
    {
     "r": 1,
     "case": "قضية 888 لسنة 2025",
     "court": "محكمة سموحة",
     "room": "قاعة 2",
     "lawyer": "أ. منى",
     "purpose": "خبرة",
     "time": "12:30",
     "status": "مؤكدة",
     "daysAgo": 0
    }
   ],
   "deadlines": [
    {
     "r": 2,
     "case": "قضية 555 لسنة 2025",
     "kind": "استئناف",
     "due": "2026-12-29",
     "note": "آخر يوم — لازم يقدم",
     "daysAgo": 0
    }
   ],
   "fees": [
    {
     "r": 0,
     "case": "قضية 1234 لسنة 2026",
     "plan": "مقدم + أقساط",
     "price": 10000,
     "everyMonths": 1,
     "inDays": 4,
     "visits": 2
    }
   ],
   "powers": [
    {
     "name": "توكيل خاص",
     "number": "TK-2211",
     "date": "2026-11-01",
     "note": "قضية 1234",
     "daysAgo": 40
    }
   ],
   "staff": [
    {
     "name": "أ. فؤاد سليم",
     "phone": "01011224433",
     "role": "محامي"
    },
    {
     "name": "أ. منى عادل",
     "phone": "01122335544",
     "role": "محامية"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "sessions",
   "t": "sched",
   "label": "رول الجلسات",
   "one": "جلسة",
   "home": true,
   "homeTitle": "جلسات النهاردة",
   "hint": "كل جلسة بمحكمة وموعد",
   "statuses": [
    {
     "k": "مؤكدة",
     "label": "مؤكدة",
     "tone": "new"
    },
    {
     "k": "اتأجلت",
     "label": "اتأجلت",
     "tone": "active"
    },
    {
     "k": "اتحكم فيها",
     "label": "اتحكم فيها",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "case",
     "label": "القضية"
    },
    {
     "k": "court",
     "label": "المحكمة"
    },
    {
     "k": "room",
     "label": "القاعة"
    },
    {
     "k": "lawyer",
     "label": "المحامي"
    },
    {
     "k": "purpose",
     "label": "الغرض",
     "type": "select",
     "options": [
      "مرافعة",
      "إثبات",
      "خبرة",
      "نطق بالحكم",
      "استئناف"
     ]
    }
   ]
  },
  {
   "k": "deadlines",
   "t": "list",
   "label": "مواعيد الطعن والاستئناف",
   "one": "ميعاد",
   "home": true,
   "homeTitle": "مواعيد حرجة",
   "hint": "ميعاد الطعن بيتفوت — لازم قدامك",
   "fields": [
    {
     "k": "case",
     "label": "القضية",
     "req": true
    },
    {
     "k": "kind",
     "label": "النوع",
     "type": "select",
     "options": [
      "طعن",
      "استئناف",
      "إعادة نظر",
      "تنفيذ"
     ]
    },
    {
     "k": "due",
     "label": "آخر ميعاد",
     "type": "date"
    },
    {
     "k": "note",
     "label": "ملاحظة"
    }
   ]
  },
  {
   "k": "fees",
   "t": "recur",
   "label": "الأتعاب والأقساط",
   "one": "قسط",
   "home": true,
   "homeTitle": "أتعاب مستحقة",
   "soonDays": 10,
   "fields": [
    {
     "k": "case",
     "label": "القضية"
    },
    {
     "k": "plan",
     "label": "نظام الأتعاب",
     "type": "select",
     "options": [
      "مقدم + أقساط",
      "بالجلسة",
      "نسبة من الحكم"
     ]
    }
   ],
   "priceLabel": "قيمة القسط",
   "wa": "أهلاً {name}، قسط أتعاب {item} مستحق {date} بمبلغ {price}. — {shop}"
  },
  {
   "k": "powers",
   "t": "list",
   "label": "التوكيلات",
   "one": "توكيل",
   "fields": [
    {
     "k": "name",
     "label": "نوع التوكيل",
     "req": true
    },
    {
     "k": "number",
     "label": "رقم التوكيل"
    },
    {
     "k": "date",
     "label": "تاريخه",
     "type": "date"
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
   "label": "المحامين",
   "one": "محامي",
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
  {"seed": [
    {"name": "استشارة قانونية", "price": 500},
    {"name": "صياغة عقد", "price": 1500},
    {"name": "قضية مدنية", "price": 8000},
    {"name": "تأسيس شركة", "price": 6000},
    {"name": "مراجعة اتفاقية", "price": 2000}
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
  "sessions",
  "deadlines",
  "fees"
 ]
};
