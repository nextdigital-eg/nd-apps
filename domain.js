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
 "seed": {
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
    "name": "سارة فتحي",
    "phone": "01099887766",
    "garment": "تعديل فستان",
    "fabric": "حرير",
    "due": "2027-01-06",
    "total": 250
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
     "daysAgo": 1,
     "garment": "قميص",
     "fabric": "قطن",
     "qty": 1,
     "deposit": 300,
     "trial": "الأحد"
    },
    {
     "r": 1,
     "device": "فستان شيفون أخضر",
     "unitId": "#2",
     "issue": "قص وخياطة",
     "tech": "أم سعاد",
     "price": 2400,
     "dueIn": 5,
     "status": "جديد",
     "daysAgo": 0,
     "garment": "فستان",
     "fabric": "حرير",
     "qty": 1,
     "deposit": 800,
     "trial": "الثلاثاء"
    },
    {
     "r": 2,
     "device": "بدلة صوف كحلي",
     "unitId": "#3",
     "issue": "بروفة أولى",
     "tech": "أسطى رجب",
     "price": 4800,
     "dueIn": 9,
     "status": "جاهز",
     "daysAgo": 3,
     "garment": "بدلة",
     "fabric": "صوف",
     "qty": 1,
     "deposit": 1500,
     "trial": "الخميس"
    },
    {
     "r": 3,
     "device": "تعديل فستان حرير",
     "unitId": "#4",
     "issue": "تعديل",
     "tech": "أم سعاد",
     "price": 250,
     "dueIn": 1,
     "status": "شغال",
     "daysAgo": 1,
     "garment": "تعديل",
     "fabric": "حرير",
     "qty": 1,
     "deposit": 50,
     "trial": "السبت"
    }
   ],
   "units": [
    {
     "customerId": "#1",
     "garment": "بدلة",
     "fabric": "صوف",
     "chest": "104",
     "waist": "92",
     "length": "112",
     "shoulder": "46",
     "neck": "40",
     "qty": 1
    },
    {
     "customerId": "#2",
     "garment": "قميص",
     "fabric": "قطن",
     "chest": "100",
     "waist": "90",
     "length": "78",
     "shoulder": "45",
     "neck": "39",
     "qty": 2
    }
   ],
   "parts": [
    {
     "name": "قماش كتان",
     "kind": "قماش",
     "color": "بيج",
     "meters": 24,
     "cost": 180,
     "price": 260,
     "qty": 24,
     "min": 5
    },
    {
     "name": "بطانة حرير",
     "kind": "بطانة",
     "color": "أسود",
     "meters": 12,
     "cost": 90,
     "price": 140,
     "qty": 12,
     "min": 4
    },
    {
     "name": "خيط ماكينة",
     "kind": "خيط",
     "color": "أبيض",
     "meters": 0,
     "cost": 15,
     "price": 25,
     "qty": 40,
     "min": 10
    }
   ],
   "appts": [
    {
     "r": 0,
     "dateIn": 0,
     "time": "17:00",
     "service": "بروفة قميص",
     "status": "مؤكد"
    },
    {
     "r": 2,
     "dateIn": 1,
     "time": "18:00",
     "service": "بروفة بدلة",
     "status": "مؤكد"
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
   ],
   "procs": [
    {
     "name": "قميص",
     "price": 350,
     "days": 4
    },
    {
     "name": "بنطلون",
     "price": 400,
     "days": 5
    },
    {
     "name": "بدلة كاملة",
     "price": 1800,
     "days": 10
    },
    {
     "name": "تعديل فستان",
     "price": 250,
     "days": 2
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
     "k": "device",
     "label": "الشغل/القطعة",
     "type": "text",
     "req": true
    },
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
    },
    {
     "k": "garment",
     "label": "نوع الشغل",
     "type": "select",
     "options": [
      "بدلة",
      "قميص",
      "فستان",
      "تعديل",
      "أفرول",
      "جاكيت"
     ]
    },
    {
     "k": "fabric",
     "label": "القماش",
     "type": "select",
     "options": [
      "قطن",
      "كتان",
      "حرير",
      "صوف",
      "بوليستر"
     ]
    },
    {
     "k": "qty",
     "label": "عدد القطع",
     "type": "num"
    },
    {
     "k": "deposit",
     "label": "العربون",
     "type": "num",
     "money": true
    },
    {
     "k": "trial",
     "label": "موعد البروفة",
     "type": "text"
    }
   ],
   "deviceLabel": "القطعة",
   "wa": "أهلاً {name}، {device} عندنا حالته: {status}. موعد التسليم {due}. — {shop}",
   "quick": [
    {
     "label": "قياس كامل",
     "price": 50,
     "issue": "قياس"
    },
    {
     "label": "تعديل بنطلون",
     "price": 120,
     "issue": "تعديل"
    },
    {
     "label": "كي قطعة",
     "price": 40,
     "issue": "كي"
    }
   ],
   "short": "أوردرات",
   "title": "device"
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
     "type": "ref"
    },
    {
     "k": "garment",
     "label": "القطعة",
     "type": "select",
     "options": [
      "بدلة",
      "قميص",
      "فستان",
      "بنطلون",
      "جاكيت",
      "تعديل"
     ]
    },
    {
     "k": "fabric",
     "label": "القماش",
     "type": "select",
     "options": [
      "قطن",
      "كتان",
      "حرير",
      "صوف",
      "بوليستر"
     ]
    },
    {
     "k": "chest",
     "label": "الصدر",
     "type": "text"
    },
    {
     "k": "waist",
     "label": "الوسط",
     "type": "text"
    },
    {
     "k": "length",
     "label": "الطول",
     "type": "text"
    },
    {
     "k": "shoulder",
     "label": "الكتف",
     "type": "text"
    },
    {
     "k": "neck",
     "label": "الرقبة",
     "type": "text"
    },
    {
     "k": "qty",
     "label": "عدد القطع",
     "type": "num"
    }
   ],
   "short": "القياسات"
  },
  {
   "k": "parts",
   "t": "part",
   "label": "الأقمشة والمستلزمات",
   "one": "صنف",
   "icon": "part",
   "kpi": "value",
   "kpiLabel": "قيمة المخزون",
   "fields": [
    {
     "k": "kind",
     "label": "النوع",
     "type": "select",
     "options": [
      "قماش",
      "بطانة",
      "خيط",
      "سحاب",
      "أزرار"
     ]
    },
    {
     "k": "color",
     "label": "اللون",
     "type": "text"
    },
    {
     "k": "meters",
     "label": "المتر المتاح",
     "type": "num"
    }
   ],
   "short": "الأقمشة"
  },
  {
   "k": "appts",
   "t": "appt",
   "label": "بروفات وقياسات",
   "one": "ميعاد",
   "icon": "appt",
   "home": true,
   "homeTitle": "مواعيد النهاردة",
   "nav": false,
   "short": "بروفات"
  },
  {
   "k": "staff",
   "t": "staff",
   "label": "الورشة",
   "one": "عامل",
   "icon": "staff",
   "nav": false,
   "short": "ورشة"
  },
  {
   "k": "procs",
   "t": "part",
   "label": "أسعار الخياطة",
   "one": "قطعة",
   "title": "name",
   "price": "price",
   "priceLabel": "سعر الخياطة",
   "nav": false,
   "fields": [
    {
     "k": "name",
     "label": "القطعة",
     "type": "text",
     "req": true
    },
    {
     "k": "price",
     "label": "سعر الخياطة",
     "type": "num",
     "money": true
    },
    {
     "k": "days",
     "label": "مدة التنفيذ (يوم)",
     "type": "num"
    }
   ],
   "short": "أسعار"
  }
 ],
 "tabs": [
  "jobs",
  "units",
  "parts"
 ]
};
