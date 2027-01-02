window.DOMAIN = {
  hero: '../../assets/hero/medical.jpg',
  cats: [
    { k: 'checkup', label: 'كشف', img: '../../assets/cat/medical/checkup.jpg' },
    { k: 'vitals', label: 'قياسات', img: '../../assets/cat/medical/vitals.jpg' },
    { k: 'injection', label: 'حقن', img: '../../assets/cat/medical/injection.jpg' },
    { k: 'files', label: 'ملفات', img: '../../assets/cat/medical/files.jpg' },
    { k: 'followup', label: 'متابعة', img: '../../assets/cat/medical/followup.jpg' }
  ],

 "slug": "medical",
 "name": "مستلزمات طبية برو",
 demoName: 'مركز الطب الشامل',
 "sub": "مستلزمات طبية ومخزون وبيع من الموبايل",
 "brand": "#0369a1",
 "brandDark": "#075985",
 "brandSoft": "#e0f2fe",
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
    "k": "exp",
    "label": "تاريخ الانتهاء",
    "type": "date"
   },
   {
    "k": "unit",
    "label": "الوحدة",
    "type": "select",
    "options": [
     "علبة",
     "كرتونة",
     "قطعة",
     "لتر"
    ]
   },
   {
    "k": "batch",
    "label": "رقم التشغيلة",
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
  "min": "min",
  "exp": "exp"
 },
 "seed": {
  "records": [
   { "img": "../../assets/cat/medical/md_bp.jpg",
    "name": "جهاز ضغط رقمي",
     "unit": "علبة",
    "price": 1400,
    "cost": 1050,
    "qty": 6,
    "min": 3,
    "inDays": 900
   },
   { "img": "../../assets/cat/medical/md_glucose.jpg",
    "name": "جهاز سكر",
     "unit": "شريط",
    "price": 650,
    "cost": 480,
    "qty": 8,
    "min": 3,
    "inDays": 700
   },
   { "img": "../../assets/cat/medical/md_thermo.jpg",
    "name": "ترمومتر رقمي",
     "unit": "جهاز",
    "price": 220,
    "cost": 130,
    "qty": 20,
    "min": 6,
    "inDays": 900
   },
   { "img": "../../assets/cat/medical/md_mask.jpg",
    "name": "كمامة طبية ٥٠",
     "unit": "كرتونة",
    "price": 120,
    "cost": 70,
    "qty": 40,
    "min": 12,
    "inDays": 500
   },
   { "img": "../../assets/cat/medical/md_gloves.jpg",
    "name": "قفازات لاتكس ١٠٠",
     "unit": "علبة",
    "price": 180,
    "cost": 110,
    "qty": 25,
    "min": 8,
    "inDays": 600
   },
   { "img": "../../assets/cat/medical/md_gauze.jpg",
    "name": "شاش طبي",
     "unit": "شريط",
    "price": 45,
    "cost": 22,
    "qty": 60,
    "min": 20,
    "inDays": 400
   },
   { "img": "../../assets/cat/medical/md_wheelchair.jpg",
    "name": "كرسي متحرك",
     "unit": "جهاز",
    "price": 4500,
    "cost": 3400,
    "qty": 2,
    "min": 2,
    "inDays": 1000
   },
   { "img": "../../assets/cat/medical/md_crutch.jpg",
    "name": "عكاز طبي",
     "unit": "كرتونة",
    "price": 750,
    "cost": 520,
    "qty": 5,
    "min": 3,
    "inDays": 1000
   },
   { "img": "../../assets/cat/medical/md_ors.jpg",
    "name": "محلول معالجة جفاف",
     "unit": "علبة",
    "price": 35,
    "cost": 18,
    "qty": 50,
    "min": 15,
    "inDays": 300
   }
  ],
  "payments": [
   {
    "r": 2,
    "amount": 300,
    "daysAgo": 95,
    "note": "زيارة قديمة"
   },
   {
    "r": 3,
    "amount": 450,
    "daysAgo": 130,
    "note": "زيارة قديمة"
   },
   {
    "r": 4,
    "amount": 250,
    "daysAgo": 75,
    "note": "زيارة قديمة"
   },
   {
    "r": 0,
    "amount": 500,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 6,
    "amount": 1000,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 2,
    "qty": 3,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 3,
    "qty": 5,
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
    "r": 4,
    "qty": 4,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 5,
    "qty": 10,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "batches": [
    {
     "name": "سرنجات 5 مل",
     "batch": "S-2201",
     "exp": "2028-01-01",
     "supplier": "المستلزمات الطبية",
     "qty": 40,
     "min": 20,
     "cost": 1.5,
     "price": 3
    },
    {
     "name": "شاش طبي",
     "batch": "G-1188",
     "exp": "2027-06-01",
     "supplier": "المستلزمات الطبية",
     "qty": 10,
     "min": 15,
     "cost": 12,
     "price": 20
    },
    {
     "name": "كحول ٧٠٪",
     "batch": "A-77",
     "exp": "2026-12-31",
     "supplier": "شركة المعقمات",
     "qty": 6,
     "min": 4,
     "cost": 45,
     "price": 75
    }
   ],
   "orders": [
    {
     "cname": "عيادة د. هالة",
     "cphone": "01011228800",
     "items": "20 علبة سرنجات + 10 شاش",
     "clinic": "عيادة د. هالة",
     "address": "سموحة",
     "discount": 10,
     "status": "في الطريق",
     "price": 320,
     "daysAgo": 0
    },
    {
     "cname": "معمل النور",
     "cphone": "01122339911",
     "items": "5 لتر كحول + 20 علبة أنابيب",
     "clinic": "معمل النور",
     "address": "سيدي بشر",
     "discount": 15,
     "status": "جديد",
     "price": 780,
     "daysAgo": 0
    }
   ],
   "purchases": [
    {
     "supplier": "المستلزمات الطبية",
     "items": "100 علبة سرنجات + 50 شاش",
     "total": 12000,
     "status": "وصل",
     "daysAgo": 4
    }
   ],
   "waste": [
    {
     "name": "كحول ٧٠٪",
     "reason": "انتهاء صلاحية",
     "qty": 2,
     "cost": 90,
     "daysAgo": 2
    }
   ],
   "suppliers": [
    {
     "name": "المستلزمات الطبية",
     "phone": "01000113300",
     "terms": "30 يوم"
    },
    {
     "name": "شركة المعقمات",
     "phone": "01122441122",
     "terms": "كاش"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "batches",
   "t": "stock",
   "label": "الصلاحية والتشغيلات",
   "one": "تشغيلة",
   "unit": "علبة",
   "home": true,
   "homeTitle": "قرب ينتهي",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "الصنف",
     "req": true
    },
    {
     "k": "batch",
     "label": "التشغيلة"
    },
    {
     "k": "exp",
     "label": "تاريخ الانتهاء",
     "type": "date"
    },
    {
     "k": "supplier",
     "label": "المورد"
    }
   ]
  },
  {
   "k": "orders",
   "t": "flow",
   "label": "طلبات العيادات",
   "one": "طلب",
   "home": true,
   "homeTitle": "طلبات مفتوحة",
   "cust": true,
   "hint": "جملة للعيادات والمعامل",
   "statuses": [
    {
     "k": "جديد",
     "label": "جديد",
     "tone": "new"
    },
    {
     "k": "اتجهز",
     "label": "اتجهز",
     "tone": "active"
    },
    {
     "k": "في الطريق",
     "label": "في الطريق",
     "tone": "active"
    },
    {
     "k": "اتسلّم",
     "label": "اتسلّم",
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
     "k": "items",
     "label": "الأصناف"
    },
    {
     "k": "clinic",
     "label": "العيادة/المعمل"
    },
    {
     "k": "address",
     "label": "العنوان"
    },
    {
     "k": "discount",
     "label": "خصم الجملة %",
     "type": "num"
    }
   ],
   "priceLabel": "قيمة الطلب",
   "approval": true,
   "wa": "أهلاً {name}، طلبك من {shop}: {price}. الحالة «{status}»."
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
   "k": "waste",
   "t": "list",
   "label": "تالف ومنتهي",
   "one": "حركة",
   "customer": false,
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
      "انتهاء صلاحية",
      "تلف",
      "كسر",
      "مرتجع"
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
  "batches",
  "orders"
 ],
 "pricing": {
  "wholesale": true
 }
};
