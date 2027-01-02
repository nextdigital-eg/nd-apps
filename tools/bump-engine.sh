#!/bin/bash
# نشر مرحلتين: الـJS الأول، وبعد ما نتأكد إن اللايف بيخدم نفس البايتس، ننشر الـHTML.
# الإصدار = أول ٨ حروف من sha1 محتوى الملف، فمستحيل HTML يشاور على نسخة مش موجودة.
set -e
cd "$(dirname "$0")/.."
# حارس إملائي: أسماء الأصناف بتاعة العميل — البناء يقف لو فيه غلطة
python3 tools/check-spelling.py || { echo "STOP: خطأ إملائي في أسماء الأصناف — البناء وقف"; exit 1; }
LIVE="https://nextdigital-eg.github.io/nd-apps/engine"
declare -A H
for f in core modules views store-publish store reports store-ui; do
  [ -f "engine/$f.js" ] || continue
  H[$f]=$(sha1sum "engine/$f.js" | cut -c1-8)
  echo "engine/$f.js -> ${H[$f]}"
done
# 1) الـJS لوحده
git add engine/ 2>/dev/null || true
if ! git diff --cached --quiet; then
  git -c user.email=agent@instinct -c user.name="Instinct Agent" commit -q -m "engine: نشر JS قبل HTML (${H[core]})"
  for i in 1 2 3; do timeout 10 git fetch -q origin main || true; timeout 20 git merge --no-edit -q origin/main >/dev/null 2>&1 || true; timeout 25 git -c core.hooksPath=.git/hooks push -q origin HEAD:main && break; done
fi
# 2) استنى لحد ما اللايف يخدم نفس البايتس
for f in "${!H[@]}"; do
  ok=0
  for i in $(seq 1 40); do
    live=$(curl -s "$LIVE/$f.js?v=${H[$f]}" | sha1sum | cut -c1-8)
    if [ "$live" = "${H[$f]}" ]; then ok=1; break; fi
    sleep 3
  done
  [ "$ok" = 1 ] || { echo "STOP: engine/$f.js لسه بيخدم نسخة قديمة ($live ≠ ${H[$f]}) — الـHTML مش هيتنشر"; exit 2; }
  echo "served OK engine/$f.js ${H[$f]}"
done
# 3) الـHTML بعد كده
for f in "${!H[@]}"; do
  for idx in app/*/index.html; do
    sed -i "s#\(\.\./engine/$f\.js?v=\)[A-Za-z0-9._-]*#\1${H[$f]}#g" "$idx"
  done
done
git add app/*/index.html
if ! git diff --cached --quiet; then
  git -c user.email=agent@instinct -c user.name="Instinct Agent" commit -q -m "html: تثبيت إصدار المحرك على ${H[core]}"
  for i in 1 2 3; do timeout 10 git fetch -q origin main || true; timeout 20 git merge --no-edit -q origin/main >/dev/null 2>&1 || true; timeout 25 git -c core.hooksPath=.git/hooks push -q origin HEAD:main && break; done
fi
echo "done"
