#!/bin/bash
# نسخة سريعة: تتحقق من ملفات المحرك المشتركة بس (core/modules/views) — دي اللي بتتكسر
BASE="https://nextdigital-eg.github.io/nd-apps/app"
pairs=$(for idx in app/*/index.html; do
  grep -oE '\.\./engine/(core|modules|views)\.js\?v=[A-Za-z0-9._-]+' "$idx"
done | sort -u)
echo "== إصدارات المحرك المطلوبة في الصفحات:"; echo "$pairs" | sed 's/^/   /'
bad=0
for ref in $pairs; do
  f="engine/${ref#../engine/}"; f="${f%%\?*}"; q="${ref#*\?}"
  lh=$(sha1sum "$f" | cut -d' ' -f1)
  rh=$(curl -s "https://nextdigital-eg.github.io/nd-apps/engine/${ref#../engine/}?$q" | sha1sum | cut -d' ' -f1)
  if [ "$lh" = "$rh" ]; then echo "OK   $ref"; else echo "MISMATCH $ref local=${lh:0:8} live=${rh:0:8}"; bad=$((bad+1)); fi
done
echo "mismatched=$bad"
