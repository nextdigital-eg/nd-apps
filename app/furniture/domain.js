window.DOMAIN = {
  hero: '../../assets/hero/furniture.jpg',
  cats: [
    { k: 'bedroom', label: 'غرف نوم', img: '../../assets/cat/furniture/bedroom.jpg' },
    { k: 'living', label: 'أنتريه', img: '../../assets/cat/furniture/living.jpg' },
    { k: 'dining', label: 'سفرة', img: '../../assets/cat/furniture/dining.jpg' },
    { k: 'office', label: 'مكاتب', img: '../../assets/cat/furniture/office.jpg' }
  ],

 "slug": "furniture",
 "name": "أثاث برو",
 demoName: 'أثاث بيتك',
 "sub": "أثاث ومخزون وتحصيل من الموبايل",
 "brand": "#a16207",
 "brandDark": "#854d0e",
 "brandSoft": "#fef9c3",
 "units": {
  "one": "قطعة",
  "two": "قطعتين",
  "many": "قطع"
 },
 "record": {
  "key": "items",
  "label": "القطع",
  "one": "قطعة",
  "title": "name",
  "sub": "",
  "fields": [
   {
    "k": "name",
    "label": "اسم القطعة",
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
    "k": "material",
    "label": "الخامة",
    "type": "text"
   },
   {
    "k": "size",
    "label": "المقاس",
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
   { "img": "../../assets/cat/furniture/items/sofa_3seat.jpg",
    "name": "كنبة ٣ مقعد",
    "price": 8500,
    "cost": 6200,
    "qty": 4,
    "min": 2
   },
   { "img": "../../assets/cat/furniture/items/wood_bed.jpg",
    "name": "سرير خشب ١٨٠",
    "price": 7000,
    "cost": 5100,
    "qty": 3,
    "min": 2
   },
   { "img": "../../assets/cat/furniture/items/wardrobe.jpg",
    "name": "دولاب ٣ ضلفة",
    "price": 9500,
    "cost": 7000,
    "qty": 2,
    "min": 2
   },
   { "img": "../../assets/cat/furniture/items/dining_table.jpg",
    "name": "ترابيزة سفرة",
    "price": 6000,
    "cost": 4300,
    "qty": 5,
    "min": 2
   },
   { "img": "../../assets/cat/furniture/items/office_chair.jpg",
    "name": "كرسي مكتب",
    "price": 2200,
    "cost": 1500,
    "qty": 8,
    "min": 3
   },
   { "img": "../../assets/cat/furniture/items/mattress.jpg",
    "name": "مرتبة ١٦٠",
    "price": 4500,
    "cost": 3200,
    "qty": 6,
    "min": 3
   },
   { "img": "../../assets/cat/furniture/items/coffee_table.jpg",
    "name": "ترابيزة وسط",
    "price": 1800,
    "cost": 1200,
    "qty": 0,
    "min": 4
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 2000,
    "daysAgo": 3,
    "note": "مقدم"
   },
   {
    "r": 3,
    "amount": 1500,
    "daysAgo": 1,
    "note": "دفعة على الحساب"
   }
  ],
  "sales": [
   {
    "r": 4,
    "qty": 2,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 1,
    "qty": 1,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 0,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 5,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "orders": [
    {
     "cname": "أ. إيمان",
     "cphone": "01011223377",
     "item": "غرفة نوم كاملة",
     "size": "2×2.2",
     "material": "كونتر ميلامين",
     "due": "2027-01-10",
     "status": "في الورشة",
     "price": 28000,
     "daysAgo": 5
    },
    {
     "cname": "م. شريف",
     "cphone": "01122334488",
     "item": "مطبخ ألمنيوم",
     "size": "3 متر",
     "material": "ألمنيوم",
     "due": "2027-01-20",
     "status": "معاينة",
     "price": 45000,
     "daysAgo": 1
    }
   ],
   "install": [
    {
     "items": "غرفة نوم — دولاب",
     "address": "سموحة — فيلا 9",
     "team": "فريق أ",
     "time": "12:00",
     "status": "مؤكد",
     "daysAgo": 0
    }
   ],
   "installments": [
    {
     "r": 0,
     "item": "غرفة نوم كاملة",
     "plan": "4 أقساط",
     "price": 7000,
     "everyMonths": 1,
     "inDays": 4,
     "visits": 1
    }
   ],
   "raw": [
    {
     "name": "لوح ميلامين",
     "supplier": "خشب النيل",
     "qty": 8,
     "min": 10,
     "cost": 950,
     "price": 0
    },
    {
     "name": "مفصلات",
     "supplier": "خشب النيل",
     "qty": 200,
     "min": 100,
     "cost": 8,
     "price": 0
    }
   ],
   "suppliers": [
    {
     "name": "خشب النيل",
     "phone": "01000335599",
     "terms": "30 يوم"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "orders",
   "t": "flow",
   "label": "أوامر التفصيل",
   "one": "أمر",
   "home": true,
   "homeTitle": "أوامر تفصيل",
   "cust": true,
   "hint": "مقاس ← تفصيل ← توصيل وتركيب",
   "statuses": [
    {
     "k": "معاينة",
     "label": "معاينة",
     "tone": "new"
    },
    {
     "k": "اتعتمد",
     "label": "اتعتمد",
     "tone": "active"
    },
    {
     "k": "في الورشة",
     "label": "في الورشة",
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
     "label": "القطعة"
    },
    {
     "k": "size",
     "label": "المقاس"
    },
    {
     "k": "material",
     "label": "الخامة"
    },
    {
     "k": "due",
     "label": "التسليم",
     "type": "date"
    }
   ],
   "priceLabel": "قيمة الأمر",
   "approval": true,
   "lines": {
    "parts": "raw"
   },
   "wa": "أهلاً {name}، أمر تفصيل {item} عند {shop}: «{status}». التسليم {date}."
  },
  {
   "k": "install",
   "t": "sched",
   "label": "توصيل وتركيب",
   "one": "تركيب",
   "home": true,
   "homeTitle": "تركيبات النهاردة",
   "fields": [
    {
     "k": "items",
     "label": "القطعة"
    },
    {
     "k": "address",
     "label": "العنوان"
    },
    {
     "k": "team",
     "label": "الفريق"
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
     "k": "item",
     "label": "القطعة"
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
   "k": "raw",
   "t": "stock",
   "label": "خامات الورشة",
   "one": "خامة",
   "unit": "لوح",
   "home": true,
   "homeTitle": "خامات ناقصة",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "الخامة",
     "req": true
    },
    {
     "k": "supplier",
     "label": "المورد"
    }
   ]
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
  }
 ],
 "tabs": [
  "orders",
  "install",
  "installments"
 ]
};
