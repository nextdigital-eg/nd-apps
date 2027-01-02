window.DOMAIN = {
 "slug": "garage",
 "name": "جراج برو",
 "demoName": "مركز الأمانة للسيارات",
 "sub": "ميكانيكا برو — استلام عربية وأوامر شغل وقطع غيار",
 "brand": "#1e40af",
 "brandDark": "#1e3a8a",
 "brandSoft": "#dbeafe",
 "hero": "../../assets/sectors/garage/hero.jpg",
 "units": {
  "one": "أمر شغل",
  "two": "أمرين",
  "many": "أوامر"
 },
 "record": {
  "key": "orders",
  "label": "أوامر الشغل",
  "one": "أمر شغل",
  "title": "name",
  "sub": "plate",
  "fields": [
   { "k": "name", "label": "اسم العميل", "type": "text", "req": true },
   { "k": "phone", "label": "الموبايل", "type": "tel" },
   { "k": "plate", "label": "رقم العربية", "type": "text" },
   { "k": "km", "label": "العداد (كم)", "type": "num" },
   { "k": "service", "label": "الشغل المطلوب", "type": "text" },
   { "k": "total", "label": "قيمة الأوردر", "type": "num", "money": true }
  ]
 },
 "attendance": { "enabled": false },
 "payments": { "enabled": true, "label": "الدفعات" },
 "sales": { "enabled": false },
 "stock": { "enabled": false },
 "seed": {
  "records": [
   { "name": "شريف سمير", "phone": "01011223344", "plate": "س ط ص ٤٢٨١", "km": 84000, "service": "صيانة دورية وفلتر زيت", "total": 1850 },
   { "name": "سيد صلاح", "phone": "01122334455", "plate": "أ ب ج ١١٩٢", "km": 132500, "service": "تيل فرامل أمامي", "total": 2400 },
   { "name": "منى رضا", "phone": "01233445566", "plate": "ر ن م ٧٧٣٤", "km": 61000, "service": "تكييف مش بيبرد", "total": 950 },
   { "name": "هبة رمضان", "phone": "01099887766", "plate": "م ك ل ٣٣٥٥", "km": 158000, "service": "سمكرة ودهان رفرف", "total": 6500 },
   { "name": "أحمد الشريف", "phone": "01155667788", "plate": "ص ع د ٩٩٢١", "km": 40500, "service": "بطارية جديدة", "total": 2600 }
  ],
  "payments": [
   { "r": 0, "amount": 1000, "daysAgo": 2, "note": "دفعة على الحساب" },
   { "r": 3, "amount": 3000, "daysAgo": 1, "note": "دفعة من التأمين" }
  ],
  "sales": [],
  "att": [],
  "mods": {
   "jobs": [
    { "r": 0, "device": "تويوتا كورولا ٢٠١٩", "unitId": "#1", "issue": "صيانة دورية", "tech": "أسطى محمد", "price": 1850, "dueIn": 0, "status": "شغال", "daysAgo": 1 },
    { "r": 1, "device": "هيونداي إلنترا ٢٠٢١", "unitId": "#2", "issue": "تيل فرامل", "tech": "أسطى سامي", "price": 2400, "dueIn": 1, "status": "جديد", "daysAgo": 0 },
    { "r": 2, "device": "نيسان صني ٢٠١٨", "unitId": "#3", "issue": "شحن فريون", "tech": "أسطى وليد", "price": 950, "dueIn": 2, "status": "مستني قطع", "daysAgo": 2 },
    { "r": 4, "device": "فيات تيبو ٢٠٢٠", "unitId": "#4", "issue": "بطارية", "tech": "أسطى محمد", "price": 2600, "status": "اتسلّم", "deliveredAgo": 1, "warrantyDays": 180, "daysAgo": 4 }
   ],
   "units": [
    { "customerId": "#0", "brand": "تويوتا", "model": "كورولا", "serial": "JT-88231", "btu": "٢٠١٩", "gasType": "بنزين", "installDate": "2019-06-12", "warrantyYears": 3 },
    { "customerId": "#1", "brand": "هيونداي", "model": "إلنترا", "serial": "HY-55210", "btu": "٢٠٢١", "gasType": "بنزين", "installDate": "2021-05-02", "warrantyYears": 3 },
    { "customerId": "#2", "brand": "نيسان", "model": "صني", "serial": "NS-11902", "btu": "٢٠١٨", "gasType": "بنزين", "installDate": "2018-07-20", "warrantyYears": 3 },
    { "customerId": "#3", "brand": "فيات", "model": "تيبو", "serial": "FI-77410", "btu": "٢٠٢٠", "gasType": "بنزين", "installDate": "2020-02-11", "warrantyYears": 3 }
   ],
   "contracts": [
    { "r": 0, "every": 6, "nextIn": 5, "price": 1200, "visits": 2 },
    { "r": 2, "every": 12, "nextIn": 18, "price": 900, "visits": 1 }
   ],
   "parts": [
    { "name": "فلتر زيت", "qty": 24, "min": 8, "cost": 120, "price": 220, "supplier": "مورد قطع الأمانة" },
    { "name": "تيل فرامل أمامي", "qty": 6, "min": 4, "cost": 900, "price": 1400, "supplier": "مورد قطع الأمانة" },
    { "name": "بطارية ٧٠ أمبير", "qty": 3, "min": 3, "cost": 1900, "price": 2600, "supplier": "البطاريات الحديثة" },
    { "name": "شحنة فريون R134", "qty": 10, "min": 4, "cost": 180, "price": 320, "supplier": "الخليج للتكييف" },
    { "name": "طقم بوجيهات", "qty": 12, "min": 5, "cost": 260, "price": 420, "supplier": "مورد قطع الأمانة" }
   ],
   "appts": [
    { "r": 1, "dateIn": 0, "time": "10:00", "service": "تركيب تيل", "status": "مؤكد" },
    { "r": 2, "dateIn": 0, "time": "13:30", "service": "فحص تكييف", "status": "مؤكد" },
    { "r": 3, "dateIn": 2, "time": "09:30", "service": "دخول سمكرة", "status": "مؤكد" }
   ],
   "staff": [
    { "name": "أسطى محمد", "phone": "01099887766", "role": "ميكانيكا", "pct": 15 },
    { "name": "أسطى سامي", "phone": "01155667788", "role": "فرامل وعفشة", "pct": 15 },
    { "name": "أسطى وليد", "phone": "01233445566", "role": "تكييف وكهرباء", "pct": 12 },
    { "name": "أسطى رجب", "phone": "01000223344", "role": "سمكرة ودهان", "pct": 18 }
   ]
  }
 },
 "mods": [
  {
   "k": "jobs",
   "t": "job",
   "label": "أوامر الشغل",
   "one": "أمر شغل",
   "icon": "job",
   "kpi": "open",
   "kpiLabel": "أمر مفتوح",
   "statuses": ["جديد", "شغال", "مستني قطع", "جاهز", "اتسلّم"],
   "chips": ["n", "y", "b", "b", "g"],
   "warrantyDays": 180,
   "fields": [
    { "k": "unitId", "label": "العربية", "type": "ref", "mod": "units" },
    { "k": "km", "label": "العداد عند الدخول", "type": "num" }
   ],
   "deviceLabel": "العربية والموديل",
   "wa": "أهلاً {name}، عربيتك {device} في الورشة حالته: {status}. وعد التسليم {due}. القيمة {price}. — {shop}",
   "quick": [
    { "label": "صيانة دورية", "price": 950, "issue": "صيانة دورية وفلتر زيت" },
    { "label": "تيل فرامل", "price": 1400, "issue": "تيل فرامل" },
    { "label": "فحص تكييف", "price": 300, "issue": "فحص تكييف" },
    { "label": "بطارية", "price": 2600, "issue": "بطارية جديدة" }
   ]
  },
  {
   "k": "units",
   "t": "asset",
   "label": "عربيات العملاء",
   "one": "عربية",
   "icon": "asset",
   "title": "brand",
   "fields": [
    { "k": "customerId", "label": "العميل", "type": "ref", "mod": "orders" },
    { "k": "brand", "label": "الماركة", "type": "text" },
    { "k": "model", "label": "الموديل", "type": "text" },
    { "k": "serial", "label": "رقم الشاسيه", "type": "text" },
    { "k": "btu", "label": "سنة الصنع", "type": "text" },
    { "k": "gasType", "label": "نوع الوقود", "type": "text" },
    { "k": "installDate", "label": "تاريخ الشراء", "type": "date" },
    { "k": "warrantyYears", "label": "سنوات الضمان", "type": "num" }
   ]
  },
  {
   "k": "parts",
   "t": "part",
   "label": "قطع الغيار",
   "one": "قطعة",
   "icon": "part",
   "kpi": "value",
   "kpiLabel": "قيمة قطع الغيار"
  },
  {
   "k": "contracts",
   "t": "contract",
   "label": "عقود الصيانة",
   "one": "عقد",
   "icon": "contract",
   "kpi": "urgent",
   "kpiLabel": "عقود مستحقة",
   "every": 6
  },
  {
   "k": "appts",
   "t": "appt",
   "label": "مواعيد الدخول",
   "one": "ميعاد",
   "icon": "appt"
  },
  {
   "k": "staff",
   "t": "staff",
   "label": "الفنيين",
   "one": "فني",
   "icon": "staff"
  }
 ],
 "tabs": ["jobs", "units", "parts"]
};
