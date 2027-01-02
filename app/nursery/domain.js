window.DOMAIN = {
 "slug": "nursery",
 "name": "حضانة برو", "demoName": "حضانة النجوم",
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
   "name": "ملك رمضان",
   "phone": "01020000000",
   "group": "حضانة",
   "fee": 1000,
   "daysAgo": 5
  },
  {
   "name": "يارا ماهر",
   "phone": "01120137731",
   "group": "KG1",
   "fee": 1200,
   "daysAgo": 9
  },
  {
   "name": "سلمى حسن",
   "phone": "01220275462",
   "group": "KG2",
   "fee": 1400,
   "daysAgo": 13
  },
  {
   "name": "أسماء عبد الله",
   "phone": "01520413193",
   "group": "حضانة",
   "fee": 1000,
   "daysAgo": 17
  },
  {
   "name": "رانيا عبد الرحمن",
   "phone": "01020550924",
   "group": "KG1",
   "fee": 1200,
   "daysAgo": 21
  },
  {
   "name": "سارة عبد الرحمن",
   "phone": "01120688655",
   "group": "KG2",
   "fee": 1400,
   "daysAgo": 25
  },
  {
   "name": "جمال عبد الرحمن",
   "phone": "01220826386",
   "group": "حضانة",
   "fee": 1000,
   "daysAgo": 29
  },
  {
   "name": "بوسي سعيد",
   "phone": "01520964117",
   "group": "KG1",
   "fee": 1200,
   "daysAgo": 33
  },
  {
   "name": "صلاح كامل",
   "phone": "01021101848",
   "group": "KG2",
   "fee": 1400,
   "daysAgo": 37
  },
  {
   "name": "أسماء عبد العزيز",
   "phone": "01121239579",
   "group": "حضانة",
   "fee": 1000,
   "daysAgo": 41
  },
  {
   "name": "كارول إبراهيم",
   "phone": "01221377310",
   "group": "KG1",
   "fee": 1200,
   "daysAgo": 45
  },
  {
   "name": "سمية عبد العزيز",
   "phone": "01521515041",
   "group": "KG2",
   "fee": 1400,
   "daysAgo": 49
  },
  {
   "name": "حنان زكي",
   "phone": "01021652772",
   "group": "حضانة",
   "fee": 1000,
   "daysAgo": 53
  },
  {
   "name": "حمزة ياسر",
   "phone": "01121790503",
   "group": "KG1",
   "fee": 1200,
   "daysAgo": 57
  },
  {
   "name": "أنس شريف",
   "phone": "01221928234",
   "group": "KG2",
   "fee": 1400,
   "daysAgo": 61
  },
  {
   "name": "ريان صبري",
   "phone": "01522065965",
   "group": "حضانة",
   "fee": 1000,
   "daysAgo": 65
  },
  {
   "name": "زياد مصطفى",
   "phone": "01022203696",
   "group": "KG1",
   "fee": 1200,
   "daysAgo": 69
  },
  {
   "name": "سامح عبد الله",
   "phone": "01122341427",
   "group": "KG2",
   "fee": 1400,
   "daysAgo": 73
  },
  {
   "name": "صلاح أنور",
   "phone": "01222479158",
   "group": "حضانة",
   "fee": 1000,
   "daysAgo": 77
  },
  {
   "name": "عبد الله فتحي",
   "phone": "01522616889",
   "group": "KG1",
   "fee": 1200,
   "daysAgo": 81
  },
  {
   "name": "مصعب فؤاد",
   "phone": "01022754620",
   "group": "KG2",
   "fee": 1400,
   "daysAgo": 85
  },
  {
   "name": "بوسي عبد الله",
   "phone": "01122892351",
   "group": "حضانة",
   "fee": 1000,
   "daysAgo": 89
  },
  {
   "name": "باسم أنور",
   "phone": "01223030082",
   "group": "KG1",
   "fee": 1200,
   "daysAgo": 93
  },
  {
   "name": "حسام السيد",
   "phone": "01523167813",
   "group": "KG2",
   "fee": 1400,
   "daysAgo": 7
  }
 ],
 "payments": [
  {
   "r": 3,
   "amount": 1000,
   "daysAgo": 4
  },
  {
   "r": 5,
   "amount": 1400,
   "daysAgo": 6
  },
  {
   "r": 6,
   "amount": 1000,
   "daysAgo": 7
  },
  {
   "r": 8,
   "amount": 1400,
   "daysAgo": 9
  },
  {
   "r": 9,
   "amount": 1000,
   "daysAgo": 10
  },
  {
   "r": 10,
   "amount": 1200,
   "daysAgo": 1
  },
  {
   "r": 11,
   "amount": 1400,
   "daysAgo": 2
  },
  {
   "r": 12,
   "amount": 1000,
   "daysAgo": 3
  },
  {
   "r": 13,
   "amount": 1200,
   "daysAgo": 4
  },
  {
   "r": 15,
   "amount": 1000,
   "daysAgo": 6
  },
  {
   "r": 16,
   "amount": 1200,
   "daysAgo": 7
  },
  {
   "r": 17,
   "amount": 1400,
   "daysAgo": 8
  },
  {
   "r": 18,
   "amount": 1000,
   "daysAgo": 9
  },
  {
   "r": 19,
   "amount": 1200,
   "daysAgo": 10
  },
  {
   "r": 20,
   "amount": 1400,
   "daysAgo": 1
  },
  {
   "r": 21,
   "amount": 1000,
   "daysAgo": 2
  },
  {
   "r": 23,
   "amount": 1400,
   "daysAgo": 4
  },
  {
   "r": 24,
   "amount": 2500,
   "daysAgo": 5
  },
  {
   "r": 25,
   "amount": 400,
   "daysAgo": 6
  },
  {
   "r": 26,
   "amount": 800,
   "daysAgo": 7
  },
  {
   "r": 27,
   "amount": 2500,
   "daysAgo": 8
  },
  {
   "r": 28,
   "amount": 400,
   "daysAgo": 9
  },
  {
   "r": 29,
   "amount": 800,
   "daysAgo": 10
  },
  {
   "r": 30,
   "amount": 2500,
   "daysAgo": 1
  },
  {
   "r": 31,
   "amount": 400,
   "daysAgo": 2
  },
  {
   "r": 32,
   "amount": 800,
   "daysAgo": 3
  },
  {
   "r": 33,
   "amount": 2500,
   "daysAgo": 4
  },
  {
   "r": 34,
   "amount": 400,
   "daysAgo": 5
  },
  {
   "r": 35,
   "amount": 800,
   "daysAgo": 6
  },
  {
   "r": 36,
   "amount": 2500,
   "daysAgo": 7
  },
  {
   "r": 37,
   "amount": 1600,
   "daysAgo": 8
  },
  {
   "r": 38,
   "amount": 500,
   "daysAgo": 9
  },
  {
   "r": 39,
   "amount": 600,
   "daysAgo": 10
  },
  {
   "r": 40,
   "amount": 400,
   "daysAgo": 1
  },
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
 "att": [{"r": 1}, {"r": 2}, {"r": 3}, {"r": 4}, {"r": 5}, {"r": 6}, {"r": 0, "daysAgo": 1}, {"r": 1, "daysAgo": 1}, {"r": 3, "daysAgo": 1}, {"r": 4, "daysAgo": 1}, {"r": 5, "daysAgo": 1}, {"r": 6, "daysAgo": 1}, {"r": 7, "daysAgo": 1}, {"r": 0, "daysAgo": 2}, {"r": 1, "daysAgo": 2}, {"r": 2, "daysAgo": 2}, {"r": 3, "daysAgo": 2}, {"r": 4, "daysAgo": 2}, {"r": 6, "daysAgo": 2}, {"r": 7, "daysAgo": 2}, {"r": 0, "daysAgo": 3}, {"r": 2, "daysAgo": 3}, {"r": 3, "daysAgo": 3}, {"r": 5, "daysAgo": 3}, {"r": 6, "daysAgo": 3}, {"r": 7, "daysAgo": 3}, {"r": 0, "daysAgo": 4}, {"r": 1, "daysAgo": 4}, {"r": 2, "daysAgo": 4}, {"r": 4, "daysAgo": 4}, {"r": 5, "daysAgo": 4}, {"r": 6, "daysAgo": 4}, {"r": 7, "daysAgo": 4}, {"r": 0, "daysAgo": 5}, {"r": 1, "daysAgo": 5}, {"r": 2, "daysAgo": 5}, {"r": 3, "daysAgo": 5}, {"r": 4, "daysAgo": 5}, {"r": 5, "daysAgo": 5}, {"r": 7, "daysAgo": 5}, {"r": 7, "s": "absent"}, {"r": 0, "s": "absent"}],
 "sales": [],
 "mods": {
  "daily": [
   {
    "r": 0,
    "childName": "ملك رمضان",
    "meal": "أكل كويس",
    "sleep": "نام قليل",
    "mood": "مبسوط",
    "note": "شارك في النشاط",
    "date": "2026-12-31"
   },
   {
    "r": 1,
    "childName": "يارا ماهر",
    "meal": "أكل نص",
    "sleep": "نام كويس",
    "mood": "تعبان شوية",
    "note": "كان تعبان شوية",
    "date": "2026-12-31"
   },
   {
    "r": 2,
    "childName": "سلمى حسن",
    "meal": "أكل كويس",
    "sleep": "مش نام",
    "mood": "مبسوط",
    "note": "لعب مع أصحابه",
    "date": "2026-12-31"
   },
   {
    "r": 3,
    "childName": "أسماء عبد الله",
    "meal": "رفض الأكل",
    "sleep": "نام كويس",
    "mood": "عادي",
    "note": "رسم ولوّن",
    "date": "2026-12-31"
   },
   {
    "r": 4,
    "childName": "رانيا عبد الرحمن",
    "meal": "أكل كويس",
    "sleep": "نام قليل",
    "mood": "مبسوط",
    "note": "اتكلم كتير النهاردة",
    "date": "2026-12-31"
   },
   {
    "r": 5,
    "childName": "سارة عبد الرحمن",
    "meal": "أكل نص",
    "sleep": "نام كويس",
    "mood": "تعبان شوية",
    "note": "شارك في النشاط",
    "date": "2026-12-31"
   },
   {
    "r": 6,
    "childName": "جمال عبد الرحمن",
    "meal": "أكل كويس",
    "sleep": "مش نام",
    "mood": "مبسوط",
    "note": "كان تعبان شوية",
    "date": "2026-12-31"
   },
   {
    "r": 7,
    "childName": "بوسي سعيد",
    "meal": "رفض الأكل",
    "sleep": "نام كويس",
    "mood": "عادي",
    "note": "لعب مع أصحابه",
    "date": "2026-12-31"
   },
   {
    "r": 8,
    "childName": "صلاح كامل",
    "meal": "أكل كويس",
    "sleep": "نام قليل",
    "mood": "مبسوط",
    "note": "رسم ولوّن",
    "date": "2026-12-31"
   },
   {
    "r": 9,
    "childName": "أسماء عبد العزيز",
    "meal": "أكل نص",
    "sleep": "نام كويس",
    "mood": "تعبان شوية",
    "note": "اتكلم كتير النهاردة",
    "date": "2026-12-31"
   },
   {
    "r": 10,
    "childName": "كارول إبراهيم",
    "meal": "أكل كويس",
    "sleep": "مش نام",
    "mood": "مبسوط",
    "note": "شارك في النشاط",
    "date": "2026-12-31"
   },
   {
    "r": 11,
    "childName": "سمية عبد العزيز",
    "meal": "رفض الأكل",
    "sleep": "نام كويس",
    "mood": "عادي",
    "note": "كان تعبان شوية",
    "date": "2026-12-31"
   },
   {
    "r": 12,
    "childName": "حنان زكي",
    "meal": "أكل كويس",
    "sleep": "نام قليل",
    "mood": "مبسوط",
    "note": "لعب مع أصحابه",
    "date": "2026-12-31"
   },
   {
    "r": 13,
    "childName": "حمزة ياسر",
    "meal": "أكل نص",
    "sleep": "نام كويس",
    "mood": "تعبان شوية",
    "note": "رسم ولوّن",
    "date": "2026-12-31"
   },
   {
    "r": 14,
    "childName": "أنس شريف",
    "meal": "أكل كويس",
    "sleep": "مش نام",
    "mood": "مبسوط",
    "note": "اتكلم كتير النهاردة",
    "date": "2026-12-31"
   },
   {
    "r": 15,
    "childName": "ريان صبري",
    "meal": "رفض الأكل",
    "sleep": "نام كويس",
    "mood": "عادي",
    "note": "شارك في النشاط",
    "date": "2026-12-31"
   },
   {
    "r": 16,
    "childName": "زياد مصطفى",
    "meal": "أكل كويس",
    "sleep": "نام قليل",
    "mood": "مبسوط",
    "note": "كان تعبان شوية",
    "date": "2026-12-31"
   },
   {
    "r": 17,
    "childName": "سامح عبد الله",
    "meal": "أكل نص",
    "sleep": "نام كويس",
    "mood": "تعبان شوية",
    "note": "لعب مع أصحابه",
    "date": "2026-12-31"
   },
   {
    "r": 18,
    "childName": "صلاح أنور",
    "meal": "أكل كويس",
    "sleep": "مش نام",
    "mood": "مبسوط",
    "note": "رسم ولوّن",
    "date": "2026-12-31"
   },
   {
    "r": 19,
    "childName": "عبد الله فتحي",
    "meal": "رفض الأكل",
    "sleep": "نام كويس",
    "mood": "عادي",
    "note": "اتكلم كتير النهاردة",
    "date": "2026-12-31"
   },
   {
    "r": 20,
    "childName": "مصعب فؤاد",
    "meal": "أكل كويس",
    "sleep": "نام قليل",
    "mood": "مبسوط",
    "note": "شارك في النشاط",
    "date": "2026-12-31"
   },
   {
    "r": 21,
    "childName": "بوسي عبد الله",
    "meal": "أكل نص",
    "sleep": "نام كويس",
    "mood": "تعبان شوية",
    "note": "كان تعبان شوية",
    "date": "2026-12-31"
   },
   {
    "r": 22,
    "childName": "باسم أنور",
    "meal": "أكل كويس",
    "sleep": "مش نام",
    "mood": "مبسوط",
    "note": "لعب مع أصحابه",
    "date": "2026-12-31"
   },
   {
    "r": 23,
    "childName": "حسام السيد",
    "meal": "رفض الأكل",
    "sleep": "نام كويس",
    "mood": "عادي",
    "note": "رسم ولوّن",
    "date": "2026-12-31"
   },
   {
    "r": 0,
    "childName": "ملك رمضان",
    "meal": "أكل كويس",
    "sleep": "نام كويس",
    "mood": "مبسوط",
    "note": "لعب مع أصحابه",
    "date": "2026-12-30"
   },
   {
    "r": 1,
    "childName": "يارا ماهر",
    "meal": "رفض الأكل",
    "sleep": "نام قليل",
    "mood": "عادي",
    "note": "رسم ولوّن",
    "date": "2026-12-30"
   },
   {
    "r": 2,
    "childName": "سلمى حسن",
    "meal": "أكل كويس",
    "sleep": "نام كويس",
    "mood": "مبسوط",
    "note": "اتكلم كتير النهاردة",
    "date": "2026-12-30"
   },
   {
    "r": 3,
    "childName": "أسماء عبد الله",
    "meal": "أكل نص",
    "sleep": "مش نام",
    "mood": "تعبان شوية",
    "note": "شارك في النشاط",
    "date": "2026-12-30"
   },
   {
    "r": 4,
    "childName": "رانيا عبد الرحمن",
    "meal": "أكل كويس",
    "sleep": "نام كويس",
    "mood": "مبسوط",
    "note": "كان تعبان شوية",
    "date": "2026-12-30"
   },
   {
    "r": 5,
    "childName": "سارة عبد الرحمن",
    "meal": "رفض الأكل",
    "sleep": "نام قليل",
    "mood": "عادي",
    "note": "لعب مع أصحابه",
    "date": "2026-12-30"
   },
   {
    "r": 6,
    "childName": "جمال عبد الرحمن",
    "meal": "أكل كويس",
    "sleep": "نام كويس",
    "mood": "مبسوط",
    "note": "رسم ولوّن",
    "date": "2026-12-30"
   },
   {
    "r": 7,
    "childName": "بوسي سعيد",
    "meal": "أكل نص",
    "sleep": "مش نام",
    "mood": "تعبان شوية",
    "note": "اتكلم كتير النهاردة",
    "date": "2026-12-30"
   },
   {
    "r": 8,
    "childName": "صلاح كامل",
    "meal": "أكل كويس",
    "sleep": "نام كويس",
    "mood": "مبسوط",
    "note": "شارك في النشاط",
    "date": "2026-12-30"
   },
   {
    "r": 9,
    "childName": "أسماء عبد العزيز",
    "meal": "رفض الأكل",
    "sleep": "نام قليل",
    "mood": "عادي",
    "note": "كان تعبان شوية",
    "date": "2026-12-30"
   }
  ],
  "pickup": [
   {
    "r": 0,
    "childName": "ملك رمضان",
    "by": "والدته — أ. منى",
    "relation": "أم",
    "card": "بطاقة 5",
    "time": "14:00",
    "daysAgo": 0
   },
   {
    "r": 1,
    "childName": "يارا ماهر",
    "by": "والده — م. أشرف",
    "relation": "أب",
    "card": "بطاقة 6",
    "time": "15:15",
    "daysAgo": 0
   },
   {
    "r": 2,
    "childName": "سلمى حسن",
    "by": "عمه — م. سامح",
    "relation": "عم",
    "card": "بطاقة 7",
    "time": "16:30",
    "daysAgo": 0
   },
   {
    "r": 3,
    "childName": "أسماء عبد الله",
    "by": "خالته — أ. هبة",
    "relation": "خالة",
    "card": "بطاقة 8",
    "time": "14:45",
    "daysAgo": 0
   },
   {
    "r": 4,
    "childName": "رانيا عبد الرحمن",
    "by": "جده — م. سيد",
    "relation": "جد",
    "card": "بطاقة 9",
    "time": "15:00",
    "daysAgo": 0
   },
   {
    "r": 5,
    "childName": "سارة عبد الرحمن",
    "by": "والدته — أ. منى",
    "relation": "أم",
    "card": "بطاقة 10",
    "time": "16:15",
    "daysAgo": 0
   },
   {
    "r": 6,
    "childName": "جمال عبد الرحمن",
    "by": "والده — م. أشرف",
    "relation": "أب",
    "card": "بطاقة 11",
    "time": "14:30",
    "daysAgo": 0
   },
   {
    "r": 7,
    "childName": "بوسي سعيد",
    "by": "عمه — م. سامح",
    "relation": "عم",
    "card": "بطاقة 12",
    "time": "15:45",
    "daysAgo": 0
   },
   {
    "r": 8,
    "childName": "صلاح كامل",
    "by": "خالته — أ. هبة",
    "relation": "خالة",
    "card": "بطاقة 13",
    "time": "16:00",
    "daysAgo": 0
   },
   {
    "r": 9,
    "childName": "أسماء عبد العزيز",
    "by": "جده — م. سيد",
    "relation": "جد",
    "card": "بطاقة 14",
    "time": "14:15",
    "daysAgo": 0
   },
   {
    "r": 10,
    "childName": "كارول إبراهيم",
    "by": "والدته — أ. منى",
    "relation": "أم",
    "card": "بطاقة 15",
    "time": "15:30",
    "daysAgo": 0
   },
   {
    "r": 11,
    "childName": "سمية عبد العزيز",
    "by": "والده — م. أشرف",
    "relation": "أب",
    "card": "بطاقة 16",
    "time": "16:45",
    "daysAgo": 0
   },
   {
    "r": 12,
    "childName": "حنان زكي",
    "by": "عمه — م. سامح",
    "relation": "عم",
    "card": "بطاقة 17",
    "time": "14:00",
    "daysAgo": 0
   },
   {
    "r": 13,
    "childName": "حمزة ياسر",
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
    "childName": "ملك رمضان",
    "plan": "مصروفات شهرية",
    "price": 2500,
    "everyMonths": 1,
    "inDays": -6,
    "visits": 1
   },
   {
    "r": 1,
    "childName": "يارا ماهر",
    "plan": "أنشطة",
    "price": 400,
    "everyMonths": 3,
    "inDays": -3,
    "visits": 2
   },
   {
    "r": 2,
    "childName": "سلمى حسن",
    "plan": "زي مدرسي",
    "price": 800,
    "everyMonths": 3,
    "inDays": 0,
    "visits": 3
   },
   {
    "r": 3,
    "childName": "أسماء عبد الله",
    "plan": "مصروفات شهرية",
    "price": 2500,
    "everyMonths": 1,
    "inDays": 3,
    "visits": 1
   },
   {
    "r": 4,
    "childName": "رانيا عبد الرحمن",
    "plan": "أنشطة",
    "price": 400,
    "everyMonths": 3,
    "inDays": 6,
    "visits": 2
   },
   {
    "r": 5,
    "childName": "سارة عبد الرحمن",
    "plan": "زي مدرسي",
    "price": 800,
    "everyMonths": 3,
    "inDays": 9,
    "visits": 3
   },
   {
    "r": 6,
    "childName": "جمال عبد الرحمن",
    "plan": "مصروفات شهرية",
    "price": 2500,
    "everyMonths": 1,
    "inDays": 12,
    "visits": 1
   },
   {
    "r": 7,
    "childName": "بوسي سعيد",
    "plan": "أنشطة",
    "price": 400,
    "everyMonths": 3,
    "inDays": 15,
    "visits": 2
   },
   {
    "r": 8,
    "childName": "صلاح كامل",
    "plan": "زي مدرسي",
    "price": 800,
    "everyMonths": 3,
    "inDays": 18,
    "visits": 3
   },
   {
    "r": 9,
    "childName": "أسماء عبد العزيز",
    "plan": "مصروفات شهرية",
    "price": 2500,
    "everyMonths": 1,
    "inDays": 21,
    "visits": 1
   },
   {
    "r": 10,
    "childName": "كارول إبراهيم",
    "plan": "أنشطة",
    "price": 400,
    "everyMonths": 3,
    "inDays": 24,
    "visits": 2
   },
   {
    "r": 11,
    "childName": "سمية عبد العزيز",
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
,
  "services": [
   {
    "name": "باكدج شهري كامل",
    "price": 3200,
    "img": "../../assets/food/nursery/monthly.webp",
    "on": true
   },
   {
    "name": "نصف يوم",
    "price": 1900,
    "img": "../../assets/food/nursery/halfday.webp",
    "on": true
   },
   {
    "name": "رعاية رضع",
    "price": 2800,
    "img": "../../assets/food/nursery/baby.webp",
    "on": true
   },
   {
    "name": "أنشطة فنية",
    "price": 600,
    "on": true
   },
   {
    "name": "وجبة يومية",
    "price": 45,
    "img": "../../assets/food/nursery/meal.webp",
    "on": true
   },
   {
    "name": "مستلزمات مدرسية",
    "price": 350,
    "img": "../../assets/food/nursery/supplies.webp",
    "on": true
   },
   {
    "name": "ألعاب تعليمية",
    "price": 400,
    "img": "../../assets/food/nursery/games.webp",
    "on": true
   },
   {
    "name": "رعاية صحية",
    "price": 250,
    "on": true
   },
   {
    "name": "تنمية مهارات",
    "price": 700,
    "img": "../../assets/food/nursery/skills.webp",
    "on": true
   },
   {
    "name": "وقت لعب موجه",
    "price": 300,
    "img": "../../assets/food/nursery/play.webp",
    "on": true
   },
   {
    "name": "حصة رسم",
    "price": 500,
    "img": "../../assets/food/nursery/drawing.webp",
    "on": true
   },
   {
    "name": "زجاجة مياه",
    "price": 90,
    "img": "../../assets/food/nursery/bottle.webp",
    "on": true
   }
  ]
 },
 "mods": [
  {
   "k": "daily",
   "t": "appt",
   "date": "date",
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
   "tab": "مصروفات",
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
 ],
 "services": [
   {
    "name": "باكدج شهري كامل",
    "price": 3200,
    "img": "../../assets/food/nursery/monthly.webp",
    "on": true
   },
   {
    "name": "نصف يوم",
    "price": 1900,
    "img": "../../assets/food/nursery/halfday.webp",
    "on": true
   },
   {
    "name": "رعاية رضع",
    "price": 2800,
    "img": "../../assets/food/nursery/baby.webp",
    "on": true
   },
   {
    "name": "أنشطة فنية",
    "price": 600,
    "on": true
   },
   {
    "name": "وجبة يومية",
    "price": 45,
    "img": "../../assets/food/nursery/meal.webp",
    "on": true
   },
   {
    "name": "مستلزمات مدرسية",
    "price": 350,
    "img": "../../assets/food/nursery/supplies.webp",
    "on": true
   },
   {
    "name": "ألعاب تعليمية",
    "price": 400,
    "img": "../../assets/food/nursery/games.webp",
    "on": true
   },
   {
    "name": "رعاية صحية",
    "price": 250,
    "on": true
   },
   {
    "name": "تنمية مهارات",
    "price": 700,
    "img": "../../assets/food/nursery/skills.webp",
    "on": true
   },
   {
    "name": "وقت لعب موجه",
    "price": 300,
    "img": "../../assets/food/nursery/play.webp",
    "on": true
   },
   {
    "name": "حصة رسم",
    "price": 500,
    "img": "../../assets/food/nursery/drawing.webp",
    "on": true
   },
   {
    "name": "زجاجة مياه",
    "price": 90,
    "img": "../../assets/food/nursery/bottle.webp",
    "on": true
   }
  ]
};
