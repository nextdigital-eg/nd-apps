window.DOMAIN = {
  hero: '../../assets/hero/clothes.jpg',
 "slug": "clothes",
 "name": "ملابس برو",
 demoName: 'ملابس الأزياء',
 "sub": "مخزون ومقاسات وبيع من الموبايل",
 "brand": "#be123c",
 "brandDark": "#9f1239",
 "brandSoft": "#ffe4e6",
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
    "name": "تيشيرت قطن أبيض",
    "img": "../../assets/food/clothes/tshirt.jpg",
    "price": 350,
    "cost": 220,
    "qty": 24,
    "min": 6
   },
   {
    "name": "قميص بولو",
    "img": "../../assets/food/clothes/polo.jpg",
    "price": 450,
    "cost": 300,
    "qty": 18,
    "min": 5
   },
   {
    "name": "بنطلون جينز",
    "img": "../../assets/food/clothes/jeans.jpg",
    "price": 650,
    "cost": 440,
    "qty": 14,
    "min": 4
   },
   {
    "name": "بنطلون قماش",
    "img": "../../assets/food/clothes/trousers.jpg",
    "price": 520,
    "cost": 340,
    "qty": 16,
    "min": 4
   },
   {
    "name": "فستان سواريه",
    "img": "../../assets/food/clothes/dress.jpg",
    "price": 950,
    "cost": 650,
    "qty": 8,
    "min": 3
   },
   {
    "name": "جاكيت جينز",
    "img": "../../assets/food/clothes/jacket.jpg",
    "price": 780,
    "cost": 520,
    "qty": 10,
    "min": 3
   },
   {
    "name": "بلوفر صوف",
    "img": "../../assets/food/clothes/sweater.jpg",
    "price": 420,
    "cost": 280,
    "qty": 12,
    "min": 4
   },
   {
    "name": "جيبة سواريه",
    "img": "../../assets/food/clothes/skirt-red.jpg",
    "price": 480,
    "cost": 310,
    "qty": 10,
    "min": 3
   },
   {
    "name": "جيبة كلاسيك",
    "img": "../../assets/food/clothes/skirt-black.jpg",
    "price": 390,
    "cost": 250,
    "qty": 14,
    "min": 4
   },
   {
    "name": "بيجامة قطن",
    "img": "../../assets/food/clothes/pajama.jpg",
    "price": 300,
    "cost": 190,
    "qty": 20,
    "min": 6
   },
   {
    "name": "حزام جلد",
    "img": "../../assets/food/clothes/belt.jpg",
    "price": 220,
    "cost": 140,
    "qty": 26,
    "min": 8
   },
   {
    "name": "كاب قطن",
    "img": "../../assets/food/clothes/cap.jpg",
    "price": 150,
    "cost": 90,
    "qty": 30,
    "min": 10
   }
  ],
  "payments": [
   {
    "r": 4,
    "amount": 200,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 6,
    "amount": 150,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 3,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 2,
    "qty": 2,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 1,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 4,
    "qty": 2,
    "pay": "credit",
    "daysAgo": 3
   },
   {
    "r": 3,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 2
   }
  ],
  "att": [],
  "mods": {
   "clients": [
    {
     "id": "cl1",
     "name": "أ. مروة",
     "phone": "01011223344",
     "since": "2024-03-12"
    },
    {
     "id": "cl2",
     "name": "أ. أحمد",
     "phone": "01099887766",
     "since": "2024-07-01"
    },
    {
     "id": "cl3",
     "name": "أ. مروة عبد العال",
     "phone": "01144556677",
     "since": "2025-01-19"
    },
    {
     "id": "cl4",
     "name": "أ. أحمد شوقي",
     "phone": "01277889900",
     "since": "2025-04-06"
    },
    {
     "id": "cl5",
     "name": "أ. نورا حجازي",
     "phone": "01066554433",
     "since": "2025-08-23"
    },
    {
     "id": "cl6",
     "name": "أ. كريم الديب",
     "phone": "01122334455",
     "since": "2025-11-11"
    }
   ],
   "returns": [
    {
     "cname": "أ. مروة",
     "clientId": "cl1",
     "cphone": "01011223344",
     "item": "تيشرت قطن",
     "size": "L",
     "reason": "مقاس غلط",
     "barcode": "CL-1102",
     "status": "اتبدل",
     "price": 250,
     "daysAgo": 1
    },
    {
     "cname": "أ. أحمد",
     "clientId": "cl2",
     "cphone": "01122334455",
     "item": "بنطلون جينز",
     "size": "32",
     "reason": "عيب صناعة",
     "barcode": "CL-2201",
     "status": "اتفحص",
     "price": 650,
     "daysAgo": 0
    }
   ],
   "stocktake": [
    {
     "name": "تيشرت قطن",
     "size": "M",
     "sys": 12,
     "counted": 10,
     "daysAgo": 3
    },
    {
     "name": "بنطلون جينز",
     "size": "32",
     "sys": 8,
     "counted": 8,
     "daysAgo": 3
    }
   ],
   "purchases": [
    {
     "supplier": "مصنع النصر",
     "items": "50 تيشرت + 30 بنطلون",
     "season": "صيف",
     "total": 24000,
     "status": "وصل",
     "daysAgo": 5
    }
   ],
   "suppliers": [
    {
     "name": "مصنع النصر",
     "phone": "01000224455",
     "terms": "30 يوم"
    },
    {
     "name": "توريد الشام",
     "phone": "01111335566",
     "terms": "كاش"
    }
   ],
   "offers": [
    {
     "name": "2 تيشرت بـ 400",
     "rule": "2 بـ 400",
     "until": "2026-12-31",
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
   {"k":"clientId","label":"العميل","type":"ref","mod":"clients"},
    {
     "k": "item",
     "label": "الصنف"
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
      "مقاس غلط",
      "عيب صناعة",
      "مش عاجبه",
      "لون مختلف"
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
   "k": "stocktake",
   "t": "list",
   "label": "جرد بالمقاس",
   "one": "جرد",
   "customer": false,
   "hint": "الرصيد بالمقاس مش بالقطعة",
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
  },
  {
   "k": "purchases",
   "t": "flow",
   "label": "توريد المواسم",
   "one": "توريد",
   "customer": false,
   "home": true,
   "homeTitle": "توريد مفتوح",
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
     "k": "season",
     "label": "الموسم",
     "type": "select",
     "options": [
      "صيف",
      "شتاء",
      "رمضان",
      "عيد"
     ]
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
   "k": "offers",
   "t": "list",
   "label": "العروض",
   "one": "عرض",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "العرض",
     "req": true
    },
    {
     "k": "rule",
     "label": "الشرط (مثال: 2 بـ 300)"
    },
    {
     "k": "until",
     "label": "لحد تاريخ",
     "type": "date"
    }
   ]
  }
,
  {
   "k": "clients",
   "t": "customer",
   "label": "العملاء",
   "one": "عميل",
   "title": "name",
   "customer": true,
   "home": true,
   "homeTitle": "العملاء",
   "hint": "عميل مسجل، وطلباته وسجله",
   "fields": [
    {
     "k": "name",
     "label": "الاسم",
     "type": "text",
     "req": true
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    },
    {
     "k": "since",
     "label": "عميل من",
     "type": "date"
    }
   ],
   "short": "العملاء"
  } ],
 "tabs": [
  "returns",
  "purchases"
 ],
 "pricing": {
  "variants": true,
  "barcode": true
 }
};
