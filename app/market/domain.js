window.DOMAIN = {
  hero: '../../assets/hero/market.jpg',
  cats: [
    { k: 'grocery', label: 'بقالة', img: '../../assets/cat/market/grocery.jpg' },
    { k: 'produce', label: 'خضار وفاكهة', img: '../../assets/cat/market/produce.jpg' },
    { k: 'drinks', label: 'مشروبات', img: '../../assets/cat/market/drinks.jpg' },
    { k: 'cleaning', label: 'منظفات', img: '../../assets/cat/market/cleaning.jpg' },
    { k: 'dairy', label: 'ألبان', img: '../../assets/cat/market/dairy.jpg' }
  ],

 "slug": "market",
 "name": "ماركت برو",
 demoName: 'سوبرماركت البركة',
 "sub": "بقالة ومخزون وبيع من الموبايل",
 "brand": "#15803d",
 "brandDark": "#166534",
 "brandSoft": "#dcfce7",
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
  {
   "name": "أرز مصري كيلو",
   "price": 34,
   "cost": 27,
   "qty": 60,
   "min": 15,
   "inDays": 300,
   "barcode": "622001000000",
   "batch": "B-2026-201"
  },
  {
   "name": "سكر كيلو",
   "price": 38,
   "cost": 33,
   "qty": 45,
   "min": 12,
   "inDays": 300,
   "barcode": "622001007919",
   "batch": "B-2026-202"
  },
  {
   "name": "زيت عافية لتر",
   "price": 98,
   "cost": 84,
   "qty": 24,
   "min": 8,
   "inDays": 200,
   "barcode": "622001015838",
   "batch": "B-2026-203"
  },
  {
   "name": "مكرونة 400 جم",
   "price": 18,
   "cost": 13,
   "qty": 80,
   "min": 20,
   "inDays": 240,
   "barcode": "622001023757",
   "batch": "B-2026-204"
  },
  {
   "name": "شاي العروسة 250 جم",
   "price": 78,
   "cost": 66,
   "qty": 16,
   "min": 6,
   "inDays": 400,
   "barcode": "622001031676",
   "batch": "B-2026-205"
  },
  {
   "name": "لبن جهينة لتر",
   "price": 44,
   "cost": 37,
   "qty": 12,
   "min": 10,
   "inDays": 9,
   "barcode": "622001039595",
   "batch": "B-2026-206"
  },
  {
   "name": "بيض طبق 30",
   "price": 170,
   "cost": 152,
   "qty": 8,
   "min": 5,
   "inDays": 20,
   "barcode": "622001047514",
   "batch": "B-2026-207"
  },
  {
   "name": "جبنة رومي 250 جم",
   "price": 125,
   "cost": 98,
   "qty": 5,
   "min": 6,
   "inDays": 60,
   "barcode": "622001055433",
   "batch": "B-2026-208"
  },
  {
   "name": "صابون سائل 1 لتر",
   "price": 55,
   "cost": 42,
   "qty": 14,
   "min": 4,
   "inDays": 500,
   "barcode": "622001063352",
   "batch": "B-2026-209"
  },
  {
   "name": "مياه 1.5 لتر",
   "price": 8,
   "cost": 5,
   "qty": 0,
   "min": 24,
   "inDays": 365,
   "barcode": "622001071271",
   "batch": "B-2026-210"
  },
  {
   "name": "عصير مانجو ١ لتر",
   "barcode": "622001099114",
   "price": 28,
   "cost": 20,
   "qty": 5,
   "min": 3,
   "inDays": -8,
   "supplier": "جهينة",
   "batch": "B-2025-311"
  }
 ],
 "payments": [
  {
   "r": 6,
   "amount": 170,
   "daysAgo": 3,
   "note": "دفعة على الحساب"
  },
  {
   "r": 7,
   "amount": 60,
   "daysAgo": 1,
   "note": "دفعة جزئية"
  }
 ],
 "sales": [
  {
   "r": 0,
   "qty": 6,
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
   "r": 3,
   "qty": 10,
   "pay": "cash",
   "daysAgo": 0
  },
  {
   "r": 6,
   "qty": 2,
   "pay": "credit",
   "daysAgo": 2
  },
  {
   "r": 5,
   "qty": 4,
   "pay": "cash",
   "daysAgo": 1
  },
  {
   "r": 1,
   "qty": 5,
   "pay": "cash",
   "daysAgo": 4
  }
 ],
 "att": []
},
 "sellTab": true,
 "dailyPrice": true,
 "scale": {
  "enabled": true,
  "mode": "weight"
 }
};

