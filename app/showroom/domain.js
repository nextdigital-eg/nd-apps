window.DOMAIN = {
 "slug": "showroom",
 "name": "معرض سيارات برو",
 demoName: 'معرض السيارات',
 "sub": "عربيات وعملاء وتحصيل من الموبايل",
 "cats": [
  {
   "k": "sedan",
   "label": "سيدان",
   "img": "../../assets/cat/showroom/sedan.jpg"
  },
  {
   "k": "sport",
   "label": "رياضية",
   "img": "../../assets/cat/showroom/sport.jpg"
  },
  {
   "k": "truck",
   "label": "نقل وبيك أب",
   "img": "../../assets/cat/showroom/truck.jpg"
  },
  {
   "k": "lot",
   "label": "المعرض",
   "img": "../../assets/cat/showroom/lot.jpg"
  },
  {
   "k": "visit",
   "label": "استشارة بيع",
   "img": "../../assets/cat/showroom/visit.jpg"
  }
 ],
 "brand": "#1c1917",
 "brandDark": "#0c0a09",
 "brandSoft": "#e7e5e4",
 "units": {
  "one": "عربية",
  "two": "عربيتين",
  "many": "عربيات"
 },
 "record": {
  "key": "cars",
  "label": "العربيات",
  "one": "عربية",
  "title": "name",
  "sub": "phone",
  "fields": [
   {
    "k": "name",
    "label": "نوع العربية",
    "type": "text",
    "req": true
   },
   {
    "k": "phone",
    "label": "موبايل المالك",
    "type": "text"
   },
   {
    "k": "model",
    "label": "الموديل",
    "type": "text"
   },
   {
    "k": "price",
    "label": "السعر المطلوب",
    "type": "num",
    "money": true
   },
   {
    "k": "year",
    "label": "الموديل (سنة)",
    "type": "num"
   },
   {
    "k": "km",
    "label": "العداد (كم)",
    "type": "num"
   },
   {
    "k": "costPrice",
    "label": "سعر الشراء",
    "type": "num"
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
    "name": "تويوتا كورولا",
    "img": "../../assets/cars/showroom/corolla.jpg",
    "phone": "01011223344",
    "model": "2019",
    "price": 950000
   },
   {
    "name": "هيونداي إلنترا",
    "img": "../../assets/cars/showroom/elantra.jpg",
    "phone": "01277889900",
    "model": "2021",
    "price": 1250000
   },
   {
    "name": "كيا سيراتو",
    "img": "../../assets/cars/showroom/cerato.jpg",
    "phone": "01155667788",
    "model": "2018",
    "price": 820000
   },
   {
    "name": "نيسان صني",
    "img": "../../assets/cars/showroom/sunny.jpg",
    "phone": "01555443322",
    "model": "2020",
    "price": 780000
   },
   {
    "name": "شيفروليه أوبترا",
    "img": "../../assets/cars/showroom/optra.jpg",
    "phone": "01099887766",
    "model": "2017",
    "price": 650000
   },
   {
    "name": "بي واي دي",
    "img": "../../assets/cars/showroom/byd.jpg",
    "phone": "01233445566",
    "model": "2023",
    "price": 1450000
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 100000,
    "daysAgo": 3,
    "note": "مقدم جدية"
   },
   {
    "r": 4,
    "amount": 200000,
    "daysAgo": 1,
    "note": "دفعة تعاقد"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "leads": [
    {
     "cname": "أ. محمود",
     "cphone": "01011229900",
     "car": "تويوتا كورولا 2022",
     "source": "دوبيزل",
     "sales": "أحمد",
     "budget": 900000,
     "status": "تجربة قيادة",
     "price": 880000,
     "daysAgo": 2
    },
    {
     "cname": "م. هشام",
     "cphone": "01122330011",
     "car": "هيونداي إلنترا 2021",
     "source": "فيسبوك",
     "sales": "سارة",
     "budget": 700000,
     "status": "معاينة",
     "price": 720000,
     "daysAgo": 1
    }
   ],
   "discount": [
    {
     "car": "تويوتا كورولا 2022",
     "sales": "أحمد",
     "list": 880000,
     "after": 860000,
     "status": "اتطلب",
     "price": 20000,
     "daysAgo": 0
    }
   ],
   "age": [
    {
     "name": "تويوتا كورولا 2022",
     "days": 45,
     "price": 880000,
     "daysAgo": 45
    },
    {
     "name": "هيونداي إلنترا 2021",
     "days": 12,
     "price": 720000,
     "daysAgo": 12
    },
    {
     "name": "نيسان صني 2020",
     "days": 90,
     "price": 520000,
     "daysAgo": 90
    }
   ],
   "installments": [
    {
     "r": 0,
     "car": "تويوتا كورولا 2022",
     "plan": "تقسيط بنكي",
     "price": 15000,
     "everyMonths": 1,
     "inDays": 5,
     "visits": 3
    }
   ],
   "tradein": [
    {
     "cname": "أ. محمود",
     "cphone": "01011229900",
     "old": "لانسر 2018",
     "new": "تويوتا كورولا 2022",
     "km": 120000,
     "status": "اتقيّم",
     "price": 420000,
     "daysAgo": 2
    }
   ]
  }
 },
 "mods": [
  {
   "k": "leads",
   "t": "flow",
   "label": "مسار البيع",
   "one": "عميل",
   "home": true,
   "homeTitle": "عملاء في المسار",
   "cust": true,
   "hint": "اتصل → تجربة → حجز → بيع",
   "statuses": [
    {
     "k": "اتصل",
     "label": "اتصل",
     "tone": "new"
    },
    {
     "k": "معاينة",
     "label": "معاينة",
     "tone": "active"
    },
    {
     "k": "تجربة قيادة",
     "label": "تجربة قيادة",
     "tone": "active"
    },
    {
     "k": "حجز",
     "label": "حجز",
     "tone": "active"
    },
    {
     "k": "اتبيع",
     "label": "اتبيع",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "car",
     "label": "العربية"
    },
    {
     "k": "source",
     "label": "جاي من",
     "type": "select",
     "options": [
      "فيسبوك",
      "دوبيزل",
      "ماشي",
      "توصية"
     ]
    },
    {
     "k": "sales",
     "label": "المندوب"
    },
    {
     "k": "budget",
     "label": "الميزانية",
     "type": "num"
    }
   ],
   "priceLabel": "السعر المعروض"
  },
  {
   "k": "discount",
   "t": "flow",
   "label": "طلبات الخصم",
   "one": "طلب خصم",
   "customer": false,
   "home": true,
   "homeTitle": "خصومات بانتظار موافقة",
   "hint": "المندوب بيطلب خصم والمدير بيوافق",
   "statuses": [
    {
     "k": "اتطلب",
     "label": "اتطلب",
     "tone": "new"
    },
    {
     "k": "اتوافق",
     "label": "اتوافق",
     "tone": "active"
    },
    {
     "k": "مرفوض",
     "label": "مرفوض",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "car",
     "label": "العربية"
    },
    {
     "k": "sales",
     "label": "المندوب"
    },
    {
     "k": "list",
     "label": "السعر الأساسي",
     "type": "num"
    },
    {
     "k": "after",
     "label": "بعد الخصم",
     "type": "num"
    }
   ],
   "priceLabel": "قيمة الخصم"
  },
  {
   "k": "age",
   "t": "list",
   "label": "عمر المخزون",
   "one": "عربية",
   "customer": false,
   "hint": "العربية اللي قعدت كتير بتحرق فلوس",
   "fields": [
    {
     "k": "name",
     "label": "العربية",
     "req": true
    },
    {
     "k": "days",
     "label": "عدد الأيام في المعرض",
     "type": "num"
    },
    {
     "k": "price",
     "label": "السعر",
     "type": "num"
    }
   ]
  },
  {
   "k": "installments",
   "t": "recur",
   "label": "الأقساط",
   "one": "قسط",
   "home": true,
   "homeTitle": "أقساط مستحقة",
   "soonDays": 10,
   "fields": [
    {
     "k": "car",
     "label": "العربية"
    },
    {
     "k": "plan",
     "label": "نظام السداد",
     "type": "select",
     "options": [
      "كاش",
      "تقسيط بنكي",
      "تقسيط داخلي"
     ]
    }
   ],
   "priceLabel": "قيمة القسط",
   "wa": "أهلاً {name}، قسط العربية مستحق {date} بمبلغ {price}. — {shop}"
  },
  {
   "k": "tradein",
   "t": "flow",
   "label": "استبدال",
   "one": "استبدال",
   "cust": true,
   "statuses": [
    {
     "k": "اتقيّم",
     "label": "اتقيّم",
     "tone": "new"
    },
    {
     "k": "اتفقنا",
     "label": "اتفقنا",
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
     "k": "old",
     "label": "العربية القديمة"
    },
    {
     "k": "new",
     "label": "العربية الجديدة"
    },
    {
     "k": "km",
     "label": "العداد",
     "type": "num"
    }
   ],
   "priceLabel": "قيمة الاستبدال"
  },
  {"seed": [
    {"name": "فحص شامل", "price": 700},
    {"name": "تغيير زيت", "price": 450},
    {"name": "تلميع", "price": 600},
    {"name": "تركيب ملحقات", "price": 800},
    {"name": "فحص قبل البيع", "price": 500}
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
  "leads",
  "discount",
  "installments"
 ]
};
