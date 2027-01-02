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
   },
   {
    "k": "kind",
    "label": "نوع المشروع",
    "type": "select",
    "options": [
     "فيلا",
     "عمارة",
     "شقة تشطيب",
     "محل تجاري",
     "مكتب"
    ]
   },
   {
    "k": "area",
    "label": "المساحة (م²)",
    "type": "text"
   },
   {
    "k": "rate",
    "label": "سعر المتر",
    "type": "num",
    "money": true
   },
   {
    "k": "engineer",
    "label": "المهندس المسؤول",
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
    "place": "سموحة",
    "kind": "فيلا",
    "area": "٣٥٠",
    "rate": 4500,
    "engineer": "م. طارق عبد العال"
   },
   {
    "name": "تشطيب شقة سيدي جابر",
    "client": "أ. هالة منير",
    "phone": "01122334455",
    "value": 420000,
    "start": "2026-12-10",
    "end": "2027-03-15",
    "place": "سيدي جابر",
    "kind": "محل تجاري",
    "area": "١٢٠",
    "rate": 3200,
    "engineer": "م. هشام فتحي"
   },
   {
    "name": "محل العجمي",
    "client": "شركة ريتيل",
    "phone": "01233445566",
    "value": 260000,
    "start": "2026-12-01",
    "end": "2027-02-10",
    "place": "العجمي",
    "kind": "شقة تشطيب",
    "area": "١٨٠",
    "rate": 3800,
    "engineer": "م. سارة منير"
   },
   {
    "name": "عمارة المندرة",
    "client": "الحاج محمود",
    "phone": "01099887766",
    "value": 3200000,
    "start": "2026-09-15",
    "end": "2027-09-30",
    "place": "المندرة",
    "kind": "عمارة",
    "area": "٦٠٠",
    "rate": 4200,
    "engineer": "م. أحمد صبري"
   },
   {
    "name": "مكتب إداري سموحة",
    "client": "شركة دلتا",
    "phone": "01155667788",
    "value": 750000,
    "start": "2027-01-05",
    "end": "2027-05-30",
    "place": "سموحة",
    "kind": "مكتب",
    "area": "٩٠",
    "rate": 5000,
    "engineer": "م. طارق عبد العال"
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
     "daysAgo": 20,
     "due": "٢٨ فبراير",
     "worker": "ورشة النصر"
    },
    {
     "name": "فيلا سموحة — المحارة",
     "project": "فيلا سموحة",
     "pct": 60,
     "value": 320000,
     "status": "شغال",
     "daysAgo": 5,
     "due": "١٥ مارس",
     "worker": "أسطى محمود"
    },
    {
     "name": "تشطيب سيدي جابر — كهرباء",
     "project": "تشطيب شقة سيدي جابر",
     "pct": 40,
     "value": 85000,
     "status": "شغال",
     "daysAgo": 3,
     "due": "٢٠ يناير",
     "worker": "أسطى رمضان"
    },
    {
     "name": "محل العجمي — أرضيات",
     "project": "محل العجمي",
     "pct": 80,
     "value": 70000,
     "status": "شغال",
     "daysAgo": 2,
     "due": "١٠ فبراير",
     "worker": "ورشة الدلتا"
    },
    {
     "name": "عمارة المندرة — الدور الثالث",
     "project": "عمارة المندرة",
     "pct": 30,
     "value": 480000,
     "status": "متأخر",
     "daysAgo": 12,
     "due": "٣١ مارس",
     "worker": "أسطى سيد"
    }
   ],
   "quotes": [
    {
     "name": "مقايسة فيلا سموحة",
     "client": "م. طارق عبد العال",
     "value": 1800000,
     "status": "متعمدة",
     "daysAgo": 40,
     "area": "٣٥٠",
     "rate": 4500,
     "duration": "٦ شهور",
     "notes": "خرسانة ومحارة وتشطيبات"
    },
    {
     "name": "مقايسة محل العجمي",
     "client": "شركة ريتيل",
     "value": 260000,
     "status": "متعمدة",
     "daysAgo": 25,
     "area": "١٢٠",
     "rate": 3200,
     "duration": "شهرين",
     "notes": "تشطيب كامل"
    },
    {
     "name": "مقايسة مكتب دلتا",
     "client": "شركة دلتا",
     "value": 750000,
     "status": "مقدمة",
     "daysAgo": 4,
     "area": "٩٠",
     "rate": 5000,
     "duration": "٤٥ يوم",
     "notes": "مكتب إداري"
    },
    {
     "name": "مقايسة شقة العجمي",
     "client": "أ. سامي",
     "value": 190000,
     "status": "مرفوضة",
     "daysAgo": 15,
     "area": "١٨٠",
     "rate": 3800,
     "duration": "٣ شهور",
     "notes": "تشطيب شقة"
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
   ],
   "materials": [
    {
     "name": "أسمنت بورتلاندي",
     "unit": "شيكارة",
     "qty": 140,
     "min": 40,
     "cost": 175,
     "price": 195,
     "supplier": "مورد الأسمنت"
    },
    {
     "name": "حديد ١٢ مم",
     "unit": "طن",
     "qty": 9,
     "min": 3,
     "cost": 39000,
     "price": 42000,
     "supplier": "حديد الدلتا"
    },
    {
     "name": "رمل",
     "unit": "متر مربع",
     "qty": 30,
     "min": 10,
     "cost": 150,
     "price": 180,
     "supplier": "محجر العجمي"
    },
    {
     "name": "سيراميك أرضيات",
     "unit": "متر مربع",
     "qty": 210,
     "min": 50,
     "cost": 240,
     "price": 290,
     "supplier": "معرض السيراميك"
    },
    {
     "name": "دهانات بلاستيك",
     "unit": "عدد",
     "qty": 24,
     "min": 8,
     "cost": 620,
     "price": 700,
     "supplier": "معرض الألوان"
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
    },
    {
     "k": "due",
     "label": "التسليم المتوقع",
     "type": "text"
    },
    {
     "k": "worker",
     "label": "المسؤول",
     "type": "text"
    }
   ],
   "priceLabel": "قيمة المرحلة",
   "title": "name",
   "short": "مراحل"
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
    },
    {
     "k": "area",
     "label": "المساحة (م²)",
     "type": "text"
    },
    {
     "k": "rate",
     "label": "سعر المتر",
     "type": "num",
     "money": true
    },
    {
     "k": "duration",
     "label": "مدة التنفيذ",
     "type": "text"
    },
    {
     "k": "notes",
     "label": "ملاحظات",
     "type": "text"
    }
   ],
   "priceLabel": "قيمة المقايسة",
   "title": "name",
   "short": "مقايسات"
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
   "wa": "أهلاً {name}، مستخلص {unit} مستحق {date} بمبلغ {price}. — {shop}",
   "short": "مستخلصات"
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
   ],
   "nav": false,
   "short": "موردين"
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
   ],
   "nav": false,
   "short": "عمالة"
  },
  {
   "k": "materials",
   "t": "part",
   "label": "الخامات والمواد",
   "nav": false,
   "short": "خامات",
   "fields": [
    {
     "k": "name",
     "label": "الخامة",
     "type": "text"
    },
    {
     "k": "unit",
     "label": "الوحدة",
     "type": "select",
     "options": [
      "شيكارة",
      "طن",
      "متر مربع",
      "متر طولي",
      "عدد"
     ]
    },
    {
     "k": "qty",
     "label": "الكمية",
     "type": "num"
    },
    {
     "k": "min",
     "label": "حد التنبيه",
     "type": "num"
    },
    {
     "k": "cost",
     "label": "سعر الشراء",
     "type": "num",
     "money": true
    },
    {
     "k": "price",
     "label": "سعر البيع",
     "type": "num",
     "money": true
    },
    {
     "k": "supplier",
     "label": "المورد",
     "type": "text"
    }
   ],
   "title": "name"
  }
 ],
 "tabs": [
  "phases",
  "quotes",
  "payments"
 ]
};
