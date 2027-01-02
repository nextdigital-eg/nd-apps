window.DOMAIN = {
 "slug": "carrental",
 "name": "إيجار سيارات برو",
 "demoName": "أوتو رنت الإسكندرية",
 "sub": "إيجار سيارات برو — أسطول وعقود إيجار وتسليم واستلام",
 "brand": "#0369a1",
 "brandDark": "#075985",
 "brandSoft": "#e0f2fe",
 "hero": "../../assets/sectors/carrental/hero.jpg",
 "units": {
  "one": "عقد",
  "two": "عقدين",
  "many": "عقود"
 },
 "record": {
  "key": "contracts",
  "label": "عقود الإيجار",
  "one": "عقد",
  "title": "name",
  "sub": "car",
  "fields": [
   {
    "k": "name",
    "label": "اسم المستأجر",
    "type": "text",
    "req": true
   },
   {
    "k": "phone",
    "label": "الموبايل",
    "type": "tel"
   },
   {
    "k": "car",
    "label": "العربية",
    "type": "text"
   },
   {
    "k": "from",
    "label": "من تاريخ",
    "type": "date"
   },
   {
    "k": "to",
    "label": "إلى تاريخ",
    "type": "date"
   },
   {
    "k": "days",
    "label": "عدد الأيام",
    "type": "num"
   },
   {
    "k": "total",
    "label": "قيمة العقد",
    "type": "num",
    "money": true
   },
   {
    "k": "deposit",
    "label": "التأمين",
    "type": "num",
    "money": true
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
  "mods": {
   "contracts": [
    {"kind": "تأمين شامل", "provider": "مصر للتأمين", "price": 6200, "start": "2026-09-15", "end": "2027-09-14"},
    {"kind": "تأمين طرف ثالث", "provider": "الدلتا للتأمين", "price": 3100, "start": "2026-11-01", "end": "2027-10-31"},
    {"kind": "ترخيص", "provider": "وحدة مرور سيدي جابر", "price": 1800, "start": "2026-12-10", "end": "2027-12-09"},
    {"kind": "عقد إيجار", "provider": "شركة النيل للخدمات", "price": 9500, "start": "2027-01-05", "end": "2027-04-04"}
   ]
  },
  "records": [
   {
    "name": "أحمد الشريف",
    "phone": "01011223344",
    "car": "تويوتا كورولا ٢٠٢٢",
    "from": "2027-01-03",
    "to": "2027-01-06",
    "days": 3,
    "total": 4500,
    "deposit": 3000
   },
   {
    "name": "منى عبد الله",
    "phone": "01122334455",
    "car": "هيونداي إلنترا ٢٠٢١",
    "from": "2027-01-05",
    "to": "2027-01-12",
    "days": 7,
    "total": 9100,
    "deposit": 3000
   },
   {
    "name": "شركة النيل",
    "phone": "01233445566",
    "car": "فان تويوتا هايس",
    "from": "2027-01-10",
    "to": "2027-01-20",
    "days": 10,
    "total": 22000,
    "deposit": 5000
   },
   {
    "name": "كريم فؤاد",
    "phone": "01099887766",
    "car": "كيا سيراتو ٢٠٢٠",
    "from": "2026-12-28",
    "to": "2026-12-31",
    "days": 3,
    "total": 3900,
    "deposit": 2500
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 4500,
    "daysAgo": 2,
    "note": "دفع مقدم"
   },
   {
    "r": 1,
    "amount": 3000,
    "daysAgo": 1,
    "note": "تأمين"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "jobs": [
    {
     "r": 0,
     "device": "تويوتا كورولا ٢٠٢٢",
     "unitId": "#1",
     "issue": "تسليم للعميل",
     "tech": "محمد",
     "price": 0,
     "dueIn": 1,
     "status": "جديد",
     "daysAgo": 0
    },
    {
     "r": 1,
     "device": "هيونداي إلنترا ٢٠٢١",
     "unitId": "#2",
     "issue": "استلام من العميل",
     "tech": "سيد",
     "price": 0,
     "dueIn": 4,
     "status": "جديد",
     "daysAgo": 0
    },
    {
     "r": 3,
     "device": "كيا سيراتو ٢٠٢٠",
     "unitId": "#4",
     "issue": "غسيل وتنظيف قبل التسليم",
     "tech": "مصطفى",
     "price": 120,
     "dueIn": 0,
     "status": "شغال",
     "daysAgo": 1
    },
    {
     "r": 2,
     "device": "فان تويوتا هايس",
     "unitId": "#3",
     "issue": "فحص قبل التسليم",
     "tech": "محمد",
     "price": 0,
     "status": "جاهز",
     "daysAgo": 2
    }
   ],
   "units": [
    {
     "customerId": "#0",
     "brand": "تويوتا",
     "model": "كورولا ٢٠٢٢",
     "serial": "س ط ص ٤٢٨١",
     "year": "٢٠٢٢",
     "trans": "أوتوماتيك",
     "fuel": "بنزين",
     "rate": 1500,
     "insExp": "٣٠ يونيو ٢٠٢٧",
     "licExp": "١ فبراير ٢٠٢٨",
     "km": "42,000 كم"
    },
    {
     "customerId": "#1",
     "brand": "هيونداي",
     "model": "إلنترا ٢٠٢١",
     "serial": "أ ب ج ١١٩٢",
     "year": "٢٠٢١",
     "trans": "أوتوماتيك",
     "fuel": "بنزين",
     "rate": 1300,
     "insExp": "١٥ سبتمبر ٢٠٢٧",
     "licExp": "٢٠ يوليو ٢٠٢٧",
     "km": "68,500 كم"
    },
    {
     "customerId": "#2",
     "brand": "تويوتا",
     "model": "هايس فان",
     "serial": "ر ن م ٧٧٣٤",
     "year": "٢٠٢٣",
     "trans": "مانيوال",
     "fuel": "سولار",
     "rate": 900,
     "insExp": "١٠ مارس ٢٠٢٧",
     "licExp": "٥ مايو ٢٠٢٧",
     "km": "21,300 كم"
    },
    {
     "customerId": "#3",
     "brand": "كيا",
     "model": "سيراتو ٢٠٢٠",
     "serial": "م ك ل ٣٣٥٥",
     "year": "٢٠٢٠",
     "trans": "أوتوماتيك",
     "fuel": "هايبرد",
     "rate": 1800,
     "insExp": "٣١ ديسمبر ٢٠٢٧",
     "licExp": "١٨ نوفمبر ٢٠٢٧",
     "km": "99,000 كم"
    }
   ],
   "contracts": [
    {
     "r": 0,
     "every": 3,
     "nextIn": 4,
     "price": 3000,
     "visits": 1,
     "kind": "تأمين شامل",
     "provider": "شركة الدلتا للتأمين",
     "start": "١ يناير ٢٠٢٧",
     "end": "٣١ ديسمبر ٢٠٢٧"
    },
    {
     "r": 1,
     "every": 6,
     "nextIn": 12,
     "price": 2500,
     "visits": 1,
     "kind": "ترخيص",
     "provider": "وحدة المرور",
     "start": "١ فبراير ٢٠٢٧",
     "end": "١ فبراير ٢٠٢٨"
    }
   ],
   "parts": [
    {
     "name": "تغيير زيت (خدمة)",
     "qty": 1,
     "min": 0,
     "cost": 900,
     "price": 1200,
     "supplier": "مركز الخدمة"
    },
    {
     "name": "غسيل وتنظيف",
     "qty": 1,
     "min": 0,
     "cost": 60,
     "price": 120,
     "supplier": "مغسلة الجوار"
    },
    {
     "name": "تأمين شامل (شهر)",
     "qty": 1,
     "min": 0,
     "cost": 1800,
     "price": 2200,
     "supplier": "شركة التأمين"
    }
   ],
   "appts": [
    {
      "r": 0,
      "dateIn": 0,
      "time": "11:00",
      "service": "تسليم عربية",
      "status": "مؤكد",
      "owner": "أ. مروة عبد العال"
    },
    {
      "r": 1,
      "dateIn": 2,
      "time": "17:00",
      "service": "استلام عربية",
      "status": "مؤكد",
      "owner": "أ. أحمد شوقي"
    }
  ],
   "staff": [
    {
     "name": "محمد مسؤول التسليم",
     "phone": "01099887766",
     "role": "تسليم واستلام",
     "pct": 5
    },
    {
     "name": "سيد المتابعة",
     "phone": "01155667788",
     "role": "متابعة العقود",
     "pct": 5
    }
   ]
  }
 },
 "mods": [
  {
   "k": "units",
   "t": "asset",
   "label": "الأسطول",
   "one": "عربية",
   "icon": "asset",
   "title": "model",
   "home": true,
   "homeTitle": "الأسطول",
   "fields": [
    {
     "k": "customerId",
     "label": "العميل",
     "type": "ref",
     "ref": "records"
    },
    {
     "k": "brand",
     "label": "الماركة",
     "type": "text"
    },
    {
     "k": "model",
     "label": "الموديل",
     "type": "text"
    },
    {
     "k": "serial",
     "label": "رقم اللوحة",
     "type": "text"
    },
    {
     "k": "year",
     "label": "سنة الصنع",
     "type": "text"
    },
    {
     "k": "trans",
     "label": "نوع النقل",
     "type": "select",
     "options": [
      "أوتوماتيك",
      "مانيوال"
     ]
    },
    {
     "k": "fuel",
     "label": "الوقود",
     "type": "select",
     "options": [
      "بنزين",
      "سولار",
      "كهرباء",
      "هايبرد"
     ]
    },
    {
     "k": "rate",
     "label": "سعر اليوم",
     "type": "num",
     "money": true
    },
    {
     "k": "insExp",
     "label": "انتهاء التأمين",
     "type": "text"
    },
    {
     "k": "licExp",
     "label": "انتهاء الترخيص",
     "type": "text"
    },
    {
     "k": "km",
     "label": "العداد (كم)",
     "type": "text"
    }
   ],
   "short": "الأسطول"
  },
  {
   "k": "jobs",
   "t": "job",
   "label": "تسليم واستلام",
   "one": "مهمة",
   "icon": "job",
   "kpi": "open",
   "kpiLabel": "مهمة مفتوحة",
   "statuses": [
    "جديد",
    "شغال",
    "جاهز",
    "اتسلّم"
   ],
   "chips": [
    "n",
    "y",
    "b",
    "g"
   ],
   "fields": [
    {
     "k": "unitId",
     "label": "العربية",
     "type": "ref",
     "mod": "units"
    },
    {
     "k": "fuel",
     "label": "الوقود عند التسليم",
     "type": "select",
     "options": [
      "فاضي",
      "ربع",
      "نص",
      "تلات تربع",
      "مليان"
     ]
    },
    {
     "k": "km",
     "label": "العداد",
     "type": "num"
    }
   ],
   "deviceLabel": "العربية",
   "wa": "أهلاً {name}، عربية {device} جاهزة للتسليم {due}. — {shop}",
   "short": "تسليم",
   "title": "device"
  },
  {
   "k": "contracts",
   "t": "contract",
   "label": "تجديد وتأمين",
   "one": "عقد",
   "icon": "contract",
   "kpi": "urgent",
   "kpiLabel": "مستحق قريب",
   "every": 3,
   "home": true,
   "homeTitle": "تأمين وصيانة مستحقة",
   "nav": false,
   "short": "عقود",
   "fields": [
    {
     "k": "kind",
     "label": "النوع",
     "type": "select",
     "options": [
      "تأمين شامل",
      "تأمين طرف ثالث",
      "ترخيص",
      "عقد إيجار"
     ]
    },
    {
     "k": "provider",
     "label": "الجهة",
     "type": "text"
    },
    {
     "k": "price",
     "label": "المبلغ",
     "type": "num",
     "money": true
    },
    {
     "k": "start",
     "label": "من",
     "type": "text"
    },
    {
     "k": "end",
     "label": "إلى",
     "type": "text"
    }
   ],
   "title": "kind"
  },
  {
   "k": "parts",
   "t": "part",
   "label": "خدمات ومصاريف",
   "one": "خدمة",
   "icon": "part",
   "kpi": "value",
   "kpiLabel": "قيمة الخدمات",
   "nav": false,
   "short": "مصاريف"
  },
  {
   "k": "appts",
   "t": "appt",
   "label": "مواعيد التسليم",
   "one": "ميعاد",
   "icon": "appt",
   "nav": false,
   "short": "مواعيد",
   "title": "service"
  },
  {
   "k": "staff",
   "t": "staff",
   "label": "الفريق",
   "one": "موظف",
   "icon": "staff",
   "nav": false,
   "short": "فريق"
  }
 ],
 "tabs": [
  "units",
  "jobs",
  "contracts"
 ]
};
