window.DOMAIN = {
 "slug": "appliances",
 "name": "صيانة أجهزة برو",
 "sub": "أوردرات صيانة أجهزة منزلية وتحصيل",
 "brand": "#713f12",
 "brandDark": "#54300c",
 "brandSoft": "#fef9c3",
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
    "label": "الجهاز والعطل",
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
    "service": "غسالة — تغيير طلمبة",
    "total": 700,
    "ago": {
     "nextService": -4
    }
   },
   {
    "name": "منى فتحي",
    "phone": "01277889900",
    "service": "تلاجة — شحن فريون",
    "total": 950,
    "ago": {
     "nextService": -25
    }
   },
   {
    "name": "خالد عمر",
    "phone": "01155667788",
    "service": "بوتاجاز — صيانة شعلة",
    "total": 300,
    "ago": {
     "nextService": -11
    }
   },
   {
    "name": "سارة ياسر",
    "phone": "01555443322",
    "service": "مكيف — تغيير كباس",
    "total": 3200
   },
   {
    "name": "مصطفى عادل",
    "phone": "01099887766",
    "service": "ميكروويف — إصلاح بوردة",
    "total": 600
   },
   {
    "name": "نورهان حسن",
    "phone": "01233445566",
    "service": "سخان — تغيير هيتر",
    "total": 550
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
    "amount": 250,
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
