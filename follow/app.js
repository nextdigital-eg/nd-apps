/* رسائل المتابعة — مولّد تسلسل رسائل الأوردر */
(function (root) {
  'use strict';

  var GREET = {
    friendly: ['أهلاً 👋', 'مساء الخير 🌿', 'إزيك؟ 👋'],
    direct: ['مساء الخير.', 'تحية طيبة.', 'معاك {store}.'],
    short: ['بسرعة:', 'رسالة سريعة:', 'ملاحظة سريعة:']
  };

  var CLOSE = {
    friendly: ['لو في أي حاجة أنا موجود.', 'أي سؤال ابعتهولي وأنا أرد عليك.', 'تحت أمرك في أي وقت.'],
    direct: ['أي تعديل قبل الشحن ينفع.', 'أي استفسار على نفس الرقم.', 'للتوضيح فقط، ومحتاج ردك.'],
    short: ['شكراً.', 'تحت أمرك.', 'منتظر ردك.']
  };

  var STAGES = [
    {
      key: 'confirm', label: 'تأكيد الأوردر', when: 'فورًا بعد ما الأوردر يوصل',
      why: 'أول رسالة بتحدد العميل هيثق فيك ولا لأ. اللي بيأكد الأوردر بسرعة بيقلل الإلغاء قبل ما يبدأ.',
      body: [
        'أوردرك وصلني: {product}. هيتشحن خلال {days}، وهبعتلك بيانات الشحنة أول ما تطلع.',
        'سجلت أوردرك ({product}) وبجهزه حالًا. التوصيل بياخد {days}. لو عايز تعدل العنوان أو المقاس، قولي قبل الشحن.'
      ]
    },
    {
      key: 'beforeship', label: 'قبل الشحن', when: 'قبل الشحن بيوم',
      why: 'معظم المرتجعات بتيجي من عنوان غلط أو عميل مش موجود. رسالة واحدة قبل الشحن بتوفر عليك شحنة راجعة.',
      body: [
        'أكدلي العنوان والرقم قبل ما أشحن بكرة، عشان المندوب ميلاقش مشكلة في الوصول.',
        'أوردرك بيتجهز للشحن بكرة ({ship}). لو مش هتكون موجود، قولي وأخلي المندوب يتصل قبل ما يجي.'
      ]
    },
    {
      key: 'onship', label: 'يوم التسليم', when: 'يوم وصول الشحنة',
      why: 'العميل اللي عارف إن الشحنة جاية بيمسك الموبايل وبيستقبل. اللي مش عارف بيرفض الشحنة.',
      body: [
        'أوردرك في الطريق النهاردة مع {ship}. خلي الموبايل معاك، والمندوب هيتصل قبل الوصول.',
        '{product} اتحرك وهيوصلك خلال {days}. جاهز تستلم؟ لو محتاج تأجيل قولي النهاردة.'
      ]
    },
    {
      key: 'afterday', label: 'بعد التسليم بيوم', when: 'بعد التسليم بـ 24 ساعة',
      why: 'السؤال بعد يوم بيمنع الزعل الصامت. العميل اللي مش عاجبه ومش بيتكلم، بيكتب ريفيو وحش بعد أسبوع.',
      body: [
        'وصل؟ لو فيه أي حاجة مش عاجباك، قولي خلال {policy} وأنا أظبطها — الاستبدال متاح.',
        'اطمنت إن الأوردر وصل تمام؟ لو فيه أي مشكلة في المقاس أو الخامة، عندك {policy} للاستبدال — كلّمني وأنا أحلها.'
      ]
    },
    {
      key: 'review', label: 'طلب تقييم', when: 'بعد 3 أيام من التسليم',
      why: 'التقييم هو أقوى إعلان عندك، وأسهل وقت تطلبه هو بعد ما العميل يجرّب ويبقى مبسوط.',
      body: [
        'لو التجربة عجبتك، ممكن تكتبلي رأيك في كومنت أو تقييم؟ بيفرق معايا جدًا.',
        'عايز رأيك بصراحة: إيه اللي عجبك وإيه اللي ممكن أحسنه؟ سطر واحد بيفرق.'
      ]
    },
    {
      key: 'noanswer', label: 'عميل مش بيرد', when: 'بعد محاولتين من غير رد',
      why: 'الأوردر المعلّق بيقعد ياكل في المخزون. رسالة أخيرة واضحة بتقفل الموضوع: يا استلام يا إلغاء.',
      body: [
        'حاولت أكلمك مرتين ومفيش رد. أوردرك محجوز ليك لحد بكرة، وبعدها هيرجع للمخزن. تحب أأجله؟',
        'أوردرك لسه محجوز. لو مش عايزه قولي وأنا ألغيه من غير أي مشكلة — المهم متسيبش الأوردر معلق.'
      ]
    },
    {
      key: 'return', label: 'مرتجع أو استبدال', when: 'لما يطلب ترجيع',
      why: 'المرتجع اللي بيتحول استبدال بيفضل عميل. والمرتجع اللي بيتقفل بسرعة بيفضل كلام حلو عنك.',
      body: [
        'استلمت المرتجع. تحب أستبدله بمقاس تاني ولا ترجيع كامل؟ قولي اختيارك وأنا أنفذه في نفس اليوم.',
        'المرتجع وصل. عندي استبدال جاهز لو تحب تجرب مقاس مختلف، أو ترجيع كامل — اختار اللي يريحك.'
      ]
    }
  ];

  var TONES = [
    { key: 'friendly', label: 'ودود' },
    { key: 'direct', label: 'مباشر' },
    { key: 'short', label: 'مختصر' }
  ];

  var DAYS = [
    { key: '1-2', label: 'يوم لـ يومين', text: 'يوم لـ يومين' },
    { key: '2-4', label: '٢ لـ ٤ أيام', text: '٢ لـ ٤ أيام' },
    { key: '4-7', label: '٤ لـ ٧ أيام', text: '٤ لـ ٧ أيام' }
  ];

  var SHIPS = [
    { key: 'company', label: 'شركة شحن', text: 'شركة الشحن' },
    { key: 'courier', label: 'مندوب المتجر', text: 'المندوب' },
    { key: 'pickup', label: 'استلام من الفرع', text: 'الفرع' }
  ];

  var POLICIES = [
    { key: '3', label: '٣ أيام', text: '٣ أيام' },
    { key: '7', label: 'أسبوع', text: 'أسبوع' },
    { key: '14', label: '١٤ يوم', text: '١٤ يوم' }
  ];

  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) | 0; } return Math.abs(h); }
  function pick(a, n) { return a[((n % a.length) + a.length) % a.length]; }
  function fill(t, d) { return t.replace(/\{(\w+)\}/g, function (m, k) { return d[k] == null ? '' : d[k]; }); }

  function norm(input) {
    input = input || {};
    var tone = GREET[input.tone] ? input.tone : 'friendly';
    var days = DAYS[0], ship = SHIPS[0], policy = POLICIES[0];
    DAYS.forEach(function (x) { if (x.key === input.days) days = x; });
    SHIPS.forEach(function (x) { if (x.key === input.ship) ship = x; });
    POLICIES.forEach(function (x) { if (x.key === input.policy) policy = x; });
    return {
      store: String(input.store || '').trim() || 'المتجر',
      product: String(input.product || '').trim() || 'أوردرك',
      tone: tone,
      days: days, ship: ship, policy: policy,
      variant: input.variant || 0
    };
  }

  function build(input) {
    var d = norm(input);
    var seed = hash([d.store, d.product, d.tone, d.days.key, d.ship.key, d.policy.key].join('~')) + d.variant * 5;
    var data = {
      name: '{name}', store: d.store, product: d.product,
      days: d.days.text, ship: d.ship.text, policy: d.policy.text
    };

    var out = STAGES.map(function (s, i) {
      var g = fill(pick(GREET[d.tone], seed + i), { store: d.store }).trim();
      var body = fill(s.body[(d.variant + i) % s.body.length], data);
      var close = fill(pick(CLOSE[d.tone], seed + i + 3), data);
      return {
        key: s.key, label: s.label, when: s.when, why: s.why,
        text: g + '\n' + body + '\n' + close
      };
    });

    return {
      store: d.store, product: d.product, tone: d.tone,
      days: d.days.text, ship: d.ship.text, policy: d.policy.text,
      stages: out,
      all: out.map(function (x) { return '— ' + x.label + ' (' + x.when + ')\n' + x.text; }).join('\n\n')
    };
  }

  var API = { STAGES: STAGES, TONES: TONES, DAYS: DAYS, SHIPS: SHIPS, POLICIES: POLICIES, build: build };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.FL = API;
})(typeof window !== 'undefined' ? window : globalThis);
