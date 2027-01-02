/* ============================================================
   domain.js — زوزو كيتشن: مطبخ أكل بيتي بيوصّل بس.
   الصالة والطاولات مش موجودة أصلًا: كل طلب عميل + عنوان + وقت توصيل،
   والمنيو بيتغيّر كل يوم بكميات محدودة.
   ============================================================ */
window.DOMAIN = {
  "slug": "zozo-kitchen",
  "name": "زوزو كيتشن",
  demoName: 'زوزو كيتشن',
  "sub": "أكل بيتي — توصيل فقط",
  "brand": "#9d174d",
  "brandDark": "#831843",
  "brandSoft": "#fce7f3",
  hero: '../../assets/hero/zozo-kitchen.jpg',
  "units": { "one": "طلب", "two": "طلبين", "many": "طلبات" },
  "record": {
    "key": "dishes",
    "label": "الأطباق",
    "one": "طبق",
    "title": "name",
    "sub": "cat",
    "fields": [
      { "k": "name", "label": "اسم الطبق", "type": "text", "req": true },
      { "k": "cat", "label": "النوع", "type": "select", "options": ["محاشي", "طواجن", "مشويات", "رز ومعكرونة", "سلطات", "حلو شرقي"] },
      { "k": "price", "label": "سعر البيع", "type": "num", "money": true },
      { "k": "cost", "label": "التكلفة", "type": "num", "money": true },
      { "k": "prep", "label": "وقت التحضير (دقيقة)", "type": "num" },
      { "k": "photo", "label": "صورة الطبق (مسار)", "type": "text" }
    ]
  },
  "attendance": { "enabled": false },
  "payments": { "enabled": false },
  "sales": { "enabled": true },
  "stock": { "enabled": false },
  "tabs": ["dishes", "customers", "areas"],
  "modules": [
    {
      "k": "dishes", "t": "record", "label": "الأطباق", "one": "طبق", "title": "name", "sub": "cat",
      "nav": true, "statuses": [],
      "price": "price", "cost": "cost",
      "fields": [
        { "k": "name", "label": "اسم الطبق", "type": "text", "req": true },
        { "k": "cat", "label": "النوع", "type": "select", "options": ["محاشي", "طواجن", "مشويات", "رز ومعكرونة", "سلطات", "حلو شرقي"] },
        { "k": "price", "label": "سعر البيع", "type": "num", "money": true },
        { "k": "cost", "label": "التكلفة", "type": "num", "money": true },
        { "k": "prep", "label": "وقت التحضير (دقيقة)", "type": "num" },
        { "k": "photo", "label": "صورة الطبق (مسار)", "type": "text" }
      ]
    },
    {
      "k": "customers", "t": "list", "label": "العملاء", "one": "عميل", "title": "name", "sub": "area",
      "nav": true, "statuses": [],
      "fields": [
        { "k": "name", "label": "اسم العميل", "type": "text", "req": true },
        { "k": "phone", "label": "الموبايل", "type": "tel" },
        { "k": "area", "label": "المنطقة", "type": "text" },
        { "k": "address", "label": "العنوان", "type": "text" },
        { "k": "note", "label": "ملاحظة", "type": "text" }
      ]
    },
    {
      "k": "areas", "t": "list", "label": "مناطق التوصيل", "one": "منطقة", "title": "name",
      "nav": true, "statuses": [],
      "fields": [
        { "k": "name", "label": "المنطقة", "type": "text", "req": true },
        { "k": "fee", "label": "رسوم التوصيل", "type": "num", "money": true },
        { "k": "min", "label": "أقل طلب", "type": "num", "money": true },
        { "k": "mins", "label": "مدة التوصيل (دقيقة)", "type": "num" }
      ]
    },
    {
      "k": "raw", "t": "stock", "label": "خامات المطبخ", "one": "خامة", "title": "name",
      "nav": true, "statuses": [],
      "fields": [
        { "k": "name", "label": "الخامة", "type": "text", "req": true },
        { "k": "qty", "label": "المتاح", "type": "num" },
        { "k": "min", "label": "الحد الأدنى", "type": "num" },
        { "k": "cost", "label": "تكلفة الوحدة", "type": "num", "money": true },
        { "k": "supplier", "label": "المورد", "type": "text" }
      ]
    }
  ],
  "seed": {
    "records": [
      { "img": "../../assets/food/restaurant/zz_mahshi.jpg", "name": "محشي كرنب", "cat": "محاشي", "price": 65, "cost": 38, "prep": 25 },
      { "img": "../../assets/food/restaurant/zz_molokhia.jpg", "name": "ملوخية بالفراخ", "cat": "طواجن", "price": 85, "cost": 52, "prep": 30 },
      { "img": "../../assets/food/restaurant/zz_kofta.jpg", "name": "كفتة داود باشا", "cat": "مشويات", "price": 95, "cost": 60, "prep": 30 },
      { "img": "../../assets/food/restaurant/zz_tajin.jpg", "name": "طاجن بطاطس باللحمة", "cat": "طواجن", "price": 90, "cost": 58, "prep": 35 },
      { "img": "../../assets/food/restaurant/zz_bamya.jpg", "name": "بامية باللحمة", "cat": "طواجن", "price": 80, "cost": 50, "prep": 30 },
      { "img": "../../assets/food/restaurant/zz_moussaka.jpg", "name": "مسقعة باللحمة المفرومة", "cat": "طواجن", "price": 55, "cost": 30, "prep": 25 },
      { "img": "../../assets/food/restaurant/zz_liver.jpg", "name": "كبدة إسكندراني", "cat": "مشويات", "price": 75, "cost": 45, "prep": 20 },
      { "img": "../../assets/food/restaurant/zz_hawawshi.jpg", "name": "حواوشي بلدي", "cat": "مشويات", "price": 45, "cost": 25, "prep": 15 },
      { "img": "../../assets/food/restaurant/zz_shakshuka.jpg", "name": "شكشوكة بالجبنة", "cat": "طواجن", "price": 40, "cost": 20, "prep": 15 },
      { "img": "../../assets/food/restaurant/zz_ricepudding.jpg", "name": "رز بلبن", "cat": "حلو شرقي", "price": 30, "cost": 14, "prep": 10 },
      { "img": "../../assets/food/restaurant/zz_omali.jpg", "name": "أم علي", "cat": "حلو شرقي", "price": 40, "cost": 18, "prep": 15 },
      { "img": "../../assets/food/restaurant/zz_salad.jpg", "name": "سلطة بلدي", "cat": "سلطات", "price": 25, "cost": 10, "prep": 8 }
    ],
    "mods": {
      "customers": [
        { "name": "منى عبد الله", "phone": "01223344556", "area": "سيدي بشر", "address": "سيدي بشر — شارع خالد بن الوليد — عمارة ١٢ — الدور ٣", "note": "من غير شطة" },
        { "name": "أحمد سمير", "phone": "01098765432", "area": "سموحة", "address": "سموحة — شارع فوزي معاذ — برج النخيل — الدور ٥", "note": "" },
        { "name": "سارة فؤاد", "phone": "01144556677", "area": "كليوباترا", "address": "كليوباترا — شارع مصطفى كامل — عمارة ٨", "note": "بتطلب بالليل" },
        { "name": "هدى مصطفى", "phone": "01277665544", "area": "سبورتنج", "address": "سبورتنج — شارع بورسعيد — عمارة ٢١ — الدور ٢", "note": "طلبات مسبقة دايمًا" },
        { "name": "كريم يوسف", "phone": "01555667788", "area": "سيدي بشر", "address": "سيدي بشر — شارع ٤٥ — عمارة ٧", "note": "" },
        { "name": "نورا حسن", "phone": "01011223344", "area": "العجمي", "address": "العجمي — البيطاش — شارع البحر — فيلا ٤", "note": "" }
      ],
      "areas": [
        { "name": "سيدي بشر", "fee": 15, "min": 100, "mins": 35 },
        { "name": "سموحة", "fee": 20, "min": 120, "mins": 40 },
        { "name": "كليوباترا", "fee": 15, "min": 100, "mins": 35 },
        { "name": "سبورتنج", "fee": 20, "min": 120, "mins": 40 },
        { "name": "العجمي", "fee": 30, "min": 150, "mins": 50 },
        { "name": "المنتزه", "fee": 25, "min": 150, "mins": 45 }
      ],
      "raw": [
        { "name": "ورق عنب وكرنب", "qty": 6, "min": 2, "cost": 40, "supplier": "خضار النزهة" },
        { "name": "لحمة مفرومة", "qty": 5, "min": 2, "cost": 320, "supplier": "جزارة النور" },
        { "name": "فراخ بلدي", "qty": 4, "min": 2, "cost": 180, "supplier": "دواجن الحرمين" },
        { "name": "رز مصري", "qty": 12, "min": 4, "cost": 32, "supplier": "العطار" },
        { "name": "بامية", "qty": 3, "min": 2, "cost": 60, "supplier": "خضار النزهة" },
        { "name": "لبن", "qty": 8, "min": 3, "cost": 28, "supplier": "ألبان مصر" }
      ]
    }
  }
};
