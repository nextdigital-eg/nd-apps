#!/usr/bin/env python3
"""تحديث ?v= في HTML للملفات اللي اتغيّرت بس، بعد التأكد إن اللايف بيخدم نفس البايتس."""
import re,os,subprocess,hashlib,urllib.request,sys
BASE="https://nextdigital-eg.github.io/nd-apps/app"
def sh(c): return subprocess.run(c,shell=True,capture_output=True,text=True)
files=[l for l in sh("git diff --name-only HEAD~1 HEAD -- 'app/*/*.js'").stdout.split('\n') if l.strip()]
print('changed js:',len(files))
h={}
for f in files:
    h[f]=hashlib.sha1(open(f,'rb').read()).hexdigest()[:8]
bad=[]
for f,v in h.items():
    parts=f.split('/'); slug=parts[1]; name=parts[2]
    url=f"{BASE}/{slug}/{name}"
    ok=False
    for _ in range(12):
        try:
            b=urllib.request.urlopen(url+'?x='+str(os.getpid()),timeout=10).read()
            if hashlib.sha1(b).hexdigest()[:8]==v: ok=True; break
        except Exception: pass
        import time; time.sleep(4)
    if not ok: bad.append(f)
print('verified',len(h)-len(bad),'stale',len(bad))
if bad: print('STOP stale:',bad[:5]); sys.exit(2)
changed=0
for f,v in h.items():
    parts=f.split('/'); slug=parts[1]; name=parts[2]
    idx=f"app/{slug}/index.html"
    s=open(idx,encoding='utf-8').read()
    s2=re.sub(re.escape(name)+r'\?v=[a-f0-9]*', name+'?v='+v, s)
    if s2!=s: open(idx,'w',encoding='utf-8').write(s2); changed+=1
print('html updated:',changed)
sh('git add -A')
if sh('git diff --cached --quiet').returncode==0: print('nothing to commit'); sys.exit(0)
sh('git -c user.email=agent@instinct -c user.name="Instinct Agent" commit -q -m "html: تثبيت إصدارات JS المتغيّرة"')
for _ in range(3):
    sh('timeout 10 git fetch -q origin main'); sh('timeout 20 git merge --no-edit -q origin/main')
    if sh('timeout 25 git -c core.hooksPath=.git/hooks push -q origin HEAD:main').returncode==0: print('PUSHED'); break
