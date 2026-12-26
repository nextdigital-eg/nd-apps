window.DOMAIN = {
 "slug": "dental",
 "name": "أسنان برو",
 "sub": "مرضى وجلسات وحسابات من الموبايل",
 "brand": "#0d9488",
 "brandDark": "#0f766e",
 "brandSoft": "#ccfbf1",
 "units": {
  "one": "مريض",
  "two": "مريضين",
  "many": "مرضى"
 },
 "record": {
  "key": "patients",
  "label": "المرضى",
  "one": "مريض",
  "title": "name",
  "sub": "phone",
  "fields": [
   {
    "k": "name",
    "label": "اسم المريض",
    "type": "text",
    "req": true
   },
   {
    "k": "phone",
    "label": "الموبايل",
    "type": "text"
   },
   {
    "k": "case",
    "label": "نوع الحالة",
    "type": "text"
   },
   {
    "k": "nextService",
    "label": "تذكير الصيانة الجاية",
    "type": "date"
   },
   {
    "k": "fee",
    "label": "قيمة الجلسة",
    "type": "num",
    "money": true
   }
  ]
 },
 "attendance": {
  "enabled": true,
  "label": "جلسات النهاردة"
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
    "case": "حشو ضرس",
    "fee": 800,
    "ago": {
     "nextService": -4
    }
   },
   {
    "name": "منى فتحي",
    "phone": "01277889900",
    "case": "تنظيف جير",
    "fee": 600,
    "ago": {
     "nextService": -25
    }
   },
   {
    "name": "خالد عمر",
    "phone": "01155667788",
    "case": "خلع ضرس عقل",
    "fee": 1500,
    "ago": {
     "nextService": -11
    }
   },
   {
    "name": "سارة ياسر",
    "phone": "01555443322",
    "case": "تركيب تاج",
    "fee": 3500
   },
   {
    "name": "مصطفى عادل",
    "phone": "01099887766",
    "case": "حشو عصب",
    "fee": 2500
   },
   {
    "name": "نورهان حسن",
    "phone": "01233445566",
    "case": "تقويم أسنان",
    "fee": 9000
   }
  ],
  "payments": [
   {
    "r": 1,
    "amount": 300,
    "daysAgo": 2,
    "note": "دفعة على الحساب"
   },
   {
    "r": 5,
    "amount": 3000,
    "daysAgo": 1,
    "note": "دفعة أولى تقويم"
   }
  ],
  "sales": [],
  "att": []
 },
 "ext": {
  "maintenance": {
   "mod": "patients",
   "field": "nextService",
   "label": "صيانة مستحقة"
  }
 }
};
