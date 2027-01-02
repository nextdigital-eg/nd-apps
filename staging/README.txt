ستيجنغ — داتا جاهزة مستنية التطبيق
آخر تحديث: ٢ يناير ٢٠٢٧

الملفات دي داتا كاملة (١٢ صنف + أسعار + وحدات + مسارات صور) لتطبيقين لسه مش موجودين في الريبو:
- fastfood.domain.PENDING-APP.json — ١٢ صنف، ٩ صور مرفوعة في assets/food/fastfood/
- grill.domain.PENDING-APP.json — ١٢ صنف، ٤ صور مرفوعة في assets/food/grill/
- items.blocks.PENDING-APP.json — البلوكين الجاهزين لـ items.json

أول ما app/fastfood و app/grill يتعملوا (الوكيل التاني): انسخ محتوى كل ملف في مصفوفة seed.records في domain.js، وأضف بلوكه في items.json، وبعدها غيّر اسم الملف لـ DONE أو امسحه.

الحقل الإضافي: unit (كيلو / نص كيلو / قطعة / وجبة / كوباية) — محتاج التطبيق يعرضه وبيقبل الكسر زي bakery/canteen.
