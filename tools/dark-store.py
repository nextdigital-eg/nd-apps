#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""يحوّل تطبيق للثيم الغامق + تاب متجر بصور المنتجات. الاستخدام: dark-store.py <slug> <brand> <brand-d> <brand-soft> <subtitle>"""
import re, sys, os
slug, brand, brandd, brandsoft, sub = sys.argv[1:6]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = lambda p: os.path.join(ROOT, 'app', slug, p)

# ---------- 1) CSS ----------
p = A('style.css'); s = open(p, encoding='utf-8').read()
old_root = re.search(r'  --ink:#0f172a; --ink2:#334155;.*?--shadow:[^;]+;', s, re.S)
assert old_root, 'root block not found'
s = s[:old_root.start()] + f"""  --ink:#f2ede4; --ink2:#d6cec1; --muted:#9d9486; --line:rgba(255,255,255,.09);
  --bg:#0b0d11; --card:#171a21;
  --brand:{brand}; --brand-d:{brandd}; --brand-soft:{brandsoft};
  --ok:#5ddb8e; --ok-soft:#12281c; --warn:#f5c15a; --warn-soft:#332608;
  --danger:#f08a8a; --danger-soft:#3a1719;
  --radius:14px; --shadow:0 2px 6px rgba(0,0,0,.5),0 14px 34px rgba(0,0,0,.4);""" + s[old_root.end():]
s = re.sub(r'html\[data-theme="dark"\]\{.*?\}', f"""html[data-theme="dark"]{{
  --ink:#f2ede4; --ink2:#d6cec1; --muted:#9d9486; --line:rgba(255,255,255,.09);
  --bg:#0b0d11; --card:#171a21;
  --ok-soft:#12281c; --warn-soft:#332608; --danger-soft:#3a1719;
  --shadow:0 2px 6px rgba(0,0,0,.5),0 14px 34px rgba(0,0,0,.4);
}}""", s, count=1, flags=re.S)
s = s.replace('border:1px solid #cfd9e0', 'border:1px solid var(--line)')
s = re.sub(r'\.topbar\{[^}]*\}', '.topbar{position:sticky;top:var(--sysbar-h,0px);z-index:20;background:linear-gradient(180deg,#141821,#0e1116);color:var(--ink);border-bottom:1px solid var(--line);padding:16px 16px 14px}', s, count=1)
s = re.sub(r'\.topbar \.sub\{[^}]*\}', '.topbar .sub{font-size:12.5px;opacity:1;color:var(--muted);font-weight:600;margin-top:2px;overflow-wrap:anywhere}', s, count=1)
s += f"""
/* الهوية المعدنية تتفرض على أي لون جاي من الدومين */
:root, html[data-theme="light"], html[data-theme="dark"]{{--brand:{brand} !important;--brand-d:{brandd} !important;--brand-soft:{brandsoft} !important}}
/* شرايط التقارير الفاتحة */
#view div[style*="background:#eee"]{{background:rgba(255,255,255,.10)!important}}
#view div[style*="background:#fff"]{{background:rgba(255,255,255,.06)!important}}
/* كروت الأقسام */
.cat-c div{{color:#d6cec1!important;font-size:11.5px!important;line-height:1.4!important;margin-top:6px!important;padding-bottom:4px!important}}
.cat-c img{{background:#10131a!important}}
"""
# store css from center
cs = open(os.path.join(ROOT,'app','center','style.css'), encoding='utf-8').read()
k = cs.find('/* ===== المتجر داخل التطبيق')
if k > 0:
    store = cs[k:]
    store = store[:store.find('/* الهوية المعدنية')] if '/* الهوية المعدنية' in store else store
    store = store.replace('#3fa37a', brand).replace('#7fd9b4', brandd).replace('rgba(63,163,122', 'rgba(' + ','.join(str(int(brand[i:i+2],16)) for i in (1,3,5)))
    s += '\n' + store
open(p, 'w', encoding='utf-8').write(s); print('css ok')

# ---------- 2) views.js: store view ----------
cv = open(os.path.join(ROOT,'app','center','views.js'), encoding='utf-8').read()
i = cv.find('/* ===== المتجر داخل التطبيق'); j = cv.find('/* ---------- الرسم ---------- */')
i2 = cv.find('function countWord'); block = cv[i2:j] if i2 > 0 and i2 < i else cv[i:j].replace("'center.store.cart'", "'%s.store.cart'" % slug).replace('assets/hero/center.jpg', 'assets/hero/%s.jpg' % slug).replace("'طلبة ومجموعات وحضور وشهريات'", "'%s'" % sub)
v = A('views.js'); t = open(v, encoding='utf-8').read()
anchor = '/* ---------- الرسم ---------- */'
if 'function viewStore()' not in t:
    t = t.replace(anchor, block + anchor, 1)
t = re.sub(r"(  if \(UI\.tab === 'home'\) v\.innerHTML = viewHome\(\);)", r"  if (UI.tab === 'store') { v.innerHTML = viewStore(); bindStore(); }\n\1", t, count=1)
if "k: 'store'" not in t:
    t = t.replace("  var out = [{ k: 'home', label: 'الرئيسية', icon: TAB_ICON.home }];",
                  "  var out = [{ k: 'home', label: 'الرئيسية', icon: TAB_ICON.home }];\n  out.push({ k: 'store', label: 'المتجر', icon: 'M6 7h12l1 13H5L6 7zm3 0a3 3 0 016 0' });", 1)
# topbar: no duplicate title on store tab
t = t.replace("    $('#topbar').innerHTML = '<div class=\"row-between\"><div>' + (_lg ?", "    var _ttl = (UI.tab === 'store') ? '' : ((_lg ?", 1)
open(v, 'w', encoding='utf-8').write(t); print('views ok')

# ---------- 3) boot.js: open on store ----------
b = A('boot.js'); bt = open(b, encoding='utf-8').read()
bt = bt.replace("  if (!UI.tab) UI.tab = 'home';", "  if (!UI._opened) { UI._opened = 1; UI.tab = 'store'; }", 1)
open(b, 'w', encoding='utf-8').write(bt); print('boot ok')
