/**
 * cafe-eta-hook.js — ربط الإضافة بشاشة فاتورة تطبيق الكافيه (nd-apps/app/cafe).
 * بيسمع على زرار «طباعة الفاتورة» الموجود أصلًا في التطبيق (data-a="invoice-print")،
 * وبيقرأ بنود الفاتورة من الجدول اللي على الشاشة، وبيطلّع إيصال الإضافة بعد الطباعة.
 *
 * الاستخدام: <script type="module" src="./cafe-eta-hook.js"></script> في صفحة التطبيق،
 * مع تعديل SHOP تحت ببيانات المحل.
 */
import { showReceipt } from './eta-addon.js';

export const SHOP = {
  rin: 'PUT-RIN-HERE',
  companyTradeName: 'اسم المحل',
  branchCode: '001',
  branchAddress: { country: 'EG', governate: '', regionCity: '', street: '', buildingNumber: '' },
  deviceSerialNumber: 'POS-0001',
  activityCode: '5811',
};

/** الإضافة مبتظهرش غير لما يبقى فيه بيانات محل حقيقية (رقم تسجيل + اسم).
 *  عشان محدش يطبع إيصال باسم وهمي أو برقم تسجيل مؤقت. */
/** بيانات المحل من إعدادات التطبيق نفسها (شاشة تعديل البيانات) — مش ثوابت في الكود.
 *  لو مفيش رقم تسجيل، الإضافة مبتظهرش خالص. */
export function shopFromDB() {
  try {
    const st = (typeof globalThis !== 'undefined' && globalThis.DB && globalThis.DB.settings) || {};
    const e = st.eta || {};
    if (!e.rin) return null;
    const addr = st.address || '';
    return {
      rin: String(e.rin).trim(),
      companyTradeName: String(e.companyTradeName || st.name || '').trim(),
      branchCode: String(e.branchCode || '001'),
      branchAddress: {
        country: 'EG',
        governate: String(e.governate || '').trim(),
        regionCity: String(e.regionCity || '').trim(),
        street: String(e.street || addr).trim(),
        buildingNumber: String(e.buildingNumber || '').trim(),
      },
      deviceSerialNumber: String(e.deviceSerialNumber || 'POS-0001'),
      activityCode: String(e.activityCode || '5811'),
    };
  } catch (_) { return null; }
}
export function shopReady(s) {
  return !!(s && s.rin && s.rin !== 'PUT-RIN-HERE'
    && String(s.companyTradeName || '').trim() && s.companyTradeName !== 'اسم المحل');
}

const num = (s) => {
  const t = String(s || '').replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/[^\d.\-]/g, '');
  const n = Number(t);
  return Number.isFinite(n) ? n : 0;
};

/** بيقرأ بنود الفاتورة من جدول التطبيق: الصنف · كمية · سعر · إجمالي */
export function readInvoiceRows(table) {
  const rows = [...table.querySelectorAll('tbody tr')];
  const items = rows.map((tr, i) => {
    const td = [...tr.querySelectorAll('td')].map((c) => c.textContent.trim());
    return {
      internalCode: 'CAFE-' + (i + 1),
      description: td[0] || 'صنف',
      quantity: num(td[1]) || 1,
      unitPrice: num(td[2]),
    };
  }).filter((it) => it.unitPrice > 0 || it.quantity > 0);
  return items;
}

/** بيربط الهوك. getNumber اختياري: بترجّع رقم الإيصال اللي عايزه. */
export function hookCafeInvoice({ shop = SHOP, doc = document, getNumber } = {}) {
  let seq = 0;
  doc.addEventListener('click', async (e) => {
    const btn = e.target.closest && e.target.closest('[data-a="invoice-print"]');
    if (!btn) return;
    const card = btn.closest('.card') || doc;
    const table = card.querySelector('table.items-tbl');
    if (!table) return;
    const items = readInvoiceRows(table);
    if (!items.length) return;
    const liveShop = (typeof globalThis !== 'undefined' && globalThis.ETA_SHOP) || shopFromDB() || shop;
    if (!shopReady(liveShop)) return;
    try {
      await showReceipt({
        order: { receiptNumber: getNumber ? getNumber() : 'ETA-' + Date.now().toString().slice(-6) + '-' + (++seq), items },
        shop,
        mountTo: card,
      });
    } catch (err) {
      console.error('eta receipt failed:', err.message);
    }
  }, true);
  mountOnRecordView({ shop, doc, getNumber });
  return true;
}

/** بيقرأ سجل مفتوح على الشاشة (شاشة التفاصيل) ويطلع منه بند واحد للإيصال.
 *  كل التطبيقات الـ67 مفيهاش موديول بنود، فالإيصال بيتبني من حقول السجل نفسه:
 *  الاسم + الكمية + السعر. لو لقى جدول بنود بيستخدمه الأول.
 */
