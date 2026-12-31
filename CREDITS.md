# مصادر الأصول (Asset provenance)

آخر جرد: ٢٩ ديسمبر ٢٠٢٦. كل أصل منشور على nd-apps مصدره واحد من التالي.

**قاعدة:** أي أصل جديد يدخل أي مشروع يتسجل هنا من أول لحظة، مش يتجرد بعد كده.

## ١) أيقونات التطبيقات (٦٧ تطبيق)
- `app/<slug>/icon.svg` — ٦٧/٦٧ تطبيق دلوقتي (center · gym · salon · workshop اتضافوا ٢٩ ديسمبر ٢٠٢٦ بنفس الأسلوب). SVG مرسوم عندنا بأوامر هندسية (دائرة/مسار/مستطيل). ملكنا.
- `app/<slug>/icons/icon-192.png` · `icon-512.png` · `icon-maskable-512.png` — تصدير PNG من نفس الـSVG. ملكنا.
- `manifest.webmanifest` بيشاور على نفس الملفات. مفيش صور فوتوغرافية ولا خطوط ولا أصوات داخل أي تطبيق من الـ٦٧.

## ٢) الخطوط — نسخة واحدة مشتركة
- `fonts/cairo-arabic.woff2` · `fonts/cairo-latin.woff2` — خط Cairo (مشروع Cairo — Mohamed Gaber)، رخصة SIL OFL 1.1. **نسخة واحدة فقط** للخط كله على الموقع؛ نسخ المنصات الأربع اتشالت ٢٩ ديسمبر ٢٠٢٦.
- `assets/cairo-400.ttf` · `cairo-700.ttf` · `cairo-900.ttf` — نفس الخط بصيغة TTF لصفحات البيع.
- نص الرخصة: `fonts/OFL-Cairo.txt` و`assets/OFL-Cairo.txt`.
- التطبيقات الـ٦٧ نفسها مش بتستخدم Cairo — بتقرا من خط النظام، فمفيش أي اعتماد على الخط جوه التطبيقات.

## ٣) صور صفحات البيع
- `assets/cover-*.png` · `assets/cover-*.jpg` · `assets/prev-*.jpg` — صفحات عرض من إنتاجنا (نص + هوية نكست ديجيتال). ملكنا.

## ٤) صور البوابة
- `portal/sector/*/img/*.png` — سكرين شوتس من تطبيقاتنا نفسها. ملكنا.

## ٥) شعارات وأغلفة منصات العرض
- `platforms/*/assets/logos/*.svg` · `platforms/*/assets/covers/*.svg` — SVG مولّد بأوامر هندسية (تدرّج + حرف/شكل). ملكنا.

## ٦) صور أنشطة منصات العرض
- `platforms/{center,resto,gym,clinics}/assets/photos/*.jpg` — **اتبدّلت** ٢٩ ديسمبر ٢٠٢٦: كانت ٢٦ صورة فوتوغرافية بدون أي بيانات مصدر أو رخصة (مفيش EXIF ولا نسبة لمصوّر)، فاتشالت واتولّد بدالها رسومات هوية بأوامر هندسية (Pillow) بنفس المقاسات والأسماء. دلوقتي كلها ملكنا.

## ٧) خارج النطاق
- `app/tilaawa/v2/demo-note.mp3` — تبع مشروع تلاوة، مش من الـ٦٧ ومش منشور، ومش جزء من المنتج اللي بيتباع.

## ٨) مسارات الأصول في صفحات عرض المنصات
صفحات `platforms/*/c/*/index.html` كانت بتشاور على أصول بمسار مطلق من جذر الدومين (`/assets/...` و`/fonts/...`)، واللي بيرجع 404 على GitHub Pages لأن الموقع مشروع تحت `/nd-apps/`. اتصلح ٢٩ ديسمبر ٢٠٢٦: ٩١٨ مسار في ١١٨ ملف اتحوّلوا لمسارات نسبية صح، والصور والشعارات وخط Cairo بقوا بيتحمّلوا فعلاً (فحص لايف: صفر صورة مكسورة، Cairo loaded).

## ٨) صور أطباق تطبيق زوزو كيتشن (٣١ ديسمبر ٢٠٢٦)
صور فوتوغرافية برخصة حرة من ويكيميديا كومنز، مقصوصة مربّعة ومصغّرة عندنا. **مفيش صورة لأي طبق مالقالوش صورة مناسبة** — الطبق بيظهر من غير صورة.
- `app/zozo-kitchen/img/molokhia.jpg` — «Molokheya Egypt, 2012» — Habib M'henni — CC BY-SA 3.0 — https://commons.wikimedia.org/wiki/File:Molokheya_Egypt,_2012.JPG
- `app/zozo-kitchen/img/omali.jpg` — «Umm Ali» — Miansari66 — CC0 — https://commons.wikimedia.org/wiki/File:Umm_Ali.JPG
- `app/zozo-kitchen/img/mahshi.jpg` — «Speca te mbushura me mish» (فلفل محشي) — Violetamyftari — CC BY-SA 3.0 — https://commons.wikimedia.org/wiki/File:Speca_te_mbushura_me_mish.JPG
