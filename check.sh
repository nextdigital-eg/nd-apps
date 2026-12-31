#!/bin/sh
# بوابة قبل أي رفع: ملف JS مكسور = الدفعة بتتوقف. مش تحذير — رفض.
# السبب: ملف واحد (زي license.js) بيتنسخ في ٦٨ تطبيق، فخطأ واحد بيوقع الـ٦٨ مرة واحدة.
node -e '
const fs=require("fs"),vm=require("vm"),cp=require("child_process");
const files=cp.execSync("git ls-files \"*.js\"",{encoding:"utf8"}).split("\n")
  .filter(f=>f && !f.startsWith("cod/"));
let bad=0, mods=0;
for(const f of files){
  const src=fs.readFileSync(f,"utf8");
  try{ new vm.Script(src,{filename:f}); continue; }
  catch(e){
    /* ملفات ES modules (import/export) مابتتفحصش بالـScript — بنفحصها بـnode --check */
    if(/\b(import|export)\b/.test(src)){
      mods++;
      try{ cp.execSync("node --check "+JSON.stringify(f),{stdio:"pipe"}); continue; }
      catch(err){ bad++; console.log("✗ JS مكسور: "+f+"\n  "+String(err.stderr||"").split("\n").slice(0,3).join(" | ")); continue; }
    }
    bad++; console.log("✗ JS مكسور: "+f+"\n  "+String(e.message).split("\n")[0]);
  }
}
for(const h of ["activate/owner.html","activate/activate.html"]){
  if(!fs.existsSync(h)) continue;
  const src=fs.readFileSync(h,"utf8");
  const m=[...src.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join("\n;\n");
  if(!m.trim()) continue;
  try{ new vm.Script(m,{filename:h}); }
  catch(e){ bad++; console.log("✗ سكربت مكسور في: "+h+"\n  "+String(e.message).split("\n")[0]); }
}
if(bad){ console.log("⛔ الدفع اتوقف — "+bad+" ملف مكسور. صلّحهم الأول."); process.exit(1); }
console.log("✓ الفحص تمام — "+files.length+" ملف JS مقروء ("+mods+" موديول).");
'
