/* جاهز تنزل؟ — تقييم جاهزية المنتج قبل الإطلاق
   الأسئلة والأوزان والحساب هنا، وبتتاختبر لوحدها. */
(function (g) {
  'use strict';

  var AREAS = [
    { key: 'photos', label: 'الصور', hint: 'الصورة هي أول حاجة العميل بيشوفها.' },
    { key: 'copy', label: 'الوصف', hint: 'الوصف بيحوّل الفضول لطلب.' },
    { key: 'price', label: 'السعر', hint: 'السعر الغلط بياكل الربح من غير ما تحس.' },
    { key: 'trust', label: 'الثقة', hint: 'الثقة هي الفرق بين «هفكر» و«ابعت العنوان».' },
    { key: 'ship', label: 'الشحن والدفع', hint: 'أي غموض هنا بيرجّع أوردرات.' },
    { key: 'reply', label: 'الرد على العميل', hint: 'أول 60 ثانية بيقفلوا البيعة.' }
  ];

  /* w = الوزن (1 مهم، 2 مهم جدًا، 3 حرج) */
  var QUESTIONS = [
    { a: 'photos', w: 3, q: 'عندك 3 صور على الأقل: المنتج لوحده، وهو مستخدم، وتفاصيل قريبة؟' },
    { a: 'photos', w: 2, q: 'الصور من تصويرك أنت (أو المنتج الحقيقي)، مش صور من النت؟' },
    { a: 'photos', w: 2, q: 'الصور واضحة على شاشة الموبايل من غير ما تفتحها؟' },
    { a: 'photos', w: 1, q: 'فيه فيديو قصير (10–15 ثانية) بيوري المنتج بيتحرك أو بيتفتح؟' },

    { a: 'copy', w: 3, q: 'أول سطر في الإعلان بيقول مشكلة أو فايدة، مش اسم المنتج؟' },
    { a: 'copy', w: 2, q: 'الوصف فيه المقاسات أو المكونات أو الكمية بشكل واضح؟' },
    { a: 'copy', w: 2, q: 'مكتوب بالكلام اللي العميل بيقوله، مش كلام فني؟' },
    { a: 'copy', w: 1, q: 'الوصف فيه خطوة واحدة واضحة في الآخر (اكتب/دوس/ابعت)؟' },

    { a: 'price', w: 3, q: 'حسبت التكلفة + الشحن + رسوم التحصيل + مصروف الإعلان قبل ما تحدد السعر؟' },
    { a: 'price', w: 2, q: 'عرفت سعر المنافسين وعارف أنت مختلف ليه؟' },
    { a: 'price', w: 2, q: 'فيه عرض واضح (كمية، إضافة، شحن مجاني) مش مجرد خصم؟' },
    { a: 'price', w: 1, q: 'حسبت السعر بعد الخصم، مش قبله؟' },

    { a: 'trust', w: 3, q: 'فيه مراجعات أو صور عملاء حقيقية منشورة؟' },
    { a: 'trust', w: 2, q: 'سياسة الاستبدال أو الاسترجاع مكتوبة في الإعلان نفسه؟' },
    { a: 'trust', w: 2, q: 'رقم واتساب أو وسيلة تواصل واضحة وبتترد بسرعة؟' },
    { a: 'trust', w: 1, q: 'كل الأرقام اللي بتقولها حقيقية (عدد العملاء، مدة التوصيل، الخامة)؟' },

    { a: 'ship', w: 3, q: 'محدد شركة الشحن وتكلفتها الحقيقية لكل محافظة؟' },
    { a: 'ship', w: 2, q: 'مدة التوصيل مكتوبة وواقعية (مش «يومين» لكل مصر)؟' },
    { a: 'ship', w: 2, q: 'العميل بياخد رقم أوردر أو بوليصة يتابع بيها؟' },
    { a: 'ship', w: 1, q: 'الدفع عند الاستلام متاح، والشروط مكتوبة (الشحن على مين)؟' },

    { a: 'reply', w: 3, q: 'في حد بيرد على الرسايل في أقل من 15 دقيقة في وقت الشغل؟' },
    { a: 'reply', w: 2, q: 'عندك ردود جاهزة لأكتر 5 أسئلة بتتكرر؟' },
    { a: 'reply', w: 2, q: 'عندك رد جاهز على «غالي» و«هفكر»؟' },
    { a: 'reply', w: 1, q: 'بتعمل متابعة واحدة بعد 24 ساعة لو العميل سكت، وبعدها بتسيب؟' }
  ];

  function maxScore() { return QUESTIONS.reduce(function (s, q) { return s + q.w; }, 0); }

  /* answers: مصفوفة true/false بنفس ترتيب QUESTIONS */
  function score(answers) {
    var got = 0, max = 0;
    var byArea = {};
    AREAS.forEach(function (a) { byArea[a.key] = { got: 0, max: 0, pct: 0 }; });
    QUESTIONS.forEach(function (q, i) {
      max += q.w;
      byArea[q.a].max += q.w;
      if (answers[i]) { got += q.w; byArea[q.a].got += q.w; }
    });
    AREAS.forEach(function (a) {
      var x = byArea[a.key];
      x.pct = x.max ? Math.round(x.got * 100 / x.max) : 0;
    });
    return { got: got, max: max, pct: max ? Math.round(got * 100 / max) : 0, byArea: byArea };
  }

  function grade(pct) {
    if (pct >= 85) return { label: 'جاهز تنزل', key: 'ready', note: 'المنتج جاهز. نزّل، وقيس بعد أول 20 أوردر.' };
    if (pct >= 65) return { label: 'قريب جدًا', key: 'near', note: 'أساسه سليم. اقفل الفراغات اللي تحت وانزل.' };
    if (pct >= 40) return { label: 'ناقص حاجات مهمة', key: 'weak', note: 'النزول دلوقتي هيكلّفك أوردرات ومرتجعات. صلّح الأول.' };
    return { label: 'مش جاهز', key: 'notyet', note: 'الأساسيات ناقصة. ابدأ بأول 3 حاجات في القائمة.' };
  }

  /* أهم الإصلاحات: السؤال اللي لسه لأ، مرتب بالأثر (وزن × ضعف المجال) */
  function topFixes(answers, limit) {
    var s = score(answers);
    var list = [];
    QUESTIONS.forEach(function (q, i) {
      if (answers[i]) return;
      var areaPct = s.byArea[q.a].pct;
      var impact = q.w * (100 - areaPct) / 100;
      list.push({ index: i, area: q.a, areaLabel: (AREAS.filter(function (a) { return a.key === q.a; })[0] || {}).label || '', q: q.q, w: q.w, impact: Math.round(impact * 100) / 100 });
    });
    list.sort(function (a, b) { return b.impact - a.impact || b.w - a.w || a.index - b.index; });
    return list.slice(0, limit || 5);
  }

  function weakestArea(answers) {
    var s = score(answers);
    var worst = null;
    AREAS.forEach(function (a) {
      var x = s.byArea[a.key];
      if (!worst || x.pct < worst.pct) worst = { key: a.key, label: a.label, pct: x.pct };
    });
    return worst;
  }

  var API = { AREAS: AREAS, QUESTIONS: QUESTIONS, maxScore: maxScore, score: score, grade: grade, topFixes: topFixes, weakestArea: weakestArea };
  g.RD = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
