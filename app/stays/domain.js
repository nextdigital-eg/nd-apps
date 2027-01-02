window.DOMAIN = {
 "slug": "stays",
 "name": "شاليهات برو",
 "demoName": "شاليهات الأمل",
 "sub": "شاليهات ووحدات إيجار بالليلة والمواسم",
 "brand": "#0e7490",
 "brandDark": "#155e75",
 "brandSoft": "#cffafe",
 "hero": "../../assets/sectors/stays/hero.jpg",
 "units": {
  "one": "وحدة",
  "two": "وحدتين",
  "many": "وحدات"
 },
 "record": {
  "key": "units",
  "label": "الوحدات",
  "one": "وحدة",
  "title": "name",
  "sub": "place",
  "fields": [
   {
    "k": "name",
    "label": "اسم الوحدة",
    "type": "text",
    "req": true
   },
   {
    "k": "place",
    "label": "المكان",
    "type": "text"
   },
   {
    "k": "kind",
    "label": "النوع",
    "type": "select",
    "options": [
     "شاليه",
     "شقة مصيف",
     "استوديو",
     "غرفة فندق",
     "فيلا"
    ]
   },
   {
    "k": "capacity",
    "label": "عدد الأفراد",
    "type": "num"
   },
   {
    "k": "price",
    "label": "سعر الليلة",
    "type": "num",
    "money": true
   },
   {
    "k": "minNights",
    "label": "أقل عدد ليالي",
    "type": "num"
   },
   {
    "k": "phone",
    "label": "موبايل المالك",
    "type": "tel"
   },
   {
    "k": "amenities",
    "label": "المرافق",
    "type": "select",
    "options": [
     "مسبح",
     "بحر",
     "واي فاي",
     "تكييف",
     "مطبخ",
     "جراج"
    ]
   },
   {
    "k": "cleanFee",
    "label": "رسوم النظافة",
    "type": "num",
    "money": true
   },
   {
    "k": "depositAmt",
    "label": "تأمين الوحدة",
    "type": "num",
    "money": true
   },
   {
    "k": "floor",
    "label": "الدور",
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
    "name": "شاليه مارينا ١",
    "place": "مارينا العلمين",
    "kind": "شاليه",
    "capacity": 6,
    "price": 3500,
    "minNights": 2,
    "phone": "01011223344",
    "amenities": "بحر",
    "cleanFee": 300,
    "depositAmt": 1000,
    "floor": "الأول"
   },
   {
    "name": "شاليه مارينا ٢",
    "place": "مارينا العلمين",
    "kind": "شاليه",
    "capacity": 8,
    "price": 4200,
    "minNights": 2,
    "phone": "01011223344",
    "amenities": "مسبح",
    "cleanFee": 250,
    "depositAmt": 800,
    "floor": "الثاني"
   },
   {
    "name": "شقة سيدي بشر",
    "place": "الإسكندرية",
    "kind": "شقة مصيف",
    "capacity": 4,
    "price": 1800,
    "minNights": 3,
    "phone": "01122334455",
    "amenities": "واي فاي",
    "cleanFee": 200,
    "depositAmt": 500,
    "floor": "الأرضي"
   },
   {
    "name": "استوديو العجمي",
    "place": "العجمي",
    "kind": "استوديو",
    "capacity": 2,
    "price": 1200,
    "minNights": 2,
    "phone": "01233445566",
    "amenities": "تكييف",
    "cleanFee": 350,
    "depositAmt": 1200,
    "floor": "الثالث"
   },
   {
    "name": "فيلا الساحل الشمالي",
    "place": "سيدي عبد الرحمن",
    "kind": "فيلا",
    "capacity": 12,
    "price": 9500,
    "minNights": 3,
    "phone": "01099887766",
    "amenities": "بحر",
    "cleanFee": 300,
    "depositAmt": 1000,
    "floor": "الأول"
   },
   {
    "name": "غرفة فندق الأمل",
    "place": "العلمين",
    "kind": "غرفة فندق",
    "capacity": 2,
    "price": 2200,
    "minNights": 1,
    "phone": "01155667788",
    "amenities": "بحر",
    "cleanFee": 300,
    "depositAmt": 1000,
    "floor": "الأول"
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 3500,
    "daysAgo": 2,
    "note": "عربون حجز"
   },
   {
    "r": 2,
    "amount": 2000,
    "daysAgo": 1,
    "note": "عربون"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "bookings": [
    {
     "name": "أحمد الشريف",
     "phone": "01011223355",
     "unit": "شاليه مارينا ١",
     "from": "2027-01-08",
     "to": "2027-01-11",
     "guests": 5,
     "source": "فيسبوك",
     "price": 10500,
     "status": "محجوز",
     "daysAgo": 3,
     "deposit": 800,
     "note": "وصول بعد العصر"
    },
    {
     "name": "منى عبد الله",
     "phone": "01122334466",
     "unit": "شقة سيدي بشر",
     "from": "2027-01-15",
     "to": "2027-01-19",
     "guests": 4,
     "source": "واتساب",
     "price": 7200,
     "status": "عربون",
     "daysAgo": 1,
     "deposit": 1200,
     "note": "عربية معاهم"
    },
    {
     "name": "كريم فؤاد",
     "phone": "01233445577",
     "unit": "فيلا الساحل الشمالي",
     "from": "2027-02-01",
     "to": "2027-02-05",
     "guests": 10,
     "source": "توصية",
     "price": 38000,
     "status": "استفسار",
     "daysAgo": 0,
     "deposit": 600,
     "note": "مطلوب سرير زيادة"
    },
    {
     "name": "سارة منير",
     "phone": "01099887700",
     "unit": "استوديو العجمي",
     "from": "2027-01-03",
     "to": "2027-01-05",
     "guests": 2,
     "source": "منصة",
     "price": 2400,
     "status": "دخل",
     "daysAgo": 5,
     "deposit": 900,
     "note": "عايزين تنظيف قبل الوصول"
    },
    {
     "name": "حسام الدين",
     "phone": "01155667711",
     "unit": "شاليه مارينا ٢",
     "from": "2026-12-28",
     "to": "2026-12-31",
     "guests": 7,
     "source": "فيسبوك",
     "price": 12600,
     "status": "خرج",
     "daysAgo": 6
    }
   ],
   "seasons": [
    {
     "name": "الصيف — أغسطس",
     "from": "2027-08-01",
     "to": "2027-08-31",
     "price": 6000,
     "note": "أعلى موسم"
    },
    {
     "name": "عيد الأضحى",
     "from": "2027-05-20",
     "to": "2027-05-28",
     "price": 5500,
     "note": "٥ ليالي كحد أدنى"
    },
    {
     "name": "ربيع — مارس",
     "from": "2027-03-01",
     "to": "2027-03-31",
     "price": 2600,
     "note": "موسم هادي"
    },
    {
     "name": "شتا — ديسمبر",
     "from": "2026-12-01",
     "to": "2027-01-31",
     "price": 3200,
     "note": "سعر الليلة"
    }
   ],
   "cleaning": [
    {
     "name": "شاليه مارينا ١",
     "note": "تنظيف بعد الخروج",
     "price": 250,
     "status": "شغال",
     "daysAgo": 0
    },
    {
     "name": "شقة سيدي بشر",
     "note": "تغيير مفروشات",
     "price": 180,
     "status": "مطلوب",
     "daysAgo": 0
    },
    {
     "name": "فيلا الساحل الشمالي",
     "note": "صيانة مسبح",
     "price": 600,
     "status": "خلص",
     "daysAgo": 2
    }
   ],
   "owners": [
    {
     "name": "الحاج محمود",
     "phone": "01000223344",
     "units": "مارينا ١ و٢",
     "pct": 15
    },
    {
     "name": "أ. هالة",
     "phone": "01111334455",
     "units": "شقة سيدي بشر",
     "pct": 10
    },
    {
     "name": "م. طارق",
     "phone": "01222445566",
     "units": "فيلا الساحل",
     "pct": 12
    }
   ],
   "payments": [
    {
     "cname": "شقة سيدي بشر",
     "cphone": "01011223344",
     "unit": "شقة سيدي بشر",
     "plan": "عربون الحجز",
     "price": 1500,
     "everyMonths": 1,
     "inDays": 3,
     "visits": 0
    },
    {
     "cname": "شاليه مارينا ١",
     "cphone": "01122334455",
     "unit": "شاليه مارينا ١",
     "plan": "باقي الإيجار",
     "price": 9500,
     "everyMonths": 1,
     "inDays": 9,
     "visits": 0
    },
    {
     "cname": "فيلا الساحل الشمالي",
     "cphone": "01233445566",
     "unit": "فيلا الساحل الشمالي",
     "plan": "تأمين الوحدة",
     "price": 1200,
     "everyMonths": 1,
     "inDays": 1,
     "visits": 0
    }
   ]
  }
 },
 "mods": [
  {
   "k": "bookings",
   "t": "flow",
   "label": "الحجوزات",
   "one": "حجز",
   "home": true,
   "homeTitle": "حجوزات مفتوحة",
   "cust": true,
   "hint": "استفسار → عربون → محجوز → دخل → خرج",
   "statuses": [
    {
     "k": "استفسار",
     "label": "استفسار",
     "tone": "new"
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
     "k": "دخل",
     "label": "دخل",
     "tone": "active"
    },
    {
     "k": "خرج",
     "label": "خرج",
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
     "k": "unit",
     "label": "الوحدة"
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
     "k": "guests",
     "label": "عدد الأفراد",
     "type": "num"
    },
    {
     "k": "source",
     "label": "جاي من",
     "type": "select",
     "options": [
      "فيسبوك",
      "واتساب",
      "توصية",
      "منصة حجز",
      "لافتة"
     ]
    },
    {
     "k": "deposit",
     "label": "العربون",
     "type": "num",
     "money": true
    },
    {
     "k": "note",
     "label": "ملاحظة",
     "type": "text"
    }
   ],
   "priceLabel": "قيمة الحجز",
   "wa": "أهلاً {name}، حجز {item} عندنا حالته: {status}. من {from} لـ {to}. الإجمالي {price}. — {shop}",
   "quick": [
    {
     "label": "حجز ليلة",
     "price": 1900,
     "issue": "ليلة"
    },
    {
     "label": "حجز أسبوع",
     "price": 11000,
     "issue": "أسبوع"
    }
   ],
   "short": "حجوزات"
  },
  {
   "k": "seasons",
   "t": "list",
   "label": "المواسم والأسعار",
   "one": "موسم",
   "customer": false,
   "home": true,
   "homeTitle": "مواسم قريبة",
   "hint": "كل موسم بأسعاره وتواريخه",
   "fields": [
    {
     "k": "name",
     "label": "اسم الموسم",
     "type": "text",
     "req": true
    },
    {
     "k": "from",
     "label": "من",
     "type": "date"
    },
    {
     "k": "to",
     "label": "إلى",
     "type": "date"
    },
    {
     "k": "price",
     "label": "سعر الليلة",
     "type": "num",
     "money": true
    },
    {
     "k": "note",
     "label": "ملاحظة"
    }
   ],
   "short": "مواسم"
  },
  {
   "k": "cleaning",
   "t": "flow",
   "label": "تجهيز وصيانة",
   "one": "مهمة",
   "home": true,
   "homeTitle": "مهام التجهيز",
   "statuses": [
    {
     "k": "مطلوب",
     "label": "مطلوب",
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
     "k": "note",
     "label": "الشغل المطلوب"
    },
    {
     "k": "who",
     "label": "المسؤول"
    }
   ],
   "priceLabel": "التكلفة",
   "nav": false,
   "short": "تجهيز"
  },
  {
   "k": "owners",
   "t": "list",
   "label": "الملاك والنسب",
   "one": "مالك",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "اسم المالك",
     "type": "text",
     "req": true
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    },
    {
     "k": "units",
     "label": "الوحدات"
    },
    {
     "k": "pct",
     "label": "نسبة المالك %",
     "type": "num"
    }
   ],
   "nav": false,
   "short": "ملاك"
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
     "k": "unit",
     "label": "الوحدة"
    },
    {
     "k": "plan",
     "label": "نوع الدفعة",
     "type": "select",
     "options": [
      "عربون",
      "باقي الحساب",
      "تأمين"
     ]
    }
   ],
   "priceLabel": "قيمة الدفعة",
   "wa": "أهلاً {name}، دفعة {unit} مستحقة {date} بمبلغ {price}. — {shop}",
   "nav": false,
   "short": "مدفوعات"
  }
 ],
 "tabs": [
  "bookings",
  "seasons",
  "cleaning"
 ]
};
