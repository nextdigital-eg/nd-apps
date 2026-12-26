window.DOMAIN = {
 "slug": "vet",
 "name": "عيادة بيطرية برو",
 "sub": "حالات وحيوانات وتحصيل من الموبايل",
 "brand": "#064e3b",
 "brandDark": "#022c22",
 "brandSoft": "#d1fae5",
 "units": {
  "one": "حالة",
  "two": "حالتين",
  "many": "حالات"
 },
 "record": {
  "key": "cases",
  "label": "الحالات",
  "one": "حالة",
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
    "k": "animal",
    "label": "نوع الحيوان",
    "type": "text"
   },
   {
    "k": "nextService",
    "label": "تذكير الصيانة الجاية",
    "type": "date"
   },
   {
    "k": "fee",
    "label": "قيمة الكشف",
    "type": "num",
    "money": true
   }
  ]
 },
 "attendance": {
  "enabled": true,
  "label": "كشوفات النهاردة"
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
    "animal": "كلب",
    "fee": 300,
    "ago": {
     "nextService": -4
    }
   },
   {
    "name": "منى فتحي",
    "phone": "01277889900",
    "animal": "قطة",
    "fee": 250,
    "ago": {
     "nextService": -25
    }
   },
   {
    "name": "خالد عمر",
    "phone": "01155667788",
    "animal": "عصفور",
    "fee": 150,
    "ago": {
     "nextService": -11
    }
   },
   {
    "name": "سارة ياسر",
    "phone": "01555443322",
    "animal": "قطة",
    "fee": 250
   },
   {
    "name": "مصطفى عادل",
    "phone": "01099887766",
    "animal": "كلب",
    "fee": 400
   },
   {
    "name": "نورهان حسن",
    "phone": "01233445566",
    "animal": "أرنب",
    "fee": 200
   }
  ],
  "payments": [
   {
    "r": 1,
    "amount": 150,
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
   "mod": "cases",
   "field": "nextService",
   "label": "صيانة مستحقة"
  }
 }
};
