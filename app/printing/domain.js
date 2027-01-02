window.DOMAIN = {
 "slug": "printing",
 "name": "مطبعة برو",
 demoName: 'مطبعة الإتقان',
 "sub": "أوردرات طباعة وتسليم وتحصيل من الموبايل",
 "brand": "#9333ea",
 "brandDark": "#7e22ce",
 "brandSoft": "#f3e8ff",
 "units": {
  "one": "أوردر",
  "two": "أوردرين",
  "many": "أوردرات"
 },
 "record": {
  "key": "orders",
  "label": "الأوردرات",
  "one": "أوردر",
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
    "type": "text"
   },
   {
    "k": "service",
    "label": "نوع الطباعة",
    "type": "text"
   },
   {
    "k": "total",
    "label": "قيمة الأوردر",
    "type": "num",
    "money": true
   },
   {
    "k": "kind",
    "label": "نوع الشغل",
    "type": "select",
    "options": [
     "أوفست",
     "ديجيتال",
     "بنرات",
     "استيكرات",
     "كروت"
    ]
   },
   {
    "k": "unit",
    "label": "وحدة البيع",
    "type": "select",
    "options": [
     "ألف",
     "قطعة",
     "متر مربع"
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
    "name": "عبد الله سمير",
    "phone": "01011223344",
    "service": "1000 كارت شخصي",
    "total": 900
   },
   {
    "name": "عبد الرحمن ماهر",
    "phone": "01277889900",
    "service": "بروشور 500 نسخة",
    "total": 1800
   },
   {
    "name": "مؤمن حسن",
    "phone": "01155667788",
    "service": "بانر 2×1 متر",
    "total": 450
   },
   {
    "name": "خالد سعيد",
    "phone": "01555443322",
    "service": "طباعة 500 ورقة",
    "total": 350
   },
   {
    "name": "شادي إبراهيم",
    "phone": "01099887766",
    "service": "أختام",
    "total": 250
   },
   {
    "name": "سمير زكي",
    "phone": "01233445566",
    "service": "ملفات تعريفية",
    "total": 1200
   }
  ],
  "payments": [
   {
    "r": 1,
    "amount": 800,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 5,
    "amount": 600,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "jobs": [
    {
     "cname": "شركة النور",
     "cphone": "01011228811",
     "items": "1000 كارت شخصي",
     "size": "9×5 سم",
     "qty": 1000,
     "paper": "300 جرام",
     "due": "2026-12-29",
     "status": "بيتطبع",
     "price": 1800,
     "daysAgo": 2
    },
    {
     "cname": "مطعم أبو طارق",
     "cphone": "01122339922",
     "items": "500 منيو",
     "size": "A4 مطوي",
     "qty": 500,
     "paper": "كوشيه 250",
     "due": "2027-01-02",
     "status": "عرض سعر",
     "price": 3200,
     "daysAgo": 0
    }
   ],
   "meters": [
    {
     "name": "ماكينة أوفست",
     "start": 880000,
     "end": 886500,
     "daysAgo": 2
    }
   ],
   "deliveries": [
    {
     "items": "1000 كارت",
     "address": "شركة النور — سيدي بشر",
     "time": "15:00",
     "status": "مؤكد",
     "daysAgo": 0
    }
   ],
   "paper": [
    {
     "name": "كوشيه 250",
     "supplier": "ورق الشرق",
     "qty": 6,
     "min": 10,
     "cost": 320,
     "price": 0
    },
    {
     "name": "ورق 300 جرام",
     "supplier": "ورق الشرق",
     "qty": 4,
     "min": 5,
     "cost": 450,
     "price": 0
    }
   ],
   "suppliers": [
    {
     "name": "ورق الشرق",
     "phone": "01000334400",
     "terms": "30 يوم"
    }
   ]
  }
 ,
  "services": [
   {
    "name": "كارت شخصي ١٠٠٠",
    "price": 900,
    "img": "../../assets/food/printing/cards.webp",
    "on": true
   },
   {
    "name": "ظرف مطبوع",
    "price": 350,
    "img": "../../assets/food/printing/envelope.webp",
    "on": true
   },
   {
    "name": "ظرف فاخر",
    "price": 500,
    "img": "../../assets/food/printing/envelope2.webp",
    "on": true
   },
   {
    "name": "دفتر ملاحظات",
    "price": 700,
    "img": "../../assets/food/printing/notebook.webp",
    "on": true
   },
   {
    "name": "ورق طباعة ٥٠٠ ورقة",
    "price": 250,
    "img": "../../assets/food/printing/paper.webp",
    "on": true
   },
   {
    "name": "ختم مطاطي",
    "price": 220,
    "img": "../../assets/food/printing/stamp.webp",
    "on": true
   },
   {
    "name": "مطبوعات شركة كاملة",
    "price": 1200,
    "img": "../../assets/food/printing/stationery.webp",
    "on": true
   },
   {
    "name": "علب تغليف",
    "price": 400,
    "img": "../../assets/food/printing/boxes.webp",
    "on": true
   },
   {
    "name": "فلاير ١٠٠٠ نسخة",
    "price": 650,
    "on": true,
    "img": "../../assets/food/printing/flyer.webp"
   },
   {
    "name": "بروشور مطوي",
    "price": 900,
    "on": true,
    "img": "../../assets/food/printing/brochure.webp"
   },
   {
    "name": "لافتة رول أب",
    "price": 1300,
    "on": true,
    "img": "../../assets/food/printing/rollup.webp"
   },
   {
    "name": "استيكر شيت",
    "price": 300,
    "on": true,
    "img": "../../assets/food/printing/sticker.webp"
   }
  ]
 },
 "mods": [
  {
   "k": "jobs",
   "t": "flow",
   "label": "أوامر الطباعة",
   "one": "أمر",
   "home": true,
   "homeTitle": "أوامر مفتوحة",
   "cust": true,
   "hint": "تسعير بالمقاس والكمية والورق",
   "statuses": [
    {
     "k": "عرض سعر",
     "label": "عرض سعر",
     "tone": "new"
    },
    {
     "k": "اتعتمد",
     "label": "اتعتمد",
     "tone": "active"
    },
    {
     "k": "بيتطبع",
     "label": "بيتطبع",
     "tone": "active"
    },
    {
     "k": "جاهز",
     "label": "جاهز",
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
     "k": "items",
     "label": "الشغل"
    },
    {
     "k": "size",
     "label": "المقاس"
    },
    {
     "k": "qty",
     "label": "الكمية",
     "type": "num"
    },
    {
     "k": "paper",
     "label": "الورق"
    },
    {
     "k": "due",
     "label": "التسليم",
     "type": "date"
    }
   ],
   "priceLabel": "قيمة الأمر",
   "approval": true,
   "lines": {
    "parts": "paper"
   },
   "wa": "أهلاً {name}، أمر الطباعة عند {shop}: «{status}». التسليم {date}."
  },
  {
   "k": "meters",
   "t": "list",
   "label": "عدادات المكن",
   "one": "قراءة",
   "customer": false,
   "home": true,
   "homeTitle": "عدادات المكن",
   "fields": [
    {
     "k": "name",
     "label": "الماكينة",
     "req": true
    },
    {
     "k": "start",
     "label": "قراءة البداية",
     "type": "num"
    },
    {
     "k": "end",
     "label": "قراءة النهاية",
     "type": "num"
    }
   ]
  },
  {
   "k": "deliveries",
   "t": "sched",
   "label": "تسليم الشغل",
   "one": "تسليم",
   "fields": [
    {
     "k": "items",
     "label": "الشغل"
    },
    {
     "k": "address",
     "label": "العنوان"
    }
   ]
  },
  {
   "k": "paper",
   "t": "stock",
   "label": "الورق والخامات",
   "one": "خامة",
   "unit": "رزمة",
   "home": true,
   "homeTitle": "خامات ناقصة",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "الخامة",
     "req": true
    },
    {
     "k": "supplier",
     "label": "المورد"
    }
   ]
  },
  {
   "k": "suppliers",
   "t": "list",
   "label": "الموردين",
   "one": "مورد",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "المورد",
     "req": true
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    },
    {
     "k": "terms",
     "label": "السداد"
    }
   ]
  },
  {"seed": [
    {"name": "طباعة A4 أبيض وأسود", "price": 1},
    {"name": "طباعة A4 ملونة", "price": 3},
    {"name": "كارت شخصي — 100", "price": 250},
    {"name": "بنر — متر", "price": 120},
    {"name": "كتالوج 8 صفحات", "price": 900}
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
  "jobs",
  "meters",
  "paper"
 ],
 "services": [
   {
    "name": "كارت شخصي ١٠٠٠",
    "price": 900,
    "img": "../../assets/food/printing/cards.webp",
    "on": true
   },
   {
    "name": "ظرف مطبوع",
    "price": 350,
    "img": "../../assets/food/printing/envelope.webp",
    "on": true
   },
   {
    "name": "ظرف فاخر",
    "price": 500,
    "img": "../../assets/food/printing/envelope2.webp",
    "on": true
   },
   {
    "name": "دفتر ملاحظات",
    "price": 700,
    "img": "../../assets/food/printing/notebook.webp",
    "on": true
   },
   {
    "name": "ورق طباعة ٥٠٠ ورقة",
    "price": 250,
    "img": "../../assets/food/printing/paper.webp",
    "on": true
   },
   {
    "name": "ختم مطاطي",
    "price": 220,
    "img": "../../assets/food/printing/stamp.webp",
    "on": true
   },
   {
    "name": "مطبوعات شركة كاملة",
    "price": 1200,
    "img": "../../assets/food/printing/stationery.webp",
    "on": true
   },
   {
    "name": "علب تغليف",
    "price": 400,
    "img": "../../assets/food/printing/boxes.webp",
    "on": true
   },
   {
    "name": "فلاير ١٠٠٠ نسخة",
    "price": 650,
    "on": true,
    "img": "../../assets/food/printing/flyer.webp"
   },
   {
    "name": "بروشور مطوي",
    "price": 900,
    "on": true,
    "img": "../../assets/food/printing/brochure.webp"
   },
   {
    "name": "لافتة رول أب",
    "price": 1300,
    "on": true,
    "img": "../../assets/food/printing/rollup.webp"
   },
   {
    "name": "استيكر شيت",
    "price": 300,
    "on": true,
    "img": "../../assets/food/printing/sticker.webp"
   }
  ]
};
