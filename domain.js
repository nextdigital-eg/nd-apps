window.DOMAIN = {
 "slug": "trade",
 "name": "تجارة برو",
 "demoName": "النيل للتجارة الدولية",
 "sub": "شحنات ومستندات وعملاء وموردين",
 "brand": "#1e3a8a",
 "brandDark": "#172554",
 "brandSoft": "#dbeafe",
 "hero": "../../assets/sectors/trade/hero.jpg",
 "units": {
  "one": "شحنة",
  "two": "شحنتين",
  "many": "شحنات"
 },
 "record": {
  "key": "shipments",
  "label": "الشحنات",
  "one": "شحنة",
  "title": "name",
  "sub": "supplier",
  "fields": [
   {
    "k": "name",
    "label": "بيان الشحنة",
    "type": "text",
    "req": true
   },
   {
    "k": "supplier",
    "label": "المورد / المصدر",
    "type": "text"
   },
   {
    "k": "origin",
    "label": "بلد المنشأ",
    "type": "text"
   },
   {
    "k": "qty",
    "label": "الكمية",
    "type": "text"
   },
   {
    "k": "value",
    "label": "قيمة الشحنة",
    "type": "num",
    "money": true
   },
   {
    "k": "etd",
    "label": "تاريخ الشحن",
    "type": "date"
   },
   {
    "k": "eta",
    "label": "الوصول المتوقع",
    "type": "date"
   },
   {
    "k": "port",
    "label": "ميناء الوصول",
    "type": "select",
    "options": [
     "الإسكندرية",
     "بورسعيد",
     "دمياط",
     "السخنة",
     "الدخيلة"
    ]
   },
   {
    "k": "incoterm",
    "label": "شرط التسليم",
    "type": "select",
    "options": [
     "FOB",
     "CIF",
     "EXW",
     "DDP"
    ]
   },
   {
    "k": "currency",
    "label": "العملة",
    "type": "select",
    "options": [
     "دولار",
     "يورو",
     "درهم",
     "جنيه"
    ]
   },
   {
    "k": "fx",
    "label": "سعر الصرف",
    "type": "num"
   },
   {
    "k": "freight",
    "label": "نولون الشحن",
    "type": "num",
    "money": true
   },
   {
    "k": "customs",
    "label": "الجمارك والتخليص",
    "type": "num",
    "money": true
   },
   {
    "k": "clear",
    "label": "حالة التخليص",
    "type": "select",
    "options": [
     "لسه",
     "مستندات ناقصة",
     "تحت التخليص",
     "اتخلص"
    ]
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
    "name": "ماكينات تغليف — ٢ كونتينر",
    "supplier": "شركة ييوو للتجارة",
    "origin": "الصين",
    "qty": "٢ كونتينر ٤٠ قدم",
    "value": 1850000,
    "etd": "2027-01-05",
    "eta": "2027-02-10",
    "port": "الإسكندرية",
    "incoterm": "شامل الشحن والتأمين",
    "currency": "دولار",
    "fx": 50.5,
    "freight": 18000,
    "customs": 42000,
    "clear": "اتخلص"
   },
   {
    "name": "أقمشة قطن — ٥ طن",
    "supplier": "أناتوليا للمنسوجات",
    "origin": "تركيا",
    "qty": "٥ طن",
    "value": 620000,
    "etd": "2027-01-12",
    "eta": "2027-01-25",
    "port": "بورسعيد",
    "incoterm": "تسليم على ظهر السفينة",
    "currency": "دولار",
    "fx": 50.5,
    "freight": 24000,
    "customs": 31000,
    "clear": "تحت التخليص"
   },
   {
    "name": "تصدير زيوت عطرية",
    "supplier": "مشتل الوادي",
    "origin": "مصر",
    "qty": "١٢٠٠ لتر",
    "value": 480000,
    "etd": "2027-01-08",
    "eta": "2027-02-01",
    "port": "دمياط",
    "incoterm": "تسليم أرض المصنع",
    "currency": "دولار",
    "fx": 50.5,
    "freight": 12000,
    "customs": 18000,
    "clear": "مستندات ناقصة"
   },
   {
    "name": "قطع غيار سيارات",
    "supplier": "شركة قطع غيار ألمانية",
    "origin": "ألمانيا",
    "qty": "١٨ طرد",
    "value": 950000,
    "etd": "2026-12-20",
    "eta": "2027-01-15",
    "port": "السخنة",
    "incoterm": "تسليم في المخزن",
    "currency": "دولار",
    "fx": 50.5,
    "freight": 30000,
    "customs": 55000,
    "clear": "لسه"
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 555000,
    "daysAgo": 4,
    "note": "دفعة مقدمة ٣٠٪"
   },
   {
    "r": 3,
    "amount": 285000,
    "daysAgo": 2,
    "note": "دفعة عند الشحن"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "shipments": [
    {
     "name": "ماكينات تغليف — ٢ كونتينر",
     "phone": "01011223344",
     "supplier": "شركة ييوو للتجارة",
     "stage": "في البحر",
     "value": 1850000,
     "status": "شحن",
     "daysAgo": 6
    },
    {
     "name": "أقمشة قطن — ٥ طن",
     "phone": "01122334455",
     "supplier": "أناتوليا للمنسوجات",
     "stage": "حجز شحن",
     "value": 620000,
     "status": "طلب",
     "daysAgo": 2
    },
    {
     "name": "تصدير زيوت عطرية",
     "phone": "01233445566",
     "supplier": "مشتل الوادي",
     "stage": "تجهيز مستندات",
     "value": 480000,
     "status": "جمارك",
     "daysAgo": 1
    },
    {
     "name": "قطع غيار سيارات",
     "phone": "01099887766",
     "supplier": "شركة قطع غيار ألمانية",
     "stage": "وصلت المخزن",
     "value": 950000,
     "status": "اتسلّم",
     "daysAgo": 9
    }
   ],
   "clients": [
    {
     "name": "شركة دلتا للتجارة",
     "phone": "01000223344",
     "kind": "مستورد",
     "balance": 240000
    },
    {
     "name": "معرض الأمانة",
     "phone": "01111334455",
     "kind": "موزع",
     "balance": 85000
    },
    {
     "name": "مؤسسة الخليج",
     "phone": "01222445566",
     "kind": "مصدّر",
     "balance": 0
    }
   ],
   "docs": [
    {
     "name": "بوليصة شحن",
     "ship": "ماكينات تغليف",
     "status": "وصل",
     "daysAgo": 3
    },
    {
     "name": "شهادة منشأ",
     "ship": "أقمشة قطن",
     "status": "ناقص",
     "daysAgo": 1
    },
    {
     "name": "فاتورة تجارية",
     "ship": "قطع غيار سيارات",
     "status": "وصل",
     "daysAgo": 8
    },
    {
     "name": "إقرار جمركي",
     "ship": "تصدير زيوت",
     "status": "تحت الإجراء",
     "daysAgo": 0
    }
   ],
   "payments": [
    {
     "cname": "شركة دلتا للتجارة",
     "cphone": "01000223344",
     "unit": "ماكينات تغليف",
     "plan": "باقي الشحنة",
     "price": 1295000,
     "everyMonths": 1,
     "inDays": 8,
     "visits": 0
    },
    {
     "cname": "معرض الأمانة",
     "cphone": "01111334455",
     "unit": "قطع غيار سيارات",
     "plan": "دفعة عند التسليم",
     "price": 400000,
     "everyMonths": 1,
     "inDays": 2,
     "visits": 0
    }
   ],
   "suppliers": [
    {
     "name": "شركة ييوو للتجارة",
     "phone": "٠٠٨٦١٣٨٨",
     "kind": "الصين — ماكينات",
     "terms": "٣٠٪ مقدم"
    },
    {
     "name": "أناتوليا للمنسوجات",
     "phone": "٠٠٩٠٥٣٣",
     "kind": "تركيا — أقمشة",
     "terms": "اعتماد مستندي"
    },
    {
     "name": "شركة الشحن الدولية",
     "phone": "01099887700",
     "kind": "وكيل شحن",
     "terms": "بالشحنة"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "shipments",
   "t": "flow",
   "label": "حركة الشحنات",
   "one": "شحنة",
   "home": true,
   "homeTitle": "شحنات في الطريق",
   "cust": true,
   "hint": "طلب → شحن → جمارك → وصل → اتسلّم",
   "statuses": [
    {
     "k": "طلب",
     "label": "طلب",
     "tone": "new"
    },
    {
     "k": "شحن",
     "label": "شحن",
     "tone": "active"
    },
    {
     "k": "جمارك",
     "label": "جمارك",
     "tone": "active"
    },
    {
     "k": "وصل",
     "label": "وصل",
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
     "k": "supplier",
     "label": "المورد"
    },
    {
     "k": "stage",
     "label": "المرحلة"
    },
    {
     "k": "value",
     "label": "قيمة الشحنة",
     "type": "num",
     "money": true
    }
   ],
   "priceLabel": "قيمة الشحنة",
   "wa": "أهلاً {name}، شحنة {item} وصلت مرحلة: {status}. — {shop}",
   "short": "شحنات"
  },
  {
   "k": "clients",
   "t": "list",
   "label": "العملاء",
   "one": "عميل",
   "customer": false,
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
      "مستورد",
      "مصدّر",
      "موزع"
     ]
    },
    {
     "k": "balance",
     "label": "الرصيد",
     "type": "num",
     "money": true
    }
   ],
   "short": "عملاء"
  },
  {
   "k": "docs",
   "t": "list",
   "label": "المستندات",
   "one": "مستند",
   "customer": false,
   "hint": "اللي وصل واللي لسه ناقص لكل شحنة",
   "fields": [
    {
     "k": "name",
     "label": "المستند",
     "type": "text",
     "req": true
    },
    {
     "k": "ship",
     "label": "الشحنة"
    },
    {
     "k": "status",
     "label": "الحالة",
     "type": "select",
     "options": [
      "وصل",
      "ناقص",
      "تحت الإجراء"
     ]
    },
    {
     "k": "kind",
     "label": "نوع المستند",
     "type": "select",
     "options": [
      "فاتورة تجارية",
      "بوليصة شحن",
      "شهادة منشأ",
      "إقرار جمركي",
      "تأمين"
     ]
    }
   ],
   "nav": false,
   "short": "مستندات"
  },
  {
   "k": "payments",
   "t": "recur",
   "label": "الدفعات",
   "one": "دفعة",
   "home": true,
   "homeTitle": "دفعات مستحقة",
   "soonDays": 10,
   "fields": [
    {
     "k": "unit",
     "label": "الشحنة"
    },
    {
     "k": "plan",
     "label": "نوع الدفعة",
     "type": "select",
     "options": [
      "دفعة مقدمة",
      "دفعة عند الشحن",
      "باقي الشحنة",
      "دفعة عند التسليم"
     ]
    }
   ],
   "priceLabel": "قيمة الدفعة",
   "wa": "أهلاً {name}، دفعة {unit} مستحقة {date} بمبلغ {price}. — {shop}",
   "nav": false,
   "short": "دفعات"
  },
  {
   "k": "suppliers",
   "t": "list",
   "label": "الموردين ووكلاء الشحن",
   "one": "مورد",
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
     "label": "التواصل"
    },
    {
     "k": "kind",
     "label": "النوع"
    },
    {
     "k": "terms",
     "label": "شروط السداد"
    }
   ],
   "nav": false,
   "short": "موردين"
  }
 ],
 "tabs": [
  "shipments",
  "clients",
  "docs"
 ]
};
