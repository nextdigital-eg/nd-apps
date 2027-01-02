/**
 * eta-addon.js — إضافة الإيصال الإلكتروني لأي تطبيق محل.
 * ملف واحد، بدون مكتبات. بتحط زرار «اطبع إيصال» في أي مكان في التطبيق،
 * وبتطلّع الإيصال والـQR على الشاشة، والطباعة على 80 مم، وبتحفظ سلسلة الإيصالات
 * على الجهاز (localStorage) عشان previousUUID يفضل متسلسل.
 *
 * الاستخدام في تطبيق موجود:
 *   <script type="module">
 *     import { mountReceiptButton } from './eta-addon.js';
 *     mountReceiptButton({
 *       mount: '#order-actions',
 *       shop: { rin:'200173707', companyTradeName:'اسم المحل', branchCode:'001',
 *               branchAddress:{country:'EG',governate:'الإسكندرية',regionCity:'سيدي بشر',
 *                              street:'شارع خالد بن الوليد',buildingNumber:'17'},
 *               deviceSerialNumber:'POS-0001', activityCode:'5811' },
 *       getOrder: () => ({ receiptNumber: nextNumber(), items: cart.map(...) }),
 *     });
 *   </script>
 *
 * ⚠️ مش فاتورة مقدَّمة ولا موقّعة: مفيش مفتاح خاص ولا توقيع إلكتروني ولا إرسال للمصلحة.
 *    الـQR اللي بيطلعه رابط بحث عن فاتورة مش مرفوعة — مضلّل لو اتعرض للعميل.
 *    عشان كده الهوك مش محمّل في أي صفحة (اتشال 31 ديسمبر). استخدمه كبنية بس لحد ما يبقى تفعيل حقيقي.
 * ملاحظة: الإضافة بتبني المستند وتطبعه. الإرسال للمصلحة محتاج اعتماد الـAPI ورقم تسجيل المحل،
 * ومش جزء من الملف ده.
 */
import { buildReceipt, sign, validate, qrContent, submission } from './eta-receipt.mjs';
import { encodeQR, toSVG } from './qr.mjs';

const DEFAULT_KEY = 'eta.receipt.chain.v1';
const STYLE_ID = 'eta-addon-style';

const CSS = `
.eta-overlay{position:fixed;inset:0;background:rgba(15,23,42,.55);display:flex;align-items:flex-start;justify-content:center;padding:16px;z-index:9999;overflow:auto}
.eta-card{background:#fff;border-radius:12px;max-width:360px;width:100%;padding:16px;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;direction:rtl}
.eta-card h3{margin:0 0 8px;font-size:18px}
.eta-row{display:flex;justify-content:space-between;gap:8px;font-size:14px;margin:2px 0}
.eta-sep{border-top:1px dashed #cbd5e1;margin:8px 0}
.eta-qr{display:flex;justify-content:center;margin:8px 0}
.eta-qr svg{width:140px;height:140px}
.eta-actions{display:flex;gap:8px;margin-top:12px}
.eta-btn{flex:1;min-height:48px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;font:inherit;font-size:15px;cursor:pointer}
.eta-btn.primary{background:#0f7a5f;border-color:#0f7a5f;color:#fff;font-weight:700}
.eta-err{color:#b91c1c;font-size:14px;margin:8px 0}
@media print{
  body *{visibility:hidden!important}
  .eta-overlay,.eta-overlay *{visibility:visible!important}
  .eta-overlay{position:absolute;inset:0;background:#fff;padding:0;display:block}
  .eta-card{box-shadow:none;border:0;max-width:none;width:80mm;margin:0 auto;padding:0}
  .eta-actions,.eta-err{display:none!important}
  .eta-qr svg{width:38mm;height:38mm}
}
`;

function injectStyle(doc) {
  if (doc.getElementById(STYLE_ID)) return;
  const st = doc.createElement('style');
  st.id = STYLE_ID;
  st.textContent = CSS;
  doc.head.appendChild(st);
}