/* ---------- مميزات الماركت الخاصة ---------- */
window.DOMAIN.modules = (window.DOMAIN.modules || []).concat([
  {
    k: 'suppliers', t: 'list', label: 'الموردين', one: 'مورد', short: 'موردين',
    title: 'name',
    hint: 'مين بيورّد كل قسم ومواعيد التوريد',
    seed: [
      { name: 'جملة العبور', phone: '01000011111', kind: 'بقالة وألبان', note: 'توريد السبت والثلاثاء' },
      { name: 'سوق الخضار', phone: '01100022222', kind: 'خضار وفاكهة', note: 'كل يوم الصبح' },
      { name: 'شركة مشروبات', phone: '01200033333', kind: 'مشروبات', note: 'كل خميس' }
    ],
    fields: [
      { k: 'name', label: 'اسم المورد', type: 'text', req: true },
      { k: 'phone', label: 'الموبايل', type: 'tel' },
      { k: 'kind', label: 'بيورّد إيه', type: 'text' },
      { k: 'note', label: 'ملاحظات', type: 'note' }
    ]
  },
  {
    k: 'returns', t: 'list', label: 'المرتجعات', one: 'مرتجع', short: 'مرتجعات',
    title: 'title',
    hint: 'بضاعة راجعة من عميل — بحالتها وسببها',
    seed: [
      { title: 'لبن ١ لتر · منتهي الصلاحية', item: 'لبن ١ لتر', qty: 2, reason: 'منتهي الصلاحية', status: 'اتشال', date: '2026-12-29' },
      { title: 'شيبسي · مقفول ومش مفتوح', item: 'شيبسي', qty: 3, reason: 'العميل غيّر رأيه', status: 'رجع للمخزن', date: '2026-12-31' }
    ],
    fields: [
      { k: 'title', label: 'العنوان', type: 'text', req: true },
      { k: 'item', label: 'الصنف', type: 'text' },
      { k: 'qty', label: 'الكمية', type: 'num' },
      { k: 'reason', label: 'السبب', type: 'text' },
      { k: 'status', label: 'الحالة', type: 'text' },
      { k: 'date', label: 'التاريخ', type: 'date' }
    ]
  },
  {
    k: 'promos', t: 'list', label: 'العروض', one: 'عرض', short: 'عروض',
    title: 'name',
    hint: 'خصم على قسم أو صنف — من تاريخ لحد تاريخ',
    seed: [
      { name: 'خصم ١٥٪ على المنظفات', pct: 15, from: '2027-01-01', to: '2027-01-10', note: 'كل قسم المنظفات' },
      { name: 'عرض الألبان', pct: 10, from: '2027-01-05', to: '2027-01-12', note: 'لبن وزبادي' }
    ],
    fields: [
      { k: 'name', label: 'اسم العرض', type: 'text', req: true },
      { k: 'pct', label: 'نسبة الخصم %', type: 'num' },
      { k: 'from', label: 'من تاريخ', type: 'date' },
      { k: 'to', label: 'لحد تاريخ', type: 'date' },
      { k: 'note', label: 'تفاصيل', type: 'note' }
    ]
  }
]);
window.DOMAIN.tabs = (window.DOMAIN.tabs || []).concat(['suppliers', 'returns', 'promos']);
