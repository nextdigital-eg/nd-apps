window.DOMAIN = {
  hero: '../../assets/hero/clothes.jpg',
  cats: [
    { k: 'men', label: 'ملابس رجالي', img: '../../assets/cat/clothes/men.jpg' },
    { k: 'women', label: 'ملابس حريمي', img: '../../assets/cat/clothes/women.jpg' },
    { k: 'kids', label: 'ملابس أطفال', img: '../../assets/cat/clothes/kids.jpg' },
    { k: 'bags', label: 'شنط وإكسسوارات', img: '../../assets/cat/clothes/bags.jpg' },
    { k: 'denim', label: 'جينز وبانطلون', img: '../../assets/cat/clothes/denim.jpg' }
  ],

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
    "name": "تيشيرت قطن رجالي",
    "price": 350,
    "cost": 220,
    "qty": 24,
    "min": 6
   },
   {
    "name": "قميص كلاسيك",
    "price": 550,
    "cost": 380,
    "qty": 12,
    "min": 4
   },
   {
    "name": "بنطلون جينز",
    "price": 750,
    "cost": 520,
    "qty": 9,
    "min": 4
   },
   {
    "name": "فستان صيفي",
    "price": 900,
    "cost": 610,
    "qty": 5,
    "min": 3
   },
   {
    "name": "بلوزة حريمي",
    "price": 420,
    "cost": 270,
    "qty": 16,
    "min": 5
   },
   {
    "name": "جاكيت شتوي",
    "price": 1200,
    "cost": 850,
    "qty": 3,
    "min": 2
   },
   {
    "name": "بيجامة قطن",
    "price": 480,
    "cost": 320,
    "qty": 11,
    "min": 4
   },
   {
    "name": "شال حريمي",
    "price": 220,
    "cost": 130,
    "qty": 0,
    "min": 6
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
   "returns": [
    {
     "cname": "أ. مروة",
     "cphone": "01011223344",
     "item": "تيشرت قطن",
     "size": "L",
     "reason": "مقاس غلط",
     "barcode": "1102",
     "status": "اتبدل",
     "price": 250,
     "daysAgo": 1
    },
    {
     "cname": "أ. أحمد",
     "cphone": "01122334455",
     "item": "بنطلون جينز",
     "size": "32",
     "reason": "عيب صناعة",
     "barcode": "2201",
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
     "name": "٢ تيشرت بـ ٤٠٠",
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
     "label": "الشرط (مثال: ٢ بـ ٣٠٠)"
    },
    {
     "k": "until",
     "label": "لحد تاريخ",
     "type": "date"
    }
   ]
  }
 ],
 "tabs": [
  "returns",
  "purchases"
 ],
 "pricing": {
  "variants": true,
  "barcode": true
 }
};

/* ---------- مميزات الملابس الخاصة ---------- */
window.DOMAIN.modules = (window.DOMAIN.modules || []).concat([
  {
    k: 'suppliers', t: 'list', label: 'الموردين', one: 'مورد', short: 'موردين',
    title: 'name',
    hint: 'مين بيورّد كل موديل وبكام — ورقمه للتوريد الجاي',
    seed: [
      { name: 'مصنع النصر للجينز', phone: '01000011111', kind: 'جينز وبانطلون', note: 'توريد كل أسبوعين' },
      { name: 'جملة العتبة', phone: '01100022222', kind: 'حريمي', note: 'أقل كمية ١٢ قطعة' },
      { name: 'تركي جملة', phone: '01200033333', kind: 'أطفال', note: 'الدفع نص مقدم' }
    ],
    fields: [
      { k: 'name', label: 'اسم المورد', type: 'text', req: true },
      { k: 'phone', label: 'الموبايل', type: 'tel' },
      { k: 'kind', label: 'بيورّد إيه', type: 'text' },
      { k: 'note', label: 'ملاحظات', type: 'note' }
    ]
  },
  {
    k: 'promos', t: 'list', label: 'العروض', one: 'عرض', short: 'عروض',
    title: 'name',
    hint: 'خصم على مجموعة أو موديل — من تاريخ لحد تاريخ',
    seed: [
      { name: 'خصم ٢٠٪ على الجينز', pct: 20, from: '2027-01-01', to: '2027-01-15', note: 'كل موديلات الجينز' },
      { name: 'اتنين بـ ٣٠٠ على التيشيرتات', pct: 0, from: '2027-01-03', to: '2027-01-20', note: 'مقاسات M و L' }
    ],
    fields: [
      { k: 'name', label: 'اسم العرض', type: 'text', req: true },
      { k: 'pct', label: 'نسبة الخصم %', type: 'num' },
      { k: 'from', label: 'من تاريخ', type: 'date' },
      { k: 'to', label: 'لحد تاريخ', type: 'date' },
      { k: 'note', label: 'تفاصيل', type: 'note' }
    ]
  }
]);
window.DOMAIN.tabs = (window.DOMAIN.tabs || []).concat(['suppliers', 'promos']);
