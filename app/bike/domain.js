window.DOMAIN = {
 "slug": "bike",
 "name": "صيانة دراجات برو",
 "sub": "أوردرات صيانة دراجات وتحصيل من الموبايل",
 "brand": "#ea580c",
 "brandDark": "#c2410c",
 "brandSoft": "#ffedd5",
 "units": {
  "one": "أوردر",
  "two": "أوردرين",
  "many": "أوردرات"
 },
 "record": {
  "key": "orders",
  "label": "الأوردرات",
  "one": "أوردر",
  "title": "name",
  "sub": "phone",
  "fields": [
   {
    "k": "name",
    "label": "اسم العميل",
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
    "label": "نوع الصيانة",
    "type": "text"
   },
   {
    "k": "nextService",
    "label": "تذكير الصيانة الجاية",
    "type": "date"
   },
   {
    "k": "total",
    "label": "قيمة الأوردر",
    "type": "num",
    "money": true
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
  "enabled": false
 },
 "stock": {
  "enabled": false
 },
 "seed": {
  "records": [
   {
    "name": "أحمد سمير",
    "phone": "01011223344",
    "service": "ضبط فرامل وتشحيم",
    "total": 150,
    "ago": {
     "nextService": -4
    }
   },
   {
    "name": "منى فتحي",
    "phone": "01277889900",
    "service": "تغيير كاوتش",
    "total": 300,
    "ago": {
     "nextService": -25
    }
   },
   {
    "name": "خالد عمر",
    "phone": "01155667788",
    "service": "صيانة كاملة",
    "total": 450,
    "ago": {
     "nextService": -11
    }
   },
   {
    "name": "سارة ياسر",
    "phone": "01555443322",
    "service": "تغيير سلسلة",
    "total": 250
   },
   {
    "name": "مصطفى عادل",
    "phone": "01099887766",
    "service": "إصلاح عجلة",
    "total": 90
   },
   {
    "name": "نورهان حسن",
    "phone": "01233445566",
    "service": "تركيب إكسسوارات",
    "total": 200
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
    "r": 5,
    "amount": 100,
    "daysAgo": 1,
    "note": "دفعة جزئية"
   }
  ],
  "sales": [],
  "att": []
 },
 "ext": {
  "maintenance": {
   "mod": "orders",
   "field": "nextService",
   "label": "صيانة مستحقة"
  }
 }
};
