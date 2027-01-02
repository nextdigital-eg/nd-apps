window.DOMAIN = {
 "slug": "contracting",
 "name": "مقاولات برو",
 "demoName": "شركة البناء الحديث",
 "sub": "مقاولات برو — مشاريع ومراحل ومقايسات ومستخلصات",
 "brand": "#7c2d12",
 "brandDark": "#5c2110",
 "brandSoft": "#ffedd5",
 "hero": "../../assets/sectors/contracting/hero.jpg",
 "units": {
  "one": "مشروع",
  "two": "مشروعين",
  "many": "مشاريع"
 },
 "record": {
  "key": "projects",
  "label": "المشاريع",
  "one": "مشروع",
  "title": "name",
  "sub": "client",
  "fields": [
   {
    "k": "name",
    "label": "اسم المشروع",
    "type": "text",
    "req": true
   },
   {
    "k": "client",
    "label": "العميل",
    "type": "text"
   },
   {
    "k": "phone",
    "label": "موبايل العميل",
    "type": "tel"
   },
   {
    "k": "value",
    "label": "قيمة العقد",
    "type": "num",
    "money": true
   },
   {
    "k": "start",
    "label": "تاريخ البدء",
    "type": "date"
   },
   {
    "k": "end",
    "label": "التسليم المتوقع",
    "type": "date"
   },
   {
    "k": "place",
    "label": "المكان",
    "type": "text"
   }
  ]
 },
 "attendance": {
  "enabled": false
 },
 "payments": {
  "enabled": true,
  "label": "المستخلصات والدفعات"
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
    "name": "فيلا سموحة",
    "client": "م. طارق عبد العال",
    "phone": "01011223344",
    "value": 1800000,
    "start": "2026-11-01",
    "end": "2027-06-30",
    "place": "سموحة"
   },
   {
    "name": "تشطيب شقة سيدي جابر",
    "client": "أ. هالة منير",
    "phone": "01122334455",
    "value": 420000,
    "start": "2026-12-10",
    "end": "2027-03-15",
    "place": "سيدي جابر"
   },
   {
    "name": "محل العجمي",
    "client": "شركة ريتيل",
    "phone": "01233445566",
    "value": 260000,
    "start": "2026-12-01",
    "end": "2027-02-10",
    "place": "العجمي"
   },
   {
    "name": "عمارة المندرة",
    "client": "الحاج محمود",
    "phone": "01099887766",
    "value": 3200000,
    "start": "2026-09-15",
    "end": "2027-09-30",
    "place": "المندرة"
   },
   {
    "name": "مكتب إداري سموحة",
    "client": "شركة دلتا",
    "phone": "01155667788",
    "value": 750000,
    "start": "2027-01-05",
    "end": "2027-05-30",
    "place": "سموحة"
   }
  ],
  "payments": [
   {
    "r": 0,
    "amount": 540000,
    "daysAgo": 5,
    "note": "مستخلص أول"
   },
   {
    "r": 1,
    "amount": 126000,
    "daysAgo": 2,
    "note": "دفعة تشطيبات"
   },
   {
    "r": 3,
    "amount": 640000,
    "daysAgo": 10,
    "note": "مستخلص ثاني"
   }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "phases": [
    {
     "name": "فيلا سموحة — الخرسانة",
     "project": "فيلا سموحة",
     "pct": 100,
     "value": 540000,
     "status": "خلص",
     "daysAgo": 20
    },
    {
     "name": "فيلا سموحة — المحارة",
     "project": "فيلا سموحة",
     "pct": 60,
     "value": 320000,
     "status": "شغال",
     "daysAgo": 5
    },
    {
     "name": "تشطيب سيدي جابر — كهرباء",
     "project": "تشطيب شقة سيدي جابر",
     "pct": 40,
     "value": 85000,
     "status": "شغال",
     "daysAgo": 3
    },
    {
     "name": "محل العجمي — أرضيات",
     "project": "محل العجمي",
     "pct": 80,
     "value": 70000,
     "status": "شغال",
     "daysAgo": 2
    },
    {
     "name": "عمارة المندرة — الدور الثالث",
     "project": "عمارة المندرة",
     "pct": 30,
     "value": 480000,
     "status": "متأخر",
     "daysAgo": 12
    }
   ],
   "quotes": [
    {
     "name": "مقايسة فيلا سموحة",
     "client": "م. طارق عبد العال",
     "value": 1800000,
     "status": "متعمدة",
     "daysAgo": 40
    },
    {
     "name": "مقايسة محل العجمي",
     "client": "شركة ريتيل",
     "value": 260000,
     "status": "متعمدة",
     "daysAgo": 25
    },
    {
     "name": "مقايسة مكتب دلتا",
     "client": "شركة دلتا",
     "value": 750000,
     "status": "مقدمة",
     "daysAgo": 4
    },
    {
     "name": "مقايسة شقة العجمي",
     "client": "أ. سامي",
     "value": 190000,
     "status": "مرفوضة",
     "daysAgo": 15
    }
   ],
   "payments": [
    {
     "cname": "م. طارق عبد العال",
     "cphone": "01011223344",
     "unit": "فيلا سموحة",
     "plan": "مستخلص",
     "price": 320000,
     "everyMonths": 1,
     "inDays": 6,
     "visits": 0
    },
    {
     "cname": "شركة دلتا",
     "cphone": "01155667788",
     "unit": "مكتب إداري سموحة",
     "plan": "دفعة مقدمة",
     "price": 150000,
     "everyMonths": 1,
     "inDays": 2,
     "visits": 0
    },
    {
     "cname": "الحاج محمود",
     "cphone": "01099887766",
     "unit": "عمارة المندرة",
     "plan": "مستخلص",
     "price": 480000,
     "everyMonths": 1,
     "inDays": -4,
     "visits": 0
    }
   ],
   "suppliers": [
    {
     "name": "حديد المصريين",
     "phone": "01000223344",
     "kind": "حديد وأسمنت",
     "terms": "٣٠ يوم"
    },
    {
     "name": "محاجر الإسكندرية",
     "phone": "01111334455",
     "kind": "رمل وزلط",
     "terms": "كاش"
    },
    {
     "name": "شركة السباكة الحديثة",
     "phone": "01222445566",
     "kind": "أدوات صحية",
     "terms": "أسبوع"
    }
   ],
   "workers": [
    {
     "name": "أسطى عبد الله",
     "phone": "01099887766",
     "role": "نجارة",
     "pct": 0
    },
    {
     "name": "أسطى صابر",
     "phone": "01155667788",
     "role": "محارة",
     "pct": 0
    },
    {
     "name": "أسطى كمال",
     "phone": "01233445566",
     "role": "كهرباء",
     "pct": 0
    },
    {
     "name": "م. هشام",
     "phone": "01000223344",
     "role": "مهندس موقع",
     "pct": 0
    }
   ]
  }
 },
 "mods": [
  {
   "k": "phases",
   "t": "flow",
   "label": "مراحل المشاريع",
   "one": "مرحلة",
   "home": true,
   "homeTitle": "مراحل شغالة",
   "statuses": [
    {
     "k": "جديد",
     "label": "جديد",
     "tone": "new"
    },
    {
     "k": "شغال",
     "label": "شغال",
     "tone": "active"
    },
    {
     "k": "متأخر",
     "label": "متأخر",
     "tone": "noshow"
    },
    {
     "k": "خلص",
     "label": "خلص",
     "tone": "done"
    }
   ],
   "fields": [
    {
     "k": "project",
     "label": "المشروع"
    },
    {
     "k": "pct",
     "label": "نسبة التنفيذ %",
     "type": "num"
    },
    {
     "k": "value",
     "label": "قيمة المرحلة",
     "type": "num",
     "money": true
    }
   ],
   "priceLabel": "قيمة المرحلة"
  },
  {
   "k": "quotes",
   "t": "flow",
   "label": "المقايسات",
   "one": "مقايسة",
   "home": true,
   "homeTitle": "مقايسات معلقة",
   "cust": true,
   "statuses": [
    {
     "k": "مقدمة",
     "label": "مقدمة",
     "tone": "new"
    },
    {
     "k": "تحت المراجعة",
     "label": "تحت المراجعة",
     "tone": "active"
    },
    {
     "k": "متعمدة",
     "label": "متعمدة",
     "tone": "done"
    },
    {
     "k": "مرفوضة",
     "label": "مرفوضة",
     "tone": "cancel"
    }
   ],
   "fields": [
    {
     "k": "client",
     "label": "العميل"
    },
    {
     "k": "value",
     "label": "قيمة المقايسة",
     "type": "num",
     "money": true
    }
   ],
   "priceLabel": "قيمة المقايسة"
  },
  {
   "k": "payments",
   "t": "recur",
   "label": "المستخلصات",
   "one": "مستخلص",
   "home": true,
   "homeTitle": "مستخلصات مستحقة",
   "soonDays": 10,
   "fields": [
    {
     "k": "unit",
     "label": "المشروع"
    },
    {
     "k": "plan",
     "label": "النوع",
     "type": "select",
     "options": [
      "دفعة مقدمة",
      "مستخلص",
      "دفعة تشطيبات",
      "دفعة تسليم"
     ]
    }
   ],
   "priceLabel": "قيمة المستخلص",
   "wa": "أهلاً {name}، مستخلص {unit} مستحق {date} بمبلغ {price}. — {shop}"
  },
  {
   "k": "suppliers",
   "t": "list",
   "label": "الموردين",
   "one": "مورد",
   "customer": false,
   "fields": [
    {
     "k": "name",
     "label": "اسم المورد",
     "type": "text",
     "req": true
    },
    {
     "k": "phone",
     "label": "الموبايل",
     "type": "tel"
    },
    {
     "k": "kind",
     "label": "التوريد"
    },
    {
     "k": "terms",
     "label": "السداد"
    }
   ]
  },
  {
   "k": "workers",
   "t": "list",
   "label": "العمالة والفنيين",
   "one": "عامل",
   "customer": false,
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
     "k": "role",
     "label": "الصنعة"
    }
   ]
  }
 ],
 "tabs": [
  "phases",
  "quotes",
  "payments"
 ]
};
