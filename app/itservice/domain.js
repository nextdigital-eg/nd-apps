window.DOMAIN = {
 "slug": "itservice",
 "name": "صيانة كمبيوتر برو",
 "sub": "أجهزة وأوردرات صيانة وحسابات",
 "brand": "#65a30d",
 "brandDark": "#4d7c0f",
 "brandSoft": "#ecfccb",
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
    "label": "العطل / الخدمة",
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
    "service": "تغيير هارد SSD",
    "total": 1400,
    "ago": {
     "nextService": -4
    }
   },
   {
    "name": "منى فتحي",
    "phone": "01277889900",
    "service": "صيانة وتنظيف لابتوب",
    "total": 400,
    "ago": {
     "nextService": -25
    }
   },
   {
    "name": "خالد عمر",
    "phone": "01155667788",
    "service": "تركيب ويندوز وبرامج",
    "total": 300,
    "ago": {
     "nextService": -11
    }
   },
   {
    "name": "سارة ياسر",
    "phone": "01555443322",
    "service": "تغيير شاشة لابتوب",
    "total": 2600
   },
   {
    "name": "مصطفى عادل",
    "phone": "01099887766",
    "service": "إصلاح بوردة",
    "total": 1800
   },
   {
    "name": "نورهان حسن",
    "phone": "01233445566",
    "service": "تركيب راوتر وشبكة",
    "total": 700
   }
  ],
  "payments": [
   {
    "r": 1,
    "amount": 200,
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
