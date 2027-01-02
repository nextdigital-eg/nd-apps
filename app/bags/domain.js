window.DOMAIN = {
 "slug": "bags",
 "name": "شنط برو",
 "demoName": "شنط الأمانة",
 "sub": "شنط وحقائب ومخزون وطلبات من الموبايل",
 "brand": "#7c3aed",
 "brandDark": "#5b21b6",
 "brandSoft": "#ede9fe",
 "hero": "hero.jpg",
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
  "enabled": true
 },
 "units": {
  "one": "شنطة",
  "two": "شنطتين",
  "many": "شنط"
 },
 "record": {
  "key": "items",
  "label": "الموديلات",
  "one": "شنطة",
  "title": "name",
  "sub": "color",
  "fields": [
   {
    "k": "name",
    "label": "اسم الموديل",
    "type": "text",
    "req": true
   },
   {
    "k": "color",
    "label": "اللون",
    "type": "text"
   },
   {
    "k": "material",
    "label": "الخامة",
    "type": "text"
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
    "k": "size",
    "label": "المقاس",
    "type": "select",
    "options": [
     "صغير",
     "وسط",
     "كبير",
     "لاب توب"
    ]
   },
   {
    "k": "brand",
    "label": "الماركة",
    "type": "text"
   },
   {
    "k": "sku",
    "label": "كود الصنف",
    "type": "text"
   },
   {
    "k": "capacity",
    "label": "السعة (لتر)",
    "type": "num"
   },
   {
    "k": "collection",
    "label": "الكولكشن",
    "type": "select",
    "options": [
     "كلاسيك",
     "صيفي",
     "مدرسة",
     "سفر",
     "رسمي"
    ]
   },
   {
    "k": "wholesale",
    "label": "سعر الجملة",
    "type": "num",
    "money": true
   }
  ]
 },
 "seed": {
  "records": [
   {
    "name": "شنطة كتف جلد",
    "color": "أسود",
    "material": "جلد طبيعي",
    "price": 1250,
    "cost": 850,
    "qty": 12,
    "min": 4,
    "size": "وسط",
    "collection": "كلاسيك",
    "capacity": 8,
    "sku": "BG-101",
    "brand": "",
    "wholesale": 1150,
    "img": "../../assets/food/bags/handbag.webp"
   },
   {
    "name": "شنطة يد كبيرة",
    "color": "بيج",
    "material": "جلد صناعي",
    "price": 1450,
    "cost": 980,
    "qty": 9,
    "min": 3,
    "size": "كبير",
    "collection": "كلاسيك",
    "capacity": 12,
    "sku": "BG-102",
    "brand": "",
    "wholesale": 1330,
    "img": "../../assets/food/bags/handbag2.webp"
   },
   {
    "name": "شنطة ظهر",
    "color": "وردي",
    "material": "قماش مقاوم للماء",
    "price": 950,
    "cost": 620,
    "qty": 14,
    "min": 5,
    "size": "وسط",
    "collection": "رياضي",
    "capacity": 10,
    "sku": "BG-103",
    "brand": "",
    "wholesale": 880,
    "img": "../../assets/food/bags/backpack.webp"
   },
   {
    "name": "شنطة سفر",
    "color": "عسلي",
    "material": "جلد صناعي",
    "price": 3200,
    "cost": 2400,
    "qty": 5,
    "min": 2,
    "size": "كبير",
    "collection": "سفر",
    "capacity": 40,
    "sku": "BG-104",
    "brand": "",
    "wholesale": 3000,
    "img": "../../assets/food/bags/suitcase.webp"
   },
   {
    "name": "شنطة قماش",
    "color": "أبيض وأسود",
    "material": "قماش",
    "price": 380,
    "cost": 240,
    "qty": 20,
    "min": 7,
    "size": "وسط",
    "collection": "يومي",
    "capacity": 8,
    "sku": "BG-105",
    "brand": "",
    "wholesale": 340,
    "img": "../../assets/food/bags/tote.webp"
   },
   {
    "name": "شنطة كتف بناتي",
    "color": "وردي",
    "material": "جلد صناعي",
    "price": 520,
    "cost": 340,
    "qty": 16,
    "min": 6,
    "size": "صغير",
    "collection": "يومي",
    "capacity": 5,
    "sku": "BG-106",
    "brand": "",
    "wholesale": 470,
    "img": "../../assets/food/bags/tote2.webp"
   },
   {
    "name": "محفظة جلد",
    "color": "بني",
    "material": "جلد طبيعي",
    "price": 450,
    "cost": 300,
    "qty": 18,
    "min": 6,
    "size": "صغير",
    "collection": "كلاسيك",
    "capacity": 6,
    "sku": "BG-107",
    "brand": "",
    "wholesale": 410,
    "img": "../../assets/food/bags/wallet.webp"
   },
   {
    "name": "محفظة كروت",
    "color": "عسلي",
    "material": "جلد طبيعي",
    "price": 280,
    "cost": 180,
    "qty": 22,
    "min": 8,
    "size": "صغير",
    "collection": "كلاسيك",
    "capacity": 4,
    "sku": "BG-108",
    "brand": "",
    "wholesale": 250,
    "img": "../../assets/food/bags/wallet2.webp"
   },
   {
    "name": "حزام جلد",
    "color": "أسود",
    "material": "جلد طبيعي",
    "price": 350,
    "cost": 230,
    "qty": 15,
    "min": 5,
    "size": "وسط",
    "collection": "كلاسيك",
    "capacity": 0,
    "sku": "BG-109",
    "brand": "",
    "wholesale": 315
   },
   {
    "name": "شنطة لابتوب",
    "color": "رمادي",
    "material": "قماش",
    "price": 1100,
    "cost": 780,
    "qty": 8,
    "min": 3,
    "size": "كبير",
    "collection": "شغل",
    "capacity": 14,
    "sku": "BG-110",
    "brand": "",
    "wholesale": 1000
   },
   {
    "name": "حقيبة مستلزمات",
    "color": "بيج",
    "material": "قماش",
    "price": 400,
    "cost": 260,
    "qty": 12,
    "min": 4,
    "size": "وسط",
    "collection": "يومي",
    "capacity": 9,
    "sku": "BG-111",
    "brand": "",
    "wholesale": 360,
    "img": "../../assets/food/bags/pouch.webp"
   },
   {
    "name": "ميدالية مفاتيح جلد",
    "color": "بني",
    "material": "جلد طبيعي",
    "price": 120,
    "cost": 70,
    "qty": 30,
    "min": 10,
    "size": "صغير",
    "collection": "كلاسيك",
    "capacity": 0,
    "sku": "BG-112",
    "brand": "",
    "wholesale": 100,
    "img": "../../assets/food/bags/keyring.webp"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 1,
    "daysAgo": 1
   },
   {
    "r": 2,
    "qty": 3,
    "daysAgo": 2
   },
   {
    "r": 1,
    "qty": 2,
    "daysAgo": 4
   }
  ],
  "payments": [],
  "att": [],
  "mods": {
   "orders": [
    {
     "cname": "نورهان سامي",
     "cphone": "01011223344",
     "items": "شنطة كتف جلد أسود",
     "status": "اتجهز",
     "price": 1250,
     "daysAgo": 0
    },
    {
     "cname": "سارة فؤاد",
     "cphone": "01122334455",
     "items": "توتة بيج + كروس أحمر",
     "status": "جديد",
     "price": 970,
     "daysAgo": 0
    },
    {
     "cname": "هدى منير",
     "cphone": "01233445566",
     "items": "شنطة سهرة تيل",
     "status": "اتسلّم",
     "price": 780,
     "daysAgo": 2
    }
   ],
   "purchases": [
    {
     "name": "توريد شنط جلد",
     "qty": 12,
     "cost": 850,
     "status": "وصل",
     "daysAgo": 1
    }
   ],
   "suppliers": [
    {
     "name": "القاهرة للجلود",
     "phone": "01099887766"
    },
    {
     "name": "بيت الشنط",
     "phone": "01155667788"
    }
   ],
   "stocktake": [
    {
     "name": "جرد يناير",
     "items": 5,
     "diff": 0,
     "daysAgo": 3
    }
   ],
   "collections": [
    {
     "name": "كلاسيك جلد",
     "season": "طول السنة",
     "note": "أعلى مبيعًا"
    },
    {
     "name": "صيفي قماش",
     "season": "صيف ٢٠٢٧",
     "note": "ألوان فاتحة"
    },
    {
     "name": "مدرسة",
     "season": "سبتمبر",
     "note": "مقاسات كبيرة"
    },
    {
     "name": "سفر",
     "season": "طول السنة",
     "note": "مع جيوب لاب توب"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "orders",
   "t": "flow",
   "label": "طلبات",
   "short": "طلبات",
   "one": "طلب",
   "icon": "job",
   "kpi": "open",
   "kpiLabel": "طلبات مفتوحة",
   "statuses": [
    "جديد",
    "اتجهز",
    "اتسلّم"
   ],
   "chips": [
    "n",
    "b",
    "g"
   ],
   "fields": [
    {
     "k": "unitId",
     "label": "العميلة",
     "type": "ref"
    },
    {
     "k": "note",
     "label": "الموديل",
     "type": "text"
    },
    {
     "k": "color",
     "label": "اللون المطلوب",
     "type": "text"
    },
    {
     "k": "gift",
     "label": "تغليف هدية",
     "type": "select",
     "options": [
      "بدون",
      "بوكس",
      "شنطة هدية"
     ]
    }
   ],
   "deviceLabel": "الطلب",
   "wa": "أهلاً {name}، طلب {device} حالته: {status}. القيمة {price}. — {shop}",
   "quick": [
    {
     "label": "تغليف هدية",
     "price": 50,
     "issue": "تغليف هدية"
    },
    {
     "label": "تعديل شنطة",
     "price": 120,
     "issue": "تعديل"
    }
   ]
  },
  {
   "k": "collections",
   "t": "list",
   "label": "الكولكشنات",
   "short": "كولكشن",
   "one": "كولكشن",
   "title": "name",
   "nav": true,
   "fields": [
    {
     "k": "name",
     "label": "اسم الكولكشن",
     "type": "text",
     "req": true
    },
    {
     "k": "season",
     "label": "الموسم",
     "type": "text"
    },
    {
     "k": "note",
     "label": "ملاحظة",
     "type": "text"
    }
   ]
  },
  {
   "k": "purchases",
   "t": "flow",
   "label": "التوريد",
   "short": "توريد",
   "one": "توريد",
   "icon": "box",
   "statuses": [
    "مطلوب",
    "وصل",
    "مدفوع"
   ],
   "chips": [
    "n",
    "b",
    "g"
   ]
  },
  {
   "k": "suppliers",
   "t": "list",
   "label": "الموردين",
   "short": "موردين",
   "one": "مورد",
   "title": "name",
   "fields": [
    {
     "k": "name",
     "label": "المورد",
     "type": "text",
     "req": true
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    }
   ]
  },
  {
   "k": "stocktake",
   "t": "list",
   "label": "جرد",
   "short": "جرد",
   "one": "جرد",
   "title": "name"
  }
 ],
 "tabs": [
  "orders",
  "purchases"
 ],
 "cats": [
  {
   "k": "women",
   "label": "شنط حريمي",
   "img": "../../assets/cat/bags/women.jpg"
  },
  {
   "k": "men",
   "label": "شنط رجالي",
   "img": "../../assets/cat/bags/men.jpg"
  },
  {
   "k": "back",
   "label": "شنط ظهر",
   "img": "../../assets/cat/bags/back.jpg"
  },
  {
   "k": "travel",
   "label": "شنط سفر",
   "img": "../../assets/cat/bags/travel.jpg"
  },
  {
   "k": "display",
   "label": "المعروضات",
   "img": "../../assets/cat/bags/display.jpg"
  }
 ]
};
