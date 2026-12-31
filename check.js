/* بوابة ما قبل الرفع — بتمنع أي ملف مكسور من الدفع.
   ١) كل ملفات JS بتتفحص نحويًا.
   ٢) سلسلة نصية لوحدها بعد سلسلة تانية = علامة + ناقصة (الجافاسكريبت بيعديها والنتيجة بتضيع).
   ٣) السكربتات المدمجة في صفحات التفعيل. */
const fs = require('fs'), vm = require('vm'), cp = require('child_process');
const files = cp.execSync('git ls-files --cached --others --exclude-standard "*.js"', { encoding: 'utf8' }).split('\n')
  .filter(f => f && !f.startsWith('cod/'));
let bad = 0, mods = 0;
for (const f of files) {
  const src = fs.readFileSync(f, 'utf8');
  try { new vm.Script(src, { filename: f }); }
  catch (e) {
    if (/\b(import|export)\b/.test(src)) {
      mods++;
      try { cp.execSync('node --check ' + JSON.stringify(f), { stdio: 'pipe' }); continue; }
      catch (err) { bad++; console.log('✗ JS مكسور: ' + f + '\n  ' + String(err.stderr || '').split('\n').slice(0, 3).join(' | ')); continue; }
    }
    bad++; console.log('✗ JS مكسور: ' + f + '\n  ' + String(e.message).split('\n')[0]);
    continue;
  }
  if (/\.(min|bundle)\.js$/.test(f)) continue;
  const lines = src.split('\n');
  for (let i = 0; i < lines.length - 1; i++) {
    const a = lines[i].replace(/\s+$/, ''), b2 = lines[i + 1].replace(/^\s+/, '');
    if (!a || !b2) continue;
    if (/['"`]$/.test(a) && /^['"`]/.test(b2) && !/[+,(\[=:?&|]$/.test(a)) {
      bad++;
      console.log('✗ سلسلة نصية مقطوعة (علامة + ناقصة؟): ' + f + ':' + (i + 1));
      break;
    }
  }
}
for (const h of ['activate/owner.html', 'activate/activate.html']) {
  if (!fs.existsSync(h)) continue;
  const src = fs.readFileSync(h, 'utf8');
  const m = [...src.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x => x[1]).join('\n;\n');
  if (!m.trim()) continue;
  try { new vm.Script(m, { filename: h }); }
  catch (e) { bad++; console.log('✗ سكربت مكسور في: ' + h + '\n  ' + String(e.message).split('\n')[0]); }
}
if (bad) { console.log('⛔ الدفع اتوقف — ' + bad + ' مشكلة. صلّحها الأول.'); process.exit(1); }
console.log('✓ الفحص تمام — ' + files.length + ' ملف JS مقروء (' + mods + ' موديول) + فحص السلاسل المقطوعة.');
