window.DOMAIN = {
 "slug": "tailor",
 "name": "ترزي برو",
 "demoName": "مشغل الحرية",
 "sub": "ترزي برو — مقاسات وأوردرات ومواعيد تسليم",
 "brand": "#a21caf",
 "brandDark": "#86198f",
 "brandSoft": "#fae8ff",
 "hero": "../../assets/sectors/tailor/hero.jpg",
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
  "sub": "garment",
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
    "k": "garment",
    "label": "نوع القطعة",
    "type": "select",
    "options": [
     "قميص",
     "بنطلون",
     "جاكيت",
     "فستان",
     "بدلة",
     "عباية",
     "جلابية",
     "تعديل"
    ]
   },
   {
    "k": "fabric",
    "label": "القماش",
    "type": "text"
   },
   {
    "k": "due",
    "label": "موعد التسليم",
    "type": "date"
   },
   {
    "k": "total",
    "label": "قيمة الأوردر",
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
 "services": [
  {
    "name": "خياطة قميص",
    "price": 450,
    "img": "../../assets/food/tailor/machine.webp",
    "on": true
  },
  {
    "name": "تضييق وتعديل مقاسات",
    "price": 150,
    "img": "../../assets/food/tailor/measure.webp",
    "on": true
  },
  {
    "name": "تركيب سحاب",
    "price": 80,
    "img": "../../assets/food/tailor/zipper.webp",
    "on": true
  },
  {
    "name": "تركيب أزرار",
    "price": 60,
    "img": "../../assets/food/tailor/buttons.webp",
    "on": true
  },
  {
    "name": "تطريز بالخيط",
    "price": 200,
    "img": "../../assets/food/tailor/thread.webp",
    "on": true
  },
  {
    "name": "خياطة سواريه",
    "price": 1500,
    "on": true
  },
  {
    "name": "تعديل فستان",
    "price": 300,
    "on": true
  },
  {
    "name": "كوي احترافي",
    "price": 60,
    "on": true
  }
],
 "seed": {
  "services": [
  {
    "name": "خياطة قميص",
    "price": 450,
    "img": "../../assets/food/tailor/machine.webp",
    "on": true
  },
  {
    "name": "تضييق وتعديل مقاسات",
    "price": 150,
    "img": "../../assets/food/tailor/measure.webp",
    "on": true
  },
  {
    "name": "تركيب سحاب",
    "price": 80,
    "img": "../../assets/food/tailor/zipper.webp",
    "on": true
  },
  {
    "name": "تركيب أزرار",
    "price": 60,
    "img": "../../assets/food/tailor/buttons.webp",
    "on": true
  },
  {
    "name": "تطريز بالخيط",
    "price": 200,
    "img": "../../assets/food/tailor/thread.webp",
    "on": true
  },
  {
    "name": "خياطة سواريه",
    "price": 1500,
    "on": true
  },
  {
    "name": "تعديل فستان",
    "price": 300,
    "on": true
  },
  {
    "name": "كوي احترافي",
    "price": 60,
    "on": true
  }
],
  "records": [
   {
    "name": "أحمد سمير",
    "phone": "01011223344",
    "garment": "قميص",
    "fabric": "قطن أزرق",
    "due": "2027-01-05",
    "total": 850
   },
   {
    "name": "منى عبد الله",
    "phone": "01122334455",
    "garment": "فستان",
    "fabric": "شيفون أخضر",
    "due": "2027-01-08",
    "total": 2400
   },
   {
    "name": "محمود رضا",
    "phone": "01233445566",
    "garment": "بدلة",
    "fabric": "صوف كحلي",
    "due": "2027-01-12",
    "total": 4800
   },
   {
    "name": "سارة إبراهيم",
    "phone": "01099887766",
    "garment": "تعديل",
    "fabric": "—",
    "due": "2027-01-03",
    "total": 250
   },
   {
    "name": "الحاج فتحي",
    "phone": "01155667788",
    "garment": "جلابية",
    "fabric": "كتان أبيض",
    "due": "2027-01-06",
    "total": 1200
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 400,
    "daysAgo": 2,
    "note": "مقدم"
   },
   {
    "r": 2,
    "amount": 2000,
    "daysAgo": 1,
    "note": "مقدم بدلة"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "jobs": [
    {
     "r": 0,
     "device": "قميص قطن أزرق",
     "unitId": "#1",
     "issue": "قص وخياطة",
     "tech": "أسطى رجب",
     "price": 850,
     "dueIn": 2,
     "status": "شغال",
     "daysAgo": 1
    },
    {
     "r": 1,
     "device": "فستان شيفون",
     "unitId": "#2",
     "issue": "قص وخياطة",
     "tech": "أم سعاد",
     "price": 2400,
     "dueIn": 5,
     "status": "جديد",
     "daysAgo": 0
    },
    {
     "r": 2,
     "device": "بدلة صوف",
     "unitId": "#3",
     "issue": "بروفة أولى",
     "tech": "أسطى رجب",
     "price": 4800,
     "dueIn": 9,
     "status": "شغال",
     "daysAgo": 3
    },
    {
     "r": 4,
     "device": "جلابية كتان",
     "unitId": "#5",
     "issue": "جاهزة للتسليم",
     "tech": "أم سعاد",
     "price": 1200,
     "status": "جاهز",
     "daysAgo": 2
    }
   ],
   "units": [
    {
     "customerId": "#0",
     "brand": "قميص",
     "model": "أزرق قطن",
     "serial": "ORD-1201",
     "btu": "١٧٠ سم",
     "gasType": "قطن",
     "installDate": "2027-01-01",
     "warrantyYears": 1
    },
    {
     "customerId": "#1",
     "brand": "فستان",
     "model": "شيفون أخضر",
     "serial": "ORD-1202",
     "btu": "١٦٠ سم",
     "gasType": "شيفون",
     "installDate": "2027-01-01",
     "warrantyYears": 1
    },
    {
     "customerId": "#2",
     "brand": "بدلة",
     "model": "صوف كحلي",
     "serial": "ORD-1203",
     "btu": "١٨٠ سم",
     "gasType": "صوف",
     "installDate": "2026-12-30",
     "warrantyYears": 1
    },
    {
     "customerId": "#4",
     "brand": "جلابية",
     "model": "كتان أبيض",
     "serial": "ORD-1205",
     "btu": "١٧٥ سم",
     "gasType": "كتان",
     "installDate": "2026-12-31",
     "warrantyYears": 1
    }
   ],
   "parts": [
    {
     "name": "قماش قطن (متر)",
     "qty": 40,
     "min": 10,
     "cost": 120,
     "price": 180,
     "supplier": "أقمشة النيل"
    },
    {
     "name": "شيفون (متر)",
     "qty": 25,
     "min": 8,
     "cost": 150,
     "price": 220,
     "supplier": "أقمشة النيل"
    },
    {
     "name": "صوف (متر)",
     "qty": 12,
     "min": 5,
     "cost": 380,
     "price": 520,
     "supplier": "أقمشة الحرية"
    },
    {
     "name": "خيط وأزرار (طقم)",
     "qty": 30,
     "min": 10,
     "cost": 15,
     "price": 30,
     "supplier": "الأدوات"
    }
   ],
   "appts": [
    {
      "r": 2,
      "dateIn": 0,
      "time": "18:00",
      "service": "بروفة بدلة",
      "status": "مؤكد",
      "owner": "أ. مروة عبد العال"
    },
    {
      "r": 1,
      "dateIn": 2,
      "time": "12:00",
      "service": "قياس فستان",
      "status": "مؤكد",
      "owner": "أ. أحمد شوقي"
    }
  ],
   "staff": [
    {
     "name": "أسطى رجب",
     "phone": "01099887766",
     "role": "قص وبدل",
     "pct": 25
    },
    {
     "name": "أم سعاد",
     "phone": "01155667788",
     "role": "خياطة حريمي",
     "pct": 25
    },
    {
     "name": "عبد الله",
     "phone": "01233445566",
     "role": "كي وتجهيز",
     "pct": 10
    }
   ]
  }
 },
 "mods": [
  {
   "k": "jobs",
   "t": "job",
   "label": "شغل الورشة",
   "one": "أوردر",
   "icon": "job",
   "kpi": "open",
   "kpiLabel": "أوردر مفتوح",
   "statuses": [
    "جديد",
    "شغال",
    "بروفة",
    "جاهز",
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
     "label": "الأوردر",
     "type": "ref",
     "mod": "units"
    },
    {
     "k": "due",
     "label": "موعد التسليم",
     "type": "date"
    }
   ],
   "deviceLabel": "القطعة",
   "wa": "أهلاً {name}، {device} عندنا حالته: {status}. موعد التسليم {due}. — {shop}"
  },
  {
   "k": "units",
   "t": "asset",
   "label": "القطع والقياسات",
   "one": "قطعة",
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
     "label": "نوع القطعة",
     "type": "text"
    },
    {
     "k": "model",
     "label": "اللون والموديل",
     "type": "text"
    },
    {
     "k": "serial",
     "label": "رقم الأوردر",
     "type": "text"
    },
    {
     "k": "btu",
     "label": "الطول",
     "type": "text"
    },
    {
     "k": "gasType",
     "label": "القماش",
     "type": "text"
    },
    {
     "k": "installDate",
     "label": "تاريخ الاستلام",
     "type": "date"
    },
    {
     "k": "warrantyYears",
     "label": "تعديلات مجانية (شهور)",
     "type": "num"
    }
   ]
  },
  {
   "k": "parts",
   "t": "part",
   "label": "الأقمشة والمستلزمات",
   "one": "صنف",
   "icon": "part",
   "kpi": "value",
   "kpiLabel": "قيمة المخزون"
  },
  {
   "k": "appts",
   "t": "appt",
   "label": "بروفات وقياسات",
   "one": "ميعاد",
   "icon": "appt",
   "home": true,
   "homeTitle": "مواعيد النهاردة"
  },
  {
   "k": "staff",
   "t": "staff",
   "label": "الورشة",
   "one": "عامل",
   "icon": "staff"
  }
 ],
 "tabs": [
  "jobs",
  "units",
  "parts"
 ]
};