function readChain(store, key) {
  try { return JSON.parse(store.getItem(key) || '[]'); } catch { return []; }
}
function writeChain(store, key, list) {
  store.setItem(key, JSON.stringify(list));
}

const money2 = (n) => Number(n).toFixed(2);

/**
 * يبني الإيصال ويفتحه على الشاشة. بيرجع {receipt, qrText}.
 * بيرمي استثناء لو الفحص فشل، والسلسلة ما بتتقدمش.
 */
export async function showReceipt({ order, shop, mountTo, store = globalThis.localStorage, chainKey = DEFAULT_KEY }) {
  const doc = mountTo.ownerDocument || globalThis.document;
  const chain = readChain(store, chainKey);
  const previousUUID = chain.length ? chain[chain.length - 1].header.uuid : '';

  const draft = buildReceipt(order, shop, { previousUUID });
  // البصمة (uuid) بتتحسب في sign، فالفحص لازم بعدها مش قبلها
  const receipt = await sign(draft);
  const errors = validate(receipt);
  if (errors.length) throw new Error('الإيصال ما عدّاش الفحص: ' + errors.join(' · '));

  chain.push(receipt);
  writeChain(store, chainKey, chain);

  const qrText = qrContent(receipt);
  injectStyle(doc);

  const overlay = doc.createElement('div');
  overlay.className = 'eta-overlay';
  const lines = receipt.itemData.map((l) => `
    <div class="eta-row"><span>${l.description} × ${l.quantity}</span><span>${money2(l.totalSale)}</span></div>`).join('');
  const vat = (receipt.taxTotals || []).reduce((a, t) => a + Number(t.amount || 0), 0);

  overlay.innerHTML = `
    <div class="eta-card" role="dialog" aria-label="إيصال إلكتروني">
      <h3>${shop.companyTradeName || 'إيصال'}</h3>
      <div class="eta-row"><span>إيصال</span><span dir="ltr">${receipt.header.receiptNumber}</span></div>
      <div class="eta-row"><span>التاريخ</span><span dir="ltr">${receipt.header.dateTimeIssued}</span></div>
      <div class="eta-sep"></div>
      ${lines}
      <div class="eta-sep"></div>
      <div class="eta-row"><span>الإجمالي قبل الضريبة</span><span>${money2(receipt.netAmount)}</span></div>
      ${vat ? `<div class="eta-row"><span>الضريبة</span><span>${money2(vat)}</span></div>` : ''}
      <div class="eta-row"><strong>الإجمالي</strong><strong>${money2(receipt.totalAmount)} جنيه</strong></div>
      <div class="eta-qr">${toSVG(encodeQR(qrText), { scale: 4, margin: 2 })}</div>
      <div class="eta-actions">
        <button class="eta-btn primary" data-eta-print>اطبع الإيصال</button>
        <button class="eta-btn" data-eta-close>إغلاق</button>
      </div>
    </div>`;

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay || e.target.hasAttribute('data-eta-close')) overlay.remove();
    if (e.target.hasAttribute('data-eta-print')) doc.defaultView.print();
  });
  doc.body.appendChild(overlay);
  return { receipt, qrText, submissionBody: submission([receipt]) };
}

/**
 * بيحط زرار «اطبع إيصال» في عنصر موجود في التطبيق.
 * getOrder() بترجّع الأوردر بالشكل اللي eta-receipt.mjs بيفهمه.
 */
export function mountReceiptButton({ mount, shop, getOrder, label = 'اطبع إيصال', store, chainKey }) {
  const host = typeof mount === 'string' ? document.querySelector(mount) : mount;
  if (!host) throw new Error('mount element not found');
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'eta-btn primary';
  btn.textContent = label;
  btn.addEventListener('click', async () => {
    btn.disabled = true;
    try {
      const order = await getOrder();
      await showReceipt({ order, shop, mountTo: host, store, chainKey });
    } catch (err) {
      const p = document.createElement('p');
      p.className = 'eta-err';
      p.textContent = err.message;
      host.appendChild(p);
      setTimeout(() => p.remove(), 6000);
    } finally {
      btn.disabled = false;
    }
  });
  host.appendChild(btn);
  return btn;
}
