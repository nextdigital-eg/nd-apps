window.DOMAIN = {
 "slug": "gold",
 "name": "دهب برو",
 "demoName": "مجوهرات النيل",
 "sub": "دهب برو — ذهب بالوزن والمصنعية وفواتير من الموبايل",
 "brand": "#a16207",
 "brandDark": "#854d0e",
 "brandSoft": "#fef3c7",
 "hero": "../../assets/sectors/gold/hero.jpg",
 "units": {
  "one": "قطعة",
  "two": "قطعتين",
  "many": "قطع"
 },
 "record": {
  "key": "items",
  "label": "القطع",
  "one": "قطعة",
  "title": "name",
  "sub": "karat",
  "fields": [
   {
    "k": "name",
    "label": "اسم القطعة",
    "type": "text",
    "req": true
   },
   {
    "k": "kind",
    "label": "النوع",
    "type": "select",
    "options": [
     "خواتم",
     "دبل",
     "سلاسل",
     "أساور",
     "حلق",
     "تعليقات",
     "سبائك",
     "أطقم"
    ]
   },
   {
    "k": "karat",
    "label": "العيار",
    "type": "select",
    "options": [
     "٢٤",
     "٢١",
     "١٨",
     "١٤"
    ]
   },
   {
    "k": "qty",
    "label": "الوزن (جرام)",
    "type": "num"
   },
   {
    "k": "price",
    "label": "سعر الجرام بيع",
    "type": "num",
    "money": true
   },
   {
    "k": "cost",
    "label": "تكلفة الجرام",
    "type": "num",
    "money": true
   },
   {
    "k": "making",
    "label": "مصنعية الجرام",
    "type": "num",
    "money": true
   },
   {
    "k": "min",
    "label": "أقل وزن متاح",
    "type": "num"
   },
   {
    "k": "weight",
    "label": "الوزن (جرام)",
    "type": "num"
   },
   {
    "k": "stones",
    "label": "فصوص/أحجار",
    "type": "text"
   },
   {
    "k": "stamp",
    "label": "مدموغ",
    "type": "select",
    "options": [
     "مدموغ",
     "غير مدموغ"
    ]
   },
   {
    "k": "deposit",
    "label": "العربون",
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
  "enabled": true
 },
 "stock": {
  "enabled": true,
  "qty": "qty",
  "price": "price",
  "cost": "cost",
  "min": "min"
 },
 "seed": {
  "records": [
   {
    "name": "خاتم زفاف كلاسيك",
    "kind": "خواتم",
    "karat": "١٨",
    "qty": 4.2,
    "price": 4350,
    "cost": 3900,
    "making": 250,
    "min": 1,
    "weight": 4.2,
    "stones": "بدون",
    "stamp": "غير مدموغ",
    "deposit": 500
   },
   {
    "name": "سلسلة إيطالي ٤٥ سم",
    "kind": "سلاسل",
    "karat": "٢١",
    "qty": 12.5,
    "price": 5050,
    "cost": 4500,
    "making": 180,
    "min": 2,
    "weight": 3.8,
    "stones": "فص عقيق",
    "stamp": "مدموغ",
    "deposit": 0
   },
   {
    "name": "أسورة كارتير مقلد",
    "kind": "أساور",
    "karat": "٢١",
    "qty": 18,
    "price": 5150,
    "cost": 4600,
    "making": 220,
    "min": 3,
    "weight": 12.5,
    "stones": "بدون",
    "stamp": "مدموغ",
    "deposit": 1500
   },
   {
    "name": "حلق دائري صغير",
    "kind": "حلق",
    "karat": "١٨",
    "qty": 3.1,
    "price": 4400,
    "cost": 3950,
    "making": 200,
    "min": 1,
    "weight": 6.0,
    "stones": "زركون",
    "stamp": "غير مدموغ",
    "deposit": 0
   },
   {
    "name": "دبلة عريضة",
    "kind": "دبل",
    "karat": "٢١",
    "qty": 6,
    "price": 4900,
    "cost": 4400,
    "making": 150,
    "min": 1,
    "weight": 2.4,
    "stones": "بدون",
    "stamp": "مدموغ",
    "deposit": 300
   },
   {
    "name": "سبيكة ٥٠ جرام",
    "kind": "سبائك",
    "karat": "٢٤",
    "qty": 50,
    "price": 5700,
    "cost": 5450,
    "making": 60,
    "min": 5,
    "weight": 4.2,
    "stones": "بدون",
    "stamp": "مدموغ",
    "deposit": 500
   },
   {
    "name": "طقم عروس كامل",
    "kind": "أطقم",
    "karat": "٢١",
    "qty": 45,
    "price": 5250,
    "cost": 4650,
    "making": 260,
    "min": 5,
    "weight": 3.8,
    "stones": "فص عقيق",
    "stamp": "غير مدموغ",
    "deposit": 0
   },
   {
    "name": "تعليقة حرف أول",
    "kind": "تعليقات",
    "karat": "١٨",
    "qty": 1.8,
    "price": 4500,
    "cost": 4000,
    "making": 300,
    "min": 1,
    "weight": 12.5,
    "stones": "بدون",
    "stamp": "مدموغ",
    "deposit": 1500
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 5000,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 6,
    "amount": 20000,
    "daysAgo": 1,
    "note": "عربون طقم"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 4.2,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 3,
    "qty": 3.1,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 5,
    "qty": 10,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 1,
    "qty": 12.5,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 7,
    "qty": 1.8,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "buybacks": [
    {
     "name": "سميرة عادل",
     "phone": "01011223344",
     "karat": "١٨",
     "weight": 8.5,
     "rate": 3900,
     "price": 33150,
     "status": "اتوزن",
     "daysAgo": 1
    },
    {
     "name": "أحمد سمير",
     "phone": "01122334455",
     "karat": "٢١",
     "weight": 14.2,
     "rate": 4550,
     "price": 64610,
     "status": "اتدفع",
     "daysAgo": 2
    },
    {
     "name": "هدى مصطفى",
     "phone": "01233445566",
     "karat": "١٨",
     "weight": 5.4,
     "rate": 3900,
     "price": 21060,
     "status": "مطلوب",
     "daysAgo": 0
    }
   ],
   "repairs": [
    {
     "name": "نهى فتحي",
     "phone": "01099887766",
     "piece": "سلسلة مقطوعة",
     "karat": "٢١",
     "weight": 9.4,
     "price": 350,
     "status": "شغال",
     "dueIn": 1,
     "daysAgo": 1
    },
    {
     "name": "محمود رضا",
     "phone": "01155667788",
     "piece": "تكبير مقاس دبلة",
     "karat": "١٨",
     "weight": 6.2,
     "price": 250,
     "status": "جديد",
     "dueIn": 2,
     "daysAgo": 0
    },
    {
     "name": "سارة إبراهيم",
     "phone": "01277889900",
     "piece": "تلميع وتنظيف طقم",
     "karat": "٢١",
     "weight": 45,
     "price": 300,
     "status": "اتسلم",
     "dueIn": -1,
     "daysAgo": 4
    }
   ],
   "rates": [
    {
     "karat": "٢٤",
     "price": 5700,
     "note": "سعر البيع",
     "daysAgo": 0
    },
    {
     "karat": "٢١",
     "price": 5050,
     "note": "سعر البيع",
     "daysAgo": 0
    },
    {
     "karat": "١٨",
     "price": 4350,
     "note": "سعر البيع",
     "daysAgo": 0
    },
    {
     "karat": "١٤",
     "price": 3400,
     "note": "سعر البيع",
     "daysAgo": 0
    }
   ],
   "suppliers": [
    {
     "name": "ورشة الحاج سيد",
     "phone": "01000223344",
     "kind": "تصنيع",
     "terms": "كاش"
    },
    {
     "name": "مسبك الإسكندرية",
     "phone": "01111334455",
     "kind": "سبائك",
     "terms": "أسبوع"
    },
    {
     "name": "مورد الأحجار",
     "phone": "01222445566",
     "kind": "أحجار كريمة",
     "terms": "كاش"
    }
   ],
   "staff": [
    {
     "name": "محمد البيطار",
     "phone": "01099887766",
     "role": "بياع",
     "pct": 2
    },
    {
     "name": "إسلام صاغة",
     "phone": "01155667788",
     "role": "صايغ",
     "pct": 10
    },
    {
     "name": "أستاذ فتحي",
     "phone": "01233445566",
     "role": "خبير كسر",
     "pct": 1
    }
   ],
   "exchange": [
    {
     "name": "أسورة قديمة",
     "karat": "٢١",
     "weight": 8.4,
     "newpiece": "أسورة جديدة",
     "diff": 1250
    },
    {
     "name": "خاتم مستعمل",
     "karat": "١٨",
     "weight": 3.1,
     "newpiece": "دبلة ١٨",
     "diff": -300
    },
    {
     "name": "سلسلة مكسورة",
     "karat": "٢١",
     "weight": 5.2,
     "newpiece": "سلسلة ٢١",
     "diff": 900
    }
   ]
  }
 },
 "mods": [
  {
   "k": "buybacks",
   "t": "flow",
   "label": "كسر وشراء",
   "one": "عملية كسر",
   "icon": "cash",
   "home": true,
   "homeTitle": "كسر مستني الوزن",
   "cust": true,
   "hint": "عميل جاي يبيع ذهب — وزن، عيار، وسعر الجرام",
   "statuses": [
    {
     "k": "مطلوب",
     "label": "مطلوب",
     "tone": "new"
    },
    {
     "k": "اتوزن",
     "label": "اتوزن",
     "tone": "active"
    },
    {
     "k": "اتدفع",
     "label": "اتدفع",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "karat",
     "label": "العيار",
     "type": "select",
     "options": [
      "٢٤",
      "٢١",
      "١٨",
      "١٤"
     ]
    },
    {
     "k": "weight",
     "label": "الوزن (جرام)",
     "type": "num"
    },
    {
     "k": "rate",
     "label": "سعر الجرام",
     "type": "num",
     "money": true
    }
   ],
   "priceLabel": "قيمة الكسر",
   "wa": "أهلاً {name}، عملية الكسر عندنا حالتها: {status}. القيمة {price}. — {shop}",
   "short": "كسر"
  },
  {
   "k": "repairs",
   "t": "job",
   "label": "أوردرات تصنيع وصيانة",
   "one": "أوردر",
   "icon": "job",
   "kpi": "open",
   "kpiLabel": "أوردر مفتوح",
   "statuses": [
    "جديد",
    "شغال",
    "جاهز",
    "اتسلم"
   ],
   "chips": [
    "n",
    "y",
    "b",
    "g"
   ],
   "fields": [
    {
     "k": "piece",
     "label": "القطعة والعيب",
     "type": "text"
    },
    {
     "k": "karat",
     "label": "العيار",
     "type": "select",
     "options": [
      "٢٤",
      "٢١",
      "١٨",
      "١٤"
     ]
    },
    {
     "k": "weight",
     "label": "الوزن (جرام)",
     "type": "num"
    }
   ],
   "priceLabel": "قيمة الشغل",
   "wa": "أهلاً {name}، أوردر {piece} جاهز حالته: {status}. وعد التسليم {due}. القيمة {price}. — {shop}",
   "short": "تصنيع"
  },
  {
   "k": "rates",
   "t": "list",
   "label": "أسعار العيارات",
   "one": "عيار",
   "customer": false,
   "home": true,
   "homeTitle": "سعر الجرام النهاردة",
   "hint": "سعر البيع لكل عيار — بيتغير كل يوم",
   "fields": [
    {
     "k": "karat",
     "label": "العيار",
     "type": "text",
     "req": true
    },
    {
     "k": "price",
     "label": "سعر الجرام",
     "type": "num",
     "money": true
    },
    {
     "k": "note",
     "label": "ملاحظة"
    }
   ],
   "short": "أسعار"
  },
  {
   "k": "suppliers",
   "t": "list",
   "label": "الموردين والورش",
   "one": "مورد",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "اسم المورد",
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
     "type": "text"
    },
    {
     "k": "terms",
     "label": "طريقة السداد"
    }
   ],
   "nav": false,
   "short": "موردين"
  },
  {
   "k": "staff",
   "t": "staff",
   "label": "الفريق",
   "one": "موظف",
   "icon": "staff",
   "nav": false,
   "short": "فريق"
  },
  {
   "k": "exchange",
   "t": "list",
   "label": "الاستبدال",
   "one": "استبدال",
   "nav": false,
   "fields": [
    {
     "k": "name",
     "label": "القطعة القديمة",
     "type": "text",
     "req": true
    },
    {
     "k": "karat",
     "label": "العيار",
     "type": "select",
     "options": [
      "٢٤",
      "٢١",
      "١٨",
      "١٤"
     ]
    },
    {
     "k": "weight",
     "label": "الوزن",
     "type": "num"
    },
    {
     "k": "newpiece",
     "label": "القطعة الجديدة",
     "type": "text"
    },
    {
     "k": "diff",
     "label": "فرق القيمة",
     "type": "num",
     "money": true
    }
   ],
   "short": "استبدال"
  }
 ],
 "tabs": [
  "buybacks",
  "repairs",
  "rates"
 ],
 "sellTab": true,
 "dailyPrice": true,
 "scale": {
  "enabled": true,
  "mode": "weight"
 }
};
