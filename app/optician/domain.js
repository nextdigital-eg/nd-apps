window.DOMAIN = {
  hero: '../../assets/hero/optician.jpg',
  cats: [
    { k: 'medical', label: 'نظارات طبية', img: '../../assets/cat/optician/medical.jpg' },
    { k: 'sun', label: 'نظارات شمسية', img: '../../assets/cat/optician/sun.jpg' },
    { k: 'lenses', label: 'عدسات لاصقة', img: '../../assets/cat/optician/lenses.jpg' },
    { k: 'exam', label: 'فحص نظر', img: '../../assets/cat/optician/exam.jpg' },
    { k: 'frames', label: 'إطارات', img: '../../assets/cat/optician/frames.jpg' }
  ],

 "slug": "optician",
 "name": "نظارات برو",
 demoName: 'نظارات الرؤية',
 "sub": "نظارات وعدسات ومخزون من الموبايل",
 "brand": "#4338ca",
 "brandDark": "#3730a3",
 "brandSoft": "#e0e7ff",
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
    "k": "sph",
    "label": "قوة العدسة",
    "type": "text"
   },
   {
    "k": "cyl",
    "label": "الاستجماتيزم",
    "type": "text"
   },
   {
    "k": "axis",
    "label": "المحور",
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
    "name": "نظارة طبية رجالي",
    "price": 850,
    "cost": 560,
    "qty": 12,
    "min": 4
   },
   {
    "name": "نظارة طبية حريمي",
    "price": 900,
    "cost": 600,
    "qty": 10,
    "min": 4
   },
   {
    "name": "نظارة شمس رجالي",
    "price": 650,
    "cost": 420,
    "qty": 8,
    "min": 3
   },
   {
    "name": "نظارة شمس حريمي",
    "price": 700,
    "cost": 450,
    "qty": 6,
    "min": 3
   },
   {
    "name": "عدسات لاصقة شهرية",
    "price": 350,
    "cost": 220,
    "qty": 20,
    "min": 6
   },
   {
    "name": "عدسات ملونة",
    "price": 450,
    "cost": 300,
    "qty": 9,
    "min": 4
   },
   {
    "name": "جراب نظارة",
    "price": 60,
    "cost": 25,
    "qty": 30,
    "min": 10
   },
   {
    "name": "عدسة بلوريك",
    "price": 250,
    "cost": 160,
    "qty": 0,
    "min": 6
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
    "amount": 400,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 2,
    "amount": 250,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 4,
    "qty": 2,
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
    "r": 1,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 6,
    "qty": 3,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "exams": [
    {
     "r": 0,
     "name": "كشف — أ. منى",
     "sph": "-2.00 / -2.25",
     "cyl": "-0.75",
     "axis": "90",
     "add": "—",
     "daysAgo": 1
    },
    {
     "r": 1,
     "name": "كشف — أ. حسن",
     "sph": "+1.50",
     "cyl": "—",
     "axis": "—",
     "add": "+2.00",
     "daysAgo": 2
    }
   ],
   "lens": [
    {
     "name": "-٢.٠٠",
     "kind": "بلو لايت",
     "qty": 2,
     "min": 4,
     "cost": 180,
     "price": 350
    },
    {
     "name": "-٢.٢٥",
     "kind": "بلو لايت",
     "qty": 3,
     "min": 3,
     "cost": 180,
     "price": 350
    },
    {
     "name": "+١.٥٠",
     "kind": "متعددة البؤر",
     "qty": 1,
     "min": 2,
     "cost": 420,
     "price": 750
    }
   ],
   "lab": [
    {
     "r": 0,
     "frame": "فريم تيتانيوم",
     "lens": "بلو لايت -2.00",
     "rx": "قصر نظر ٢٫٠٠ / استجماتيزم ٠٫٧٥",
     "lab": "معمل النور",
     "status": "في المعمل",
     "price": 1800,
     "daysAgo": 2
    }
   ],
   "appts": [
    {
     "r": 2,
     "doctor": "د. سامي",
     "reason": "كشف نظر",
     "time": "17:00",
     "status": "مؤكد",
     "daysAgo": 0
    }
   ],
   "suppliers": [
    {
     "name": "معمل النور",
     "phone": "01000335511",
     "terms": "أسبوع"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "exams",
   "t": "list",
   "label": "كشف المقاسات",
   "one": "كشف",
   "home": true,
   "homeTitle": "كشوف النهاردة",
   "hint": "مقاس كل عين — ووصفة النظارة",
   "fields": [
    {
     "k": "name",
     "label": "العميل/الكشف",
     "req": true
    },
    {
     "k": "sph",
     "label": "قوة العدسة"
    },
    {
     "k": "cyl",
     "label": "الاستجماتيزم"
    },
    {
     "k": "axis",
     "label": "المحور"
    },
    {
     "k": "add",
     "label": "إضافة القراءة"
    }
   ]
  },
  {
   "k": "lens",
   "t": "stock",
   "label": "مخزون العدسات بالدرجة",
   "one": "درجة",
   "unit": "عدسة",
   "home": true,
   "homeTitle": "درجات ناقصة",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "الدرجة",
     "req": true
    },
    {
     "k": "kind",
     "label": "النوع",
     "type": "select",
     "options": [
      "عادية",
      "بلو لايت",
      "فوتوكروميك",
      "متعددة البؤر"
     ]
    }
   ]
  },
  {
   "k": "lab",
   "t": "flow",
   "label": "طلبات المعمل",
   "one": "طلب",
   "home": true,
   "homeTitle": "طلبات عند المعمل",
   "statuses": [
    {
     "k": "اتطلب",
     "label": "اتطلب",
     "tone": "new"
    },
    {
     "k": "في المعمل",
     "label": "في المعمل",
     "tone": "active"
    },
    {
     "k": "وصل",
     "label": "وصل",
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
     "k": "frame",
     "label": "النظارة/الفريم"
    },
    {
     "k": "lens",
     "label": "العدسة"
    },
    {
     "k": "rx",
     "label": "المقاس"
    },
    {
     "k": "lab",
     "label": "المعمل"
    }
   ],
   "priceLabel": "قيمة الطلب",
   "wa": "أهلاً {name}، نظارتك في {shop}: «{status}». جاهزة للاستلام."
  },
  {
   "k": "appts",
   "t": "sched",
   "label": "مواعيد الكشف",
   "one": "ميعاد",
   "fields": [
    {
     "k": "doctor",
     "label": "الدكتور"
    },
    {
     "k": "reason",
     "label": "السبب"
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
  "exams",
  "lens",
  "lab"
 ]
};
