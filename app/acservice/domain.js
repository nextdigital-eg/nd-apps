window.DOMAIN = {
 "slug": "acservice",
 "name": "صيانة تكييف برو",
 "sub": "أوردرات صيانة وقطع غيار وحسابات",
 "brand": "#57534e",
 "brandDark": "#44403c",
 "brandSoft": "#e7e5e4",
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
    "label": "نوع الخدمة",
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
    "service": "تنظيف وشحن فريون",
    "total": 450,
    "ago": {
     "nextService": -4
    }
   },
   {
    "name": "منى فتحي",
    "phone": "01277889900",
    "service": "تركيب تكييف",
    "total": 900,
    "ago": {
     "nextService": -25
    }
   },
   {
    "name": "خالد عمر",
    "phone": "01155667788",
    "service": "صيانة دورية",
    "total": 300,
    "ago": {
     "nextService": -11
    }
   },
   {
    "name": "سارة ياسر",
    "phone": "01555443322",
    "service": "تغيير كباس",
    "total": 2200
   },
   {
    "name": "مصطفى عادل",
    "phone": "01099887766",
    "service": "تنظيف وشحن فريون",
    "total": 450
   },
   {
    "name": "نورهان حسن",
    "phone": "01233445566",
    "service": "فك وتركيب",
    "total": 700
   }
  ],
  "payments": [
   {
    "r": 1,
    "amount": 400,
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
