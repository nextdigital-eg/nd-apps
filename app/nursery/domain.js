window.DOMAIN = {
 "slug": "nursery",
 "name": "حضانة برو", "demoName": "حضانة ديمو",
 "sub": "أطفال وحضور واشتراك شهري من الموبايل",
 "brand": "#7c3aed",
 "brandDark": "#5b21b6",
 "brandSoft": "#ede9fe",
 "units": {
  "one": "طفل",
  "two": "طفلين",
  "many": "أطفال"
 },
 "record": {
  "key": "kids",
  "label": "الأطفال",
  "one": "طفل",
  "title": "name",
  "sub": "phone",
  "fields": [
   {
    "k": "name",
    "label": "اسم الطفل",
    "type": "text",
    "req": true
   },
   {
    "k": "phone",
    "label": "موبايل ولي الأمر",
    "type": "tel"
   },
   {
    "k": "group",
    "label": "المجموعة",
    "type": "select",
    "options": [
     "حضانة",
     "KG1",
     "KG2"
    ]
   },
   {
    "k": "fee",
    "label": "الاشتراك الشهري",
    "type": "num",
    "money": true
   },
   {
    "k": "age",
    "label": "السن",
    "type": "num"
   },
   {
    "k": "guardian",
    "label": "ولي الأمر",
    "type": "text"
   },
   {
    "k": "allergy",
    "label": "حساسية/ملاحظات صحية",
    "type": "text"
   }
  ]
 },
 "attendance": {
  "enabled": true,
  "label": "حضور النهاردة"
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
   "name": "هبة عبد الله",
   "phone": "01020000000",
   "group": "حضانة",
   "fee": 1000,
   "daysAgo": 5
  },
  {
   "name": "خالد ياسر",
   "phone": "01120137731",
   "group": "KG1",
   "fee": 1200,
   "daysAgo": 9
  },
  {
   "name": "داليا شريف",
   "phone": "01220275462",
   "group": "KG2",
   "fee": 1400,
   "daysAgo": 13
  },
  {
   "name": "كريم فتحي",
   "phone": "01520413193",
   "group": "حضانة",
   "fee": 1000,
   "daysAgo": 17
  },
  {
   "name": "شيماء عبد الله",
   "phone": "01020550924",
   "group": "KG1",
   "fee": 1200,
   "daysAgo": 21
  },
  {
   "name": "طارق ياسر",
   "phone": "01120688655",
   "group": "KG2",
   "fee": 1400,
   "daysAgo": 25
  },
  {
   "name": "نادية شريف",
   "phone": "01220826386",
   "group": "حضانة",
   "fee": 1000,
   "daysAgo": 29
  },
  {
   "name": "حسام فتحي",
   "phone": "01520964117",
   "group": "KG1",
   "fee": 1200,
   "daysAgo": 33
  },
  {
   "name": "إيمان عبد الله",
   "phone": "01021101848",
   "group": "KG2",
   "fee": 1400,
   "daysAgo": 37
  },
  {
   "name": "إسلام ياسر",
   "phone": "01121239579",
   "group": "حضانة",
   "fee": 1000,
   "daysAgo": 41
  },
  {
   "name": "سلمى شريف",
   "phone": "01221377310",
   "group": "KG1",
   "fee": 1200,
   "daysAgo": 45
  },
  {
   "name": "شريف فتحي",
   "phone": "01521515041",
   "group": "KG2",
   "fee": 1400,
   "daysAgo": 49
  },
  {
   "name": "مي عبد الله",
   "phone": "01021652772",
   "group": "حضانة",
   "fee": 1000,
   "daysAgo": 53
  },
  {
   "name": "عادل ياسر",
   "phone": "01121790503",
   "group": "KG1",
   "fee": 1200,
   "daysAgo": 57
  },
  {
   "name": "غادة شريف",
   "phone": "01221928234",
   "group": "KG2",
   "fee": 1400,
   "daysAgo": 61
  },
  {
   "name": "هشام فتحي",
   "phone": "01522065965",
   "group": "حضانة",
   "fee": 1000,
   "daysAgo": 65
  },
  {
   "name": "نسمة عبد الله",
   "phone": "01022203696",
   "group": "KG1",
   "fee": 1200,
   "daysAgo": 69
  },
  {
   "name": "أنور ياسر",
   "phone": "01122341427",
   "group": "KG2",
   "fee": 1400,
   "daysAgo": 73
  },
  {
   "name": "أسماء شريف",
   "phone": "01222479158",
   "group": "حضانة",
   "fee": 1000,
   "daysAgo": 77
  },
  {
   "name": "فؤاد فتحي",
   "phone": "01522616889",
   "group": "KG1",
   "fee": 1200,
   "daysAgo": 81
  },
  {
   "name": "سمر عبد الله",
   "phone": "01022754620",
   "group": "KG2",
   "fee": 1400,
   "daysAgo": 85
  },
  {
   "name": "صلاح ياسر",
   "phone": "01122892351",
   "group": "حضانة",
   "fee": 1000,
   "daysAgo": 89
  },
  {
   "name": "شيرين شريف",
   "phone": "01223030082",
   "group": "KG1",
   "fee": 1200,
   "daysAgo": 93
  },
  {
   "name": "سعيد فتحي",
   "phone": "01523167813",
   "group": "KG2",
   "fee": 1400,
   "daysAgo": 7
  }
 ],
 "payments": [
  {
   "r": 0,
   "amount": 2400,
   "daysAgo": 20,
   "note": "شهرين"
  },
  {
   "r": 1,
   "amount": 1000,
   "daysAgo": 15,
   "note": "كاش"
  },
  {
   "r": 2,
   "amount": 1400,
   "daysAgo": 3,
   "note": "كاش"
  },
  {
   "r": 4,
   "amount": 1200,
   "daysAgo": 8,
   "note": "شهر"
  }
 ],
 "att": [
  {
   "r": 0
  },
  {
   "r": 1
  },
  {
   "r": 2
  },
  {
   "r": 3
  },
  {
   "r": 4
  },
  {
   "r": 5
  },
  {
   "r": 6
  },
  {
   "r": 7
  },
  {
   "r": 8
  },
  {
   "r": 9
  },
  {
   "r": 10
  },
  {
   "r": 11
  },
  {
   "r": 12
  },
  {
   "r": 13
  },
  {
   "r": 14
  },
  {
   "r": 15
  },
  {
   "r": 16
  },
  {
   "r": 17
  },
  {
   "r": 6,
   "daysAgo": 1
  },
  {
   "r": 7,
   "daysAgo": 1
  },
  {
   "r": 8,
   "daysAgo": 1
  },
  {
   "r": 9,
   "daysAgo": 1
  },
  {
   "r": 10,
   "daysAgo": 1
  },
  {
   "r": 11,
   "daysAgo": 1
  },
  {
   "r": 12,
   "daysAgo": 1
  },
  {
   "r": 13,
   "daysAgo": 1
  },
  {
   "r": 14,
   "daysAgo": 1
  },
  {
   "r": 15,
   "daysAgo": 1
  },
  {
   "r": 16,
   "daysAgo": 1
  },
  {
   "r": 17,
   "daysAgo": 1
  },
  {
   "r": 18,
   "daysAgo": 1
  },
  {
   "r": 19,
   "daysAgo": 1
  }
 ],
 "sales": [],
 "mods": {
  "daily": [
   {
    "r": 0,
    "childName": "هبة عبد الله",
    "meal": "أكل كويس",
    "sleep": "نام قليل",
    "mood": "مبسوط",
    "note": "شارك في النشاط",
    "daysAgo": 0
   },
   {
    "r": 1,
    "childName": "خالد ياسر",
    "meal": "أكل نص",
    "sleep": "نام كويس",
    "mood": "تعبان شوية",
    "note": "كان تعبان شوية",
    "daysAgo": 0
   },
   {
    "r": 2,
    "childName": "داليا شريف",
    "meal": "أكل كويس",
    "sleep": "مش نام",
    "mood": "مبسوط",
    "note": "لعب مع أصحابه",
    "daysAgo": 0
   },
   {
    "r": 3,
    "childName": "كريم فتحي",
    "meal": "رفض الأكل",
    "sleep": "نام كويس",
    "mood": "عادي",
    "note": "رسم ولوّن",
    "daysAgo": 0
   },
   {
    "r": 4,
    "childName": "شيماء عبد الله",
    "meal": "أكل كويس",
    "sleep": "نام قليل",
    "mood": "مبسوط",
    "note": "اتكلم كتير النهاردة",
    "daysAgo": 0
   },
   {
    "r": 5,
    "childName": "طارق ياسر",
    "meal": "أكل نص",
    "sleep": "نام كويس",
    "mood": "تعبان شوية",
    "note": "شارك في النشاط",
    "daysAgo": 0
   },
   {
    "r": 6,
    "childName": "نادية شريف",
    "meal": "أكل كويس",
    "sleep": "مش نام",
    "mood": "مبسوط",
    "note": "كان تعبان شوية",
    "daysAgo": 0
   },
   {
    "r": 7,
    "childName": "حسام فتحي",
    "meal": "رفض الأكل",
    "sleep": "نام كويس",
    "mood": "عادي",
    "note": "لعب مع أصحابه",
    "daysAgo": 0
   },
   {
    "r": 8,
    "childName": "إيمان عبد الله",
    "meal": "أكل كويس",
    "sleep": "نام قليل",
    "mood": "مبسوط",
    "note": "رسم ولوّن",
    "daysAgo": 0
   },
   {
    "r": 9,
    "childName": "إسلام ياسر",
    "meal": "أكل نص",
    "sleep": "نام كويس",
    "mood": "تعبان شوية",
    "note": "اتكلم كتير النهاردة",
    "daysAgo": 0
   },
   {
    "r": 10,
    "childName": "سلمى شريف",
    "meal": "أكل كويس",
    "sleep": "مش نام",
    "mood": "مبسوط",
    "note": "شارك في النشاط",
    "daysAgo": 0
   },
   {
    "r": 11,
    "childName": "شريف فتحي",
    "meal": "رفض الأكل",
    "sleep": "نام كويس",
    "mood": "عادي",
    "note": "كان تعبان شوية",
    "daysAgo": 0
   },
   {
    "r": 12,
    "childName": "مي عبد الله",
    "meal": "أكل كويس",
    "sleep": "نام قليل",
    "mood": "مبسوط",
    "note": "لعب مع أصحابه",
    "daysAgo": 0
   },
   {
    "r": 13,
    "childName": "عادل ياسر",
    "meal": "أكل نص",
    "sleep": "نام كويس",
    "mood": "تعبان شوية",
    "note": "رسم ولوّن",
    "daysAgo": 0
   },
   {
    "r": 14,
    "childName": "غادة شريف",
    "meal": "أكل كويس",
    "sleep": "مش نام",
    "mood": "مبسوط",
    "note": "اتكلم كتير النهاردة",
    "daysAgo": 0
   },
   {
    "r": 15,
    "childName": "هشام فتحي",
    "meal": "رفض الأكل",
    "sleep": "نام كويس",
    "mood": "عادي",
    "note": "شارك في النشاط",
    "daysAgo": 0
   },
   {
    "r": 16,
    "childName": "نسمة عبد الله",
    "meal": "أكل كويس",
    "sleep": "نام قليل",
    "mood": "مبسوط",
    "note": "كان تعبان شوية",
    "daysAgo": 0
   },
   {
    "r": 17,
    "childName": "أنور ياسر",
    "meal": "أكل نص",
    "sleep": "نام كويس",
    "mood": "تعبان شوية",
    "note": "لعب مع أصحابه",
    "daysAgo": 0
   },
   {
    "r": 18,
    "childName": "أسماء شريف",
    "meal": "أكل كويس",
    "sleep": "مش نام",
    "mood": "مبسوط",
    "note": "رسم ولوّن",
    "daysAgo": 0
   },
   {
    "r": 19,
    "childName": "فؤاد فتحي",
    "meal": "رفض الأكل",
    "sleep": "نام كويس",
    "mood": "عادي",
    "note": "اتكلم كتير النهاردة",
    "daysAgo": 0
   },
   {
    "r": 20,
    "childName": "سمر عبد الله",
    "meal": "أكل كويس",
    "sleep": "نام قليل",
    "mood": "مبسوط",
    "note": "شارك في النشاط",
    "daysAgo": 0
   },
   {
    "r": 21,
    "childName": "صلاح ياسر",
    "meal": "أكل نص",
    "sleep": "نام كويس",
    "mood": "تعبان شوية",
    "note": "كان تعبان شوية",
    "daysAgo": 0
   },
   {
    "r": 22,
    "childName": "شيرين شريف",
    "meal": "أكل كويس",
    "sleep": "مش نام",
    "mood": "مبسوط",
    "note": "لعب مع أصحابه",
    "daysAgo": 0
   },
   {
    "r": 23,
    "childName": "سعيد فتحي",
    "meal": "رفض الأكل",
    "sleep": "نام كويس",
    "mood": "عادي",
    "note": "رسم ولوّن",
    "daysAgo": 0
   },
   {
    "r": 0,
    "childName": "هبة عبد الله",
    "meal": "أكل كويس",
    "sleep": "نام كويس",
    "mood": "مبسوط",
    "note": "لعب مع أصحابه",
    "daysAgo": 1
   },
   {
    "r": 1,
    "childName": "خالد ياسر",
    "meal": "رفض الأكل",
    "sleep": "نام قليل",
    "mood": "عادي",
    "note": "رسم ولوّن",
    "daysAgo": 1
   },
   {
    "r": 2,
    "childName": "داليا شريف",
    "meal": "أكل كويس",
    "sleep": "نام كويس",
    "mood": "مبسوط",
    "note": "اتكلم كتير النهاردة",
    "daysAgo": 1
   },
   {
    "r": 3,
    "childName": "كريم فتحي",
    "meal": "أكل نص",
    "sleep": "مش نام",
    "mood": "تعبان شوية",
    "note": "شارك في النشاط",
    "daysAgo": 1
   },
   {
    "r": 4,
    "childName": "شيماء عبد الله",
    "meal": "أكل كويس",
    "sleep": "نام كويس",
    "mood": "مبسوط",
    "note": "كان تعبان شوية",
    "daysAgo": 1
   },
   {
    "r": 5,
    "childName": "طارق ياسر",
    "meal": "رفض الأكل",
    "sleep": "نام قليل",
    "mood": "عادي",
    "note": "لعب مع أصحابه",
    "daysAgo": 1
   },
   {
    "r": 6,
    "childName": "نادية شريف",
    "meal": "أكل كويس",
    "sleep": "نام كويس",
    "mood": "مبسوط",
    "note": "رسم ولوّن",
    "daysAgo": 1
   },
   {
    "r": 7,
    "childName": "حسام فتحي",
    "meal": "أكل نص",
    "sleep": "مش نام",
    "mood": "تعبان شوية",
    "note": "اتكلم كتير النهاردة",
    "daysAgo": 1
   },
   {
    "r": 8,
    "childName": "إيمان عبد الله",
    "meal": "أكل كويس",
    "sleep": "نام كويس",
    "mood": "مبسوط",
    "note": "شارك في النشاط",
    "daysAgo": 1
   },
   {
    "r": 9,
    "childName": "إسلام ياسر",
    "meal": "رفض الأكل",
    "sleep": "نام قليل",
    "mood": "عادي",
    "note": "كان تعبان شوية",
    "daysAgo": 1
   }
  ],
  "pickup": [
   {
    "r": 0,
    "childName": "هبة عبد الله",
    "by": "والدته — أ. منى",
    "relation": "أم",
    "card": "بطاقة 5",
    "time": "14:00",
    "daysAgo": 0
   },
   {
    "r": 1,
    "childName": "خالد ياسر",
    "by": "والده — م. أشرف",
    "relation": "أب",
    "card": "بطاقة 6",
    "time": "15:15",
    "daysAgo": 0
   },
   {
    "r": 2,
    "childName": "داليا شريف",
    "by": "عمه — م. سامح",
    "relation": "عم",
    "card": "بطاقة 7",
    "time": "16:30",
    "daysAgo": 0
   },
   {
    "r": 3,
    "childName": "كريم فتحي",
    "by": "خالته — أ. هبة",
    "relation": "خالة",
    "card": "بطاقة 8",
    "time": "14:45",
    "daysAgo": 0
   },
   {
    "r": 4,
    "childName": "شيماء عبد الله",
    "by": "جده — م. سيد",
    "relation": "جد",
    "card": "بطاقة 9",
    "time": "15:00",
    "daysAgo": 0
   },
   {
    "r": 5,
    "childName": "طارق ياسر",
    "by": "والدته — أ. منى",
    "relation": "أم",
    "card": "بطاقة 10",
    "time": "16:15",
    "daysAgo": 0
   },
   {
    "r": 6,
    "childName": "نادية شريف",
    "by": "والده — م. أشرف",
    "relation": "أب",
    "card": "بطاقة 11",
    "time": "14:30",
    "daysAgo": 0
   },
   {
    "r": 7,
    "childName": "حسام فتحي",
    "by": "عمه — م. سامح",
    "relation": "عم",
    "card": "بطاقة 12",
    "time": "15:45",
    "daysAgo": 0
   },
   {
    "r": 8,
    "childName": "إيمان عبد الله",
    "by": "خالته — أ. هبة",
    "relation": "خالة",
    "card": "بطاقة 13",
    "time": "16:00",
    "daysAgo": 0
   },
   {
    "r": 9,
    "childName": "إسلام ياسر",
    "by": "جده — م. سيد",
    "relation": "جد",
    "card": "بطاقة 14",
    "time": "14:15",
    "daysAgo": 0
   },
   {
    "r": 10,
    "childName": "سلمى شريف",
    "by": "والدته — أ. منى",
    "relation": "أم",
    "card": "بطاقة 15",
    "time": "15:30",
    "daysAgo": 0
   },
   {
    "r": 11,
    "childName": "شريف فتحي",
    "by": "والده — م. أشرف",
    "relation": "أب",
    "card": "بطاقة 16",
    "time": "16:45",
    "daysAgo": 0
   },
   {
    "r": 12,
    "childName": "مي عبد الله",
    "by": "عمه — م. سامح",
    "relation": "عم",
    "card": "بطاقة 17",
    "time": "14:00",
    "daysAgo": 0
   },
   {
    "r": 13,
    "childName": "عادل ياسر",
    "by": "خالته — أ. هبة",
    "relation": "خالة",
    "card": "بطاقة 18",
    "time": "15:15",
    "daysAgo": 0
   }
  ],
  "fees": [
   {
    "r": 0,
    "childName": "هبة عبد الله",
    "plan": "مصروفات شهرية",
    "price": 2500,
    "everyMonths": 1,
    "inDays": -6,
    "visits": 1
   },
   {
    "r": 1,
    "childName": "خالد ياسر",
    "plan": "أنشطة",
    "price": 400,
    "everyMonths": 3,
    "inDays": -3,
    "visits": 2
   },
   {
    "r": 2,
    "childName": "داليا شريف",
    "plan": "زي مدرسي",
    "price": 800,
    "everyMonths": 3,
    "inDays": 0,
    "visits": 3
   },
   {
    "r": 3,
    "childName": "كريم فتحي",
    "plan": "مصروفات شهرية",
    "price": 2500,
    "everyMonths": 1,
    "inDays": 3,
    "visits": 1
   },
   {
    "r": 4,
    "childName": "شيماء عبد الله",
    "plan": "أنشطة",
    "price": 400,
    "everyMonths": 3,
    "inDays": 6,
    "visits": 2
   },
   {
    "r": 5,
    "childName": "طارق ياسر",
    "plan": "زي مدرسي",
    "price": 800,
    "everyMonths": 3,
    "inDays": 9,
    "visits": 3
   },
   {
    "r": 6,
    "childName": "نادية شريف",
    "plan": "مصروفات شهرية",
    "price": 2500,
    "everyMonths": 1,
    "inDays": 12,
    "visits": 1
   },
   {
    "r": 7,
    "childName": "حسام فتحي",
    "plan": "أنشطة",
    "price": 400,
    "everyMonths": 3,
    "inDays": 15,
    "visits": 2
   },
   {
    "r": 8,
    "childName": "إيمان عبد الله",
    "plan": "زي مدرسي",
    "price": 800,
    "everyMonths": 3,
    "inDays": 18,
    "visits": 3
   },
   {
    "r": 9,
    "childName": "إسلام ياسر",
    "plan": "مصروفات شهرية",
    "price": 2500,
    "everyMonths": 1,
    "inDays": 21,
    "visits": 1
   },
   {
    "r": 10,
    "childName": "سلمى شريف",
    "plan": "أنشطة",
    "price": 400,
    "everyMonths": 3,
    "inDays": 24,
    "visits": 2
   },
   {
    "r": 11,
    "childName": "شريف فتحي",
    "plan": "زي مدرسي",
    "price": 800,
    "everyMonths": 3,
    "inDays": 27,
    "visits": 3
   }
  ],
  "incidents": [
   {
    "r": 1,
    "name": "خبط في ركبته",
    "kind": "إصابة بسيطة",
    "action": "كمادة + إبلاغ الأم",
    "by": "أ. سارة",
    "daysAgo": 1
   },
   {
    "r": 7,
    "name": "حرارة خفيفة",
    "kind": "تعب",
    "action": "إبلاغ الأم واستراحة",
    "by": "أ. هبة",
    "daysAgo": 3
   },
   {
    "r": 12,
    "name": "نزلة معوية",
    "kind": "تعب",
    "action": "إبلاغ الأم",
    "by": "أ. سارة",
    "daysAgo": 6
   }
  ],
  "staff": [
   {
    "name": "أ. سارة",
    "phone": "01011226600",
    "role": "فصل صغير"
   },
   {
    "name": "أ. هبة",
    "phone": "01122337711",
    "role": "فصل كبير"
   },
   {
    "name": "أ. نهى",
    "phone": "01233448822",
    "role": "KG2"
   },
   {
    "name": "أ. دعاء",
    "phone": "01544559933",
    "role": "مسؤولة أكل"
   }
  ]
 }
},
 "mods": [
  {
   "k": "daily",
   "t": "list",
   "label": "التقرير اليومي",
   "one": "تقرير",
   "title": "childName",
   "sub": "meal",
   "home": true,
   "homeTitle": "تقارير النهاردة",
   "hint": "أكل ونوم ومزاج — بيتابعت لولي الأمر",
   "fields": [
    {
     "k": "meal",
     "label": "الأكل",
     "type": "select",
     "options": [
      "أكل كويس",
      "أكل نص",
      "رفض"
     ]
    },
    {
     "k": "sleep",
     "label": "النوم",
     "type": "select",
     "options": [
      "نام كويس",
      "نام قليل",
      "مش نام"
     ]
    },
    {
     "k": "mood",
     "label": "المزاج",
     "type": "select",
     "options": [
      "مبسوط",
      "عادي",
      "متضايق"
     ]
    },
    {
     "k": "note",
     "label": "ملاحظة"
    }
   ]
  },
  {
   "k": "pickup",
   "t": "list",
   "label": "الاستلام الآمن",
   "one": "استلام",
   "title": "childName",
   "sub": "by",
   "home": true,
   "homeTitle": "استلام النهاردة",
   "hint": "مين استلم الطفل وامتى",
   "fields": [
    {
     "k": "by",
     "label": "استلمه مين",
     "req": true
    },
    {
     "k": "relation",
     "label": "صلة القرابة"
    },
    {
     "k": "card",
     "label": "بطاقة الاستلام"
    },
    {
     "k": "time",
     "label": "الوقت"
    }
   ]
  },
  {
   "k": "fees",
   "t": "recur",
   "label": "المصروفات والأقساط",
   "one": "قسط",
   "title": "childName",
   "sub": "plan",
   "home": true,
   "homeTitle": "أقساط مستحقة",
   "soonDays": 10,
   "fields": [
    {
     "k": "plan",
     "label": "النوع",
     "type": "select",
     "options": [
      "مصروفات شهرية",
      "قسط ترم",
      "أنشطة"
     ]
    }
   ],
   "priceLabel": "قيمة القسط",
   "wa": "أهلاً {name}، مصروفات {item} في {shop} مستحقة {date} بمبلغ {price}."
  },
  {
   "k": "incidents",
   "t": "list",
   "label": "ملاحظات وحوادث",
   "one": "ملاحظة",
   "hint": "أي حادث أو حرارة أو دواء — يتسجل فورًا",
   "fields": [
    {
     "k": "name",
     "label": "الملاحظة",
     "req": true
    },
    {
     "k": "kind",
     "label": "النوع",
     "type": "select",
     "options": [
      "إصابة بسيطة",
      "حرارة",
      "دواء",
      "سلوك",
      "شكوى"
     ]
    },
    {
     "k": "action",
     "label": "الإجراء"
    },
    {
     "k": "by",
     "label": "المسؤول"
    }
   ]
  },
  {
   "k": "staff",
   "t": "list",
   "label": "المدرسات",
   "one": "مدرسة",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "الاسم",
     "req": true
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    },
    {
     "k": "role",
     "label": "الدور"
    }
   ]
  },
  {"seed": [
    {"name": "اشتراك شهري", "price": 2500},
    {"name": "نصف يوم", "price": 1600},
    {"name": "رسوم تسجيل", "price": 500},
    {"name": "وجبات — شهر", "price": 600},
    {"name": "أنشطة إضافية", "price": 400}
   ], 
   "k": "procs",
   "t": "part",
   "label": "الخدمات والأسعار",
   "one": "خدمة",
   "title": "name",
   "price": "price",
   "priceLabel": "السعر",
   "nav": true,
   "fields": [
    {"k": "name", "label": "اسم الخدمة", "type": "text", "req": true},
    {"k": "price", "label": "السعر", "type": "num", "money": true},
    {"k": "unit", "label": "الوحدة", "type": "text"}
   ]
  }
 ],
 "tabs": [
  "daily",
  "pickup",
  "fees"
 ]
};
