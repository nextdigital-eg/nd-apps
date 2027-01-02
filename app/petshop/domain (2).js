window.DOMAIN = {
 "slug": "petshop",
 "name": "بت شوب برو",
 "demoName": "بيت الحيوانات الأليفة",
 "sub": "بت شوب برو — منتجات وطعام ومواعيد تطعيم وتنظيف",
 "brand": "#c2410c",
 "brandDark": "#9a3412",
 "brandSoft": "#ffedd5",
 "hero": "../../assets/sectors/petshop/hero.jpg",
 "units": {
  "one": "صنف",
  "two": "صنفين",
  "many": "أصناف"
 },
 "record": {
  "key": "items",
  "label": "المنتجات",
  "one": "منتج",
  "title": "name",
  "sub": "kind",
  "fields": [
   {
    "k": "name",
    "label": "اسم المنتج",
    "type": "text",
    "req": true
   },
   {
    "k": "kind",
    "label": "النوع",
    "type": "select",
    "options": [
     "أكل جاف",
     "أكل رطب",
     "إكسسوار",
     "أدوية",
     "مستلزمات نظافة",
     "لعب"
    ]
   },
   {
    "k": "price",
    "label": "سعر البيع",
    "type": "num",
    "money": true
   },
   {
    "k": "cost",
    "label": "سعر الشراء",
    "type": "num",
    "money": true
   },
   {
    "k": "qty",
    "label": "الكمية",
    "type": "num"
   },
   {
    "k": "min",
    "label": "الحد الأدنى",
    "type": "num"
   },
   {
    "k": "exp",
    "label": "تاريخ الانتهاء",
    "type": "date"
   },
   {
    "k": "weight",
    "label": "الوزن/المقاس",
    "type": "text"
   },
   {
    "k": "whole",
    "label": "سعر الجملة",
    "type": "num",
    "money": true
   },
   {
    "k": "brandFree",
    "label": "النوع الفرعي",
    "type": "select",
    "options": [
     "كلاب",
     "قطط",
     "طيور",
     "أسماك"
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
  "enabled": true
 },
 "stock": {
  "enabled": true,
  "qty": "qty",
  "price": "price",
  "cost": "cost",
  "min": "min",
  "exp": "exp"
 },
 "seed": {
  "records": [
   { "img": "../../assets/cat/petshop/items/cat_food_dry.jpg",
    "name": "أكل قطط جاف ١ كجم",
    "kind": "أكل جاف",
    "price": 220,
    "cost": 165,
    "qty": 24,
    "min": 8,
    "inDays": 400,
    "weight": "١ كجم",
    "whole": 187,
    "brandFree": "كلاب"
   },
   { "img": "../../assets/cat/petshop/items/dog_food_dry.jpg",
    "name": "أكل كلاب جاف ٣ كجم",
    "kind": "أكل جاف",
    "price": 480,
    "cost": 380,
    "qty": 12,
    "min": 5,
    "inDays": 500,
    "weight": "٤٠٠ جم",
    "whole": 408,
    "brandFree": "قطط"
   },
   { "img": "../../assets/cat/petshop/items/cat_food_wet.jpg",
    "name": "أكل رطب قطط — علبة",
    "kind": "أكل رطب",
    "price": 45,
    "cost": 32,
    "qty": 60,
    "min": 20,
    "inDays": 300,
    "weight": "٢ كجم",
    "whole": 38,
    "brandFree": "طيور"
   },
   { "img": "../../assets/cat/petshop/items/cat_litter.jpg",
    "name": "رمل قطط ٥ كجم",
    "kind": "مستلزمات نظافة",
    "price": 130,
    "cost": 95,
    "qty": 18,
    "min": 6,
    "inDays": 700,
    "weight": "٥ كجم",
    "whole": 110,
    "brandFree": "أسماك"
   },
   { "img": "../../assets/cat/petshop/items/dog_shampoo.jpg",
    "name": "شامبو كلاب",
    "kind": "مستلزمات نظافة",
    "price": 160,
    "cost": 110,
    "qty": 9,
    "min": 4,
    "inDays": 600,
    "weight": "١.٥ كجم",
    "whole": 136,
    "brandFree": "قطط"
   },
   { "img": "../../assets/cat/petshop/items/flea_collar.jpg",
    "name": "طوق ضد البراغيث",
    "kind": "أدوية",
    "price": 95,
    "cost": 60,
    "qty": 15,
    "min": 5,
    "inDays": 500,
    "weight": "١ كجم",
    "whole": 81,
    "brandFree": "كلاب"
   },
   { "img": "../../assets/cat/petshop/items/cat_toy.jpg",
    "name": "لعبة كرة للقطط",
    "kind": "لعب",
    "price": 55,
    "cost": 30,
    "qty": 22,
    "min": 8,
    "inDays": 900,
    "weight": "٤٠٠ جم",
    "whole": 47,
    "brandFree": "قطط"
   },
   { "img": "../../assets/cat/petshop/items/pet_carrier.jpg",
    "name": "قفص نقل صغير",
    "kind": "إكسسوار",
    "price": 350,
    "cost": 250,
    "qty": 4,
    "min": 2,
    "inDays": 1200,
    "weight": "٢ كجم",
    "whole": 298,
    "brandFree": "طيور"
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 300,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 1,
    "amount": 200,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 2,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 2,
    "qty": 6,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 3,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 1,
    "qty": 1,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 5,
    "qty": 2,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "appts": [
    {
     "name": "منى عبد الرحمن",
     "phone": "01011223344",
     "pet": "لولو — قط",
     "service": "حلاقة وتنظيف",
     "dateIn": 0,
     "time": "13:00",
     "price": 250,
     "status": "مؤكد"
    },
    {
     "name": "أحمد سمير",
     "phone": "01122334455",
     "pet": "روكي — كلب",
     "service": "حمام وتجفيف",
     "dateIn": 0,
     "time": "17:30",
     "price": 320,
     "status": "مؤكد"
    },
    {
     "name": "سارة منير",
     "phone": "01233445566",
     "pet": "مشمش — قط",
     "service": "تطعيم ثلاثي",
     "dateIn": 2,
     "time": "12:00",
     "price": 180,
     "status": "مؤكد"
    }
   ],
   "pets": [
    {
     "name": "لولو",
     "kind": "قط",
     "owner": "منى عبد الرحمن",
     "phone": "01011223344",
     "age": "٢ سنة",
     "notes": "حساسية جلد"
    },
    {
     "name": "روكي",
     "kind": "كلب",
     "owner": "أحمد سمير",
     "phone": "01122334455",
     "age": "٣ سنين",
     "notes": ""
    },
    {
     "name": "مشمش",
     "kind": "قط",
     "owner": "سارة منير",
     "phone": "01233445566",
     "age": "٨ شهور",
     "notes": "لسه تطعيماته"
    }
   ],
   "vaccines": [
    {
     "cname": "سارة منير",
     "cphone": "01233445566",
     "pet": "مشمش",
     "plan": "تطعيم ثلاثي",
     "price": 180,
     "everyMonths": 12,
     "inDays": 2,
     "visits": 0
    },
    {
     "cname": "منى عبد الرحمن",
     "cphone": "01011223344",
     "pet": "لولو",
     "plan": "تطعيم سنوي",
     "price": 220,
     "everyMonths": 12,
     "inDays": 25,
     "visits": 0
    }
   ],
   "suppliers": [
    {
     "name": "شركة أطعمة الحيوانات",
     "phone": "01000223344",
     "kind": "أكل جاف ورطب",
     "terms": "أسبوع"
    },
    {
     "name": "مستلزمات الرعاية",
     "phone": "01111334455",
     "kind": "شامبو وأدوية",
     "terms": "كاش"
    }
   ],
   "rx": [
    {
      "pet": "لولو",
      "med": "مضاد حيوي",
      "dose": "½ قرص مرتين",
      "days": 5,
      "owner": "منى عبد الرحمن"
    },
    {
      "pet": "سيمبا",
      "med": "قطرة عين",
      "dose": "قطرة ٣ مرات",
      "days": 7,
      "owner": "أ. أحمد شوقي"
    },
    {
      "pet": "كوكو",
      "med": "فيتامين",
      "dose": "٥ نقط في الماء",
      "days": 10,
      "owner": "أ. نورا حجازي"
    }
  ]
  }
 },
 "mods": [
  {
   "k": "appts",
   "t": "appt",
   "label": "مواعيد الحلاقة",
   "one": "ميعاد",
   "home": true,
   "homeTitle": "مواعيد النهاردة",
   "cust": true,
   "fields": [
    {
     "k": "pet",
     "label": "الحيوان"
    },
    {
     "k": "service",
     "label": "الخدمة"
    }
   ],
   "priceLabel": "سعر الخدمة",
   "wa": "أهلاً {name}، ميعاد {pet} النهاردة {time} لـ {service}. — {shop}",
   "short": "مواعيد"
  },
  {
   "k": "pets",
   "t": "list",
   "label": "ملف الحيوانات",
   "one": "حيوان",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "اسم الحيوان",
     "type": "text",
     "req": true
    },
    {
     "k": "kind",
     "label": "النوع",
     "type": "select",
     "options": [
      "قط",
      "كلب",
      "طير",
      "سمك",
      "أرنب"
     ]
    },
    {
     "k": "owner",
     "label": "صاحب الحيوان"
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    },
    {
     "k": "age",
     "label": "السن"
    },
    {
     "k": "notes",
     "label": "ملاحظات"
    }
   ],
   "short": "حيوانات"
  },
  {
   "k": "vaccines",
   "t": "recur",
   "label": "التطعيمات",
   "one": "تطعيم",
   "home": true,
   "homeTitle": "تطعيمات مستحقة",
   "soonDays": 10,
   "fields": [
    {
     "k": "pet",
     "label": "الحيوان"
    },
    {
     "k": "plan",
     "label": "نوع التطعيم",
     "type": "select",
     "options": [
      "تطعيم ثلاثي",
      "تطعيم سنوي",
      "تطعيم السعار",
      "ديدان"
     ]
    }
   ],
   "priceLabel": "سعر التطعيم",
   "wa": "أهلاً {name}، تطعيم {pet} مستحق {date}. — {shop}",
   "short": "تطعيمات",
   "nav": false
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
     "label": "التوريد"
    },
    {
     "k": "terms",
     "label": "السداد"
    }
   ],
   "nav": false,
   "short": "موردين"
  },
  {
   "k": "rx",
   "t": "list",
   "label": "الروشتات",
   "one": "روشتة",
   "nav": false,
   "fields": [
    {
     "k": "pet",
     "label": "الحيوان",
     "type": "text",
     "req": true
    },
    {
     "k": "med",
     "label": "الدواء",
     "type": "text"
    },
    {
     "k": "dose",
     "label": "الجرعة",
     "type": "text"
    },
    {
     "k": "days",
     "label": "لمدة (يوم)",
     "type": "num"
    }
   ],
   "short": "روشتات"
  }
 ],
 "tabs": [
  "appts",
  "pets"
 ],
 "sellTab": true
};
