window.DOMAIN = {
  hero: '../../assets/hero/paints.jpg',
  cats: [
    { k: 'colors', label: 'ألوان', img: '../../assets/cat/paints/colors.jpg' },
    { k: 'interior', label: 'دهانات داخلية', img: '../../assets/cat/paints/interior.jpg' },
    { k: 'exterior', label: 'واجهات', img: '../../assets/cat/paints/exterior.jpg' },
    { k: 'tools', label: 'أدوات', img: '../../assets/cat/paints/tools.jpg' },
    { k: 'mixing', label: 'خلط ألوان', img: '../../assets/cat/paints/mixing.jpg' },
  ],

 "slug": "paints",
 "name": "دهانات وورق حائط برو",
 demoName: 'دهانات الألوان',
 "sub": "دهانات وورق حائط ومخزون من الموبايل",
 "brand": "#7c2d12",
 "brandDark": "#6b2410",
 "brandSoft": "#ffedd5",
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
    "k": "colorCode",
    "label": "كود اللون",
    "type": "text"
   },
   {
    "k": "unit",
    "label": "الوحدة",
    "type": "select",
    "options": [
     "بستلة",
     "جالون",
     "لتر"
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
   { "img": "../../assets/cat/paints/pt_plastic.jpg",
    "name": "بلاستيك أبيض 9 لتر",
    "price": 480,
    "cost": 380,
    "qty": 20,
    "min": 6
   },
   { "img": "../../assets/cat/paints/pt_offwhite.jpg",
    "name": "بلاستيك أوف وايت",
    "price": 520,
    "cost": 410,
    "qty": 14,
    "min": 5
   },
   { "img": "../../assets/cat/paints/pt_lacquer.jpg",
    "name": "لاكيه شفاف",
    "price": 650,
    "cost": 500,
    "qty": 8,
    "min": 3
   },
   { "img": "../../assets/cat/paints/pt_putty.jpg",
    "name": "معجون سيلر ١٠ كيلو",
    "price": 320,
    "cost": 240,
    "qty": 15,
    "min": 5
   },
   { "img": "../../assets/cat/paints/pt_roller.jpg",
    "name": "رول دهان",
    "price": 85,
    "cost": 45,
    "qty": 40,
    "min": 12
   },
   { "img": "../../assets/cat/paints/pt_brush.jpg",
    "name": "فرشاة ٤ بوصة",
    "price": 60,
    "cost": 30,
    "qty": 35,
    "min": 12
   },
   { "img": "../../assets/cat/paints/pt_wallpaper.jpg",
    "name": "ورق حائط رول",
    "price": 450,
    "cost": 320,
    "qty": 10,
    "min": 4
   },
   { "img": "../../assets/cat/paints/pt_tape.jpg",
    "name": "شريط لاصق دهان",
    "price": 35,
    "cost": 18,
    "qty": 50,
    "min": 15
   },
   { "img": "../../assets/cat/paints/pt_thinner.jpg",
    "name": "تنر 1 لتر",
    "price": 120,
    "cost": 85,
    "qty": 0,
    "min": 8
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 300,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 2,
    "amount": 200,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [
   {
    "r": 0,
    "qty": 3,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 4,
    "qty": 6,
    "pay": "cash",
    "daysAgo": 0
   },
   {
    "r": 1,
    "qty": 2,
    "pay": "credit",
    "daysAgo": 2
   },
   {
    "r": 3,
    "qty": 2,
    "pay": "cash",
    "daysAgo": 1
   },
   {
    "r": 5,
    "qty": 5,
    "pay": "cash",
    "daysAgo": 3
   }
  ],
  "att": [],
  "mods": {
   "mix": [
    {
     "name": "بيج دافئ",
     "code": "B-221",
     "formula": "٣ أبيض + ١ عاجي + رشة أصفر",
     "base": "مطفي",
     "daysAgo": 3
    },
    {
     "name": "رمادي فاتح",
     "code": "G-108",
     "formula": "٢ أبيض + ١ رمادي",
     "base": "لامع",
     "daysAgo": 5
    }
   ],
   "orders": [
    {
     "cname": "م. أشرف",
     "cphone": "01011224422",
     "items": "٤ بستلة بيج دافئ + ٢ أساس",
     "area": 120,
     "site": "شقة سموحة",
     "status": "اتجهز",
     "price": 3800,
     "daysAgo": 1
    }
   ],
   "calc": [
    {
     "name": "شقة ١٢٠ متر",
     "area": 120,
     "coats": 2,
     "liters": 60,
     "daysAgo": 2
    }
   ],
   "purchases": [
    {
     "supplier": "دهانات الجزيرة",
     "items": "٢٠ بستلة أساس + ألوان",
     "total": 26000,
     "status": "وصل",
     "daysAgo": 6
    }
   ],
   "suppliers": [
    {
     "name": "دهانات الجزيرة",
     "phone": "01000330066",
     "terms": "٣٠ يوم"
    }
   ]
  }
 },
 "mods": [
  {
   "k": "mix",
   "t": "list",
   "label": "خلط الألوان",
   "one": "خلطة",
   "home": true,
   "homeTitle": "ألوان مطلوبة",
   "hint": "كود اللون والمعادلة — عشان تتكرر بالظبط",
   "fields": [
    {
     "k": "name",
     "label": "اللون",
     "req": true
    },
    {
     "k": "code",
     "label": "الكود"
    },
    {
     "k": "formula",
     "label": "المعادلة"
    },
    {
     "k": "base",
     "label": "الأساس"
    }
   ]
  },
  {
   "k": "orders",
   "t": "flow",
   "label": "طلبات المقاولين",
   "one": "طلب",
   "home": true,
   "homeTitle": "طلبات مفتوحة",
   "cust": true,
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
     "k": "area",
     "label": "المساحة (متر)",
     "type": "num"
    },
    {
     "k": "site",
     "label": "الموقع"
    }
   ],
   "priceLabel": "قيمة الطلب",
   "approval": true
  },
  {
   "k": "calc",
   "t": "list",
   "label": "حساب المساحات",
   "one": "حساب",
   "customer": false,
   "hint": "المتر المربع × عدد الأوجه = كمية الدهان",
   "fields": [
    {
     "k": "name",
     "label": "الغرفة/المشروع",
     "req": true
    },
    {
     "k": "area",
     "label": "المساحة (متر)",
     "type": "num"
    },
    {
     "k": "coats",
     "label": "عدد الأوجه",
     "type": "num"
    },
    {
     "k": "liters",
     "label": "اللترات المطلوبة",
     "type": "num"
    }
   ]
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
  "mix",
  "orders"
 ]
};
