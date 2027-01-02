window.DOMAIN = {
  hero: '../../assets/hero/officefurniture.jpg',
  cats: [
    { k: 'desks', label: 'مكاتب', img: '../../assets/cat/officefurniture/desks.jpg' },
    { k: 'chairs', label: 'كراسي', img: '../../assets/cat/officefurniture/chairs.jpg' },
    { k: 'meeting', label: 'اجتماعات', img: '../../assets/cat/officefurniture/meeting.jpg' },
    { k: 'storage', label: 'دواليب وأرشيف', img: '../../assets/cat/officefurniture/storage.jpg' },
    { k: 'showroom', label: 'المعرض', img: '../../assets/cat/officefurniture/showroom.jpg' },
  ],
 "slug": "officefurniture",
 "name": "أثاث مكتبي برو",
 demoName: 'أثاث المكاتب',
 "sub": "أثاث مكتبي ومخزون وتحصيل من الموبايل",
 "brand": "#44403c",
 "brandDark": "#292524",
 "brandSoft": "#e7e5e4",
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
    "k": "client",
    "label": "الشركة/المشروع",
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
   { "img": "../../assets/cat/furniture/items/of_desk.jpg",
    "name": "مكتب موظف",
    "price": 3500,
    "cost": 2500,
    "qty": 8,
    "min": 3
   },
   { "img": "../../assets/cat/furniture/items/of_chair.jpg",
    "name": "كرسي مكتب شبك",
    "price": 2200,
    "cost": 1500,
    "qty": 12,
    "min": 4
   },
   { "img": "../../assets/cat/furniture/items/of_pedestal.jpg",
    "name": "درج ملفات",
    "price": 2800,
    "cost": 2000,
    "qty": 5,
    "min": 2
   },
   { "img": "../../assets/cat/furniture/items/of_meetingtable.jpg",
    "name": "ترابيزة اجتماعات",
    "price": 6500,
    "cost": 4800,
    "qty": 2,
    "min": 2
   },
   { "img": "../../assets/cat/furniture/items/of_shelves.jpg",
    "name": "رفوف حائط",
    "price": 1400,
    "cost": 900,
    "qty": 10,
    "min": 3
   },
   { "img": "../../assets/cat/furniture/items/of_cabinet.jpg",
    "name": "خزانة ملفات",
    "price": 3200,
    "cost": 2300,
    "qty": 4,
    "min": 2
   },
   { "img": "../../assets/cat/furniture/items/of_partition.jpg",
    "name": "بارتشن مكتبي",
    "price": 4200,
    "cost": 3100,
    "qty": 6,
    "min": 2
   },
   { "img": "../../assets/cat/furniture/items/of_meetingchair.jpg",
    "name": "كرسي اجتماعات",
    "price": 1100,
    "cost": 700,
    "qty": 0,
    "min": 6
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
    "r": 2,
    "amount": 1500,
    "daysAgo": 1,
    "note": "دفعة على الحساب"
   }
  ],
  "sales": [
   {
    "r": 1,
    "qty": 3,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 0,
    "qty": 2,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 4,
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
    "r": 3,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "projects": [
    {
     "cname": "شركة النور",
     "cphone": "01011224488",
     "items": "١٢ مكتب + ١٢ كرسي",
     "client": "شركة النور",
     "qty": 24,
     "due": "2027-01-15",
     "status": "في التصنيع",
     "price": 62000,
     "daysAgo": 6
    },
    {
     "cname": "مكتب المحامي",
     "cphone": "01122335599",
     "items": "٤ مكاتب + دولاب ملفات",
     "client": "مكتب أ. فؤاد",
     "qty": 5,
     "due": "2026-12-29",
     "status": "عرض سعر",
     "price": 28000,
     "daysAgo": 1
    }
   ],
   "install": [
    {
     "items": "١٢ مكتب",
     "address": "شركة النور — سيدي بشر",
     "team": "فريق ب",
     "time": "10:00",
     "status": "مؤكد",
     "daysAgo": 0
    }
   ],
   "installments": [
    {
     "r": 0,
     "items": "١٢ مكتب + ١٢ كرسي",
     "plan": "دفعة مقدمة + الباقي",
     "price": 20000,
     "everyMonths": 1,
     "inDays": 5,
     "visits": 1
    }
   ],
   "raw": [
    {
     "name": "لوح خشب مضغوط",
     "supplier": "خشب النيل",
     "qty": 14,
     "min": 10,
     "cost": 780,
     "price": 0
    }
   ],
   "suppliers": [
    {
     "name": "خشب النيل",
     "phone": "01000335500",
     "terms": "٣٠ يوم"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "projects",
   "t": "flow",
   "label": "أوامر توريد المشاريع",
   "one": "أمر",
   "home": true,
   "homeTitle": "مشاريع مفتوحة",
   "cust": true,
   "hint": "مشروع مكاتب كامل — عرض سعر واعتماد",
   "statuses": [
    {
     "k": "عرض سعر",
     "label": "عرض سعر",
     "tone": "new"
    },
    {
     "k": "اتعتمد",
     "label": "اتعتمد",
     "tone": "active"
    },
    {
     "k": "في التصنيع",
     "label": "في التصنيع",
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
     "k": "items",
     "label": "الأصناف"
    },
    {
     "k": "client",
     "label": "الشركة"
    },
    {
     "k": "qty",
     "label": "عدد القطع",
     "type": "num"
    },
    {
     "k": "due",
     "label": "التسليم",
     "type": "date"
    }
   ],
   "priceLabel": "قيمة المشروع",
   "approval": true,
   "lines": {
    "parts": "raw"
   },
   "wa": "أهلاً {name}، مشروع {item} عند {shop}: «{status}». القيمة {price}."
  },
  {
   "k": "install",
   "t": "sched",
   "label": "تركيب",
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
     "k": "items",
     "label": "المشروع"
    },
    {
     "k": "plan",
     "label": "نظام السداد",
     "type": "select",
     "options": [
      "دفعة مقدمة + الباقي",
      "٣ أقساط",
      "٤ أقساط"
     ]
    }
   ],
   "priceLabel": "قيمة القسط"
  },
  {
   "k": "raw",
   "t": "stock",
   "label": "خامات التصنيع",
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
  "projects",
  "install",
  "installments"
 ]
};
