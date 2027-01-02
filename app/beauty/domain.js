window.DOMAIN = {
  hero: '../../assets/hero/beauty.jpg',
  cats: [
    { k: 'skincare', label: 'عناية بالبشرة', img: '../../assets/cat/beauty/skincare.jpg' },
    { k: 'makeup', label: 'مكياج', img: '../../assets/cat/beauty/makeup.jpg' },
    { k: 'nails', label: 'أظافر', img: '../../assets/cat/beauty/nails.jpg' },
    { k: 'lashes', label: 'رموش وحواجب', img: '../../assets/cat/beauty/lashes.jpg' },
    { k: 'waxing', label: 'إزالة شعر', img: '../../assets/cat/beauty/waxing.jpg' }
  ],

 /* كرت العناية: 6 أختام = جلسة عناية مجانية (QR) */
 "loyalty": { "enabled": true, "label": "كرت العناية", "kind": "stamps", "target": 6, "reward": "جلسة عناية مجانية" },
 "slug": "beauty",
 "name": "مركز تجميل برو",
 demoName: 'صالون لمسة جمال',
 "sub": "عميلات وزيارات وحساب شهري من الموبايل",
 "brand": "#db2777",
 "brandDark": "#9d174d",
 "brandSoft": "#fce7f3",
 "units": {
  "one": "عميلة",
  "two": "عميلتين",
  "many": "عميلات"
 },
 "record": {
  "key": "clients",
  "label": "العميلات",
  "one": "عميلة",
  "title": "name",
  "sub": "phone",
  "fields": [
   {
    "k": "name",
    "label": "اسم العميلة",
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
    "label": "الخدمة",
    "type": "text"
   },
   {
    "k": "fee",
    "label": "قيمة الحساب",
    "type": "num",
    "money": true
   },
   {
    "k": "skin",
    "label": "نوع البشرة",
    "type": "select",
    "options": [
     "عادية",
     "دهنية",
     "جافة",
     "حساسة"
    ]
   },
   {
    "k": "allergy",
    "label": "حساسية من",
    "type": "text"
   }
  ]
 },
 "attendance": {
  "enabled": true,
  "label": "زيارات النهاردة"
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
 "seed": {
  "records": [
   {
    "name": "سهام السيد",
    "phone": "01011223344",
    "service": "تنظيف بشرة",
    "fee": 400
   },
   {
    "name": "سعاد فهمي",
    "phone": "01277889900",
    "service": "ميكب أفراح",
    "fee": 1500
   },
   {
    "name": "نجوى عبد الرحمن",
    "phone": "01155667788",
    "service": "قص وتصفيف",
    "fee": 250
   },
   {
    "name": "عبد الرحمن رمضان",
    "phone": "01555443322",
    "service": "ليزر جلسة",
    "fee": 800
   },
   {
    "name": "فايزة هشام",
    "phone": "01099887766",
    "service": "مانيكير",
    "fee": 180
   },
   {
    "name": "آية كامل",
    "phone": "01233445566",
    "service": "صبغة",
    "fee": 600
   }
  ],
  "payments": [
   {
    "r": 1,
    "amount": 700,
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
  "att": [{"r": 0, "daysAgo": 0}, {"r": 1, "daysAgo": 0}, {"r": 2, "daysAgo": 0}],
  "mods": {
   "appts": [
    {
     "r": 0,
     "service": "تنظيف بشرة",
     "staff": "سارة",
     "price": 450,
     "duration": 60,
     "time": "12:00",
     "status": "مؤكد",
     "daysAgo": 0
    },
    {
     "r": 1,
     "service": "ليزر",
     "staff": "منى",
     "price": 700,
     "duration": 45,
     "time": "14:30",
     "status": "مؤكد",
     "daysAgo": 0
    },
    {
     "r": 2,
     "service": "مكياج",
     "staff": "سارة",
     "price": 900,
     "duration": 90,
     "time": "16:00",
     "status": "حضر",
     "daysAgo": 0
    }
   ],
   "visits": [
    {
     "r": 0,
     "service": "تنظيف بشرة",
     "staff": "سارة",
     "products": "ماسك هيدرات + سيروم",
     "note": "البشرة حساسة — بدون مقشر",
     "status": "بتتعمل",
     "price": 450,
     "daysAgo": 0
    },
    {
     "r": 2,
     "service": "مكياج",
     "staff": "سارة",
     "products": "أساس + فיק�س",
     "note": "",
     "status": "خلصت",
     "price": 900,
     "daysAgo": 0
    }
   ],
   "packages": [
    {
     "r": 1,
     "plan": "6 جلسات ليزر",
     "left": 2,
     "price": 3600,
     "everyMonths": 1,
     "inDays": 4,
     "visits": 4
    },
    {
     "r": 3,
     "plan": "4 تنظيف بشرة",
     "left": 0,
     "price": 1500,
     "everyMonths": 1,
     "inDays": -1,
     "visits": 4
    }
   ],
   "staff": [
    {
     "name": "مها عبد العزيز",
     "phone": "01011224466",
     "share": 30
    },
    {
     "name": "جنى عادل",
     "phone": "01122335577",
     "share": 25
    }
   ],
   "products": [
    {
     "name": "ماسك هيدرات",
     "brand": "لوريال",
     "qty": 4,
     "min": 3,
     "cost": 220,
     "price": 350
    },
    {
     "name": "سيروم فيتامين سي",
     "brand": "لوريال",
     "qty": 1,
     "min": 2,
     "cost": 380,
     "price": 550
    }
   ]
  }
 },
 "mods": [
  {
   "k": "appts",
   "t": "sched",
   "label": "المواعيد",
   "one": "ميعاد",
   "home": true,
   "homeTitle": "مواعيد النهاردة",
   "statuses": [
    {
     "k": "مؤكد",
     "label": "مؤكد",
     "tone": "new"
    },
    {
     "k": "حضر",
     "label": "حضر",
     "tone": "active"
    },
    {
     "k": "ملغي",
     "label": "ملغي",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "service",
     "label": "الخدمة",
     "type": "select",
     "options": [
      "تنظيف بشرة",
      "مكياج",
      "شعر",
      "أظافر",
      "ليزر"
     ]
    },
    {
     "k": "staff",
     "label": "الخبيرة"
    },
    {
     "k": "price",
     "label": "السعر",
     "type": "num"
    },
    {
     "k": "duration",
     "label": "المدة (دقيقة)",
     "type": "num"
    }
   ],
   "wa": "أهلاً {name}، ميعادك في {shop} {date} الساعة {time}. منتظرينك."
  },
  {
   "k": "visits",
   "t": "flow",
   "label": "تذاكر الخدمة",
   "one": "تذكرة",
   "home": true,
   "homeTitle": "خدمات النهاردة",
   "statuses": [
    {
     "k": "مستنية",
     "label": "مستنية",
     "tone": "new"
    },
    {
     "k": "بتتعمل",
     "label": "بتتعمل",
     "tone": "active"
    },
    {
     "k": "خلصت",
     "label": "خلصت",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "service",
     "label": "الخدمة"
    },
    {
     "k": "staff",
     "label": "الخبيرة"
    },
    {
     "k": "products",
     "label": "مستحضرات مستخدمة"
    },
    {
     "k": "note",
     "label": "ملاحظة للعميلة"
    }
   ],
   "priceLabel": "قيمة الخدمة"
  },
  {
   "k": "packages",
   "t": "recur",
   "label": "باقات الجلسات",
   "one": "باقة",
   "home": true,
   "homeTitle": "باقات قربت تخلص",
   "soonDays": 14,
   "hint": "6 جلسات ليزر/تنظيف",
   "fields": [
    {
     "k": "plan",
     "label": "الباقة",
     "type": "select",
     "options": [
      "6 جلسات ليزر",
      "4 تنظيف بشرة",
      "باقة عروس"
     ]
    },
    {
     "k": "left",
     "label": "الفاضل",
     "type": "num"
    }
   ],
   "priceLabel": "قيمة الباقة",
   "wa": "أهلاً {name}، باقتك في {shop} فاضل فيها {status} جلسة. نحدد ميعاد؟"
  },
  {
   "k": "staff",
   "t": "list",
   "label": "الخبيرات",
   "one": "خبيرة",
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
     "k": "share",
     "label": "العمولة %",
     "type": "num"
    }
   ]
  },
  {
   "k": "products",
   "t": "stock",
   "label": "مستحضرات",
   "one": "منتج",
   "unit": "علبة",
   "home": true,
   "homeTitle": "مستحضرات ناقصة",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "المنتج",
     "req": true
    },
    {
     "k": "brand",
     "label": "الماركة"
    }
   ]
  },
  {"seed": [
    {"name": "تنظيف بشرة", "price": 350},
    {"name": "مكياج مناسبات", "price": 600},
    {"name": "مانيكير وبديكير", "price": 250},
    {"name": "إزالة شعر بالشمع", "price": 300},
    {"name": "حمام كريم", "price": 400}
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
  "appts",
  "visits",
  "packages"
 ]
};

/* ---------- مميزات الصالون الخاصة ---------- */
window.DOMAIN.modules = (window.DOMAIN.modules || []).concat([
  {
    k: 'staff', t: 'list', label: 'الخبيرات والنسب', one: 'خبيرة', short: 'الخبيرات',
    title: 'name',
    hint: 'نسبة كل خبيرة من كل خدمة — بتتحسب في تقرير النسب',
    seed: [
      { name: 'هالة سمير', phone: '01011112222', role: 'شعر وصبغة', pct: 40 },
      { name: 'منى عبد الرحمن', phone: '01122223333', role: 'بشرة ومكياج', pct: 35 },
      { name: 'سارة فؤاد', phone: '01233334444', role: 'أظافر ورموش', pct: 30 }
    ],
    fields: [
      { k: 'name', label: 'اسم الخبيرة', type: 'text', req: true },
      { k: 'phone', label: 'الموبايل', type: 'tel' },
      { k: 'role', label: 'التخصص', type: 'text' },
      { k: 'pct', label: 'النسبة من الخدمة %', type: 'num' }
    ]
  },
  {
    k: 'gallery', t: 'list', label: 'قبل وبعد', one: 'صورة', short: 'قبل/بعد',
    title: 'title',
    hint: 'صورة لكل حالة — «قبل» أو «بعد» — وبتتفتح من كارت العميلة',
    seed: [
      { title: 'منى عبد الرحمن · صبغة · بعد', customer: 'منى عبد الرحمن', kind: 'بعد', service: 'صبغة', date: '2026-12-28', note: 'لون أشقر عسلي' },
      { title: 'هبة عبد العزيز · تنظيف بشرة · قبل', customer: 'هبة عبد العزيز', kind: 'قبل', service: 'تنظيف بشرة', date: '2026-12-30', note: 'مسام واسعة في الأنف' }
    ],
    fields: [
      { k: 'title', label: 'العنوان', type: 'text', req: true },
      { k: 'customer', label: 'العميلة', type: 'text' },
      { k: 'service', label: 'الخدمة', type: 'text' },
      { k: 'kind', label: 'قبل ولا بعد', type: 'text' },
      { k: 'date', label: 'التاريخ', type: 'date' },
      { k: 'note', label: 'ملاحظة', type: 'note' }
    ]
  }
]);
window.DOMAIN.tabs = (window.DOMAIN.tabs || []).concat(['staff', 'gallery']);
