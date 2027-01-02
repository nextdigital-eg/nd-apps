#!/usr/bin/env python3
"""نشر مرحلتين لكل ملف JS محلي في التطبيقات: JS الأول، تحقق من اللايف، وبعدها الـHTML."""
import re,os,glob,hashlib,subprocess,sys,time,urllib.request
BASE="https://nextdigital-eg.github.io/nd-apps/app"
def sh(c,quiet=True):
    return subprocess.run(c,shell=True,capture_output=True,text=True)
def push(msg):
    sh('git add -A')
    if sh('git diff --cached --quiet').returncode==0: return False
    sh('git -c user.email=agent@instinct -c user.name="Instinct Agent" commit -q -m "%s"'%msg)
    for _ in range(3):
        sh('timeout 10 git fetch -q origin main'); sh('timeout 20 git merge --no-edit -q origin/main')
        if sh('timeout 25 git -c core.hooksPath=.git/hooks push -q origin HEAD:main').returncode==0: return True
    return False
def refs():
    out={}
    for idx in glob.glob('app/*/index.html'):
        slug=os.path.basename(os.path.dirname(idx))
        s=open(idx,encoding='utf-8').read()
        for m in re.finditer(r'src="([^"]*\.js[^"]*)"',s):
            src=m.group(1)
            if src.startswith('../') or src.startswith('http'): continue
            p=os.path.join('app',slug,src.split('?')[0])
            if not os.path.isfile(p): continue
            out[(slug,src.split('?')[0])]=hashlib.sha1(open(p,'rb').read()).hexdigest()[:8]
    return out
def stage1():
    r=refs(); js=set()
    for (slug,f) in r: js.add('app/%s/%s'%(slug,f))
    sh('git add '+' '.join(sorted(js)))
    return r
r=stage1(); push('app js: نشر قبل HTML')
bad=0
for (slug,f),h in r.items():
    ok=False
    for _ in range(30):
        try:
            body=urllib.request.urlopen('%s/%s/%s?v=%s'%(BASE,slug,f,h),timeout=15).read()
            if hashlib.sha1(body).hexdigest()[:8]==h: ok=True; break
        except Exception: pass
        time.sleep(2)
    if not ok: print('STALE',slug,f); bad+=1
if bad: print('STOP: %d ملف لسه قديم'%bad); sys.exit(2)
print('served OK',len(r))
ch=0
for idx in glob.glob('app/*/index.html'):
    slug=os.path.basename(os.path.dirname(idx)); s=open(idx,encoding='utf-8').read()
    def rep(m):
        global ch
        src=m.group(1)
        if src.startswith('../') or src.startswith('http'): return m.group(0)
        p=os.path.join('app',slug,src.split('?')[0])
        if not os.path.isfile(p): return m.group(0)
        h=hashlib.sha1(open(p,'rb').read()).hexdigest()[:8]
        new='src="%s?v=%s"'%(src.split('?')[0],h)
        if new!=m.group(0): ch+=1
        return new
    s2=re.sub(r'src="([^"]*\.js[^"]*)"',rep,s)
    if s2!=s: open(idx,'w',encoding='utf-8').write(s2)
print('html refs changed',ch)
push('html: هاش محتوى لكل ملف JS محلي')
print('done')
