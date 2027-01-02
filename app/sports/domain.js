window.DOMAIN = {
  hero: '../../assets/hero/sports.jpg',
  cats: [
    { k: 'tools', label: 'أدوات', img: '../../assets/cat/sports/tools.jpg' },
    { k: 'wear', label: 'ملابس', img: '../../assets/cat/sports/wear.jpg' },
    { k: 'shoes', label: 'أحذية', img: '../../assets/cat/sports/shoes.jpg' },
    { k: 'supp', label: 'مكملات', img: '../../assets/cat/sports/supp.jpg' },
    { k: 'gym', label: 'تجهيز جيم', img: '../../assets/cat/sports/gym.jpg' },
  ],
 "slug": "sports",
 "name": "أدوات رياضية برو",
 demoName: 'رياضة الجسد',
 "sub": "أدوات وملابس رياضية ومخزون من الموبايل",
 "brand": "#ca8a04",
 "brandDark": "#a16207",
 "brandSoft": "#fef9c3",
 "units": {
  "one": "صنف",
  "two": "صنفين",
  "many": "أصناف"
 },
 "record": {
  "key": "items",
  "label": "الأصناف",
  "one": "صنف",
  "title": "name",
  "sub": "",
  "fields": [
   {
    "k": "name",
    "label": "اسم الصنف",
    "type": "text",
    "req": true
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
    "k": "size",
    "label": "المقاسات",
    "type": "text"
   },
   {
    "k": "barcode",
    "label": "الباركود",
    "type": "text"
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
    "name": "دمبل ٥ كيلو",
    "price": 450,
    "cost": 320,
    "qty": 12,
    "min": 4
   },
   {
    "name": "دمبل ١٠ كيلو",
    "price": 800,
    "cost": 600,
    "qty": 8,
    "min": 3
   },
   {
    "name": "كابل مقاومة",
    "price": 180,
    "cost": 95,
    "qty": 20,
    "min": 6
   },
   {
    "name": "سجادة يوجا",
    "price": 350,
    "cost": 220,
    "qty": 10,
    "min": 4
   },
   {
    "name": "حزام رفع أثقال",
    "price": 260,
    "cost": 150,
    "qty": 9,
    "min": 4
   },
   {
    "name": "قفاز تمرين",
    "price": 140,
    "cost": 75,
    "qty": 25,
    "min": 8
   },
   {
    "name": "شورت رياضي",
    "price": 220,
    "cost": 130,
    "qty": 18,
    "min": 6
   },
   {
    "name": "حبل نط",
    "price": 90,
    "cost": 45,
    "qty": 30,
    "min": 10
   },
   {
    "name": "زجاجة مياه رياضية",
    "price": 120,
    "cost": 60,
    "qty": 0,
    "min": 10
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 200,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 4,
    "amount": 100,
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
    "qty": 3,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 5,
    "qty": 2,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 6,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 7,
    "qty": 4,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "installments": [
    {
     "r": 0,
     "item": "مشاية كهربائية",
     "plan": "4 أقساط",
     "price": 3500,
     "everyMonths": 1,
     "inDays": 3,
     "visits": 1
    }
   ],
   "purchases": [
    {
     "supplier": "تجهيزات الجيم",
     "items": "3 مشايات + 2 أوربتراك",
     "total": 95000,
     "status": "وصل",
     "daysAgo": 6
    }
   ],
   "returns": [
    {
     "cname": "أ. طارق",
     "cphone": "01011229955",
     "item": "حذاء رياضي",
     "reason": "مقاس",
     "barcode": "2201",
     "status": "اتبدل",
     "price": 1400,
     "daysAgo": 1
    }
   ],
   "suppliers": [
    {
     "name": "تجهيزات الجيم",
     "phone": "01000337722",
     "terms": "30 يوم"
    }
   ],
   "stocktake": [
    {
     "name": "دمبل ٥ كجم",
     "size": "5",
     "sys": 10,
     "counted": 9,
     "daysAgo": 2
    }
   ]
  }
 },
 "mods": [
  {
   "k": "installments",
   "t": "recur",
   "label": "التقسيط",
   "one": "قسط",
   "home": true,
   "homeTitle": "أقساط مستحقة",
   "soonDays": 10,
   "hint": "أجهزة الجيم الكبيرة بتتباع بالتقسيط",
   "fields": [
    {
     "k": "item",
     "label": "الجهاز"
    },
    {
     "k": "plan",
     "label": "نظام السداد",
     "type": "select",
     "options": [
      "كاش",
      "قسطين",
      "4 أقساط"
     ]
    }
   ],
   "priceLabel": "قيمة القسط",
   "wa": "أهلاً {name}، قسط {item} مستحق {date} بمبلغ {price}. — {shop}"
  },
  {
   "k": "purchases",
   "t": "flow",
   "label": "توريد",
   "one": "توريد",
   "customer": false,
   "statuses": [
    {
     "k": "مطلوب",
     "label": "مطلوب",
     "tone": "new"
    },
    {
     "k": "وصل",
     "label": "وصل",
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
     "k": "supplier",
     "label": "المورد"
    },
    {
     "k": "items",
     "label": "الأصناف"
    },
    {
     "k": "total",
     "label": "الإجمالي",
     "type": "num"
    }
   ],
   "priceLabel": "قيمة التوريد"
  },
  {
   "k": "returns",
   "t": "flow",
   "label": "المرتجع",
   "one": "مرتجع",
   "home": true,
   "homeTitle": "مرتجعات مفتوحة",
   "statuses": [
    {
     "k": "مستلم",
     "label": "مستلم",
     "tone": "new"
    },
    {
     "k": "اتفحص",
     "label": "اتفحص",
     "tone": "active"
    },
    {
     "k": "اتبدل",
     "label": "اتبدل",
     "tone": "active"
    },
    {
     "k": "اترجّع فلوس",
     "label": "اترجّع فلوس",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "item",
     "label": "الصنف"
    },
    {
     "k": "reason",
     "label": "السبب",
     "type": "select",
     "options": [
      "مقاس",
      "عيب",
      "مش عاجبه"
     ]
    },
    {
     "k": "barcode",
     "label": "الباركود"
    }
   ],
   "priceLabel": "قيمة المرتجع"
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
  {
   "k": "stocktake",
   "t": "list",
   "label": "جرد",
   "one": "جرد",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "الصنف",
     "req": true
    },
    {
     "k": "size",
     "label": "المقاس"
    },
    {
     "k": "sys",
     "label": "في النظام",
     "type": "num"
    },
    {
     "k": "counted",
     "label": "المعدود",
     "type": "num"
    }
   ]
  }
 ],
 "tabs": [
  "installments",
  "returns"
 ],
 "pricing": {
  "variants": true,
  "barcode": true
 }
};
