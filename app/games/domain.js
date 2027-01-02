window.DOMAIN = {
  hero: '../../assets/hero/games.jpg',
  cats: [
    { k: 'consoles', label: 'أجهزة', img: '../../assets/cat/games/consoles.jpg' },
    { k: 'games', label: 'ألعاب', img: '../../assets/cat/games/games.jpg' },
    { k: 'accessories', label: 'إكسسوارات', img: '../../assets/cat/games/accessories.jpg' },
    { k: 'pc', label: 'أجهزة كمبيوتر', img: '../../assets/cat/games/pc.jpg' },
    { k: 'vr', label: 'ترفيه', img: '../../assets/cat/games/vr.jpg' },
  ],

 "slug": "games",
 "name": "ألعاب فيديو برو",
 demoName: 'ألعاب السلام',
 "sub": "ألعاب وأجهزة ومخزون من الموبايل",
 "brand": "#7f1d1d",
 "brandDark": "#641414",
 "brandSoft": "#fee2e2",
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
    "k": "serial",
    "label": "السيريال",
    "type": "text"
   },
   {
    "k": "platform",
    "label": "المنصة",
    "type": "select",
    "options": [
     "بلايستيشن",
     "إكس بوكس",
     "سويتش",
     "كمبيوتر"
    ]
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
    "name": "لعبة فيفا",
    "price": 1800,
    "cost": 1500,
    "qty": 6,
    "min": 2
   },
   {
    "name": "لعبة جاتا",
    "price": 1200,
    "cost": 950,
    "qty": 8,
    "min": 3
   },
   {
    "name": "دراع تحكم",
    "price": 950,
    "cost": 700,
    "qty": 10,
    "min": 4
   },
   {
    "name": "هيدفون جيمنج",
    "price": 1400,
    "cost": 1050,
    "qty": 5,
    "min": 3
   },
   {
    "name": "كيبورد ميكانيكي",
    "price": 2200,
    "cost": 1700,
    "qty": 3,
    "min": 2
   },
   {
    "name": "ماوس جيمنج",
    "price": 850,
    "cost": 620,
    "qty": 7,
    "min": 3
   },
   {
    "name": "شاحن دراع",
    "price": 220,
    "cost": 140,
    "qty": 12,
    "min": 4
   },
   {
    "name": "كرسي جيمنج",
    "price": 4500,
    "cost": 3400,
    "qty": 2,
    "min": 2
   },
   {
    "name": "استاند تحكم",
    "price": 150,
    "cost": 80,
    "qty": 0,
    "min": 5
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 500,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 2,
    "amount": 300,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 1,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 4,
    "qty": 1,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 2,
    "qty": 2,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 5,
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
   "warranty": [
    {
     "r": 0,
     "device": "بلايستيشن 5",
     "serial": "88112",
     "until": "2027-02-01",
     "agent": "سوني مصر",
     "status": "ساري",
     "daysAgo": 20
    },
    {
     "r": 1,
     "device": "إكس بوكس سيريس إس",
     "serial": "4410",
     "until": "2026-12-28",
     "agent": "مايكروسوفت",
     "status": "ساري",
     "daysAgo": 60
    }
   ],
   "tradein": [
    {
     "cname": "أ. يوسف",
     "cphone": "01011225533",
     "old": "بلايستيشن 4",
     "new": "بلايستيشن 5",
     "condition": "جيدة",
     "status": "اتفقنا",
     "price": 6000,
     "daysAgo": 1
    }
   ],
   "purchases": [
    {
     "supplier": "موزع الألعاب",
     "items": "5 بلايستيشن 5 + 10 ألعاب",
     "total": 180000,
     "status": "وصل",
     "daysAgo": 7
    }
   ],
   "repairs": [
    {
     "cname": "أ. كريم",
     "cphone": "01122336644",
     "device": "بلايستيشن 4",
     "serial": "1120",
     "fault": "بيتسخن ويقفل",
     "tech": "مصطفى",
     "status": "تحت الإصلاح",
     "price": 600,
     "daysAgo": 2
    }
   ],
   "parts": [
    {
     "name": "مروحة بلايستيشن",
     "fits": "بلايستيشن 4",
     "qty": 3,
     "min": 2,
     "cost": 220,
     "price": 400
    },
    {
     "name": "ثيرمال بيست",
     "fits": "كل الأجهزة",
     "qty": 1,
     "min": 3,
     "cost": 60,
     "price": 120
    }
   ]
  }
 },
 "mods": [
  {
   "k": "warranty",
   "t": "list",
   "label": "الضمانات",
   "one": "ضمان",
   "home": true,
   "homeTitle": "ضمانات قربت تخلص",
   "hint": "سيريال + ضمان لكل جهاز",
   "statuses": [
    {
     "k": "ساري",
     "label": "ساري",
     "tone": "new"
    },
    {
     "k": "اتصلح",
     "label": "اتصلح",
     "tone": "active"
    },
    {
     "k": "خلص",
     "label": "خلص",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "device",
     "label": "الجهاز"
    },
    {
     "k": "serial",
     "label": "السيريال"
    },
    {
     "k": "until",
     "label": "لحد تاريخ",
     "type": "date"
    },
    {
     "k": "agent",
     "label": "الوكيل"
    }
   ]
  },
  {
   "k": "tradein",
   "t": "flow",
   "label": "استبدال مستعمل",
   "one": "استبدال",
   "cust": true,
   "home": true,
   "homeTitle": "استبدال مستني تقييم",
   "statuses": [
    {
     "k": "اتقيّم",
     "label": "اتقيّم",
     "tone": "new"
    },
    {
     "k": "اتفقنا",
     "label": "اتفقنا",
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
     "k": "old",
     "label": "الجهاز القديم"
    },
    {
     "k": "new",
     "label": "الجهاز الجديد"
    },
    {
     "k": "condition",
     "label": "الحالة",
     "type": "select",
     "options": [
      "ممتازة",
      "جيدة",
      "فيها خدوش"
     ]
    }
   ],
   "priceLabel": "قيمة الاستبدال"
  },
  {
   "k": "purchases",
   "t": "flow",
   "label": "توريد الأجهزة",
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
   "k": "repairs",
   "t": "flow",
   "label": "صيانة الأجهزة",
   "one": "تذكرة",
   "home": true,
   "homeTitle": "صيانة مفتوحة",
   "cust": true,
   "statuses": [
    {
     "k": "مستلم",
     "label": "مستلم",
     "tone": "new"
    },
    {
     "k": "تحت الإصلاح",
     "label": "تحت الإصلاح",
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
     "k": "device",
     "label": "الجهاز"
    },
    {
     "k": "serial",
     "label": "السيريال"
    },
    {
     "k": "fault",
     "label": "العيب"
    },
    {
     "k": "tech",
     "label": "الفني"
    }
   ],
   "priceLabel": "قيمة الإصلاح",
   "lines": {
    "parts": "parts"
   }
  },
  {
   "k": "parts",
   "t": "stock",
   "label": "قطع غيار",
   "one": "قطعة",
   "unit": "قطعة",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "القطعة",
     "req": true
    },
    {
     "k": "fits",
     "label": "بتتركّب في"
    }
   ]
  }
 ],
 "tabs": [
  "warranty",
  "tradein",
  "repairs"
 ]
};
