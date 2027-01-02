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

# ---- index.html: العدّادات الأربعة لكل رقم ----
ip = []
for old, new, olden, newen in [('60', str(apps), '60+', str(apps)), ('30', str(trades), '30+', str(trades))]:
    ip.append(('<b data-count="%s" data-suffix="+" data-en="%s">' % (old, olden),
               '<b data-count="%s" data-suffix="" data-en="%s">' % (new, newen)))
ip += [('قطاع مغطى', 'نشاط مغطى'), ('sectors covered', 'trades covered'),
       ('قطاع ليه نسخته الجاهزة', 'نشاط ليه نسخته الجاهزة'),
       ('sectors with a ready version', 'trades with a ready version'),
       ('٩٣ تطبيق شغال، لكل نشاط نسخته.', '%d تطبيق شغال، و%d نشاط ليه نسخته.' % (apps, trades)),
       ('93 apps live, one for each trade.', '%d apps live across %d trades.' % (apps, trades))]
patch('index.html', ip)

# ---- sectors.html: الرقم = تطبيقات + قطاعات + أنشطة ----
patch('sectors.html', [
 ('٩٣ نشاط، لكل واحد نسخته الجاهزة', '%d تطبيق في %d قطاعات و%d نشاط، لكل نشاط نسخته الجاهزة' % (apps, sectors, trades)),
 ('93 trades, each with its ready-made', '%d apps across %d sectors and %d trades, each with its ready-made' % (apps, sectors, trades)),
 ('٩٣ نشاط، وكل واحد ليه نسخة', '%d تطبيق في %d قطاعات و%d نشاط، وكل واحد ليه نسخة' % (apps, sectors, trades)),
 ('93 trades, each with a version', '%d apps across %d sectors and %d trades, each with a version' % (apps, sectors, trades)),
])

# ---- products.html ----
pp = [
 ('<span class="h1-l" data-en="Four systems.">أربع أنظمة.</span>',
  '<span class="h1-l" data-en="Three systems and content solutions.">تلات أنظمة وحلول محتوى.</span>'),
 ('https://masane3.pages.dev/catalog.html', '../portal/'),
]
# الديمو الأول (بلوك المنيو والطلبات) لازم يكون تطبيق منيو وطلبات مش حلويات
s = open(os.path.join(OM, 'products.html'), encoding='utf-8').read()
first = s.find('../app/sweets/?demo=1')
if first != -1:
    s = s[:first] + '../app/restaurant/?demo=1' + s[first + len('../app/sweets/?demo=1'):]
    open(os.path.join(OM, 'products.html'), 'w', encoding='utf-8').write(s)
    print('  menu demo -> restaurant')
patch('products.html', pp)

left = []
for f in ['index.html', 'products.html', 'sectors.html', 'pricing.html', 'about.html', 'contact.html']:
    t = open(os.path.join(OM, f), encoding='utf-8').read()
    for bad in ['data-count="60"', 'data-count="30"', 'masane3.pages.dev', 'nd-offers.pages.dev', 'nd-center.pages.dev', 'nd-shops.pages.dev/sketo']:
        if bad in t: left.append((f, bad))
print('بواقي:', left if left else 'مفيش')
