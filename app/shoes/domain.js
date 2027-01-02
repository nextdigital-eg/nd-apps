window.DOMAIN = {
 "slug": "shoes",
 "name": "أحذية وحقائب برو",
 demoName: 'أحذية الخطوة',
 "sub": "أحذية وحقائب ومخزون وبيع من الموبايل",
 "brand": "#be185d",
 "brandDark": "#9d174d",
 "brandSoft": "#fce7f3",
 "units": {
  "one": "موديل",
  "two": "موديلين",
  "many": "موديلات"
 },
 "record": {
  "key": "items",
  "label": "الموديلات",
  "one": "موديل",
  "title": "name",
  "sub": "",
  "fields": [
   {
    "k": "name",
    "label": "اسم الموديل",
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
    "k": "sizes",
    "label": "المقاسات",
    "type": "text"
   },
   {
    "k": "colors",
    "label": "الألوان",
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
    "name": "حذاء رجالي كلاسيك",
    "img": "../../assets/food/shoes/leather_0.jpg",
    "price": 850,
    "cost": 500,
    "qty": 10,
    "min": 3
   },
   {
    "name": "حذاء رجالي بني",
    "img": "../../assets/food/shoes/leather_1.jpg",
    "price": 780,
    "cost": 450,
    "qty": 12,
    "min": 4
   },
   {
    "name": "حذاء رياضي",
    "img": "../../assets/food/shoes/sport_1.jpg",
    "price": 650,
    "cost": 360,
    "qty": 18,
    "min": 5
   },
   {
    "name": "حذاء نسائي مسطح",
    "img": "../../assets/food/shoes/slippers_0.jpg",
    "price": 420,
    "cost": 220,
    "qty": 16,
    "min": 5
   },
   {
    "name": "صندل جلد",
    "img": "../../assets/food/shoes/sandals_0.jpg",
    "price": 380,
    "cost": 200,
    "qty": 14,
    "min": 5
   },
   {
    "name": "شبشب",
    "img": "../../assets/food/shoes/sandals_1.jpg",
    "price": 150,
    "cost": 70,
    "qty": 26,
    "min": 8
   },
   {
    "name": "كعب نسائي",
    "img": "../../assets/food/shoes/heels_1.jpg",
    "price": 620,
    "cost": 340,
    "qty": 12,
    "min": 4
   },
   {
    "name": "صندل بكعب",
    "img": "../../assets/food/shoes/heels_0.jpg",
    "price": 480,
    "cost": 250,
    "qty": 12,
    "min": 4
   },
   {
    "name": "حذاء أطفال",
    "img": "../../assets/food/shoes/kids_1.jpg",
    "price": 280,
    "cost": 140,
    "qty": 20,
    "min": 6
   },
   {
    "name": "حذاء رسمي أسود",
    "img": "../../assets/food/shoes/ballet_1.jpg",
    "price": 700,
    "cost": 420,
    "qty": 10,
    "min": 3
   },
   {
    "name": "بوت",
    "img": "../../assets/food/shoes/safety_1.jpg",
    "price": 900,
    "cost": 540,
    "qty": 10,
    "min": 3
   },
   {
    "name": "حذاء باليه",
    "img": "../../assets/food/shoes/ballet_0.jpg",
    "price": 260,
    "cost": 120,
    "qty": 22,
    "min": 7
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
    "r": 5,
    "amount": 400,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 1,
    "qty": 2,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 0,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 2,
    "qty": 1,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 4,
    "qty": 4,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 6,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "returns": [
    {
     "cname": "أ. نورا",
     "cphone": "01011226655",
     "item": "سنيكرز أبيض",
     "size": "39",
     "reason": "مقاس ضيق",
     "barcode": "SH-3301",
     "status": "اتبدل",
     "price": 1200,
     "daysAgo": 1
    }
   ],
   "sizes": [
    {
     "name": "سنيكرز أبيض",
     "size": "42",
     "phone": "01099887766",
     "daysAgo": 0
    },
    {
     "name": "كوتشي رياضي",
     "size": "44",
     "phone": "01188776655",
     "daysAgo": 1
    }
   ],
   "purchases": [
    {
     "supplier": "توزيع الأحذية",
     "items": "40 زوج سنيكرز",
     "total": 28000,
     "status": "وصل",
     "daysAgo": 4
    }
   ],
   "suppliers": [
    {
     "name": "توزيع الأحذية",
     "phone": "01000335566",
     "terms": "30 يوم"
    }
   ],
   "stocktake": [
    {
     "name": "سنيكرز أبيض",
     "size": "40",
     "sys": 6,
     "counted": 5,
     "daysAgo": 2
    }
   ]
  }
 },
 "mods": [
  {
   "k": "returns",
   "t": "flow",
   "label": "المرتجع والاستبدال",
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
     "label": "الموديل"
    },
    {
     "k": "size",
     "label": "المقاس"
    },
    {
     "k": "reason",
     "label": "السبب",
     "type": "select",
     "options": [
      "مقاس ضيق",
      "مقاس واسع",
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
   "k": "sizes",
   "t": "list",
   "label": "المقاسات الناقصة",
   "one": "مقاس",
   "customer": false,
   "home": true,
   "homeTitle": "مقاسات مطلوبة",
   "hint": "العميل بيسأل على مقاس مش موجود — سجله",
   "fields": [
    {
     "k": "name",
     "label": "الموديل",
     "req": true
    },
    {
     "k": "size",
     "label": "المقاس"
    },
    {
     "k": "phone",
     "label": "موبايل العميل",
     "type": "tel"
    }
   ]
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
     "label": "الموديل",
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
  "returns",
  "sizes"
 ],
 "pricing": {
  "variants": true,
  "barcode": true
 }
};
