window.DOMAIN = {
 "slug": "dental",
 "name": "أسنان برو", "demoName": "عيادة ديمو",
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
    "k": "fee",
    "label": "قيمة الجلسة",
    "type": "num",
    "money": true
   },
   {
    "k": "age",
    "label": "السن",
    "type": "num"
   },
   {
    "k": "notes",
    "label": "ملاحظات طبية",
    "type": "text"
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
   "phone": "01020000000",
   "case": "حشو ضرس",
   "fee": 800
  },
  {
   "name": "هبة حسن",
   "phone": "01120137731",
   "case": "تنظيف جير",
   "fee": 600
  },
  {
   "name": "كريم شريف",
   "phone": "01220275462",
   "case": "خلع ضرس عقل",
   "fee": 1500
  },
  {
   "name": "نادية أنور",
   "phone": "01520413193",
   "case": "تركيب تاج",
   "fee": 3500
  },
  {
   "name": "إسلام إبراهيم",
   "phone": "01020550924",
   "case": "حشو عصب",
   "fee": 2500
  },
  {
   "name": "مي مصطفى",
   "phone": "01120688655",
   "case": "تقويم أسنان",
   "fee": 9000
  },
  {
   "name": "هشام عمر",
   "phone": "01220826386",
   "case": "زراعة ضرس",
   "fee": 12000
  },
  {
   "name": "أسماء صلاح",
   "phone": "01520964117",
   "case": "تبييض أسنان",
   "fee": 2000
  },
  {
   "name": "صلاح سعيد",
   "phone": "01021101848",
   "case": "علاج لثة",
   "fee": 1200
  },
  {
   "name": "سارة فتحي",
   "phone": "01121239579",
   "case": "حشو تجميلي",
   "fee": 1000
  },
  {
   "name": "أحمد رمضان",
   "phone": "01221377310",
   "case": "تركيبة متحركة",
   "fee": 4000
  },
  {
   "name": "شيماء زكي",
   "phone": "01521515041",
   "case": "جسر ٣ وحدات",
   "fee": 6000
  },
  {
   "name": "كريم عادل",
   "phone": "01021652772",
   "case": "حشو ضرس",
   "fee": 800
  },
  {
   "name": "سلمى طارق",
   "phone": "01121790503",
   "case": "تنظيف جير",
   "fee": 600
  },
  {
   "name": "إسلام رضا",
   "phone": "01221928234",
   "case": "خلع ضرس عقل",
   "fee": 1500
  },
  {
   "name": "نسمة حمدي",
   "phone": "01522065965",
   "case": "تركيب تاج",
   "fee": 3500
  },
  {
   "name": "هشام عبد الله",
   "phone": "01022203696",
   "case": "حشو عصب",
   "fee": 2500
  },
  {
   "name": "شيرين فتحي",
   "phone": "01122341427",
   "case": "تقويم أسنان",
   "fee": 9000
  },
  {
   "name": "صلاح عبد الرحمن",
   "phone": "01222479158",
   "case": "زراعة ضرس",
   "fee": 12000
  },
  {
   "name": "داليا منصور",
   "phone": "01522616889",
   "case": "تبييض أسنان",
   "fee": 2000
  },
  {
   "name": "أحمد جابر",
   "phone": "01022754620",
   "case": "علاج لثة",
   "fee": 1200
  },
  {
   "name": "إيمان كامل",
   "phone": "01122892351",
   "case": "حشو تجميلي",
   "fee": 1000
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
   "r": 5,
   "amount": 3000,
   "daysAgo": 1,
   "note": "دفعة أولى تقويم"
  },
  {
   "r": 3,
   "amount": 1500,
   "daysAgo": 6,
   "note": "دفعة تاج"
  },
  {
   "r": 7,
   "amount": 800,
   "daysAgo": 9,
   "note": "كاش"
  }
 ],
 "sales": [],
 "att": [],
 "mods": {
  "procs": [
   {
    "name": "كشف وتشخيص",
    "price": 200
   },
   {
    "name": "حشو ضرس",
    "price": 800
   },
   {
    "name": "علاج عصب",
    "price": 2500
   },
   {
    "name": "تنظيف جير",
    "price": 600
   },
   {
    "name": "خلع",
    "price": 450
   },
   {
    "name": "تاج زيركون",
    "price": 4500
   }
  ],
  "appts": [
   {
    "r": 0,
    "patientName": "أحمد سمير",
    "date": "2026-12-28",
    "doctor": "د. هالة منصور",
    "reason": "حشو ضرس",
    "duration": 30,
    "price": 500,
    "time": "10:00",
    "status": "مؤكد",
    "daysAgo": -3
   },
   {
    "r": 1,
    "patientName": "هبة حسن",
    "date": "2026-12-29",
    "doctor": "د. كريم فؤاد",
    "reason": "تنظيف جير",
    "duration": 45,
    "price": 800,
    "time": "11:15",
    "status": "مفتوح",
    "daysAgo": -2
   },
   {
    "r": 2,
    "patientName": "كريم شريف",
    "date": "2026-12-30",
    "doctor": "د. شيماء عادل",
    "reason": "خلع",
    "duration": 60,
    "price": 2500,
    "time": "12:30",
    "status": "حضر",
    "daysAgo": -1
   },
   {
    "r": 3,
    "patientName": "نادية أنور",
    "date": "2026-12-31",
    "doctor": "د. هالة منصور",
    "reason": "علاج عصب",
    "duration": 30,
    "price": 200,
    "time": "10:45",
    "status": "مؤكد",
    "daysAgo": 0
   },
   {
    "r": 4,
    "patientName": "إسلام إبراهيم",
    "date": "2027-01-01",
    "doctor": "د. كريم فؤاد",
    "reason": "كشف وتشخيص",
    "duration": 45,
    "price": 4500,
    "time": "11:00",
    "status": "مؤكد",
    "daysAgo": 1
   },
   {
    "r": 5,
    "patientName": "مي مصطفى",
    "date": "2027-01-02",
    "doctor": "د. شيماء عادل",
    "reason": "تاج زيركون",
    "duration": 60,
    "price": 500,
    "time": "12:15",
    "status": "مؤكد",
    "daysAgo": 2
   },
   {
    "r": 6,
    "patientName": "هشام عمر",
    "date": "2027-01-03",
    "doctor": "د. هالة منصور",
    "reason": "حشو ضرس",
    "duration": 30,
    "price": 800,
    "time": "10:30",
    "status": "مؤكد",
    "daysAgo": 3
   },
   {
    "r": 7,
    "patientName": "أسماء صلاح",
    "date": "2026-12-28",
    "doctor": "د. كريم فؤاد",
    "reason": "تنظيف جير",
    "duration": 45,
    "price": 2500,
    "time": "13:45",
    "status": "مفتوح",
    "daysAgo": -3
   },
   {
    "r": 8,
    "patientName": "صلاح سعيد",
    "date": "2026-12-29",
    "doctor": "د. شيماء عادل",
    "reason": "خلع",
    "duration": 60,
    "price": 200,
    "time": "14:00",
    "status": "حضر",
    "daysAgo": -2
   },
   {
    "r": 9,
    "patientName": "سارة فتحي",
    "date": "2026-12-30",
    "doctor": "د. هالة منصور",
    "reason": "علاج عصب",
    "duration": 30,
    "price": 4500,
    "time": "12:15",
    "status": "مؤكد",
    "daysAgo": -1
   },
   {
    "r": 10,
    "patientName": "أحمد رمضان",
    "date": "2026-12-31",
    "doctor": "د. كريم فؤاد",
    "reason": "كشف وتشخيص",
    "duration": 45,
    "price": 500,
    "time": "13:30",
    "status": "مفتوح",
    "daysAgo": 0
   },
   {
    "r": 11,
    "patientName": "شيماء زكي",
    "date": "2027-01-01",
    "doctor": "د. شيماء عادل",
    "reason": "تاج زيركون",
    "duration": 60,
    "price": 800,
    "time": "14:45",
    "status": "مؤكد",
    "daysAgo": 1
   },
   {
    "r": 12,
    "patientName": "كريم عادل",
    "date": "2027-01-02",
    "doctor": "د. هالة منصور",
    "reason": "حشو ضرس",
    "duration": 30,
    "price": 2500,
    "time": "12:00",
    "status": "مؤكد",
    "daysAgo": 2
   },
   {
    "r": 13,
    "patientName": "سلمى طارق",
    "date": "2027-01-03",
    "doctor": "د. كريم فؤاد",
    "reason": "تنظيف جير",
    "duration": 45,
    "price": 200,
    "time": "13:15",
    "status": "مؤكد",
    "daysAgo": 3
   },
   {
    "r": 14,
    "patientName": "إسلام رضا",
    "date": "2026-12-28",
    "doctor": "د. شيماء عادل",
    "reason": "خلع",
    "duration": 60,
    "price": 4500,
    "time": "16:30",
    "status": "حضر",
    "daysAgo": -3
   },
   {
    "r": 15,
    "patientName": "نسمة حمدي",
    "date": "2026-12-29",
    "doctor": "د. هالة منصور",
    "reason": "علاج عصب",
    "duration": 30,
    "price": 500,
    "time": "14:45",
    "status": "مؤكد",
    "daysAgo": -2
   },
   {
    "r": 16,
    "patientName": "هشام عبد الله",
    "date": "2026-12-30",
    "doctor": "د. كريم فؤاد",
    "reason": "كشف وتشخيص",
    "duration": 45,
    "price": 800,
    "time": "15:00",
    "status": "مفتوح",
    "daysAgo": -1
   },
   {
    "r": 17,
    "patientName": "شيرين فتحي",
    "date": "2026-12-31",
    "doctor": "د. شيماء عادل",
    "reason": "تاج زيركون",
    "duration": 60,
    "price": 2500,
    "time": "16:15",
    "status": "حضر",
    "daysAgo": 0
   },
   {
    "r": 18,
    "patientName": "صلاح عبد الرحمن",
    "date": "2027-01-01",
    "doctor": "د. هالة منصور",
    "reason": "حشو ضرس",
    "duration": 30,
    "price": 200,
    "time": "14:30",
    "status": "مؤكد",
    "daysAgo": 1
   },
   {
    "r": 19,
    "patientName": "داليا منصور",
    "date": "2027-01-02",
    "doctor": "د. كريم فؤاد",
    "reason": "تنظيف جير",
    "duration": 45,
    "price": 4500,
    "time": "15:45",
    "status": "مؤكد",
    "daysAgo": 2
   },
   {
    "r": 20,
    "patientName": "أحمد جابر",
    "date": "2027-01-03",
    "doctor": "د. شيماء عادل",
    "reason": "خلع",
    "duration": 60,
    "price": 500,
    "time": "16:00",
    "status": "مؤكد",
    "daysAgo": 3
   },
   {
    "r": 21,
    "patientName": "إيمان كامل",
    "date": "2026-12-28",
    "doctor": "د. هالة منصور",
    "reason": "علاج عصب",
    "duration": 30,
    "price": 800,
    "time": "16:15",
    "status": "مؤكد",
    "daysAgo": -3
   },
   {
    "r": 0,
    "patientName": "أحمد سمير",
    "date": "2026-12-29",
    "doctor": "د. كريم فؤاد",
    "reason": "كشف وتشخيص",
    "duration": 45,
    "price": 2500,
    "time": "17:30",
    "status": "مفتوح",
    "daysAgo": -2
   },
   {
    "r": 1,
    "patientName": "هبة حسن",
    "date": "2026-12-30",
    "doctor": "د. شيماء عادل",
    "reason": "تاج زيركون",
    "duration": 60,
    "price": 200,
    "time": "18:45",
    "status": "حضر",
    "daysAgo": -1
   },
   {
    "r": 2,
    "patientName": "كريم شريف",
    "date": "2026-12-31",
    "doctor": "د. هالة منصور",
    "reason": "حشو ضرس",
    "duration": 30,
    "price": 4500,
    "time": "16:00",
    "status": "مؤكد",
    "daysAgo": 0
   },
   {
    "r": 3,
    "patientName": "نادية أنور",
    "date": "2027-01-01",
    "doctor": "د. كريم فؤاد",
    "reason": "تنظيف جير",
    "duration": 45,
    "price": 500,
    "time": "17:15",
    "status": "مؤكد",
    "daysAgo": 1
   },
   {
    "r": 4,
    "patientName": "إسلام إبراهيم",
    "date": "2027-01-02",
    "doctor": "د. شيماء عادل",
    "reason": "خلع",
    "duration": 60,
    "price": 800,
    "time": "18:30",
    "status": "مؤكد",
    "daysAgo": 2
   },
   {
    "r": 5,
    "patientName": "مي مصطفى",
    "date": "2027-01-03",
    "doctor": "د. هالة منصور",
    "reason": "علاج عصب",
    "duration": 30,
    "price": 2500,
    "time": "16:45",
    "status": "مؤكد",
    "daysAgo": 3
   },
   {
    "r": 6,
    "patientName": "هشام عمر",
    "date": "2026-12-28",
    "doctor": "د. كريم فؤاد",
    "reason": "كشف وتشخيص",
    "duration": 45,
    "price": 200,
    "time": "19:00",
    "status": "مفتوح",
    "daysAgo": -3
   },
   {
    "r": 7,
    "patientName": "أسماء صلاح",
    "date": "2026-12-29",
    "doctor": "د. شيماء عادل",
    "reason": "تاج زيركون",
    "duration": 60,
    "price": 4500,
    "time": "00:15",
    "status": "حضر",
    "daysAgo": -2
   },
   {
    "r": 8,
    "patientName": "صلاح سعيد",
    "date": "2026-12-30",
    "doctor": "د. هالة منصور",
    "reason": "حشو ضرس",
    "duration": 30,
    "price": 500,
    "time": "18:30",
    "status": "مؤكد",
    "daysAgo": -1
   },
   {
    "r": 9,
    "patientName": "سارة فتحي",
    "date": "2026-12-31",
    "doctor": "د. كريم فؤاد",
    "reason": "تنظيف جير",
    "duration": 45,
    "price": 800,
    "time": "19:45",
    "status": "مفتوح",
    "daysAgo": 0
   },
   {
    "r": 10,
    "patientName": "أحمد رمضان",
    "date": "2027-01-01",
    "doctor": "د. شيماء عادل",
    "reason": "خلع",
    "duration": 60,
    "price": 2500,
    "time": "00:00",
    "status": "مؤكد",
    "daysAgo": 1
   }
  ],
  "plans": [
   {
    "r": 0,
    "patientName": "أحمد سمير",
    "treatment": "حشو عصب + تاج",
    "teeth": "ضرس ٦ سفلي",
    "doctor": "د. هالة منصور",
    "sessions": 3,
    "status": "تحت التنفيذ",
    "price": 4500,
    "daysAgo": 1
   },
   {
    "r": 1,
    "patientName": "هبة حسن",
    "treatment": "تقويم أسنان",
    "teeth": "الفك العلوي",
    "doctor": "د. كريم فؤاد",
    "sessions": 12,
    "status": "خلصت",
    "price": 9000,
    "daysAgo": 4
   },
   {
    "r": 2,
    "patientName": "كريم شريف",
    "treatment": "زراعة ضرس",
    "teeth": "ضرس ٧ علوي",
    "doctor": "د. شيماء عادل",
    "sessions": 2,
    "status": "مجدولة",
    "price": 12000,
    "daysAgo": 7
   },
   {
    "r": 3,
    "patientName": "نادية أنور",
    "treatment": "تنظيف جير",
    "teeth": "الفك السفلي",
    "doctor": "د. هالة منصور",
    "sessions": 1,
    "status": "تحت التنفيذ",
    "price": 600,
    "daysAgo": 10
   },
   {
    "r": 4,
    "patientName": "إسلام إبراهيم",
    "treatment": "تاج زيركون",
    "teeth": "ضرس ٥ سفلي",
    "doctor": "د. كريم فؤاد",
    "sessions": 2,
    "status": "خلصت",
    "price": 4500,
    "daysAgo": 13
   },
   {
    "r": 5,
    "patientName": "مي مصطفى",
    "treatment": "تبييض أسنان",
    "teeth": "الأسنان الأمامية",
    "doctor": "د. شيماء عادل",
    "sessions": 1,
    "status": "مجدولة",
    "price": 2000,
    "daysAgo": 16
   },
   {
    "r": 6,
    "patientName": "هشام عمر",
    "treatment": "علاج لثة",
    "teeth": "اللثة العلوية",
    "doctor": "د. هالة منصور",
    "sessions": 3,
    "status": "تحت التنفيذ",
    "price": 1200,
    "daysAgo": 19
   },
   {
    "r": 7,
    "patientName": "أسماء صلاح",
    "treatment": "حشو تجميلي",
    "teeth": "ضرس ٤ سفلي",
    "doctor": "د. كريم فؤاد",
    "sessions": 1,
    "status": "خلصت",
    "price": 1000,
    "daysAgo": 22
   },
   {
    "r": 8,
    "patientName": "صلاح سعيد",
    "treatment": "جسر ٣ وحدات",
    "teeth": "الفك السفلي",
    "doctor": "د. شيماء عادل",
    "sessions": 3,
    "status": "مجدولة",
    "price": 6000,
    "daysAgo": 25
   },
   {
    "r": 9,
    "patientName": "سارة فتحي",
    "treatment": "خلع ضرس عقل",
    "teeth": "ضرس ٨ سفلي",
    "doctor": "د. هالة منصور",
    "sessions": 1,
    "status": "تحت التنفيذ",
    "price": 1500,
    "daysAgo": 28
   },
   {
    "r": 10,
    "patientName": "أحمد رمضان",
    "treatment": "تركيبة متحركة",
    "teeth": "الفك العلوي",
    "doctor": "د. كريم فؤاد",
    "sessions": 4,
    "status": "خلصت",
    "price": 4000,
    "daysAgo": 31
   },
   {
    "r": 11,
    "patientName": "شيماء زكي",
    "treatment": "حشو عصب",
    "teeth": "ضرس ٦ علوي",
    "doctor": "د. شيماء عادل",
    "sessions": 2,
    "status": "مجدولة",
    "price": 2500,
    "daysAgo": 34
   },
   {
    "r": 12,
    "patientName": "كريم عادل",
    "treatment": "حشو عصب + تاج",
    "teeth": "ضرس ٦ سفلي",
    "doctor": "د. هالة منصور",
    "sessions": 3,
    "status": "تحت التنفيذ",
    "price": 4500,
    "daysAgo": 37
   },
   {
    "r": 13,
    "patientName": "سلمى طارق",
    "treatment": "تقويم أسنان",
    "teeth": "الفك العلوي",
    "doctor": "د. كريم فؤاد",
    "sessions": 12,
    "status": "خلصت",
    "price": 9000,
    "daysAgo": 40
   },
   {
    "r": 14,
    "patientName": "إسلام رضا",
    "treatment": "زراعة ضرس",
    "teeth": "ضرس ٧ علوي",
    "doctor": "د. شيماء عادل",
    "sessions": 2,
    "status": "مجدولة",
    "price": 12000,
    "daysAgo": 3
   },
   {
    "r": 15,
    "patientName": "نسمة حمدي",
    "treatment": "تنظيف جير",
    "teeth": "الفك السفلي",
    "doctor": "د. هالة منصور",
    "sessions": 1,
    "status": "تحت التنفيذ",
    "price": 600,
    "daysAgo": 6
   },
   {
    "r": 16,
    "patientName": "هشام عبد الله",
    "treatment": "تاج زيركون",
    "teeth": "ضرس ٥ سفلي",
    "doctor": "د. كريم فؤاد",
    "sessions": 2,
    "status": "خلصت",
    "price": 4500,
    "daysAgo": 9
   },
   {
    "r": 17,
    "patientName": "شيرين فتحي",
    "treatment": "تبييض أسنان",
    "teeth": "الأسنان الأمامية",
    "doctor": "د. شيماء عادل",
    "sessions": 1,
    "status": "مجدولة",
    "price": 2000,
    "daysAgo": 12
   },
   {
    "r": 18,
    "patientName": "صلاح عبد الرحمن",
    "treatment": "علاج لثة",
    "teeth": "اللثة العلوية",
    "doctor": "د. هالة منصور",
    "sessions": 3,
    "status": "تحت التنفيذ",
    "price": 1200,
    "daysAgo": 15
   },
   {
    "r": 19,
    "patientName": "داليا منصور",
    "treatment": "حشو تجميلي",
    "teeth": "ضرس ٤ سفلي",
    "doctor": "د. كريم فؤاد",
    "sessions": 1,
    "status": "خلصت",
    "price": 1000,
    "daysAgo": 18
   },
   {
    "r": 20,
    "patientName": "أحمد جابر",
    "treatment": "جسر ٣ وحدات",
    "teeth": "الفك السفلي",
    "doctor": "د. شيماء عادل",
    "sessions": 3,
    "status": "مجدولة",
    "price": 6000,
    "daysAgo": 21
   },
   {
    "r": 21,
    "patientName": "إيمان كامل",
    "treatment": "خلع ضرس عقل",
    "teeth": "ضرس ٨ سفلي",
    "doctor": "د. هالة منصور",
    "sessions": 1,
    "status": "تحت التنفيذ",
    "price": 1500,
    "daysAgo": 24
   }
  ],
  "rx": [
   {
    "r": 0,
    "patientName": "أحمد سمير",
    "name": "أوجمنتين ١ جم",
    "dose": "قرص كل ١٢ ساعة",
    "days": 5,
    "doctor": "د. هالة منصور",
    "daysAgo": 1
   },
   {
    "r": 1,
    "patientName": "هبة حسن",
    "name": "بروفين ٤٠٠",
    "dose": "قرص عند الألم",
    "days": 3,
    "doctor": "د. كريم فؤاد",
    "daysAgo": 3
   },
   {
    "r": 2,
    "patientName": "كريم شريف",
    "name": "كيتوفان",
    "dose": "قرص كل ٨ ساعات",
    "days": 4,
    "doctor": "د. شيماء عادل",
    "daysAgo": 5
   },
   {
    "r": 3,
    "patientName": "نادية أنور",
    "name": "فلاجيل ٥٠٠",
    "dose": "قرص كل ٨ ساعات",
    "days": 7,
    "doctor": "د. هالة منصور",
    "daysAgo": 7
   },
   {
    "r": 4,
    "patientName": "إسلام إبراهيم",
    "name": "زيثروماكس ٥٠٠",
    "dose": "قرص يوميًا",
    "days": 3,
    "doctor": "د. كريم فؤاد",
    "daysAgo": 9
   },
   {
    "r": 5,
    "patientName": "مي مصطفى",
    "name": "بنادول إكسترا",
    "dose": "قرص عند اللزوم",
    "days": 5,
    "doctor": "د. شيماء عادل",
    "daysAgo": 11
   },
   {
    "r": 6,
    "patientName": "هشام عمر",
    "name": "موتيليوم",
    "dose": "قرص قبل الأكل",
    "days": 3,
    "doctor": "د. هالة منصور",
    "daysAgo": 13
   },
   {
    "r": 7,
    "patientName": "أسماء صلاح",
    "name": "ديكلوفيناك جيل",
    "dose": "دهان مرتين يوميًا",
    "days": 7,
    "doctor": "د. كريم فؤاد",
    "daysAgo": 15
   },
   {
    "r": 8,
    "patientName": "صلاح سعيد",
    "name": "أوجمنتين ١ جم",
    "dose": "قرص كل ١٢ ساعة",
    "days": 5,
    "doctor": "د. شيماء عادل",
    "daysAgo": 17
   },
   {
    "r": 9,
    "patientName": "سارة فتحي",
    "name": "بروفين ٤٠٠",
    "dose": "قرص عند الألم",
    "days": 3,
    "doctor": "د. هالة منصور",
    "daysAgo": 19
   },
   {
    "r": 10,
    "patientName": "أحمد رمضان",
    "name": "كيتوفان",
    "dose": "قرص كل ٨ ساعات",
    "days": 4,
    "doctor": "د. كريم فؤاد",
    "daysAgo": 21
   },
   {
    "r": 11,
    "patientName": "شيماء زكي",
    "name": "فلاجيل ٥٠٠",
    "dose": "قرص كل ٨ ساعات",
    "days": 7,
    "doctor": "د. شيماء عادل",
    "daysAgo": 23
   },
   {
    "r": 12,
    "patientName": "كريم عادل",
    "name": "زيثروماكس ٥٠٠",
    "dose": "قرص يوميًا",
    "days": 3,
    "doctor": "د. هالة منصور",
    "daysAgo": 25
   },
   {
    "r": 13,
    "patientName": "سلمى طارق",
    "name": "بنادول إكسترا",
    "dose": "قرص عند اللزوم",
    "days": 5,
    "doctor": "د. كريم فؤاد",
    "daysAgo": 27
   },
   {
    "r": 14,
    "patientName": "إسلام رضا",
    "name": "موتيليوم",
    "dose": "قرص قبل الأكل",
    "days": 3,
    "doctor": "د. شيماء عادل",
    "daysAgo": 29
   },
   {
    "r": 15,
    "patientName": "نسمة حمدي",
    "name": "ديكلوفيناك جيل",
    "dose": "دهان مرتين يوميًا",
    "days": 7,
    "doctor": "د. هالة منصور",
    "daysAgo": 1
   },
   {
    "r": 16,
    "patientName": "هشام عبد الله",
    "name": "أوجمنتين ١ جم",
    "dose": "قرص كل ١٢ ساعة",
    "days": 5,
    "doctor": "د. كريم فؤاد",
    "daysAgo": 3
   },
   {
    "r": 17,
    "patientName": "شيرين فتحي",
    "name": "بروفين ٤٠٠",
    "dose": "قرص عند الألم",
    "days": 3,
    "doctor": "د. شيماء عادل",
    "daysAgo": 5
   },
   {
    "r": 18,
    "patientName": "صلاح عبد الرحمن",
    "name": "كيتوفان",
    "dose": "قرص كل ٨ ساعات",
    "days": 4,
    "doctor": "د. هالة منصور",
    "daysAgo": 7
   },
   {
    "r": 19,
    "patientName": "داليا منصور",
    "name": "فلاجيل ٥٠٠",
    "dose": "قرص كل ٨ ساعات",
    "days": 7,
    "doctor": "د. كريم فؤاد",
    "daysAgo": 9
   },
   {
    "r": 20,
    "patientName": "أحمد جابر",
    "name": "زيثروماكس ٥٠٠",
    "dose": "قرص يوميًا",
    "days": 3,
    "doctor": "د. شيماء عادل",
    "daysAgo": 11
   },
   {
    "r": 21,
    "patientName": "إيمان كامل",
    "name": "بنادول إكسترا",
    "dose": "قرص عند اللزوم",
    "days": 5,
    "doctor": "د. هالة منصور",
    "daysAgo": 13
   }
  ],
  "recalls": [
   {
    "r": 0,
    "reason": "تنظيف دوري",
    "price": 500,
    "everyMonths": 6,
    "inDays": -5,
    "visits": 1
   },
   {
    "r": 2,
    "reason": "متابعة حشو",
    "price": 200,
    "everyMonths": 6,
    "inDays": 1,
    "visits": 2
   },
   {
    "r": 4,
    "reason": "متابعة تقويم",
    "price": 300,
    "everyMonths": 6,
    "inDays": 7,
    "visits": 3
   },
   {
    "r": 6,
    "reason": "تنظيف دوري",
    "price": 500,
    "everyMonths": 6,
    "inDays": 13,
    "visits": 1
   },
   {
    "r": 8,
    "reason": "متابعة حشو",
    "price": 200,
    "everyMonths": 6,
    "inDays": 19,
    "visits": 2
   },
   {
    "r": 10,
    "reason": "متابعة تقويم",
    "price": 300,
    "everyMonths": 6,
    "inDays": 25,
    "visits": 3
   },
   {
    "r": 12,
    "reason": "تنظيف دوري",
    "price": 500,
    "everyMonths": 6,
    "inDays": 31,
    "visits": 1
   },
   {
    "r": 14,
    "reason": "متابعة حشو",
    "price": 200,
    "everyMonths": 6,
    "inDays": 37,
    "visits": 2
   }
  ],
  "staff": [
   {
    "name": "د. هالة منصور",
    "phone": "01011229944",
    "role": "أسنان عام"
   },
   {
    "name": "د. كريم فؤاد",
    "phone": "01122330055",
    "role": "تقويم"
   },
   {
    "name": "د. شيماء عادل",
    "phone": "01233441166",
    "role": "جراحة فم"
   },
   {
    "name": "أ. منى سعيد",
    "phone": "01544552277",
    "role": "استقبال"
   }
  ]
 }
},
 "mods": [
  {
   "k": "appts",
   "t": "appt",
   "date": "date",
   "label": "المواعيد",
   "one": "ميعاد",
   "title": "patientName",
   "sub": "doctor",
   "home": true,
   "homeTitle": "مواعيد النهاردة",
   "hint": "بالوقت — ومنع التعارض",
   "statuses": [
    {
     "k": "مؤكد",
     "label": "مؤكد",
     "tone": "new"
    },
    {
     "k": "حضر",
     "label": "حضر",
     "tone": "active"
    },
    {
     "k": "ملغي",
     "label": "ملغي",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "patientName",
     "label": "المريض"
    },
    {
     "k": "time",
     "label": "الميعاد"
    },
    {
     "k": "doctor",
     "label": "الدكتور"
    },
    {
     "k": "reason",
     "label": "سبب الزيارة"
    },
    {
     "k": "duration",
     "label": "المدة (دقيقة)",
     "type": "num"
    },
    {
     "k": "price",
     "label": "السعر",
     "type": "num"
    }
   ],
   "wa": "أهلاً {name}، ميعادك في {shop} {date} الساعة {time}. لو مش هتقدر تيجي بلغنا."
  },
  {
   "k": "plans",
   "t": "flow",
   "label": "خطط العلاج",
   "one": "خطة",
   "title": "patientName",
   "sub": "treatment",
   "home": true,
   "homeTitle": "خطط بانتظار موافقة",
   "hint": "عرض سعر ← موافقة ← تنفيذ",
   "statuses": [
    {
     "k": "عرض سعر",
     "label": "عرض سعر",
     "tone": "new"
    },
    {
     "k": "اتوافق",
     "label": "اتوافق",
     "tone": "active"
    },
    {
     "k": "تحت التنفيذ",
     "label": "تحت التنفيذ",
     "tone": "active"
    },
    {
     "k": "خلصت",
     "label": "خلصت",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "treatment",
     "label": "العلاج"
    },
    {
     "k": "teeth",
     "label": "الأسنان"
    },
    {
     "k": "doctor",
     "label": "الدكتور"
    },
    {
     "k": "sessions",
     "label": "عدد الجلسات",
     "type": "num"
    }
   ],
   "priceLabel": "قيمة الخطة",
   "approval": true,
   "wa": "أهلاً {name}، خطة العلاج في {shop}: {price}. تحب نبدأ امتى؟"
  },
  {
   "k": "rx",
   "t": "list",
   "label": "الروشتات",
   "one": "روشتة",
   "fields": [
    {
     "k": "name",
     "label": "الدواء",
     "req": true
    },
    {
     "k": "dose",
     "label": "الجرعة"
    },
    {
     "k": "days",
     "label": "عدد الأيام",
     "type": "num"
    },
    {
     "k": "doctor",
     "label": "الدكتور"
    }
   ]
  },
  {
   "k": "recalls",
   "t": "recur",
   "label": "متابعة دورية",
   "one": "متابعة",
   "home": true,
   "homeTitle": "متابعة مستحقة",
   "soonDays": 14,
   "hint": "تنظيف كل 6 شهور — أرخص مصدر شغل",
   "fields": [
    {
     "k": "reason",
     "label": "نوع المتابعة",
     "type": "select",
     "options": [
      "تنظيف دوري",
      "متابعة حشو",
      "متابعة تقويم",
      "خلع ضرس عقل"
     ]
    }
   ],
   "priceLabel": "قيمة الزيارة",
   "wa": "أهلاً {name}، فاضل {date} على متابعة أسنانك في {shop}. نحجزلك؟"
  },
  {
   "k": "staff",
   "t": "list",
   "label": "الأطباء والمساعدين",
   "one": "دكتور",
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
     "label": "الشغل"
    }
   ]
  },
  {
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
  "appts",
  "plans",
  "recalls"
 ]
};
