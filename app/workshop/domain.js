/* ورشة برو — على محرّك المصنع v2.
   الترحيل من `workshop.db.v1`: العملاء والعربيات وأوامر الشغل وبنودها. */
window.DOMAIN = {
  hero: '../../assets/hero/workshop.jpg',
  cats: [
    { k: 'tools', label: 'عدة', img: '../../assets/cat/workshop/tools.jpg' },
    { k: 'engine', label: 'موتور', img: '../../assets/cat/workshop/engine.jpg' },
    { k: 'lift', label: 'رفع', img: '../../assets/cat/workshop/lift.jpg' },
    { k: 'tires', label: 'كاوتش', img: '../../assets/cat/workshop/tires.jpg' },
    { k: 'paint', label: 'دهان', img: '../../assets/cat/workshop/paint.jpg' }
  ],

  slug: 'workshop',
  name: 'ورشة برو', "demoName": "ورشة الأمانة",
  sub: 'ورشة برو — استلام عربية بالعداد وأوامر شغل وقطع غيار',
  brand: '#b45309',
  brandDark: '#92400e',
  brandSoft: '#fef3c7',
  units: { one: 'أمر شغل', two: 'أمرين', many: 'أوامر' },
  record: { key: 'jobs', label: 'أوامر الشغل', one: 'أمر شغل', title: 'customerName', sub: 'title' },
  seed: {
 "records": [
  {
   "title": "صيانة دورية — تويوتا كورولا",
   "customerName": "شريف سمير",
   "customerId": {
    "ref": 0
   },
   "carId": {
    "ref": 0
   },
   "engineer": "م. أحمد",
   "items": [
    {
     "name": "فلتر زيت",
     "qty": 1,
     "price": 250
    },
    {
     "name": "طقم فرامل",
     "qty": 1,
     "price": 1200
    }
   ],
   "daysAgo": 7,
   "ago": {
    "promised": 4
   },
   "status": "working"
  },
  {
   "title": "تغيير فرامل — هيونداي إلنترا",
   "customerName": "سيد صلاح",
   "customerId": {
    "ref": 1
   },
   "carId": {
    "ref": 1
   },
   "engineer": "م. سامي",
   "items": [
    {
     "name": "زيت موتور",
     "qty": 1,
     "price": 900
    },
    {
     "name": "شحن فريون",
     "qty": 1,
     "price": 900
    }
   ],
   "daysAgo": 2,
   "ago": {
    "promised": -2
   },
   "status": "ready"
  },
  {
   "title": "تكييف مش بيبرّد — نيسان صني",
   "customerName": "منى رضا",
   "customerId": {
    "ref": 2
   },
   "carId": {
    "ref": 2
   },
   "engineer": "م. وليد",
   "items": [
    {
     "name": "تيل فرامل",
     "qty": 1,
     "price": 1400
    },
    {
     "name": "سمكرة",
     "qty": 1,
     "price": 4500
    },
    {
     "name": "بطارية ٧٠ أمبير",
     "qty": 1,
     "price": 2200
    }
   ],
   "daysAgo": 4,
   "ago": {
    "promised": -1
   },
   "status": "inspect"
  },
  {
   "title": "سمكرة ودهان — فيات تيبو",
   "customerName": "هبة رمضان",
   "customerId": {
    "ref": 3
   },
   "carId": {
    "ref": 3
   },
   "engineer": "م. أحمد",
   "items": [
    {
     "name": "مصنعية",
     "qty": 1,
     "price": 500
    }
   ],
   "daysAgo": 6,
   "status": "delivered"
  },
  {
   "title": "ترصيص وضبط زوايا — شيفروليه أوبترا",
   "customerName": "ريم ماهر",
   "customerId": {
    "ref": 4
   },
   "carId": {
    "ref": 4
   },
   "engineer": "م. سامي",
   "items": [
    {
     "name": "شحن فريون",
     "qty": 1,
     "price": 900
    },
    {
     "name": "بوجيهات",
     "qty": 1,
     "price": 360
    }
   ],
   "daysAgo": 8,
   "ago": {
    "promised": 1
   },
   "status": "working"
  },
  {
   "title": "فحص كمبيوتر — كيا سيراتو",
   "customerName": "عبد الرحمن حسن",
   "customerId": {
    "ref": 5
   },
   "carId": {
    "ref": 5
   },
   "engineer": "م. وليد",
   "items": [
    {
     "name": "سمكرة",
     "qty": 1,
     "price": 4500
    },
    {
     "name": "بطارية ٧٠ أمبير",
     "qty": 1,
     "price": 2200
    },
    {
     "name": "فلتر زيت",
     "qty": 1,
     "price": 450
    }
   ],
   "daysAgo": 10,
   "ago": {
    "promised": 2
   },
   "status": "ready"
  },
  {
   "title": "تغيير زيت وفلاتر — ميتسوبيشي لانسر",
   "customerName": "نادية حسن",
   "customerId": {
    "ref": 6
   },
   "carId": {
    "ref": 6
   },
   "engineer": "م. أحمد",
   "items": [
    {
     "name": "دهان",
     "qty": 1,
     "price": 2000
    }
   ],
   "daysAgo": 12,
   "ago": {
    "promised": -3
   },
   "status": "inspect"
  },
  {
   "title": "صوت في العفشة — سكودا أوكتافيا",
   "customerName": "صلاح فتحي",
   "customerId": {
    "ref": 7
   },
   "carId": {
    "ref": 7
   },
   "engineer": "م. سامي",
   "items": [
    {
     "name": "بوجيهات",
     "qty": 1,
     "price": 360
    },
    {
     "name": "طقم سيور",
     "qty": 1,
     "price": 1200
    }
   ],
   "daysAgo": 14,
   "status": "delivered"
  },
  {
   "title": "بطارية بتنام — رينو لوجان",
   "customerName": "رانيا سعيد",
   "customerId": {
    "ref": 8
   },
   "carId": {
    "ref": 8
   },
   "engineer": "م. وليد",
   "items": [
    {
     "name": "بطارية ٧٠ أمبير",
     "qty": 1,
     "price": 2200
    },
    {
     "name": "فلتر زيت",
     "qty": 1,
     "price": 450
    },
    {
     "name": "مصنعية",
     "qty": 1,
     "price": 500
    }
   ],
   "daysAgo": 16,
   "ago": {
    "promised": -2
   },
   "status": "working"
  },
  {
   "title": "تسريب مياه — بيجو ٣٠١",
   "customerName": "مي إبراهيم",
   "customerId": {
    "ref": 9
   },
   "carId": {
    "ref": 9
   },
   "engineer": "م. أحمد",
   "items": [
    {
     "name": "مساعدين",
     "qty": 1,
     "price": 1800
    }
   ],
   "daysAgo": 18,
   "ago": {
    "promised": -1
   },
   "status": "ready"
  },
  {
   "title": "صيانة دورية — تويوتا كورولا",
   "customerName": "لبنى زكي",
   "customerId": {
    "ref": 10
   },
   "carId": {
    "ref": 10
   },
   "engineer": "م. سامي",
   "items": [
    {
     "name": "طقم سيور",
     "qty": 1,
     "price": 1200
    },
    {
     "name": "تيل فرامل",
     "qty": 1,
     "price": 1400
    }
   ],
   "daysAgo": 20,
   "ago": {
    "promised": 0
   },
   "status": "inspect"
  },
  {
   "title": "تغيير فرامل — هيونداي إلنترا",
   "customerName": "أسماء ياسر",
   "customerId": {
    "ref": 11
   },
   "carId": {
    "ref": 11
   },
   "engineer": "م. وليد",
   "items": [
    {
     "name": "فلتر زيت",
     "qty": 1,
     "price": 450
    },
    {
     "name": "مصنعية",
     "qty": 1,
     "price": 500
    },
    {
     "name": "دهان",
     "qty": 1,
     "price": 2000
    }
   ],
   "daysAgo": 1,
   "status": "delivered"
  },
  {
   "title": "تكييف مش بيبرّد — نيسان صني",
   "customerName": "دعاء شريف",
   "customerId": {
    "ref": 12
   },
   "carId": {
    "ref": 12
   },
   "engineer": "م. أحمد",
   "items": [
    {
     "name": "زيت موتور",
     "qty": 1,
     "price": 900
    }
   ],
   "daysAgo": 3,
   "ago": {
    "promised": -2
   },
   "status": "working"
  },
  {
   "title": "سمكرة ودهان — فيات تيبو",
   "customerName": "أيمن صبري",
   "customerId": {
    "ref": 13
   },
   "carId": {
    "ref": 13
   },
   "engineer": "م. سامي",
   "items": [
    {
     "name": "تيل فرامل",
     "qty": 1,
     "price": 1400
    },
    {
     "name": "سمكرة",
     "qty": 1,
     "price": 4500
    }
   ],
   "daysAgo": 5,
   "ago": {
    "promised": -3
   },
   "status": "ready"
  },
  {
   "title": "ترصيص وضبط زوايا — شيفروليه أوبترا",
   "customerName": "سمر عبد الله",
   "customerId": {
    "ref": 14
   },
   "carId": {
    "ref": 14
   },
   "engineer": "م. وليد",
   "items": [
    {
     "name": "مصنعية",
     "qty": 1,
     "price": 500
    },
    {
     "name": "دهان",
     "qty": 1,
     "price": 2000
    },
    {
     "name": "مساعدين",
     "qty": 1,
     "price": 1800
    }
   ],
   "daysAgo": 7,
   "ago": {
    "promised": -3
   },
   "status": "inspect"
  },
  {
   "title": "فحص كمبيوتر — كيا سيراتو",
   "customerName": "هدى مصطفى",
   "customerId": {
    "ref": 15
   },
   "carId": {
    "ref": 15
   },
   "engineer": "م. أحمد",
   "items": [
    {
     "name": "شحن فريون",
     "qty": 1,
     "price": 900
    }
   ],
   "daysAgo": 9,
   "status": "delivered"
  },
  {
   "title": "تغيير زيت وفلاتر — ميتسوبيشي لانسر",
   "customerName": "هبة عبد الرحمن",
   "customerId": {
    "ref": 16
   },
   "carId": {
    "ref": 16
   },
   "engineer": "م. سامي",
   "items": [
    {
     "name": "سمكرة",
     "qty": 1,
     "price": 4500
    },
    {
     "name": "بطارية ٧٠ أمبير",
     "qty": 1,
     "price": 2200
    }
   ],
   "daysAgo": 11,
   "ago": {
    "promised": -1
   },
   "status": "working"
  },
  {
   "title": "صوت في العفشة — سكودا أوكتافيا",
   "customerName": "صلاح منصور",
   "customerId": {
    "ref": 17
   },
   "carId": {
    "ref": 17
   },
   "engineer": "م. وليد",
   "items": [
    {
     "name": "دهان",
     "qty": 1,
     "price": 2000
    },
    {
     "name": "مساعدين",
     "qty": 1,
     "price": 1800
    },
    {
     "name": "زيت موتور",
     "qty": 1,
     "price": 900
    }
   ],
   "daysAgo": 13,
   "ago": {
    "promised": 0
   },
   "status": "ready"
  },
  {
   "title": "بطارية بتنام — رينو لوجان",
   "customerName": "سهام فتحي",
   "customerId": {
    "ref": 18
   },
   "carId": {
    "ref": 18
   },
   "engineer": "م. أحمد",
   "items": [
    {
     "name": "بوجيهات",
     "qty": 1,
     "price": 360
    }
   ],
   "daysAgo": 15,
   "ago": {
    "promised": -1
   },
   "status": "inspect"
  },
  {
   "title": "تسريب مياه — بيجو ٣٠١",
   "customerName": "سعاد فؤاد",
   "customerId": {
    "ref": 19
   },
   "carId": {
    "ref": 19
   },
   "engineer": "م. سامي",
   "items": [
    {
     "name": "بطارية ٧٠ أمبير",
     "qty": 1,
     "price": 2200
    },
    {
     "name": "فلتر زيت",
     "qty": 1,
     "price": 450
    }
   ],
   "daysAgo": 17,
   "status": "delivered"
  },
  {
   "title": "صيانة دورية — تويوتا كورولا",
   "customerName": "نجوى أنور",
   "customerId": {
    "ref": 20
   },
   "carId": {
    "ref": 20
   },
   "engineer": "م. وليد",
   "items": [
    {
     "name": "مساعدين",
     "qty": 1,
     "price": 1800
    },
    {
     "name": "زيت موتور",
     "qty": 1,
     "price": 900
    },
    {
     "name": "شحن فريون",
     "qty": 1,
     "price": 900
    }
   ],
   "daysAgo": 19,
   "ago": {
    "promised": -3
   },
   "status": "working"
  },
  {
   "title": "تغيير فرامل — هيونداي إلنترا",
   "customerName": "فايزة السيد",
   "customerId": {
    "ref": 21
   },
   "carId": {
    "ref": 21
   },
   "engineer": "م. أحمد",
   "items": [
    {
     "name": "طقم سيور",
     "qty": 1,
     "price": 1200
    }
   ],
   "daysAgo": 0,
   "ago": {
    "promised": -3
   },
   "status": "ready"
  },
  {
   "title": "تكييف مش بيبرّد — تويوتا كورولا",
   "customerName": "شريف سمير",
   "customerId": {
    "ref": 0
   },
   "carId": {
    "ref": 0
   },
   "engineer": "م. سامي",
   "items": [
    {
     "name": "فلتر زيت",
     "qty": 1,
     "price": 450
    },
    {
     "name": "مصنعية",
     "qty": 1,
     "price": 500
    }
   ],
   "daysAgo": 2,
   "ago": {
    "promised": -2
   },
   "status": "inspect"
  },
  {
   "title": "سمكرة ودهان — هيونداي إلنترا",
   "customerName": "سيد صلاح",
   "customerId": {
    "ref": 1
   },
   "carId": {
    "ref": 1
   },
   "engineer": "م. وليد",
   "items": [
    {
     "name": "زيت موتور",
     "qty": 1,
     "price": 900
    },
    {
     "name": "شحن فريون",
     "qty": 1,
     "price": 900
    },
    {
     "name": "بوجيهات",
     "qty": 1,
     "price": 360
    }
   ],
   "daysAgo": 4,
   "status": "delivered"
  },
  {
   "title": "ترصيص وضبط زوايا — نيسان صني",
   "customerName": "منى رضا",
   "customerId": {
    "ref": 2
   },
   "carId": {
    "ref": 2
   },
   "engineer": "م. أحمد",
   "items": [
    {
     "name": "تيل فرامل",
     "qty": 1,
     "price": 1400
    }
   ],
   "daysAgo": 6,
   "ago": {
    "promised": 0
   },
   "status": "working"
  },
  {
   "title": "فحص كمبيوتر — فيات تيبو",
   "customerName": "هبة رمضان",
   "customerId": {
    "ref": 3
   },
   "carId": {
    "ref": 3
   },
   "engineer": "م. سامي",
   "items": [
    {
     "name": "مصنعية",
     "qty": 1,
     "price": 500
    },
    {
     "name": "دهان",
     "qty": 1,
     "price": 2000
    }
   ],
   "daysAgo": 8,
   "ago": {
    "promised": -1
   },
   "status": "ready"
  },
  {
   "title": "تغيير زيت وفلاتر — شيفروليه أوبترا",
   "customerName": "ريم ماهر",
   "customerId": {
    "ref": 4
   },
   "carId": {
    "ref": 4
   },
   "engineer": "م. وليد",
   "items": [
    {
     "name": "شحن فريون",
     "qty": 1,
     "price": 900
    },
    {
     "name": "بوجيهات",
     "qty": 1,
     "price": 360
    },
    {
     "name": "طقم سيور",
     "qty": 1,
     "price": 1200
    }
   ],
   "daysAgo": 10,
   "ago": {
    "promised": -2
   },
   "status": "inspect"
  },
  {
   "title": "صوت في العفشة — كيا سيراتو",
   "customerName": "عبد الرحمن حسن",
   "customerId": {
    "ref": 5
   },
   "carId": {
    "ref": 5
   },
   "engineer": "م. أحمد",
   "items": [
    {
     "name": "سمكرة",
     "qty": 1,
     "price": 4500
    }
   ],
   "daysAgo": 12,
   "status": "delivered"
  },
  {
   "title": "بطارية بتنام — ميتسوبيشي لانسر",
   "customerName": "نادية حسن",
   "customerId": {
    "ref": 6
   },
   "carId": {
    "ref": 6
   },
   "engineer": "م. سامي",
   "items": [
    {
     "name": "دهان",
     "qty": 1,
     "price": 2000
    },
    {
     "name": "مساعدين",
     "qty": 1,
     "price": 1800
    }
   ],
   "daysAgo": 14,
   "ago": {
    "promised": -3
   },
   "status": "working"
  },
  {
   "title": "تسريب مياه — سكودا أوكتافيا",
   "customerName": "صلاح فتحي",
   "customerId": {
    "ref": 7
   },
   "carId": {
    "ref": 7
   },
   "engineer": "م. وليد",
   "items": [
    {
     "name": "بوجيهات",
     "qty": 1,
     "price": 360
    },
    {
     "name": "طقم سيور",
     "qty": 1,
     "price": 1200
    },
    {
     "name": "تيل فرامل",
     "qty": 1,
     "price": 1400
    }
   ],
   "daysAgo": 16,
   "ago": {
    "promised": -2
   },
   "status": "ready"
  },
  {
   "title": "صيانة دورية — رينو لوجان",
   "customerName": "رانيا سعيد",
   "customerId": {
    "ref": 8
   },
   "carId": {
    "ref": 8
   },
   "engineer": "م. أحمد",
   "items": [
    {
     "name": "بطارية ٧٠ أمبير",
     "qty": 1,
     "price": 2200
    }
   ],
   "daysAgo": 18,
   "ago": {
    "promised": -1
   },
   "status": "inspect"
  },
  {
   "title": "تغيير فرامل — بيجو ٣٠١",
   "customerName": "مي إبراهيم",
   "customerId": {
    "ref": 9
   },
   "carId": {
    "ref": 9
   },
   "engineer": "م. سامي",
   "items": [
    {
     "name": "مساعدين",
     "qty": 1,
     "price": 1800
    },
    {
     "name": "زيت موتور",
     "qty": 1,
     "price": 900
    }
   ],
   "daysAgo": 20,
   "status": "delivered"
  },
  {
   "title": "تكييف مش بيبرّد — تويوتا كورولا",
   "customerName": "لبنى زكي",
   "customerId": {
    "ref": 10
   },
   "carId": {
    "ref": 10
   },
   "engineer": "م. وليد",
   "items": [
    {
     "name": "طقم سيور",
     "qty": 1,
     "price": 1200
    },
    {
     "name": "تيل فرامل",
     "qty": 1,
     "price": 1400
    },
    {
     "name": "سمكرة",
     "qty": 1,
     "price": 4500
    }
   ],
   "daysAgo": 1,
   "ago": {
    "promised": -1
   },
   "status": "working"
  },
  {
   "title": "سمكرة ودهان — هيونداي إلنترا",
   "customerName": "أسماء ياسر",
   "customerId": {
    "ref": 11
   },
   "carId": {
    "ref": 11
   },
   "engineer": "م. أحمد",
   "items": [
    {
     "name": "فلتر زيت",
     "qty": 1,
     "price": 450
    }
   ],
   "daysAgo": 3,
   "ago": {
    "promised": -2
   },
   "status": "ready"
  },
  {
   "title": "ترصيص وضبط زوايا — نيسان صني",
   "customerName": "دعاء شريف",
   "customerId": {
    "ref": 12
   },
   "carId": {
    "ref": 12
   },
   "engineer": "م. سامي",
   "items": [
    {
     "name": "زيت موتور",
     "qty": 1,
     "price": 900
    },
    {
     "name": "شحن فريون",
     "qty": 1,
     "price": 900
    }
   ],
   "daysAgo": 5,
   "ago": {
    "promised": -3
   },
   "status": "inspect"
  },
  {
   "title": "فحص كمبيوتر — فيات تيبو",
   "customerName": "أيمن صبري",
   "customerId": {
    "ref": 13
   },
   "carId": {
    "ref": 13
   },
   "engineer": "م. وليد",
   "items": [
    {
     "name": "تيل فرامل",
     "qty": 1,
     "price": 1400
    },
    {
     "name": "سمكرة",
     "qty": 1,
     "price": 4500
    },
    {
     "name": "بطارية ٧٠ أمبير",
     "qty": 1,
     "price": 2200
    }
   ],
   "daysAgo": 7,
   "status": "delivered"
  },
  {
   "title": "تغيير زيت وفلاتر — شيفروليه أوبترا",
   "customerName": "سمر عبد الله",
   "customerId": {
    "ref": 14
   },
   "carId": {
    "ref": 14
   },
   "engineer": "م. أحمد",
   "items": [
    {
     "name": "مصنعية",
     "qty": 1,
     "price": 500
    }
   ],
   "daysAgo": 9,
   "ago": {
    "promised": -2
   },
   "status": "working"
  },
  {
   "title": "صوت في العفشة — كيا سيراتو",
   "customerName": "هدى مصطفى",
   "customerId": {
    "ref": 15
   },
   "carId": {
    "ref": 15
   },
   "engineer": "م. سامي",
   "items": [
    {
     "name": "شحن فريون",
     "qty": 1,
     "price": 900
    },
    {
     "name": "بوجيهات",
     "qty": 1,
     "price": 360
    }
   ],
   "daysAgo": 11,
   "ago": {
    "promised": -1
   },
   "status": "ready"
  },
  {
   "title": "بطارية بتنام — ميتسوبيشي لانسر",
   "customerName": "هبة عبد الرحمن",
   "customerId": {
    "ref": 16
   },
   "carId": {
    "ref": 16
   },
   "engineer": "م. وليد",
   "items": [
    {
     "name": "سمكرة",
     "qty": 1,
     "price": 4500
    },
    {
     "name": "بطارية ٧٠ أمبير",
     "qty": 1,
     "price": 2200
    },
    {
     "name": "فلتر زيت",
     "qty": 1,
     "price": 450
    }
   ],
   "daysAgo": 13,
   "ago": {
    "promised": 0
   },
   "status": "inspect"
  },
  {
   "title": "تسريب مياه — سكودا أوكتافيا",
   "customerName": "صلاح منصور",
   "customerId": {
    "ref": 17
   },
   "carId": {
    "ref": 17
   },
   "engineer": "م. أحمد",
   "items": [
    {
     "name": "دهان",
     "qty": 1,
     "price": 2000
    }
   ],
   "daysAgo": 15,
   "status": "delivered"
  },
  {
   "title": "صيانة دورية — رينو لوجان",
   "customerName": "سهام فتحي",
   "customerId": {
    "ref": 18
   },
   "carId": {
    "ref": 18
   },
   "engineer": "م. سامي",
   "items": [
    {
     "name": "بوجيهات",
     "qty": 1,
     "price": 360
    },
    {
     "name": "طقم سيور",
     "qty": 1,
     "price": 1200
    }
   ],
   "daysAgo": 17,
   "ago": {
    "promised": -2
   },
   "status": "working"
  },
  {
   "title": "تغيير فرامل — بيجو ٣٠١",
   "customerName": "سعاد فؤاد",
   "customerId": {
    "ref": 19
   },
   "carId": {
    "ref": 19
   },
   "engineer": "م. وليد",
   "items": [
    {
     "name": "بطارية ٧٠ أمبير",
     "qty": 1,
     "price": 2200
    },
    {
     "name": "فلتر زيت",
     "qty": 1,
     "price": 450
    },
    {
     "name": "مصنعية",
     "qty": 1,
     "price": 500
    }
   ],
   "daysAgo": 19,
   "ago": {
    "promised": -3
   },
   "status": "ready"
  },
  {
   "title": "تكييف مش بيبرّد — تويوتا كورولا",
   "customerName": "نجوى أنور",
   "customerId": {
    "ref": 20
   },
   "carId": {
    "ref": 20
   },
   "engineer": "م. أحمد",
   "items": [
    {
     "name": "مساعدين",
     "qty": 1,
     "price": 1800
    }
   ],
   "daysAgo": 0,
   "ago": {
    "promised": -3
   },
   "status": "inspect"
  }
 ],
 "payments": [
  {
   "r": 3,
   "amount": 6500,
   "daysAgo": 8
  },
  {
   "r": 1,
   "amount": 1000,
   "daysAgo": 4
  },
  {
   "r": 7,
   "amount": 2500,
   "daysAgo": 2
  },
  {
   "r": 11,
   "amount": 900,
   "daysAgo": 1
  }
 ],
 "sales": [],
 "att": [],
 "mods": {
  "contracts": [
   { "customerName": "شريف سمير", "phone": "01020000000", "plan": "صيانة كل ٦ شهور", "price": 1200, "every": 6, "nextIn": 5, "visits": 2 },
   { "customerName": "منى رضا", "phone": "01220275462", "plan": "عقد شامل", "price": 2400, "every": 12, "nextIn": 18, "visits": 1 },
   { "customerName": "هبة رمضان", "phone": "01520413193", "plan": "صيانة كل سنة", "price": 900, "every": 12, "nextIn": -3, "visits": 1 }
  ],
  "staff": [
   { "name": "أسطى محمد", "phone": "01099887766", "role": "ميكانيكا", "pct": 15 },
   { "name": "أسطى سامي", "phone": "01155667788", "role": "فرامل وعفشة", "pct": 15 },
   { "name": "أسطى وليد", "phone": "01233445566", "role": "تكييف وكهرباء", "pct": 12 },
   { "name": "أسطى رجب", "phone": "01000223344", "role": "سمكرة ودهان", "pct": 18 }
  ],
  "procs": [
   {
    "name": "صيانة دورية",
    "price": 500
   },
   {
    "name": "تغيير زيت وفلاتر",
    "price": 900
   },
   {
    "name": "ترصيص وضبط زوايا",
    "price": 350
   },
   {
    "name": "فحص كمبيوتر",
    "price": 250
   },
   {
    "name": "سمكرة ودهان",
    "price": 4500
   },
   {
    "name": "شحن فريون تكييف",
    "price": 900
   }
  ],
  "parts": [
   {
    "name": "فلتر زيت",
    "qty": 8,
    "min": 3,
    "cost": 250,
    "price": 450
   },
   {
    "name": "تيل فرامل",
    "qty": 4,
    "min": 2,
    "cost": 700,
    "price": 1100
   },
   {
    "name": "بوجيهات",
    "qty": 12,
    "min": 4,
    "cost": 90,
    "price": 180
   },
   {
    "name": "زيت موتور",
    "qty": 6,
    "min": 2,
    "cost": 650,
    "price": 900
   },
   {
    "name": "بطارية ٧٠ أمبير",
    "qty": 3,
    "min": 2,
    "cost": 1700,
    "price": 2200
   },
   {
    "name": "مساعدين",
    "qty": 5,
    "min": 2,
    "cost": 1400,
    "price": 1800
   }
  ],
  "customers": [
   {
    "name": "شريف سمير",
    "phone": "01020000000",
    "car": "تويوتا كورولا"
   },
   {
    "name": "سيد صلاح",
    "phone": "01120137731",
    "car": "هيونداي إلنترا"
   },
   {
    "name": "منى رضا",
    "phone": "01220275462",
    "car": "نيسان صني"
   },
   {
    "name": "هبة رمضان",
    "phone": "01520413193",
    "car": "فيات تيبو"
   },
   {
    "name": "ريم ماهر",
    "phone": "01020550924",
    "car": "شيفروليه أوبترا"
   },
   {
    "name": "عبد الرحمن حسن",
    "phone": "01120688655",
    "car": "كيا سيراتو"
   },
   {
    "name": "نادية حسن",
    "phone": "01220826386",
    "car": "ميتسوبيشي لانسر"
   },
   {
    "name": "صلاح فتحي",
    "phone": "01520964117",
    "car": "سكودا أوكتافيا"
   },
   {
    "name": "رانيا سعيد",
    "phone": "01021101848",
    "car": "رينو لوجان"
   },
   {
    "name": "مي إبراهيم",
    "phone": "01121239579",
    "car": "بيجو ٣٠١"
   },
   {
    "name": "لبنى زكي",
    "phone": "01221377310",
    "car": "تويوتا كورولا"
   },
   {
    "name": "أسماء ياسر",
    "phone": "01521515041",
    "car": "هيونداي إلنترا"
   },
   {
    "name": "دعاء شريف",
    "phone": "01021652772",
    "car": "نيسان صني"
   },
   {
    "name": "أيمن صبري",
    "phone": "01121790503",
    "car": "فيات تيبو"
   },
   {
    "name": "سمر عبد الله",
    "phone": "01221928234",
    "car": "شيفروليه أوبترا"
   },
   {
    "name": "هدى مصطفى",
    "phone": "01522065965",
    "car": "كيا سيراتو"
   },
   {
    "name": "هبة عبد الرحمن",
    "phone": "01022203696",
    "car": "ميتسوبيشي لانسر"
   },
   {
    "name": "صلاح منصور",
    "phone": "01122341427",
    "car": "سكودا أوكتافيا"
   },
   {
    "name": "سهام فتحي",
    "phone": "01222479158",
    "car": "رينو لوجان"
   },
   {
    "name": "سعاد فؤاد",
    "phone": "01522616889",
    "car": "بيجو ٣٠١"
   },
   {
    "name": "نجوى أنور",
    "phone": "01022754620",
    "car": "تويوتا كورولا"
   },
   {
    "name": "فايزة السيد",
    "phone": "01122892351",
    "car": "هيونداي إلنترا"
   }
  ],
  "cars": [
   {
    "plate": "أ ب ج 100",
    "model": "تويوتا كورولا",
    "owner": "نجوى أنور"
   },
   {
    "plate": "ب ج ح 107",
    "model": "هيونداي إلنترا",
    "owner": "فايزة السيد"
   },
   {
    "plate": "ج ح د 114",
    "model": "نيسان صني",
    "owner": "دعاء شريف"
   },
   {
    "plate": "      121",
    "model": "فيات تيبو",
    "owner": "أيمن صبري"
   },
   {
    "plate": "أ ب ج 128",
    "model": "شيفروليه أوبترا",
    "owner": "سمر عبد الله"
   },
   {
    "plate": "ب ج ح 135",
    "model": "كيا سيراتو",
    "owner": "هدى مصطفى"
   },
   {
    "plate": "ج ح د 142",
    "model": "ميتسوبيشي لانسر",
    "owner": "هبة عبد الرحمن"
   },
   {
    "plate": "      149",
    "model": "سكودا أوكتافيا",
    "owner": "صلاح منصور"
   },
   {
    "plate": "أ ب ج 156",
    "model": "رينو لوجان",
    "owner": "سهام فتحي"
   },
   {
    "plate": "ب ج ح 163",
    "model": "بيجو ٣٠١",
    "owner": "سعاد فؤاد"
   },
   {
    "plate": "ج ح د 170",
    "model": "تويوتا كورولا",
    "owner": "نجوى أنور"
   },
   {
    "plate": "      177",
    "model": "هيونداي إلنترا",
    "owner": "فايزة السيد"
   },
   {
    "plate": "أ ب ج 184",
    "model": "نيسان صني",
    "owner": "دعاء شريف"
   },
   {
    "plate": "ب ج ح 191",
    "model": "فيات تيبو",
    "owner": "أيمن صبري"
   },
   {
    "plate": "ج ح د 198",
    "model": "شيفروليه أوبترا",
    "owner": "سمر عبد الله"
   },
   {
    "plate": "      205",
    "model": "كيا سيراتو",
    "owner": "هدى مصطفى"
   },
   {
    "plate": "أ ب ج 212",
    "model": "ميتسوبيشي لانسر",
    "owner": "هبة عبد الرحمن"
   },
   {
    "plate": "ب ج ح 219",
    "model": "سكودا أوكتافيا",
    "owner": "صلاح منصور"
   },
   {
    "plate": "ج ح د 226",
    "model": "رينو لوجان",
    "owner": "سهام فتحي"
   },
   {
    "plate": "      233",
    "model": "بيجو ٣٠١",
    "owner": "سعاد فؤاد"
   },
   {
    "plate": "أ ب ج 240",
    "model": "تويوتا كورولا",
    "owner": "نجوى أنور"
   },
   {
    "plate": "ب ج ح 247",
    "model": "هيونداي إلنترا",
    "owner": "فايزة السيد"
   }
  ]
 }
},
  payments: { enabled: true, label: 'الدفعات' },
  sales: { enabled: true },
  stock: { enabled: true, qty: 'qty', price: 'price', cost: 'cost', min: 'min' },
  attendance: { enabled: false },
  shift: false,
  warrantyMonths: 6,
  /* المستحق على العميل = قيمة أوامر الشغل اللي لسه متدفعتش */
  chargesFrom: { mod: 'jobs', field: 'price', ref: 'customerId', where: { field: 'paid', value: 'false' } },
  ext: {
    status: { mod: 'jobs', car: 'carId', date: 'dateIn', promise: 'promised', price: 'price', items: 'parts' },
    approve: { mod: 'jobs' },
    maintenance: { mod: 'jobs', field: 'nextService', label: 'صيانة مستحقة' },
    booking: { mod: 'jobs', dateField: 'dateIn', timeField: 'time', serviceMod: '', priceField: 'price', customerMod: 'customers', from: '09:00', to: '18:00', step: 60, days: 7, deposit: 100 }
  },
  modules: [
    {
      k: 'procs', t: 'part', label: 'الخدمات والأسعار', one: 'خدمة',
      title: 'name', price: 'price', priceLabel: 'السعر', nav: true,
      fields: [
        { k: 'name', label: 'اسم الخدمة', type: 'text', req: true },
        { k: 'price', label: 'السعر', type: 'num', money: true },
        { k: 'unit', label: 'الوحدة', type: 'text' }
      ]
    },
    {
      k: 'jobs', t: 'job', label: 'أوامر الشغل', tab: 'أوامر', short: 'أوامر', one: 'أمر شغل',
      title: 'customerName', sub: 'title', date: 'dateIn', price: 'price', priceLabel: 'قيمة الشغل',
      docTitle: 'أمر شغل', docRows: ['carId', 'engineer', 'promised'], docPrefix: 'و-',
      saleOnDone: true, nav: true,
      statuses: [
        { k: 'received', label: 'مستلم', tone: 'new' },
        { k: 'inspect', label: 'فحص', tone: 'active' },
        { k: 'working', label: 'شغال', tone: 'active' },
        { k: 'ready', label: 'جاهز', tone: 'hold' },
        { k: 'delivered', label: 'اتسلّم', tone: 'done' },
        { k: 'cancel', label: 'ملغي', tone: 'cancel' }
      ],
      fields: [
        { k: 'title', label: 'العربية والشكوى', type: 'text', req: true },
        { k: 'customerId', label: 'العميل', type: 'ref', mod: 'customers' },
        { k: 'carId', label: 'العربية', type: 'ref', mod: 'cars' },
        { k: 'complaint', label: 'الشكوى', type: 'note' },
        { k: 'dateIn', label: 'دخلت الورشة', type: 'date' },
        { k: 'time', label: 'وقت الاستلام', type: 'time' },
        { k: 'promised', label: 'وعد التسليم', type: 'date' },
        { k: 'price', label: 'قيمة الشغل (قبل الضريبة)', type: 'num', money: true },
        { k: 'tax', label: 'الضريبة', type: 'num', money: true },
        { k: 'total', label: 'الإجمالي', type: 'num', money: true },
        { k: 'paid', label: 'متدفع', type: 'select', options: ['false', 'true'] },
        { k: 'delivered', label: 'تاريخ التسليم', type: 'date' },
        { k: 'warrantyEnd', label: 'الضمان لحد', type: 'date' },
        { k: 'no', label: 'رقم أمر الشغل', type: 'text', no: true },
        { k: 'items', label: 'البنود (قطع + مصنعية)', type: 'items' },
        { k: 'engineer', label: 'المهندس المسؤول', type: 'text' },
        { k: 'km', label: 'العداد عند الدخول (كم)', type: 'num' },
        { k: 'nextService', label: 'تذكير الصيانة الجاية', type: 'date' },
        { k: 'parts', label: 'القطع المستخدمة', type: 'note' },
        { k: 'status', label: 'الحالة', type: 'status' }
      ]
    },
    {
      k: 'customers', t: 'customer', label: 'العملاء', one: 'عميل',
      title: 'name', sub: 'car', date: 'since', nav: true,
      fields: [
        { k: 'name', label: 'الاسم', type: 'text', req: true },
        { k: 'phone', label: 'الموبايل', type: 'tel' },
        { k: 'notes', label: 'ملاحظات', type: 'note' }
      ]
    },
    {
      k: 'cars', t: 'asset', label: 'العربيات', one: 'عربية',
      title: 'plate', nav: true,
      fields: [
        { k: 'plate', label: 'رقم اللوحة', type: 'text', req: true },
        { k: 'model', label: 'الموديل', type: 'text' },
        { k: 'customerId', label: 'العميل', type: 'ref', mod: 'customers' }
      ]
    },
    {
      k: 'parts', t: 'part', label: 'قطع الغيار', one: 'قطعة',
      title: 'name', price: 'price', nav: false,
      stock: { qty: 'qty' },
      fields: [
        { k: 'name', label: 'القطعة', type: 'text', req: true },
        { k: 'price', label: 'سعر البيع', type: 'num', money: true },
        { k: 'cost', label: 'التكلفة', type: 'num', money: true },
        { k: 'qty', label: 'المتاح', type: 'num' },
        { k: 'min', label: 'الحد الأدنى', type: 'num' }
      ]
    },
    {
      k: 'contracts', t: 'contract', label: 'عقود الصيانة', one: 'عقد',
      title: 'customerName', every: 6, nav: false,
      fields: [
        { k: 'customerName', label: 'العميل', type: 'text', req: true },
        { k: 'phone', label: 'الموبايل', type: 'tel' },
        { k: 'plan', label: 'نوع العقد', type: 'select', options: ['صيانة كل ٦ شهور', 'صيانة كل سنة', 'عقد شامل'] },
        { k: 'price', label: 'قيمة العقد', type: 'num', money: true }
      ]
    },
    {
      k: 'staff', t: 'staff', label: 'الفنيين', one: 'فني',
      title: 'name', nav: false,
      fields: [
        { k: 'name', label: 'الاسم', type: 'text', req: true },
        { k: 'phone', label: 'الموبايل', type: 'tel' },
        { k: 'role', label: 'التخصص' },
        { k: 'pct', label: 'نسبة الفني %', type: 'num' }
      ]
    }
  ],
  legacy: { key: 'workshop.db.v1' },
  migrate: function (old) {
    var s = old.shop || {};
    var db = {
      v: 2, demo: false,
      meta: old.meta || {},
      settings: { name: s.name || 'ورشة برو', phone: s.phone || '', address: s.address || '' },
      data: {}, payments: [], sales: [], att: [], customers: [], shifts: []
    };
    var byCust = {}, byCar = {};
    db.data.customers = (old.customers || []).map(function (c) {
      byCust[c.id] = c.name || '';
      return { id: c.id, name: c.name || '', phone: c.phone || '', notes: c.notes || '', since: String(c.createdAt || '').slice(0, 10) };
    });
    db.data.cars = (old.cars || []).map(function (c) {
      byCar[c.id] = c.plate || '';
      return { id: c.id, plate: c.plate || '', model: c.model || '', customerId: c.customerId || '' };
    });
    db.data.parts = [];
    db.data.jobs = (old.jobs || []).map(function (j) {
      var cn = byCust[j.customerId] || '', plate = byCar[j.carId] || '';
      var items = Array.isArray(j.items) ? j.items : [];
      var total = 0, parts = [];
      items.forEach(function (it) {
        var qty = Number(it[2]) || 1, price = Number(it[3]) || 0;
        total += qty * price;
        if (it[0] === 'part') parts.push({ partId: '', name: it[1] || '', qty: qty, price: price, at: String(j.dateIn || '').slice(0, 10) });
      });
      var st = j.status === 'delivered' ? 'delivered' : (j.status === 'ready' ? 'ready' : (j.status === 'working' ? 'working' : (j.status === 'inspect' ? 'inspect' : 'received')));
      return {
        id: j.id,
        title: [plate, cn, String(j.complaint || '').slice(0, 40)].filter(function (x) { return x; }).join(' — ') || 'أمر شغل',
        customerId: j.customerId || '', carId: j.carId || '',
        complaint: j.complaint || '', dateIn: j.dateIn || '', promised: j.promised || '',
        price: Number(j.price) || total,
        paid: j.paid ? 'true' : 'false',
        delivered: st === 'delivered' ? String(j.dateOut || j.deliveredAt || j.dateIn || '').slice(0, 10) : '',
        parts: parts,
        status: st
      };
    });
    return db;
  }
};
