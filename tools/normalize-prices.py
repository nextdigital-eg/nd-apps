#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""يشيل أي سعر محفور من صفحات البيع والكتالوج ويخلّيه يقرا من prices.js.

بيشتغل على:
  app-<slug>.html   (صفحة بيع كل تطبيق)
  catalog.html      (كروت الكتالوج)

اللي بيعمله:
  1) <span data-nd-price="x">750</span>  ->  <span data-nd-price="x"></span>
  2) <div class="price">750 <span class="cur">جنيه</span></div>  ->  سبان فاضي
  3) <b>٧٥٠ جنيه</b>  ->  <b><span data-nd-price="x"></span> جنيه</b>
  4) <p>٧٥٠ جنيه مرة واحدة...  ->  سبان + جنيه
  5) «اشتري بـ٧٥٠ جنيه»  ->  «اشتري بـ<span …></span> جنيه»
  6) وصف الميتا: «بـ٧٥٠ جنيه»  ->  «بسعر واحد»
  7) روابط واتساب اللي في نصها سعر: السعر بيتشال من النص،
     والرابط بياخد data-nd-wa-slug و href من غير نص — prices.js بيبنيه.
  8) يتأكد إن الصفحة بتحمّل prices.js (وبيشيل السطر القديم اللي كان بيملا الأرقام لوحده).
