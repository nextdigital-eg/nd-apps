window.DOMAIN = {
  hero: '../../assets/hero/fabrics.jpg',
  cats: [
    { k: 'cotton', label: 'أقمشة قطن', img: '../../assets/cat/fabrics/cotton.jpg' },
    { k: 'silk', label: 'حرير', img: '../../assets/cat/fabrics/silk.jpg' },
    { k: 'curtains', label: 'ستائر', img: '../../assets/cat/fabrics/curtains.jpg' },
    { k: 'suits', label: 'أقمشة رجالي', img: '../../assets/cat/fabrics/suits.jpg' },
    { k: 'summer', label: 'أقمشة صيفي', img: '../../assets/cat/fabrics/summer.jpg' }
  ],

 "slug": "fabrics",
 "name": "أقمشة برو",
 demoName: 'أقمشة الحرير',
 "sub": "أقمشة بالمتر ومخزون وبيع من الموبايل",
 "brand": "#3b0764",
 "brandDark": "#2e0a4f",
 "brandSoft": "#f3e8ff",
 "units": {
  "one": "قطعة",
  "two": "قطعتين",
  "many": "قطع"
 },
 "record": {
  "key": "items",
  "label": "الأقمشة",
  "one": "قطعة",
  "title": "name",
  "sub": "",
  "fields": [
   {
    "k": "name",
    "label": "اسم القماش",
    "type": "text",
    "req": true
   },
   {
    "k": "price",
    "label": "سعر المتر",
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
    "label": "الأمتار المتاحة",
    "type": "num"
   },
   {
    "k": "min",
    "label": "الحد الأدنى",
    "type": "num"
   },
   {
    "k": "color",
    "label": "الألوان",
    "type": "text"
   },
   {
    "k": "width",
    "label": "العرض (سم)",
    "type": "num"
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
    "name": "قطن مصري",
    "price": 120,
    "cost": 85,
    "qty": 60,
    "min": 20
   },
   {
    "name": "كتان طبيعي",
    "price": 210,
    "cost": 150,
    "qty": 35,
    "min": 12
   },
   {
    "name": "شيفون",
    "price": 85,
    "cost": 55,
    "qty": 50,
    "min": 15
   },
   {
    "name": "ساتان",
    "price": 160,
    "cost": 110,
    "qty": 28,
    "min": 10
   },
   {
    "name": "جينز",
    "price": 190,
    "cost": 135,
    "qty": 40,
    "min": 12
   },
   {
    "name": "كريب",
    "price": 110,
    "cost": 72,
    "qty": 45,
    "min": 15
   },
   {
    "name": "تول مطرز",
    "price": 320,
    "cost": 240,
    "qty": 12,
    "min": 6
   },
   {
    "name": "قطيفة",
    "price": 250,
    "cost": 180,
    "qty": 8,
    "min": 5
   },
   {
    "name": "بطانة",
    "price": 45,
    "cost": 28,
    "qty": 0,
    "min": 20
   }
  ],
  "payments": [
   {
    "r": 1,
    "amount": 300,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 4,
    "amount": 200,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 6,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 2,
    "qty": 4,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 3,
    "qty": 2,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 5,
    "qty": 5,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 4,
    "qty": 3,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "orders": [
    {
     "cname": "أ. هدى",
     "cphone": "01011221122",
     "item": "كتان بيج",
     "meters": 4,
     "tailor": "خياط الحاج",
     "fit": "فستان",
     "due": "2026-12-30",
     "status": "عند الخياط",
     "price": 720,
     "daysAgo": 2
    },
    {
     "cname": "أ. سماح",
     "cphone": "01122332233",
     "item": "شيفون أسود",
     "meters": 6,
     "tailor": "خياطة أمل",
     "fit": "طقم",
     "due": "2026-12-28",
     "status": "اتقص",
     "price": 540,
     "daysAgo": 1
    }
   ],
   "cuts": [
    {
     "name": "كتان بيج",
     "reason": "قصاصات",
     "qty": 2,
     "cost": 120,
     "daysAgo": 3
    }
   ],
   "purchases": [
    {
     "supplier": "توب الشام",
     "items": "5 أتواب كتان + 3 شيفون",
     "total": 14000,
     "status": "وصل",
     "daysAgo": 6
    }
   ],
   "suppliers": [
    {
     "name": "توب الشام",
     "phone": "01000334477",
     "terms": "30 يوم"
    },
    {
     "name": "مصنع الدلتا",
     "phone": "01111445588",
     "terms": "كاش"
    }
   ],
   "samples": [
    {
     "name": "كتان بيج",
     "color": "بيج",
     "note": "العينة الأكثر طلبًا"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "orders",
   "t": "flow",
   "label": "طلبات التفصيل",
   "one": "طلب",
   "home": true,
   "homeTitle": "طلبات تفصيل",
   "cust": true,
   "hint": "العميل بياخد أمتار — والتفصيل لوحده",
   "statuses": [
    {
     "k": "جديد",
     "label": "جديد",
     "tone": "new"
    },
    {
     "k": "اتقص",
     "label": "اتقص",
     "tone": "active"
    },
    {
     "k": "عند الخياط",
     "label": "عند الخياط",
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
     "k": "item",
     "label": "القماش"
    },
    {
     "k": "meters",
     "label": "عدد الأمتار",
     "type": "num"
    },
    {
     "k": "tailor",
     "label": "الخياط"
    },
    {
     "k": "fit",
     "label": "التفصيل"
    },
    {
     "k": "due",
     "label": "التسليم",
     "type": "date"
    }
   ],
   "priceLabel": "قيمة الطلب",
   "approval": true
  },
  {
   "k": "cuts",
   "t": "list",
   "label": "القصاصات والتالف",
   "one": "حركة",
   "customer": false,
   "hint": "القصاصات آخر التوب بتتباع مخفضة — سجّلها",
   "fields": [
    {
     "k": "name",
     "label": "الصنف",
     "req": true
    },
    {
     "k": "reason",
     "label": "السبب",
     "type": "select",
     "options": [
      "تلف",
      "كسر",
      "مرتجع",
      "عيب صناعة"
     ]
    },
    {
     "k": "qty",
     "label": "الكمية",
     "type": "num"
    },
    {
     "k": "cost",
     "label": "التكلفة",
     "type": "num"
    }
   ]
  },
  {
   "k": "purchases",
   "t": "flow",
   "label": "توريد الأتواب",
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
   "k": "samples",
   "t": "list",
   "label": "العينات",
   "one": "عينة",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "العينة",
     "req": true
    },
    {
     "k": "color",
     "label": "اللون"
    },
    {
     "k": "note",
     "label": "ملاحظة"
    }
   ]
  }
 ],
 "tabs": [
  "orders"
 ],
 "pricing": {
  "variants": true,
  "barcode": true,
  "units": [
   "متر",
   "نصف متر"
  ]
 }
};
