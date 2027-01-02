window.DOMAIN = {
 "slug": "hardware",
 "name": "حدايد برو",
 demoName: 'أدوات البناء',
 "sub": "أدوات وحدايد ومخزون من الموبايل",
 "brand": "#78350f",
 "brandDark": "#451a03",
 "brandSoft": "#fef3c7",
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
    "k": "unit",
    "label": "الوحدة",
    "type": "select",
    "options": [
     "كيلو",
     "متر",
     "قطعة",
     "لفة",
     "شيكارة"
    ]
   },
   {
    "k": "wholesale",
    "label": "سعر الجملة",
    "type": "num"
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
      "name": "لمبات ليد ٩ وات",
      "img": "../../assets/food/hardware/bulb.jpg",
      "price": 45,
      "cost": 25,
      "qty": 40,
      "min": 10
    },
    {
      "name": "مقبض باب",
      "img": "../../assets/food/hardware/handle.jpg",
      "price": 120,
      "cost": 70,
      "qty": 14,
      "min": 5
    },
    {
      "name": "قفل باب",
      "img": "../../assets/food/hardware/lock.jpg",
      "price": 130,
      "cost": 80,
      "qty": 18,
      "min": 6
    },
    {
      "name": "زرادية",
      "img": "../../assets/food/hardware/pliers.jpg",
      "price": 150,
      "cost": 90,
      "qty": 12,
      "min": 4
    },
    {
      "name": "طقم مفكات",
      "img": "../../assets/food/hardware/screwdriver.jpg",
      "price": 95,
      "cost": 55,
      "qty": 15,
      "min": 5
    },
    {
      "name": "مسامير صاج كيلو",
      "img": "../../assets/food/hardware/screws.jpg",
      "price": 60,
      "cost": 40,
      "qty": 25,
      "min": 8
    },
    {
      "name": "شريط قياس ٥ متر",
      "img": "../../assets/food/hardware/tape.jpg",
      "price": 55,
      "cost": 30,
      "qty": 20,
      "min": 6
    },
    {
      "name": "مفتاح إنجليزي ١٤",
      "img": "../../assets/food/hardware/wrench.jpg",
      "price": 210,
      "cost": 140,
      "qty": 8,
      "min": 3
    },
    {
      "name": "شاكوش ٥٠٠ جم",
      "price": 180,
      "cost": 120,
      "qty": 12,
      "min": 4
    },
    {
      "name": "منشار حديد",
      "price": 140,
      "cost": 90,
      "qty": 7,
      "min": 3
    },
    {
      "name": "مثقاب كهربائي",
      "price": 1200,
      "cost": 900,
      "qty": 5,
      "min": 2
    },
    {
      "name": "صنبور مياه",
      "price": 130,
      "cost": 85,
      "qty": 14,
      "min": 5
    }
  ],
  "payments": [
   {
    "r": 1,
    "amount": 100,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 3,
    "amount": 200,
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
    "qty": 10,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 3,
    "qty": 1,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 6,
    "qty": 2,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "orders": [
    {
     "cname": "مقاولات النصر",
     "cphone": "01011223300",
     "items": "2 طن حديد 12 + 50 كيس أسمنت",
     "site": "برج سموحة",
     "discount": 8,
     "status": "اتجهز",
     "price": 82000,
     "daysAgo": 1
    },
    {
     "cname": "م. سامي",
     "cphone": "01122334411",
     "items": "20 متر مواسير + محابس",
     "site": "فيلا العجمي",
     "discount": 5,
     "status": "جديد",
     "price": 4200,
     "daysAgo": 0
    }
   ],
   "purchases": [
    {
     "supplier": "حديد الدلتا",
     "items": "10 طن حديد",
     "total": 380000,
     "status": "وصل",
     "daysAgo": 5
    }
   ],
   "cuts": [
    {
     "name": "حديد 12",
     "reason": "قصاصات",
     "qty": 40,
     "cost": 1600,
     "daysAgo": 3
    }
   ],
   "stocktake": [
    {
     "name": "أسمنت",
     "sys": 80,
     "counted": 74,
     "daysAgo": 2
    }
   ],
   "suppliers": [
    {
     "name": "حديد الدلتا",
     "phone": "01000339944",
     "terms": "30 يوم"
    },
    {
     "name": "أسمنت النيل",
     "phone": "01111440055",
     "terms": "أسبوع"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "orders",
   "t": "flow",
   "label": "طلبات المقاولين",
   "one": "طلب",
   "home": true,
   "homeTitle": "طلبات مقاولين",
   "cust": true,
   "hint": "مقاولات بتاخد بالجملة وعلى الحساب",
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
     "k": "site",
     "label": "المشروع/الموقع"
    },
    {
     "k": "discount",
     "label": "خصم الجملة %",
     "type": "num"
    }
   ],
   "priceLabel": "قيمة الطلب",
   "approval": true,
   "wa": "أهلاً {name}، طلب {item} من {shop}: {price}. الحالة «{status}»."
  },
  {
   "k": "purchases",
   "t": "flow",
   "label": "التوريد",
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
   "k": "cuts",
   "t": "list",
   "label": "القصاصات والتالف",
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
      "تلف",
      "كسر",
      "قصاصات",
      "مرتجع",
      "عيب"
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
  "orders"
 ],
 "pricing": {
  "wholesale": true,
  "units": [
   "كيلو",
   "متر",
   "قطعة",
   "لفة",
   "شيكارة"
  ]
 }
};
