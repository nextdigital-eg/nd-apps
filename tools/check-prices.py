#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""فحص السعر: ممنوع أي سعر محفور في أي صفحة. السعر بيتكتب في prices.js وبس.

بيفحص صفحات البيع (app-*.html) والكتالوج وصفحة الأسعار والصفحة الرئيسية،
وبيرجع بكود ١ لو لقى رقم قبل «جنيه» أو سعر محفور جوه رابط واتساب.

الاستخدام:
  python3 tools/check-prices.py        # بيرجع ١ لو فيه مشكلة
"""
import re, sys, glob, os, urllib.parse, json

NUM = r'[\d\u0660-\u0669]+'
JENIH = '\u062c\u0646\u064a\u0647'
FILES = ['catalog.html', 'pricing.html']

def decode(raw):
    try:
        return urllib.parse.unquote(raw.replace('%%', '%'))
    except Exception:
        return raw

APP_PRICE = 350   # السعر المعتمد لتطبيقات الإدارة — القرار النهائي
# أسعار معتمدة لمنتجات معيّنة (منيو المطاعم: ١٥٠٠ مرة + ٥٠٠ سنوي، أو ١٩٩ شهري)
APP_EXCEPTIONS = {'zozo-kitchen': 1500}
MENU = {'once': 1500, 'year': 500, 'month': 199}
BANNED = ['750', '\u0667\u0665\u0660']   # ٧٥٠ اتشال من كل حاجة

def check_source():
    """prices.js نفسه: لازم السعر المعتمد ٣٥٠ لكل تطبيق."""
    bad = []
    src = open('prices.js', encoding='utf-8').read()
    m = re.search(r'"def"\s*:\s*(\d+)', src)
    if not m:
        return [(0, 'مفيش سعر افتراضي في prices.js', '')]
    if int(m.group(1)) != APP_PRICE:
        bad.append((0, 'السعر الافتراضي في prices.js مش %d' % APP_PRICE, m.group(0)))
    m2 = re.search(r'"apps"\s*:\s*\{(.*?)\}', src, re.S)
    if m2:
        for slug, val in re.findall(r'"([^"]+)"\s*:\s*(\d+)', m2.group(1)):
            want = APP_EXCEPTIONS.get(slug, APP_PRICE)
            if int(val) != want:
                bad.append((0, 'سعر مختلف لتطبيق %s (المفروض %d)' % (slug, want), val))
    for k, want in MENU.items():
        m3 = re.search(r'\b' + k + r'\s*:\s*(\d+)', src)
        if not m3:
            bad.append((0, 'ND_MENU ناقص: ' + k, ''))
        elif int(m3.group(1)) != want:
            bad.append((0, 'ND_MENU.%s المفروض %d' % (k, want), m3.group(1)))
    for b in BANNED:
        if re.search(r'(?<![\d])' + re.escape(b) + r'(?![\d])', src):
            bad.append((0, 'الرقم القديم لسه موجود في prices.js', b))
    return bad

def check_trial(fn, days):
    """أيام التجربة في الصفحة لازم تطابق اللي في المحرك."""
    bad = []
    ar = str(days).translate(str.maketrans('0123456789', '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'))
    for ln, line in enumerate(open(fn, encoding='utf-8'), 1):
        for num in re.findall(r'([\d\u0660-\u0669]+)\s*\u0623\u064a\u0627\u0645', line):
            n = num.translate(str.maketrans('\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669', '0123456789'))
            if n != str(days) and n != ar:
                bad.append((ln, 'أيام التجربة في الصفحة %s والمحرك %d' % (num, days), line.strip()[:80]))
    return bad

def check_file(fn):
    bad = []
    for ln, line in enumerate(open(fn, encoding='utf-8'), 1):
        if 'data-nd-price' in line:
            if re.search(r'data-nd-price="[^"]*"\s*>\s*' + NUM + r'\s*<', line):
                bad.append((ln, 'رقم محفور جوه سبان السعر', line.strip()[:90]))
        # نشيل سبان السعر الفاضي وبعدين نشوف أي رقم قبل جنيه
        plain = re.sub(r'<span[^>]*data-nd-price[^>]*>\s*</span>', '', line)
        if re.search(r'(?<![\w.])' + NUM + r'\s*' + JENIH, plain):
            bad.append((ln, 'رقم سعر مكتوب في الصفحة', plain.strip()[:90]))
        if 'wa.me' in line and 'text=' in line:
            href = re.search(r'href="([^"]*)"', line)
            if href:
                txt = decode(href.group(1).split('text=', 1)[1])
                if re.search(NUM + r'\s*' + JENIH, txt):
                    bad.append((ln, 'سعر محفور في رسالة واتساب', txt[:90]))
        if 'name="description"' in line and re.search(NUM + r'\s*' + JENIH, line):
            bad.append((ln, 'سعر في وصف الميتا', line.strip()[:90]))
        for b in BANNED:
            if re.search(r'(?<![\d.])' + re.escape(b) + r'(?![\d])', plain):
                bad.append((ln, 'الرقم القديم %s لسه موجود' % b, plain.strip()[:90]))
    return bad

def main():
    files = sorted(glob.glob('app-*.html')) + [f for f in FILES if os.path.exists(f)]
    hits = 0
    lic = open('engine/license.js', encoding='utf-8').read()
    m = re.search(r'LIC_TRIAL_DAYS\s*=\s*(\d+)', lic)
    days = int(m.group(1)) if m else 7
    for ln, why, txt in check_source():
        print('prices.js:%d: %s — %s' % (ln, why, txt)); hits += 1
    for fn in sorted(glob.glob('app-*.html')):
        for ln, why, txt in check_trial(fn, days):
            print('%s:%d: %s — %s' % (fn, ln, why, txt)); hits += 1
    for fn in files:
        for ln, why, txt in check_file(fn):
            print('%s:%d: %s — %s' % (fn, ln, why, txt))
            hits += 1
        s = open(fn, encoding='utf-8').read()
        if 'prices.js' not in s:
            print('%s: الصفحة مش بتحمّل prices.js' % fn)
            hits += 1
    print('— صفحات مفحوصة: %d · أسعار محفورة: %d' % (len(files), hits))
    return 1 if hits else 0

if __name__ == '__main__':
    sys.exit(main())
