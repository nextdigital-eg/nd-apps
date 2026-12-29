# مصادر الأصول (Asset provenance)

آخر جرد: ٢٩ ديسمبر ٢٠٢٦. كل أصل منشور على nd-apps مصدره واحد من التالي.

## ١) أيقونات التطبيقات (٦٧ تطبيق)
- `app/<slug>/icon.svg` — SVG مرسوم عندنا بأوامر هندسية (دائرة/مسار/مستطيل) داخل مولّدات `gen_*.py`. ملكنا.
- `app/<slug>/icons/icon-192.png` · `icon-512.png` · `icon-maskable-512.png` — تصدير PNG من نفس الـSVG. ملكنا.
- `manifest.webmanifest` بيشاور على نفس الملفات. مفيش صور فوتوغرافية ولا خطوط ولا أصوات داخل أي تطبيق من الـ٦٧.

## ٢) الخطوط
- `assets/cairo-400.ttf` · `cairo-700.ttf` · `cairo-900.ttf` — خط Cairo، مشروع Cairo (Mohamed Gaber)، رخصة SIL Open Font License 1.1.
- `platforms/*/fonts/cairo-arabic.woff2` · `cairo-latin.woff2` — نفس الخط، مجموعات محارف (subsets).
- نص الرخصة: `assets/OFL-Cairo.txt` و`platforms/*/fonts/OFL-Cairo.txt`.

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
