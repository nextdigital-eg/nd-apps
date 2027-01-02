window.DOMAIN = {
  hero: '../../assets/hero/dental.jpg',
  cats: [
    { k: 'chair', label: 'كرسي الأسنان', img: '../../assets/cat/dental/chair.jpg' },
    { k: 'exam', label: 'كشف', img: '../../assets/cat/dental/exam.jpg' },
    { k: 'tools', label: 'أدوات', img: '../../assets/cat/dental/tools.jpg' },
    { k: 'xray', label: 'أشعة أسنان', img: '../../assets/cat/dental/xray.jpg' },
    { k: 'whitening', label: 'تبييض', img: '../../assets/cat/dental/whitening.jpg' }
  ],

 "slug": "dental",
 "name": "أسنان برو", "demoName": "عيادة النور للأسنان",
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
  "label": "جلسات محتاجة تسجيل"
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
   "name": "جنى سعيد",
   "phone": "01020000000",
   "case": "حشو ضرس",
   "fee": 800
  },
  {
   "name": "جودي إبراهيم",
   "phone": "01120137731",
   "case": "تنظيف جير",
   "fee": 600
  },
  {
   "name": "رقية زكي",
   "phone": "01220275462",
   "case": "خلع ضرس عقل",
   "fee": 1500
  },
  {
   "name": "دينا ياسر",
   "phone": "01520413193",
   "case": "تركيب تاج",
   "fee": 3500
  },
  {
   "name": "إيمان عبد الله",
   "phone": "01020550924",
   "case": "حشو عصب",
   "fee": 2500
  },
  {
   "name": "نسمة عبد الله",
   "phone": "01120688655",
   "case": "تقويم أسنان",
   "fee": 9000
  },
  {
   "name": "ميرنا شريف",
   "phone": "01220826386",
   "case": "زراعة ضرس",
   "fee": 12000
  },
  {
   "name": "أمينة صبري",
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
   "name": "وسام مصطفى",
   "phone": "01121239579",
   "case": "حشو تجميلي",
   "fee": 1000
  },
  {
   "name": "مالك فتحي",
   "phone": "01221377310",
   "case": "تركيبة متحركة",
   "fee": 4000
  },
  {
   "name": "فارس فؤاد",
   "phone": "01521515041",
   "case": "جسر ٣ وحدات",
   "fee": 6000
  },
  {
   "name": "سيف أنور",
   "phone": "01021652772",
   "case": "حشو ضرس",
   "fee": 800
  },
  {
   "name": "عبد الرحمن السيد",
   "phone": "01121790503",
   "case": "تنظيف جير",
   "fee": 600
  },
  {
   "name": "مؤمن فهمي",
   "phone": "01221928234",
   "case": "خلع ضرس عقل",
   "fee": 1500
  },
  {
   "name": "خالد عبد الرحمن",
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
   "name": "شادي هشام",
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
   "name": "سمير كامل",
   "phone": "01522616889",
   "case": "تبييض أسنان",
   "fee": 2000
  },
  {
   "name": "فتحي عبد العزيز",
   "phone": "01022754620",
   "case": "علاج لثة",
   "fee": 1200
  },
  {
   "name": "سليمان عادل",
   "phone": "01122892351",
   "case": "حشو تجميلي",
   "fee": 1000
  }
 ],
 "payments": [
  {
   "r": 3,
   "amount": 450,
   "daysAgo": 95,
   "note": "زيارة قديمة — خلع"
  },
  {
   "r": 4,
   "amount": 600,
   "daysAgo": 130,
   "note": "زيارة قديمة — تنظيف جير"
  },
  {
   "r": 6,
   "amount": 2500,
   "daysAgo": 75,
   "note": "زيارة قديمة — علاج عصب"
  },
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
   "clients": [
    {
     "id": "cl1",
     "name": "دينا ياسر",
     "phone": "01011223344",
     "since": "2024-03-12"
    },
    {
     "id": "cl2",
     "name": "سلمى منير",
     "phone": "01099887766",
     "since": "2024-07-01"
    },
    {
     "id": "cl3",
     "name": "جنى سعيد",
     "phone": "01144556677",
     "since": "2025-01-19"
    },
    {
     "id": "cl4",
     "name": "جودي إبراهيم",
     "phone": "01277889900",
     "since": "2025-04-06"
    },
    {
     "id": "cl5",
     "name": "رقية زكي",
     "phone": "01066554433",
     "since": "2025-08-23"
    },
    {
     "id": "cl6",
     "name": "إيمان عبد الله",
     "phone": "01122334455",
     "since": "2025-11-11"
    },
    {
     "id": "cl7",
     "name": "نسمة عبد الله",
     "phone": "01288990011",
     "since": "2026-02-17"
    },
    {
     "id": "cl8",
     "name": "ميرنا شريف",
     "phone": "01033445566",
     "since": "2026-06-29"
    }
   ],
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
    "r": 3,
    "patientName": "دينا ياسر",
    "clientId": "cl1",
    "date": "2026-10-02",
    "doctor": "د. هالة منصور",
    "reason": "كشف وتشخيص",
    "duration": 30,
    "price": 200,
    "time": "11:10",
    "status": "تم",
    "daysAgo": 90
   },
   {
    "r": 4,
    "patientName": "سلمى منير",
    "clientId": "cl2",
    "date": "2026-09-12",
    "doctor": "د. كريم فؤاد",
    "reason": "تنظيف جير",
    "duration": 45,
    "price": 600,
    "time": "12:40",
    "status": "تم",
    "daysAgo": 110
   },
   {
    "r": 0,
    "patientName": "جنى سعيد",
    "clientId": "cl3",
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
    "patientName": "جودي إبراهيم",
    "clientId": "cl4",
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
    "patientName": "رقية زكي",
    "clientId": "cl5",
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
    "patientName": "دينا ياسر",
    "clientId": "cl1",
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
    "patientName": "إيمان عبد الله",
    "clientId": "cl6",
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
    "patientName": "نسمة عبد الله",
    "clientId": "cl7",
    "date": "2027-01-02",
    "doctor": "د. شيماء عادل",
    "reason": "تاج زيركون",
    "duration": 60,
    "price": 500,
    "time": "12:25",
    "status": "مؤكد",
    "daysAgo": 2
   },
   {
    "r": 6,
    "patientName": "ميرنا شريف",
    "clientId": "cl8",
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
    "patientName": "أمينة صبري",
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
    "patientName": "وسام مصطفى",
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
    "patientName": "مالك فتحي",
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
    "patientName": "فارس فؤاد",
    "date": "2027-01-01",
    "doctor": "د. شيماء عادل",
    "reason": "تاج زيركون",
    "duration": 60,
    "price": 800,
    "time": "14:55",
    "status": "مؤكد",
    "daysAgo": 1
   },
   {
    "r": 12,
    "patientName": "سيف أنور",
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
    "patientName": "عبد الرحمن السيد",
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
    "patientName": "مؤمن فهمي",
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
    "patientName": "خالد عبد الرحمن",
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
    "patientName": "شادي هشام",
    "date": "2026-12-31",
    "doctor": "د. شيماء عادل",
    "reason": "تاج زيركون",
    "duration": 60,
    "price": 2500,
    "time": "16:25",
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
    "patientName": "سمير كامل",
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
    "patientName": "فتحي عبد العزيز",
    "date": "2027-01-03",
    "doctor": "د. شيماء عادل",
    "reason": "خلع",
    "duration": 60,
    "price": 500,
    "time": "16:10",
    "status": "مؤكد",
    "daysAgo": 3
   },
   {
    "r": 21,
    "patientName": "سليمان عادل",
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
    "patientName": "جنى سعيد",
    "clientId": "cl3",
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
    "patientName": "جودي إبراهيم",
    "clientId": "cl4",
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
    "patientName": "رقية زكي",
    "clientId": "cl5",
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
    "patientName": "دينا ياسر",
    "clientId": "cl1",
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
    "patientName": "إيمان عبد الله",
    "clientId": "cl6",
    "date": "2027-01-02",
    "doctor": "د. شيماء عادل",
    "reason": "خلع",
    "duration": 60,
    "price": 800,
    "time": "18:40",
    "status": "مؤكد",
    "daysAgo": 2
   },
   {
    "r": 5,
    "patientName": "نسمة عبد الله",
    "clientId": "cl7",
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
    "patientName": "ميرنا شريف",
    "clientId": "cl8",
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
    "patientName": "أمينة صبري",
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
    "patientName": "وسام مصطفى",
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
    "patientName": "مالك فتحي",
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
    "patientName": "جنى سعيد",
    "clientId": "cl3",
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
    "patientName": "جودي إبراهيم",
    "clientId": "cl4",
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
    "patientName": "رقية زكي",
    "clientId": "cl5",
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
    "patientName": "دينا ياسر",
    "clientId": "cl1",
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
    "patientName": "إيمان عبد الله",
    "clientId": "cl6",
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
    "patientName": "نسمة عبد الله",
    "clientId": "cl7",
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
    "patientName": "ميرنا شريف",
    "clientId": "cl8",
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
    "patientName": "أمينة صبري",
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
    "patientName": "وسام مصطفى",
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
    "patientName": "مالك فتحي",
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
    "patientName": "فارس فؤاد",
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
    "patientName": "سيف أنور",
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
    "patientName": "عبد الرحمن السيد",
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
    "patientName": "مؤمن فهمي",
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
    "patientName": "خالد عبد الرحمن",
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
    "patientName": "شادي هشام",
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
    "patientName": "سمير كامل",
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
    "patientName": "فتحي عبد العزيز",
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
    "patientName": "سليمان عادل",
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
    "patientName": "جنى سعيد",
    "clientId": "cl3",
    "name": "أوجمنتين ١ جم",
    "dose": "قرص كل ١٢ ساعة",
    "days": 5,
    "doctor": "د. هالة منصور",
    "daysAgo": 1
   },
   {
    "r": 1,
    "patientName": "جودي إبراهيم",
    "clientId": "cl4",
    "name": "بروفين ٤٠٠",
    "dose": "قرص عند الألم",
    "days": 3,
    "doctor": "د. كريم فؤاد",
    "daysAgo": 3
   },
   {
    "r": 2,
    "patientName": "رقية زكي",
    "clientId": "cl5",
    "name": "كيتوفان",
    "dose": "قرص كل ٨ ساعات",
    "days": 4,
    "doctor": "د. شيماء عادل",
    "daysAgo": 5
   },
   {
    "r": 3,
    "patientName": "دينا ياسر",
    "clientId": "cl1",
    "name": "فلاجيل ٥٠٠",
    "dose": "قرص كل ٨ ساعات",
    "days": 7,
    "doctor": "د. هالة منصور",
    "daysAgo": 7
   },
   {
    "r": 4,
    "patientName": "إيمان عبد الله",
    "clientId": "cl6",
    "name": "زيثروماكس ٥٠٠",
    "dose": "قرص يوميًا",
    "days": 3,
    "doctor": "د. كريم فؤاد",
    "daysAgo": 9
   },
   {
    "r": 5,
    "patientName": "نسمة عبد الله",
    "clientId": "cl7",
    "name": "بنادول إكسترا",
    "dose": "قرص عند اللزوم",
    "days": 5,
    "doctor": "د. شيماء عادل",
    "daysAgo": 11
   },
   {
    "r": 6,
    "patientName": "ميرنا شريف",
    "clientId": "cl8",
    "name": "موتيليوم",
    "dose": "قرص قبل الأكل",
    "days": 3,
    "doctor": "د. هالة منصور",
    "daysAgo": 13
   },
   {
    "r": 7,
    "patientName": "أمينة صبري",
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
    "patientName": "وسام مصطفى",
    "name": "بروفين ٤٠٠",
    "dose": "قرص عند الألم",
    "days": 3,
    "doctor": "د. هالة منصور",
    "daysAgo": 19
   },
   {
    "r": 10,
    "patientName": "مالك فتحي",
    "name": "كيتوفان",
    "dose": "قرص كل ٨ ساعات",
    "days": 4,
    "doctor": "د. كريم فؤاد",
    "daysAgo": 21
   },
   {
    "r": 11,
    "patientName": "فارس فؤاد",
    "name": "فلاجيل ٥٠٠",
    "dose": "قرص كل ٨ ساعات",
    "days": 7,
    "doctor": "د. شيماء عادل",
    "daysAgo": 23
   },
   {
    "r": 12,
    "patientName": "سيف أنور",
    "name": "زيثروماكس ٥٠٠",
    "dose": "قرص يوميًا",
    "days": 3,
    "doctor": "د. هالة منصور",
    "daysAgo": 25
   },
   {
    "r": 13,
    "patientName": "عبد الرحمن السيد",
    "name": "بنادول إكسترا",
    "dose": "قرص عند اللزوم",
    "days": 5,
    "doctor": "د. كريم فؤاد",
    "daysAgo": 27
   },
   {
    "r": 14,
    "patientName": "مؤمن فهمي",
    "name": "موتيليوم",
    "dose": "قرص قبل الأكل",
    "days": 3,
    "doctor": "د. شيماء عادل",
    "daysAgo": 29
   },
   {
    "r": 15,
    "patientName": "خالد عبد الرحمن",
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
    "patientName": "شادي هشام",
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
    "patientName": "سمير كامل",
    "name": "فلاجيل ٥٠٠",
    "dose": "قرص كل ٨ ساعات",
    "days": 7,
    "doctor": "د. كريم فؤاد",
    "daysAgo": 9
   },
   {
    "r": 20,
    "patientName": "فتحي عبد العزيز",
    "name": "زيثروماكس ٥٠٠",
    "dose": "قرص يوميًا",
    "days": 3,
    "doctor": "د. شيماء عادل",
    "daysAgo": 11
   },
   {
    "r": 21,
    "patientName": "سليمان عادل",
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
   {"k":"clientId","label":"العميل","type":"ref","mod":"clients"},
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
   {"k":"clientId","label":"العميل","type":"ref","mod":"clients"},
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
,
  {
   "k": "clients",
   "t": "customer",
   "label": "العملاء",
   "one": "عميل",
   "title": "name",
   "customer": true,
   "home": true,
   "homeTitle": "العملاء",
   "hint": "عميل مسجل، وطلباته وسجله",
   "fields": [
    {
     "k": "name",
     "label": "الاسم",
     "type": "text",
     "req": true
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    },
    {
     "k": "since",
     "label": "عميل من",
     "type": "date"
    }
   ],
   "short": "العملاء"
  } ],
 "tabs": [
  "appts",
  "plans",
  "recalls"
 ]
};
