#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""يعدّ التطبيقات اللي لينكها بيرد 200 على اللايف، ويكتب الرقم في كل صفحات الكتالوج.
أي صفحة فيها رقم تاني = البناء يفشل."""
import json, re, subprocess, sys, os, concurrent.futures
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://nextdigital-eg.github.io/nd-apps/app/%s/?demo=1'
apps = [a for a in json.load(open(os.path.join(ROOT,'portal','copy.json'), encoding='utf-8')) if a != 'tilaawa']

def code(slug):
    r = subprocess.run(['curl','-s','-o','/dev/null','-w','%{http_code}','--max-time','15', BASE % slug],
                       capture_output=True, text=True)
    return slug, r.stdout.strip()

with concurrent.futures.ThreadPoolExecutor(max_workers=12) as ex:
    res = list(ex.map(code, apps))
ok = sorted(s for s, c in res if c == '200')
bad = [(s, c) for s, c in res if c != '200']
N = len(ok)
ar = str(N).translate(str.maketrans('0123456789','٠١٢٣٤٥٦٧٨٩'))
print('لينكات ٢٠٠: %d من %d' % (N, len(apps)))
if bad:
    print('لينكات مش ٢٠٠:', bad[:10])

PAGES = ['index.html', 'catalog.html']
for p in PAGES:
    fp = os.path.join(ROOT, p)
    s = open(fp, encoding='utf-8').read(); o = s
    s = re.sub(r'<b>\d+</b> تطبيق', '<b>%d</b> تطبيق' % N, s)
    s = re.sub(r'\d+ تطبيق شغال', '%d تطبيق شغال' % N, s)
    s = re.sub(r'\d+ تطبيق ويب جاهز', '%d تطبيق ويب جاهز' % N, s)
    s = re.sub(r'الـ\d+ تطبيق', 'الـ%d تطبيق' % N, s)
    s = re.sub(r'\d+ تطبيق', '%d تطبيق' % N, s)
    if s != o:
        open(fp,'w',encoding='utf-8').write(s); print('  updated', p)

# الفحص: أي رقم تطبيقات في أي صفحة لازم يساوي العدّ
BAD = []
for p in PAGES + ['omnex/index.html','omnex/products.html','omnex/sectors.html','omnex/pricing.html','omnex/about.html']:
    fp = os.path.join(ROOT, p)
    if not os.path.exists(fp): continue
    for ln, line in enumerate(open(fp, encoding='utf-8').read().split('\n'), 1):
        if 'cat-n' in line: continue   # رقم الصف في القايمة مش عدّاد
        plain = re.sub(r'<[^>]+>', ' ', line)
        for num in re.findall(r'(\d+)\s*تطبيق|([٠-٩]+)\s*تطبيق', plain):
            v = num[0] or num[1].translate(str.maketrans('٠١٢٣٤٥٦٧٨٩','0123456789'))
            if v and int(v) != N:
                BAD.append('%s:%d  %s تطبيق  (المفروض %d)' % (p, ln, num[0] or num[1], N))
if BAD:
    print('فحص العدّ: فشل'); [print('  ✗', b) for b in BAD]; sys.exit(1)
print('فحص العدّ: كل الصفحات بتقول %d' % N)
