/**
 * صفحة الطالب — Worker للـ Cloudflare (خطة مجانية)
 *
 * الغرض: كود الطالب اللي على الكراسة/الـQR يفتح صفحة بتوري آخر حالة حفظ وحضور.
 * التطبيق بيفضل أوفلاين؛ المزامنة اختيارية وبترفع الحد الأدنى بس:
 *   { code, n (الاسم الأول), c (اسم المركز), m (عدد الحفظ), r (عدد المراجعة),
 *     a (آخر حضور ISO), f (الشهر المدفوع أو ''), u (وقت التحديث) }
 *
 * التنصيب:
 *   1) wrangler kv namespace create STUDENTS        → انسخ الـid
 *   2) حط في wrangler.toml:
 *        name = "quran-student"
 *        main = "worker.js"
 *        compatibility_date = "2026-01-01"
 *        [[kv_namespaces]]
 *        binding = "STUDENTS"
 *        id = "<الـid>"
 *   3) wrangler deploy
 *   4) عرّف سرّ المزامنة: wrangler secret put SYNC_TOKEN   (أي كلمة طويلة عشوائية)
 *   5) في إعدادات التطبيق: URL الـWorker + نفس التوكن.
 *
 * الأمان: القراءة عامة بالكود (الكود نفسه هو السر)، والكتابة بتوكن.
 * الرد فيه بيانات مختصرة بس — مفيش رقم ولي أمر ولا مبالغ ولا ملاحظات.
 */

const CORS = {
  'access-control-allow-origin': '*',
  'access-control-allow-headers': 'content-type, authorization',
  'access-control-allow-methods': 'GET, POST, OPTIONS'
};

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: Object.assign({ 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }, CORS)
  });
}

function clean(s, max) {
  return String(s == null ? '' : s).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max || 60);
}

function validCode(code) {
  return /^[A-Z0-9-]{4,16}$/.test(code || '');
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);

    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });

    // قراءة حالة طالب
    if (req.method === 'GET' && url.pathname.startsWith('/api/s/')) {
      const code = decodeURIComponent(url.pathname.slice('/api/s/'.length)).toUpperCase();
      if (!validCode(code)) return json({ ok: false, err: 'bad_code' }, 400);
      const raw = await env.STUDENTS.get('s:' + code);
      if (!raw) return json({ ok: false, err: 'not_found' }, 404);
      return json(Object.assign({ ok: true }, JSON.parse(raw)));
    }

    // مزامنة من التطبيق
    if (req.method === 'POST' && url.pathname === '/api/sync') {
      const auth = req.headers.get('authorization') || '';
      const token = auth.replace(/^Bearer\s+/i, '');
      if (!env.SYNC_TOKEN || token !== env.SYNC_TOKEN) return json({ ok: false, err: 'unauthorized' }, 401);

      let body;
      try { body = await req.json(); } catch (e) { return json({ ok: false, err: 'bad_json' }, 400); }
      const code = clean(body.code, 16).toUpperCase();
      if (!validCode(code)) return json({ ok: false, err: 'bad_code' }, 400);

      const rec = {
        n: clean(body.n, 30),          // الاسم الأول
        c: clean(body.c, 40),          // اسم المركز
        m: Math.max(0, Number(body.m) || 0),   // عدد الحفظ
        r: Math.max(0, Number(body.r) || 0),   // عدد المراجعة
        a: clean(body.a, 10),          // آخر حضور (YYYY-MM-DD)
        g: clean(body.g, 30),          // اسم الحلقة
        t: clean(body.t, 30),          // اسم المعلّم
        p: clean(body.p, 16),          // واتساب المركز (اختياري)
        pr: Math.max(0, Math.min(100, Number(body.pr) || 0)),  // نسبة تقدم الحفظ
        ps: Math.max(0, Number(body.ps) || 0),   // عدد السور المحفوظة
        pt: Math.max(0, Number(body.pt) || 0),   // إجمالي سور الخطة
        lr: clean(body.lr, 10),        // آخر مراجعة (YYYY-MM-DD)
        f: clean(body.f, 7),           // آخر شهر مدفوع (YYYY-MM)
        u: new Date().toISOString()    // وقت التحديث
      };
      await env.STUDENTS.put('s:' + code, JSON.stringify(rec));
      return json({ ok: true, code, u: rec.u });
    }

    // فحص سريع
    if (req.method === 'GET' && url.pathname === '/api/health') return json({ ok: true, at: new Date().toISOString() });

    return json({ ok: false, err: 'not_found' }, 404);
  }
};
