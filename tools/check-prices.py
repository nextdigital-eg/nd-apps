#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""فحص السعر: ممنوع أي سعر محفور في أي صفحة. السعر بيتكتب في prices.js وبس.

بيفحص صفحات البيع (app-*.html) والكتالوج وصفحة الأسعار والصفحة الرئيسية،
وبيرجع بكود ١ لو لقى رقم قبل «جنيه» أو سعر محفور جوه رابط واتساب.

الاستخدام:
  python3 tools/check-prices.py        # بيرجع ١ لو فيه مشكلة
"""
import re, sys, glob, os, urllib.parse

NUM = r'[\d\u0660-\u0669]+'
JENIH = '\u062c\u0646\u064a\u0647'
FILES = ['catalog.html', 'pricing.html']

def decode(raw):
    try:
        return urllib.parse.unquote(raw.replace('%%', '%'))
    except Exception:
        return raw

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
    return bad

def main():
    files = sorted(glob.glob('app-*.html')) + [f for f in FILES if os.path.exists(f)]
    hits = 0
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
