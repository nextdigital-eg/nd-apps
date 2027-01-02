#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""يبني أرقام صفحة omnex من الواقع: عدد التطبيقات من portal/copy.json،
وعدد القطاعات والأنشطة من قوائم sectors.html نفسها. مفيش رقم مكتوب بالإيد."""
import re, json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OM = os.path.join(ROOT, 'omnex')
apps = len(json.load(open(os.path.join(ROOT, 'portal', 'copy.json'), encoding='utf-8')))
sec = open(os.path.join(OM, 'sectors.html'), encoding='utf-8').read()
arts = re.findall(r'<article class="sgroup reveal">(.*?)</article>', sec, re.S)
sectors = 0; trades = 0
for a in arts:
    title = re.search(r'<h3[^>]*>([^<]+)</h3>', a).group(1)
    lis = re.findall(r'<li[^>]*>[^<]+</li>', re.search(r'<ul class="chips">(.*?)</ul>', a, re.S).group(1))
    if 'حاجة تانية' in title:
        continue
    sectors += 1; trades += len(lis)
print('apps=%d sectors=%d trades=%d' % (apps, sectors, trades))

def patch(fn, pairs, required=True):
    p = os.path.join(OM, fn); s = open(p, encoding='utf-8').read(); miss = []
    for a, b in pairs:
        if a not in s: miss.append(a[:60]); continue
        s = s.replace(a, b)
    open(p, 'w', encoding='utf-8').write(s)
    if miss and required: print('  ! مش لاقي في', fn, miss)

# ---- الأرقام: تتولّد من الواقع في كل الملفات (idempotent) ----
def ar(n):
    return str(n).translate(str.maketrans('0123456789','٠١٢٣٤٥٦٧٨٩'))
import glob
for fn in glob.glob(os.path.join(OM, '*.html')):
    t = open(fn, encoding='utf-8').read(); o = t
    # عدّادات data-count: التطبيقات ثم الأنشطة
    counts = re.findall(r'data-count="(\d+)"', t)
    if counts:
        seen = {}
        def rep_count(m):
            v = m.group(1)
            # أول قيمة مختلفة = التطبيقات، التانية = الأنشطة
            seen.setdefault(v, len(seen))
            return 'data-count="%d"' % (apps if seen[v] == 0 else trades)
        t = re.sub(r'data-count="(\d+)"', rep_count, t)
        t = re.sub(r'data-en="\d+\+"', 'data-en="%d"' % apps, t)
    # الجُمل اللي فيها قطاعات وأنشطة
    t = re.sub(r'[٠-٩]+ تطبيق في [٠-٩]+ قطاعات و[٠-٩]+ نشاط',
               '%s تطبيق في %s قطاعات و%s نشاط' % (ar(apps), ar(sectors), ar(trades)), t)
    t = re.sub(r'\d+ apps across \d+ sectors and \d+ trades',
               '%d apps across %d sectors and %d trades' % (apps, sectors, trades), t)
    t = re.sub(r'[٠-٩]+ تطبيق في [٠-٩]+ قطاعات', '%s تطبيق في %s قطاعات' % (ar(apps), ar(sectors)), t)
    t = re.sub(r'\d+ apps across \d+ sectors', '%d apps across %d sectors' % (apps, sectors), t)
    t = re.sub(r'[٠-٩]+ تطبيق شغال، و[٠-٩]+ نشاط ليه نسخته',
               '%s تطبيق شغال، و%s نشاط ليه نسخته' % (ar(apps), ar(trades)), t)
    t = re.sub(r'\d+ apps live across \d+ trades', '%d apps live across %d trades' % (apps, trades), t)
    if t != o:
        open(fn, 'w', encoding='utf-8').write(t)
        print('  updated', os.path.basename(fn))
# فحص أخير: أي رقم قديم فاضل في الصفحات؟
left = []
import glob as _g
for fn in _g.glob(os.path.join(OM, '*.html')):
    t = open(fn, encoding='utf-8').read()
    if '٧ قطاعات' in t or '7 sectors' in t or '٤٠ نشاط' in t or '40 trades' in t:
        left.append(os.path.basename(fn))
print('بواقي:', left if left else 'مفيش')

# ---- نص العدّادات نفسه + data-en (اللي بيتشاف قبل أي JS) ----
def ar(n):
    return str(n).translate(str.maketrans('0123456789','٠١٢٣٤٥٦٧٨٩'))
for fn in glob.glob(os.path.join(OM, '*.html')):
    t = open(fn, encoding='utf-8').read(); o = t
    order = {}
    def fix_counter(m):
        v = m.group(1)
        order.setdefault(v, len(order))
        n = apps if order[v] == 0 else trades
        attrs = re.sub(r'data-en="\d+"', 'data-en="%d"' % n, m.group(2))
        return '<b data-count="%d"%s>%s</b>' % (n, attrs, ar(n))
    t = re.sub(r'<b data-count="(\d+)"([^>]*)>([^<]*)</b>', fix_counter, t)
    if t != o:
        open(fn, 'w', encoding='utf-8').write(t); print('  counters', os.path.basename(fn))

# ---- فحص حقيقي: أي رقم قبل نشاط/قطاع/تطبيق لازم يطابق المصدر ----
BAD = []
WORDS = {'نشاط': trades, 'قطاعات': sectors, 'قطاع': sectors, 'تطبيق': apps, 'تطبيقات': apps}
for fn in glob.glob(os.path.join(OM, '*.html')):
    raw = open(fn, encoding='utf-8').read()
    for ln, line in enumerate(raw.split('\n'), 1):
        plain = re.sub(r'<[^>]+>', ' ', line)
        for num, word in re.findall(r'([٠-٩0-9]+)\s*(نشاط|قطاعات|قطاع|تطبيقات|تطبيق)', plain):
            try:
                val = int(num.translate(str.maketrans('٠١٢٣٤٥٦٧٨٩','0123456789')))
            except ValueError:
                continue
            want = WORDS[word]
            if val != want:
                BAD.append('%s:%d  %s %s  (المفروض %d)' % (os.path.basename(fn), ln, num, word, want))
if BAD:
    print('فحص الأرقام: فشل')
    for b in BAD:
        print('  ✗', b)
    raise SystemExit(1)
print('فحص الأرقام: كل رقم مطابق (تطبيقات %d · قطاعات %d · أنشطة %d)' % (apps, sectors, trades))
