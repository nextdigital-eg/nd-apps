#!/bin/bash
# إصدار بالهاش لكل ملف JS محلي في التطبيقات (views.js وأي core.js محلي) — مرحلتين زي المحرك المشترك
set -e
cd "$(dirname "$0")/.."
BASE="https://nextdigital-eg.github.io/nd-apps/app"
declare -A H
for idx in app/*/index.html; do
  slug=$(basename "$(dirname "$idx")")
  for ref in $(grep -oE 'src="[^"]*(views|core|modules)\.js[^"]*"' "$idx" | sed 's/src="//;s/"$//'); do
    case "$ref" in ../*) continue;; esac          # ملفات المحرك المشترك ليها سكربت لوحدها
    f="app/$slug/${ref%%\?*}"
    [ -f "$f" ] || continue
    H["$slug|$ref"]=$(sha1sum "$f" | cut -c1-8)
  done
done
echo "files: ${#H[@]}"
# 1) الـJS
git add app/*/views.js app/*/core.js 2>/dev/null || true
if ! git diff --cached --quiet; then
  git -c user.email=agent@instinct -c user.name="Instinct Agent" commit -q -m "app js: نشر قبل HTML"
  for i in 1 2 3; do timeout 10 git fetch -q origin main || true; timeout 20 git merge --no-edit -q origin/main >/dev/null 2>&1 || true; timeout 25 git -c core.hooksPath=.git/hooks push -q origin HEAD:main && break; done
fi
# 2) استنى البايتس
bad=0
for k in "${!H[@]}"; do
  slug=${k%%|*}; ref=${k#*|}; h=${H[$k]}
  ok=0
  for i in $(seq 1 30); do
    live=$(curl -s "$BASE/$slug/${ref%%\?*}?v=$h" | sha1sum | cut -c1-8)
    [ "$live" = "$h" ] && { ok=1; break; }
    sleep 3
  done
  [ "$ok" = 1 ] || { echo "STALE $slug $ref"; bad=$((bad+1)); }
done
[ "$bad" = 0 ] || { echo "STOP: $bad ملف لسه قديم — الـHTML مش هيتنشر"; exit 2; }
echo "served OK all"
# 3) الـHTML
for k in "${!H[@]}"; do
  slug=${k%%|*}; ref=${k#*|}; h=${H[$k]}
  sed -i "s#\(src=\"[^\"]*${ref%%\?*}\?v=\)[A-Za-z0-9._-]*#\1$h#g" "app/$slug/index.html"
done
git add app/*/index.html
if ! git diff --cached --quiet; then
  git -c user.email=agent@instinct -c user.name="Instinct Agent" commit -q -m "html: هاش لكل ملف JS محلي"
  for i in 1 2 3; do timeout 10 git fetch -q origin main || true; timeout 20 git merge --no-edit -q origin/main >/dev/null 2>&1 || true; timeout 25 git -c core.hooksPath=.git/hooks push -q origin HEAD:main && break; done
fi
echo done
