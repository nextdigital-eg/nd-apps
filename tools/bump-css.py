#!/usr/bin/env python3
"""نشر CSS على مرحلتين: الملف الأول، وبعد ما نتأكد إن اللايف بيخدم نفس البايتس، الـHTML."""
import os,re,subprocess,hashlib,urllib.request,time,sys
BASE="https://nextdigital-eg.github.io/nd-apps/app"
def sh(c): return subprocess.run(c,shell=True,capture_output=True,text=True)
files=[l for l in sh("git status --porcelain -- 'app/*/style.css'").stdout.split('\n') if l.strip()]
files=[l.split()[-1] for l in files]
print('changed css:',len(files))
h={f:hashlib.sha1(open(f,'rb').read()).hexdigest()[:8] for f in files}
sh('git add app/*/style.css')
if sh('git diff --cached --quiet').returncode!=0:
    sh('git -c user.email=agent@instinct -c user.name="Instinct Agent" commit -q -m "css: نشر الستايل قبل HTML"')
    for _ in range(3):
        sh('timeout 10 git fetch -q origin main'); sh('timeout 20 git merge --no-edit -q origin/main')
        if sh('timeout 25 git -c core.hooksPath=.git/hooks push -q origin HEAD:main').returncode==0: print('PUSHED css'); break
bad=[]
for f,v in h.items():
    slug=f.split('/')[1]
    url=f"{BASE}/{slug}/style.css"
    ok=False
    for _ in range(30):
        try:
            b=urllib.request.urlopen(url+'?x='+str(os.getpid()),timeout=10).read()
            if hashlib.sha1(b).hexdigest()[:8]==v: ok=True; break
        except Exception: pass
        time.sleep(4)
    if not ok: bad.append(f)
print('verified',len(h)-len(bad),'stale',len(bad))
if bad: print('STOP stale:',bad[:5]); sys.exit(2)
changed=0
for f,v in h.items():
    slug=f.split('/')[1]
    idx=f"app/{slug}/index.html"
    s=open(idx,encoding='utf-8').read()
    s2=re.sub(r'style\.css\?v=[A-Za-z0-9._-]*','style.css?v='+v,s)
    if s2!=s: open(idx,'w',encoding='utf-8').write(s2); changed+=1
print('html updated:',changed)
sh('git add -A')
if sh('git diff --cached --quiet').returncode==0: print('nothing to commit'); sys.exit(0)
sh('git -c user.email=agent@instinct -c user.name="Instinct Agent" commit -q -m "html: تثبيت إصدار الستايل"')
for _ in range(3):
    sh('timeout 10 git fetch -q origin main'); sh('timeout 20 git merge --no-edit -q origin/main')
    if sh('timeout 25 git -c core.hooksPath=.git/hooks push -q origin HEAD:main').returncode==0: print('PUSHED html'); break
