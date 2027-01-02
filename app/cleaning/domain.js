window.DOMAIN = {
 "slug": "cleaning",
 "name": "شركة تنظيف برو",
 demoName: 'شركة النظافة الذهبية',
 "sub": "أوردرات تنظيف وعمالة وتحصيل من الموبايل",
 "brand": "#52525b",
 "brandDark": "#3f3f46",
 "brandSoft": "#e4e4e7",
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
    "label": "نوع الخدمة",
    "type": "text"
   },
   {
    "k": "total",
    "label": "قيمة الأوردر",
    "type": "num",
    "money": true
   },
   {
    "k": "address",
    "label": "العنوان",
    "type": "text"
   },
   {
    "k": "size",
    "label": "المساحة/عدد الغرف",
    "type": "text"
   }
  ]
 },
 "attendance": {
  "enabled": true,
  "label": "أوردرات النهاردة"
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
    "name": "تنظيف شقة ٣ غرف",
    "price": 900,
    "img": "../../assets/food/cleaning/gloves.webp",
    "on": true
  },
  {
    "name": "غسيل كنب ٧ مقاعد",
    "price": 600,
    "img": "../../assets/food/cleaning/cloth.webp",
    "on": true
  },
  {
    "name": "تنظيف سجاد بالبخار",
    "price": 450,
    "img": "../../assets/food/cleaning/vacuum.webp",
    "on": true
  },
  {
    "name": "تعقيم وتطهير",
    "price": 700,
    "img": "../../assets/food/cleaning/spray.webp",
    "on": true
  },
  {
    "name": "تنظيف مطابخ",
    "price": 500,
    "img": "../../assets/food/cleaning/sponge.webp",
    "on": true
  },
  {
    "name": "تلميع أرضيات",
    "price": 350,
    "img": "../../assets/food/cleaning/brush.webp",
    "on": true
  },
  {
    "name": "تنظيف خزانات مياه",
    "price": 800,
    "on": true
  },
  {
    "name": "تنظيف واجهات زجاج",
    "price": 1200,
    "on": true
  }
],
 "seed": {
  "services": [
  {
    "name": "تنظيف شقة ٣ غرف",
    "price": 900,
    "img": "../../assets/food/cleaning/gloves.webp",
    "on": true
  },
  {
    "name": "غسيل كنب ٧ مقاعد",
    "price": 600,
    "img": "../../assets/food/cleaning/cloth.webp",
    "on": true
  },
  {
    "name": "تنظيف سجاد بالبخار",
    "price": 450,
    "img": "../../assets/food/cleaning/vacuum.webp",
    "on": true
  },
  {
    "name": "تعقيم وتطهير",
    "price": 700,
    "img": "../../assets/food/cleaning/spray.webp",
    "on": true
  },
  {
    "name": "تنظيف مطابخ",
    "price": 500,
    "img": "../../assets/food/cleaning/sponge.webp",
    "on": true
  },
  {
    "name": "تلميع أرضيات",
    "price": 350,
    "img": "../../assets/food/cleaning/brush.webp",
    "on": true
  },
  {
    "name": "تنظيف خزانات مياه",
    "price": 800,
    "on": true
  },
  {
    "name": "تنظيف واجهات زجاج",
    "price": 1200,
    "on": true
  }
],
  "records": [
   {
    "name": "طه فؤاد",
    "phone": "01011223344",
    "service": "تنظيف شقة 3 غرف",
    "total": 1200
   },
   {
    "name": "معاذ أنور",
    "phone": "01277889900",
    "service": "تنظيف فيلا",
    "total": 3000
   },
   {
    "name": "نادر السيد",
    "phone": "01155667788",
    "service": "تنظيف مكتب",
    "total": 800
   },
   {
    "name": "رفعت فهمي",
    "phone": "01555443322",
    "service": "تنظيف بعد تشطيب",
    "total": 2500
   },
   {
    "name": "صبري عبد الرحمن",
    "phone": "01099887766",
    "service": "تنظيف شقة غرفتين",
    "total": 900
   },
   {
    "name": "لطفي هشام",
    "phone": "01233445566",
    "service": "تنظيف واجهة محل",
    "total": 600
   }
  ],
  "payments": [
   {
    "r": 1,
    "amount": 1500,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 5,
    "amount": 300,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "jobs": [
    {
     "r": 0,
     "address": "فيلا 12 — سموحة",
     "kind": "بعد تشطيب",
     "team": "فريق أ",
     "rooms": 6,
     "status": "الفريق شغال",
     "price": 3500,
     "daysAgo": 1
    },
    {
     "r": 1,
     "address": "شركة النور — سيدي بشر",
     "kind": "شركة",
     "team": "فريق ب",
     "rooms": 10,
     "status": "مجدول",
     "price": 2200,
     "daysAgo": 0
    },
    {
     "r": 2,
     "address": "شقة 7 — العجمي",
     "kind": "منزل",
     "team": "فريق أ",
     "rooms": 3,
     "status": "خلص",
     "price": 800,
     "daysAgo": 2
    }
   ],
   "contracts": [
    {
     "r": 3,
     "plan": "زيارة أسبوعية",
     "address": "مول سيتي — المنتزه",
     "price": 1200,
     "everyMonths": 1,
     "inDays": -2,
     "visits": 6
    },
    {
     "r": 1,
     "plan": "زيارة نصف شهرية",
     "address": "شركة النور",
     "price": 900,
     "everyMonths": 1,
     "inDays": 5,
     "visits": 3
    }
   ],
   "team": [
    {
     "name": "فريق أ — عادل",
     "phone": "01011227733",
     "shift": "صباحي"
    },
    {
     "name": "فريق ب — رمضان",
     "phone": "01122338844",
     "shift": "مسائي"
    }
   ],
   "supplies": [
    {
     "name": "كلور",
     "supplier": "مواد النظافة",
     "qty": 8,
     "min": 10,
     "cost": 45,
     "price": 0
    },
    {
     "name": "منظف أرضيات",
     "supplier": "مواد النظافة",
     "qty": 4,
     "min": 4,
     "cost": 120,
     "price": 0
    }
   ],
   "appts": [
    {
     "team": "فريق ب",
     "address": "شركة النور — سيدي بشر",
     "time": "09:00",
     "status": "مؤكد",
     "daysAgo": 0
    }
   ]
  }
 },
 "mods": [
  {
   "k": "jobs",
   "t": "flow",
   "label": "أوردرات التنظيف",
   "one": "أوردر",
   "home": true,
   "homeTitle": "أوردرات مفتوحة",
   "statuses": [
    {
     "k": "معاينة",
     "label": "معاينة",
     "tone": "new"
    },
    {
     "k": "مجدول",
     "label": "مجدول",
     "tone": "active"
    },
    {
     "k": "الفريق شغال",
     "label": "الفريق شغال",
     "tone": "active"
    },
    {
     "k": "خلص",
     "label": "خلص",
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
     "k": "address",
     "label": "العنوان"
    },
    {
     "k": "kind",
     "label": "نوع التنظيف",
     "type": "select",
     "options": [
      "منزل",
      "شركة",
      "بعد تشطيب",
      "سجاد وكنب",
      "خزانات"
     ]
    },
    {
     "k": "team",
     "label": "الفريق"
    },
    {
     "k": "rooms",
     "label": "عدد الغرف",
     "type": "num"
    }
   ],
   "priceLabel": "قيمة الأوردر",
   "wa": "أهلاً {name}، أوردر التنظيف عند {shop}: «{status}». الفريق هيتواصل معاك."
  },
  {
   "k": "contracts",
   "t": "recur",
   "label": "العقود الشهرية",
   "one": "عقد",
   "home": true,
   "homeTitle": "عقود مستحقة",
   "soonDays": 7,
   "hint": "شركات ومنازل — زيارة دورية",
   "fields": [
    {
     "k": "plan",
     "label": "نوع العقد",
     "type": "select",
     "options": [
      "زيارة أسبوعية",
      "زيارة نصف شهرية",
      "زيارة شهرية"
     ]
    },
    {
     "k": "address",
     "label": "العنوان"
    }
   ],
   "priceLabel": "قيمة الزيارة",
   "wa": "أهلاً {name}، زيارة التنظيف الدورية ({date}) قرّبت. نأكد الميعاد؟ — {shop}"
  },
  {
   "k": "team",
   "t": "list",
   "label": "الفريق",
   "one": "عامل",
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
     "k": "shift",
     "label": "الوردية",
     "type": "select",
     "options": [
      "صباحي",
      "مسائي"
     ]
    }
   ]
  },
  {
   "k": "supplies",
   "t": "stock",
   "label": "مواد التنظيف",
   "one": "مادة",
   "unit": "لتر",
   "home": true,
   "homeTitle": "مواد ناقصة",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "المادة",
     "req": true
    },
    {
     "k": "supplier",
     "label": "المورد"
    }
   ]
  },
  {
   "k": "appts",
   "t": "sched",
   "label": "جدولة الفرق",
   "one": "موعد",
   "fields": [
    {
     "k": "team",
     "label": "الفريق"
    },
    {
     "k": "address",
     "label": "العنوان"
    }
   ]
  },
  {"seed": [
    {"name": "تنظيف شقة", "price": 600},
    {"name": "تنظيف فيلا", "price": 1500},
    {"name": "تنظيف سجاد", "price": 300},
    {"name": "تنظيف خزانات", "price": 500},
    {"name": "مكافحة حشرات", "price": 400}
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
  "contracts",
  "supplies"
 ]
};
