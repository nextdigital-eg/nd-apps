window.DOMAIN = {
 "slug": "kiosk",
 "name": "كشك برو",
 "demoName": "عربية أبو خليل",
 "sub": "كشك برو — منيو سريع وكاشير ومخزون لعربية الأكل",
 "brand": "#dc2626",
 "brandDark": "#b91c1c",
 "brandSoft": "#fee2e2",
 "hero": "../../assets/sectors/kiosk/hero.jpg",
 "units": {
  "one": "صنف",
  "two": "صنفين",
  "many": "أصناف"
 },
 "record": {
  "key": "items",
  "label": "المنيو",
  "one": "صنف",
  "title": "name",
  "sub": "cat",
  "fields": [
   {
    "k": "name",
    "label": "اسم الصنف",
    "type": "text",
    "req": true
   },
   {
    "k": "cat",
    "label": "القسم",
    "type": "select",
    "options": [
     "ساندوتشات",
     "مشروبات",
     "سناكس",
     "حلويات",
     "كومبو"
    ]
   },
   {
    "k": "price",
    "label": "سعر البيع",
    "type": "num",
    "money": true
   },
   {
    "k": "cost",
    "label": "سعر التكلفة",
    "type": "num",
    "money": true
   },
   {
    "k": "qty",
    "label": "الكمية المتاحة",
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
     "قطعة",
     "علبة",
     "كيس",
     "كوب"
    ]
   },
   {
    "k": "expiry",
    "label": "الصلاحية",
    "type": "text"
   },
   {
    "k": "whole",
    "label": "سعر الجملة",
    "type": "num",
    "money": true
   },
   {
    "k": "best",
    "label": "الأكثر مبيعًا",
    "type": "select",
    "options": [
     "لا",
     "نعم"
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
   { "img": "../../assets/food/fastfood/kk_foul.jpg",
    "name": "ساندوتش فول",
    "cat": "ساندوتشات",
    "price": 15,
    "cost": 7,
    "qty": 60,
    "min": 20,
    "unit": "قطعة",
    "expiry": "١٠ يناير",
    "whole": 13,
    "best": "نعم"
   },
   { "img": "../../assets/food/fastfood/kk_taameya.jpg",
    "name": "ساندوتش طعمية",
    "cat": "ساندوتشات",
    "price": 15,
    "cost": 7,
    "qty": 50,
    "min": 20,
    "unit": "علبة",
    "expiry": "١٥ مارس",
    "whole": 13,
    "best": "نعم"
   },
   { "img": "../../assets/food/fastfood/kk_liver.jpg",
    "name": "ساندوتش كبدة",
    "cat": "ساندوتشات",
    "price": 35,
    "cost": 20,
    "qty": 25,
    "min": 10,
    "unit": "كيس",
    "expiry": "٢٠ فبراير",
    "whole": 30,
    "best": "نعم"
   },
   { "img": "../../assets/food/fastfood/kk_sausage.jpg",
    "name": "ساندوتش سجق",
    "cat": "ساندوتشات",
    "price": 40,
    "cost": 24,
    "qty": 20,
    "min": 8,
    "unit": "كوب",
    "expiry": "٥ يناير",
    "whole": 34,
    "best": "لا"
   },
   { "img": "../../assets/food/fastfood/kk_tea.jpg",
    "name": "شاي",
    "cat": "مشروبات",
    "price": 10,
    "cost": 3,
    "qty": 200,
    "min": 50,
    "unit": "قطعة",
    "expiry": "١٠ يناير",
    "whole": 8,
    "best": "لا"
   },
   { "img": "../../assets/food/fastfood/kk_coffee.jpg",
    "name": "قهوة تركي",
    "cat": "مشروبات",
    "price": 20,
    "cost": 7,
    "qty": 150,
    "min": 40,
    "unit": "علبة",
    "expiry": "١٥ مارس",
    "whole": 17,
    "best": "لا"
   },
   { "img": "../../assets/food/fastfood/kk_water.jpg",
    "name": "مياه صغيرة",
    "cat": "مشروبات",
    "price": 10,
    "cost": 5,
    "qty": 48,
    "min": 24,
    "unit": "كيس",
    "expiry": "٢٠ فبراير",
    "whole": 8,
    "best": "لا"
   },
   { "img": "../../assets/food/fastfood/kk_pepsi.jpg",
    "name": "بيبسي كانز",
    "cat": "مشروبات",
    "price": 20,
    "cost": 13,
    "qty": 30,
    "min": 12,
    "unit": "كوب",
    "expiry": "٥ يناير",
    "whole": 17,
    "best": "لا"
   },
   { "img": "../../assets/food/fastfood/kk_chips.jpg",
    "name": "شيبسي",
    "cat": "سناكس",
    "price": 15,
    "cost": 9,
    "qty": 40,
    "min": 15,
    "unit": "قطعة",
    "expiry": "١٠ يناير",
    "whole": 13,
    "best": "لا"
   },
   { "img": "../../assets/food/fastfood/kk_biscuit.jpg",
    "name": "بسكويت",
    "cat": "حلويات",
    "price": 10,
    "cost": 5,
    "qty": 35,
    "min": 12,
    "unit": "علبة",
    "expiry": "١٥ مارس",
    "whole": 8,
    "best": "لا"
   },
   { "img": "../../assets/food/fastfood/kk_combo.jpg",
    "name": "كومبو فطار (فول + شاي)",
    "cat": "كومبو",
    "price": 22,
    "cost": 10,
    "qty": 40,
    "min": 10,
    "unit": "كيس",
    "expiry": "٢٠ فبراير",
    "whole": 19,
    "best": "لا"
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 200,
    "daysAgo": 1,
    "note": "دفعة على الحساب"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 12,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 1,
    "qty": 9,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 4,
    "qty": 22,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 2,
    "qty": 6,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 7,
    "qty": 8,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 8,
    "qty": 11,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 10,
    "qty": 7,
    "pay": "cash",
    "daysAgo": 1
   }
  ],
  "att": [],
  "mods": {
   "combos": [
    {
     "name": "كومبو فطار",
     "items": "فول + شاي",
     "price": 22,
     "save": 3
    },
    {
     "name": "كومبو غدا",
     "items": "سجق + بيبسي",
     "price": 55,
     "save": 5
    },
    {
     "name": "كومبو سناكس",
     "items": "شيبسي + مياه",
     "price": 22,
     "save": 3
    }
   ],
   "suppliers": [
    {
     "name": "مخبز الجوار",
     "phone": "01000223344",
     "kind": "عيش",
     "terms": "يومي"
    },
    {
     "name": "توزيع المشروبات",
     "phone": "01111334455",
     "kind": "مياه وكانز",
     "terms": "أسبوع"
    },
    {
     "name": "مورد السناكس",
     "phone": "01222445566",
     "kind": "شيبسي وبسكويت",
     "terms": "كاش"
    }
   ],
   "expenses": [
    {
     "name": "غاز",
     "note": "أنبوبة",
     "price": 180,
     "daysAgo": 2
    },
    {
     "name": "عيش",
     "note": "١٠٠ رغيف",
     "price": 150,
     "daysAgo": 0
    },
    {
     "name": "كهرباء العربية",
     "note": "عداد",
     "price": 220,
     "daysAgo": 5
    }
   ],
   "best": [
    {
     "name": "ساندوتش فول",
     "sold": 48,
     "day": "النهاردة"
    },
    {
     "name": "شاي",
     "sold": 36,
     "day": "النهاردة"
    },
    {
     "name": "شيبس",
     "sold": 22,
     "day": "النهاردة"
    }
   ],
   "shifts": [
    {
     "name": "وردية الصبح",
     "start": "7 ص",
     "end": "3 م",
     "sales": 1850,
     "diff": 0
    },
    {
     "name": "وردية المسا",
     "start": "3 م",
     "end": "11 م",
     "sales": 2400,
     "diff": -15
    }
   ],
   "stocktake": [
    {
     "name": "ساندوتش فول",
     "system": 60,
     "counted": 58,
     "note": "٢ تالف"
    },
    {
     "name": "شيبس",
     "system": 40,
     "counted": 40,
     "note": "مطابق"
    },
    {
     "name": "مياه",
     "system": 24,
     "counted": 22,
     "note": "٢ مستهلك"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "combos",
   "t": "part",
   "label": "الكومبو",
   "one": "كومبو",
   "title": "name",
   "price": "price",
   "priceLabel": "سعر الكومبو",
   "nav": true,
   "home": true,
   "homeTitle": "كومبو جاهز",
   "fields": [
    {
     "k": "name",
     "label": "اسم الكومبو",
     "type": "text",
     "req": true
    },
    {
     "k": "items",
     "label": "بيتكوّن من"
    },
    {
     "k": "price",
     "label": "السعر",
     "type": "num",
     "money": true
    },
    {
     "k": "save",
     "label": "توفير للعميل",
     "type": "num"
    }
   ],
   "short": "كومبو"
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
     "label": "اسم المورد",
     "type": "text",
     "req": true
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    },
    {
     "k": "kind",
     "label": "التوريد"
    },
    {
     "k": "terms",
     "label": "السداد"
    }
   ],
   "nav": false,
   "short": "موردين"
  },
  {
   "k": "expenses",
   "t": "list",
   "label": "مصاريف يومية",
   "one": "مصروف",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "المصروف",
     "type": "text",
     "req": true
    },
    {
     "k": "note",
     "label": "ملاحظة"
    },
    {
     "k": "price",
     "label": "المبلغ",
     "type": "num",
     "money": true
    }
   ],
   "nav": false,
   "short": "مصاريف"
  },
  {
   "k": "best",
   "t": "list",
   "label": "الأكثر مبيعًا",
   "one": "صنف",
   "nav": false,
   "fields": [
    {
     "k": "name",
     "label": "الصنف",
     "type": "text",
     "req": true
    },
    {
     "k": "sold",
     "label": "اتبيع (قطعة)",
     "type": "num"
    },
    {
     "k": "day",
     "label": "اليوم",
     "type": "text"
    }
   ],
   "short": "مبيعات"
  },
  {
   "k": "shifts",
   "t": "list",
   "label": "ورديات الكاشير",
   "one": "وردية",
   "nav": false,
   "fields": [
    {
     "k": "name",
     "label": "الوردية",
     "type": "text",
     "req": true
    },
    {
     "k": "start",
     "label": "بداية",
     "type": "text"
    },
    {
     "k": "end",
     "label": "نهاية",
     "type": "text"
    },
    {
     "k": "sales",
     "label": "مبيعات",
     "type": "num",
     "money": true
    },
    {
     "k": "diff",
     "label": "فرق الخزينة",
     "type": "num",
     "money": true
    }
   ],
   "short": "ورديات"
  },
  {
   "k": "stocktake",
   "t": "list",
   "label": "الجرد اليومي",
   "one": "صنف",
   "nav": false,
   "fields": [
    {
     "k": "name",
     "label": "الصنف",
     "type": "text",
     "req": true
    },
    {
     "k": "system",
     "label": "في النظام",
     "type": "num"
    },
    {
     "k": "counted",
     "label": "اللي اتعد",
     "type": "num"
    },
    {
     "k": "note",
     "label": "ملاحظة",
     "type": "text"
    }
   ],
   "short": "جرد"
  }
 ],
 "tabs": [
  "combos",
  "suppliers",
  "expenses"
 ],
 "sellTab": true
};