"""
import re, os, glob, sys, urllib.parse

NUM = r'[\d\u0660-\u0669]+'
PRICE_TAIL = r'\s*[\u2014\u2013-]?\s*' + NUM + r'\s*\u062c\u0646\u064a\u0647'   # «— ٧٥٠ جنيه»
WA = 'https://wa.me/201041665487'

def read(p):
    return open(p, encoding='utf-8').read()

def write(p, s):
    open(p, 'w', encoding='utf-8').write(s)

def dec(raw):
    t = raw.replace('%%', '%')
    try:
        return urllib.parse.unquote(t)
    except Exception:
        return t

def fix_wa_links(s, slug):
    """كل رابط واتساب في نصه سعر: نشيل السعر ونخلي prices.js يبنيه."""
    def one(m):
        href = m.group(1)
        qi = href.find('text=')
        if qi < 0:
            return m.group(0)
        txt = dec(href[qi + 5:])
        clean = re.sub(PRICE_TAIL + r'\s*$', '', txt).strip()
        if clean == txt.strip():
            return m.group(0)
        attrs = 'href="%s"' % WA
        if slug:
            attrs += ' data-nd-wa-slug="%s"' % slug
        return '<a' + m.group(0)[2:].split('>')[0].split('href=')[0].rstrip() + ' ' + attrs + '>'
    # نلتقط الوسم كامل عشان نعرف نستبدل الـ href
    def repl(m):
        whole = m.group(0)
        hm = re.search(r'href="([^"]*wa\.me/201041665487[^"]*)"', whole)
        if not hm:
            return whole
        href = hm.group(1)
        qi = href.find('text=')
        if qi < 0:
            return whole
        txt = dec(href[qi + 5:])
        clean = re.sub(PRICE_TAIL + r'\s*$', '', txt).strip()
        if clean == txt.strip():
            return whole
        new_attrs = 'href="%s" data-nd-wa-msg="%s"' % (WA, clean.replace('"', '&quot;'))
        if slug:
            new_attrs += ' data-nd-wa-slug="%s"' % slug
        new_whole = whole.replace('href="%s"' % href, new_attrs, 1)
        return new_whole
    return re.sub(r'<a\b[^>]*>', repl, s)

def fix_page(s, slug):
    # 6) وصف الميتا الأول — ممنوع يدخل HTML جوه content
    def meta(m):
        c = m.group(1)
        c = re.sub(r'\u0628\u0640?\u0628?\s*(<span[^>]*>\s*)?' + NUM + r'\s*(</span>)?\s*\u062c\u0646\u064a\u0647(\s*\u0645\u0631\u0629 \u0648\u0627\u062d\u062f\u0629)?',
                   '\u0628\u0633\u0639\u0631 \u0648\u0627\u062d\u062f', c)
        c = re.sub(r'(<span[^>]*data-nd-price[^>]*>\s*</span>\s*)', '', c)
        return '<meta name="description" content="%s">' % c
    s = re.sub(r'<meta name="description" content="([^"]*)">', meta, s)

    # 1) سبان فيه رقم محفور
    s = re.sub(r'(<[a-zA-Z]+[^>]*data-nd-price="[^"]*"[^>]*>)\s*' + NUM + r'\s*<', r'\1<', s)

    span = '<span data-nd-price="%s"></span>' % slug

    # 2) كتلة السعر الكبيرة
    s = re.sub(r'(<div class="price">)\s*' + NUM + r'\s*(<span class="cur">)', lambda m: m.group(1) + span + ' ' + m.group(2), s)
    # 3) مبلغ الدفع الغامق
    s = re.sub(r'<b>\s*' + NUM + r'\s*\u062c\u0646\u064a\u0647\s*</b>', '<b>' + span + ' \u062c\u0646\u064a\u0647</b>', s)
    # 4) فقرة السعر
    s = re.sub(r'(<p>)\s*' + NUM + r'\s*(\u062c\u0646\u064a\u0647)', lambda m: m.group(1) + span + ' ' + m.group(2), s)
    # 5) زرار الشراء
    s = re.sub(r'\u0627\u0634\u062a\u0631\u064a \u0628\u0640?\s*' + NUM + r'\s*(\u062c\u0646\u064a\u0647)', '\u0627\u0634\u062a\u0631\u064a \u0628\u0640' + span + r' \1', s)

    # 7) زرار «جرّب» في الكتالوج يفتح التطبيق نفسه بالديمو
    s = re.sub(r'href="https://nd-offers\.pages\.dev/app/([a-z0-9-]+)/"',
               r'href="https://apps.omnexeg.com/app/\1/?demo=1"', s)
    # 7) روابط واتساب
    s = fix_wa_links(s, slug)

    # 8) تحميل prices.js + نداء ND_apply
    s = re.sub(r'<script>try\{document\.querySelectorAll\("\[data-nd-price\]"\)[^<]*</script>', '', s)
    if 'prices.js' not in s:
        s = s.replace('</body>', '<script src="prices.js?v=p3-350"></script>\n<script>try{ND_apply()}catch(e){}</script>\n</body>')
    else:
        s = re.sub(r'prices\.js\?v=[^"]*', 'prices.js?v=p3-350', s)
        if 'ND_apply()' not in s:
            s = s.replace('</body>', '<script>try{ND_apply()}catch(e){}</script>\n</body>')
    return s

def main():
    changed = 0
    for fn in sorted(glob.glob('app-*.html')):
        slug = os.path.basename(fn)[4:-5]
        s = read(fn)
        n = fix_page(s, slug)
        if n != s:
            write(fn, n)
            changed += 1
    # الكتالوج: كل كارت لوحده، والسلَج من data-nd-price اللي جواه
    cat = read('catalog.html')
    def card(m):
        block = m.group(0)
        sm = re.search(r'data-nd-price="([a-z0-9-]*)"', block)
        slug = sm.group(1) if sm else ''
        return fix_page(block, slug)
    new = re.sub(r'<article class="cat-card".*?</article>', card, cat, flags=re.S)
    # بره الكروت كمان (شريط العدد فوق)
    new = re.sub(r'(<[a-zA-Z]+[^>]*data-nd-price="[^"]*"[^>]*>)\s*' + NUM + r'\s*<', r'\1<', new)
    if new != cat:
        write('catalog.html', new)
        changed += 1
    print('اتعدل: %d ملف' % changed)

if __name__ == '__main__':
    main()