export function readRecordView(container, doc = document) {
  const kvs = {};
  [...container.querySelectorAll('.kv')].forEach((row) => {
    const k = (row.querySelector('.k')?.textContent || '').trim();
    const v = (row.querySelector('.v')?.textContent || '').trim();
    if (k) kvs[k] = v;
  });
  /* سطر «الإجمالي (٥ × ١٢٥)» اللي التطبيق بيحسبه مش سعر وحدة — بنستبعده عشان مايتقراش غلط */
  Object.keys(kvs).forEach((k) => { if (/^الإجمالي\s*\(/.test(k)) delete kvs[k]; });
  const pick = (re) => {
    const key = Object.keys(kvs).find((k) => re.test(k));
    return key ? kvs[key] : '';
  };
  /* نفس الحاجة بس بتتخطى الخانات الفاضية («—») — عشان لو حقل السعر فاضي نكمّل للي بعده */
  const pickNum = (re) => {
    const key = Object.keys(kvs).find((k) => re.test(k) && num(kvs[k]) > 0);
    return key ? kvs[key] : '';
  };
  const title = (container.querySelector('h1,h2')?.textContent || doc.querySelector('h1')?.textContent || '').trim();
  const price = pickNum(/سعر|قيمة|تكلفة/) || pickNum(/إجمالي/);
  const qty = pick(/كمية|عدد/);
  const name = title || pick(/اسم|صنف|عنوان/) || 'صنف';
  const unitPrice = num(price);
  if (!(unitPrice > 0)) {
    throw new Error('السجل ده مفيهوش سعر — الإيصال محتاج مبلغ. (الحقول الموجودة: ' + Object.keys(kvs).join(' · ') + ')');
  }
  return [{
    internalCode: 'REC-1',
    description: name,
    quantity: num(qty) || 1,
    unitPrice,
  }];
}

/** بيحط زرار «إيصال» على شاشة السجل المفتوح، ويطلّع الإيصال منه. */
export function mountOnRecordView({ shop = SHOP, doc = document, getNumber } = {}) {
  let seq = 0;
  const attach = () => {
    const kvs = doc.querySelectorAll('.kv');
    const old = doc.querySelector('[data-eta-record-btn]');
    const drop = () => { if (old) { const row = old.closest('.btn-row'); (row || old).remove(); } };
    if (!kvs.length) { drop(); return; }
    /* مفيش بيانات محل حقيقية → مفيش زرار */
    if (!shopReady((typeof globalThis !== 'undefined' && globalThis.ETA_SHOP) || shopFromDB() || shop)) { drop(); return; }
    /* مفيش مبلغ في السجل → مفيش زرار خالص (ولا رسالة خطأ للعميل) */
    let hasPrice = true;
    try { readRecordView(doc.body, doc); } catch (e) { hasPrice = false; }
    if (!hasPrice) { drop(); return; }
    if (old) return;
    const host = kvs[0].closest('.sec') || kvs[0].parentElement;
    if (!host) return;
    const bar = doc.createElement('div');
    bar.className = 'btn-row mt8';
    const b = doc.createElement('button');
    b.type = 'button';
    b.className = 'btn primary block';
    b.setAttribute('data-eta-record-btn', '1');
    b.textContent = 'إيصال إلكتروني';
    b.addEventListener('click', async () => {
      b.disabled = true;
      try {
        const liveShop = (typeof globalThis !== 'undefined' && globalThis.ETA_SHOP) || shopFromDB() || shop;
        const items = readRecordView(doc.body, doc);
        await showReceipt({
          order: { receiptNumber: getNumber ? getNumber() : 'ETA-' + Date.now().toString().slice(-6) + '-' + (++seq), items },
          shop: liveShop, mountTo: host,
        });
      } catch (err) {
        const p = doc.createElement('p');
        p.className = 'eta-err';
        p.style.cssText = 'color:#b91c1c;font-size:14px;margin:8px 0';
        /* رسائل الإيصال بالإنجليزي جوه المحرّك — بنترجم المهم منها للعميل */
        p.textContent = /at or above 150000/.test(err.message)
          ? 'المبلغ فوق ١٥٠ ألف جنيه — الإيصال بيطلب اسم العميل ورقمه القومي. سجّل بيانات العميل الأول.'
          : err.message;
        host.appendChild(p);
        setTimeout(() => p.remove(), 8000);
      } finally { b.disabled = false; }
    });
    bar.appendChild(b);
    host.appendChild(bar);
  };
  new MutationObserver(() => attach()).observe(doc.body, { childList: true, subtree: true });
  attach();
  return true;
}

/* تشغيل تلقائي: السكربت لو اتحمّل في صفحة، بيربط نفسه من غير أي كود زيادة.
   بيانات المحل: عدّل SHOP فوق، أو حط window.ETA_SHOP قبل السكربت. */
if (typeof document !== 'undefined') {
  const boot = () => {
    try {
      const shop = (typeof globalThis !== 'undefined' && globalThis.ETA_SHOP) || shopFromDB() || SHOP;
      hookCafeInvoice({ shop, doc: document });
    } catch (e) { console.error('eta hook boot failed:', e.message); }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
}
