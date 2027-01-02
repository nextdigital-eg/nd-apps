#!/bin/bash
# تركيب حارس قبل كل push: الفحص الإملائي + صحة صيغة JS.
# البناء بيقف لو فيه غلطة — مش تحذير.
set -e
cd "$(dirname "$0")/.."
HOOK=".git/hooks/pre-push"
cat > "$HOOK" <<'INNER'
#!/bin/bash
set -e
cd "$(git rev-parse --show-toplevel)"
echo "— فحص إملائي لأسماء الأصناف…"
python3 tools/check-spelling.py || { echo "PUSH مرفوض: خطأ إملائي في اسم صنف"; exit 1; }
echo "— فحص صيغة JS…"
for f in engine/*.js app/*/domain.js; do node --check "$f" >/dev/null || { echo "PUSH مرفوض: صيغة خاطئة في $f"; exit 1; }; done
echo "— الفحوصات عدّت."
INNER
chmod +x "$HOOK"
echo "تم تركيب $HOOK"
