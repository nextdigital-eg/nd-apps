/**
 * eta-receipt.mjs — ETA e-Receipt (Receipt v1.2) for offline POS web apps.
 * Plain ES module, no dependencies. Runs in the browser and in Node 18+.
 *
 * Sources (published by the Egyptian Tax Authority):
 *  - Receipt v1.2 structure: https://sdk.invoicing.eta.gov.eg/documents/receipt-v1-2/
 *  - UUID / QR / late-submission rules: https://sdk.invoicing.eta.gov.eg/receiptissuancefaq/
 *
 * Scope: builds a schema-conformant receipt document, keeps the previousUUID chain
 * for an offline POS, validates the core fields locally and produces the QR content.
 * It does not submit to ETA (submission needs the taxpayer's own RIN, device
 * registration and API credentials).
 */

export const VAT_RATE = 14;          // Egypt standard VAT, percent
export const RECEIPT_TYPE = 's';     // s = sale receipt, r = return receipt
export const TYPE_VERSION = '1.2';
export const CURRENCY = 'EGP';
export const NATIONAL_ID_THRESHOLD = 150000; // buyer type P needs id/name at/above this (v1.2)

/**
 * Code tables published by ETA (https://sdk.invoicing.eta.gov.eg/codes/).
 * Only the values a shop receipt actually uses are bundled here.
 */
export const PAYMENT_METHODS = {
  C: 'نقدي', V: 'فيزا', CC: 'نقدي مع متعاقد', VC: 'فيزا مع متعاقد',
  VO: 'قسائم', PR: 'عرض ترويجي', GC: 'بطاقة هدايا', P: 'نقاط', O: 'أخرى',
};

export const UNIT_TYPES = {
  EA: 'عدد', KGM: 'كيلوجرام', GRM: 'جرام', LTR: 'لتر', MLT: 'مليلتر',
  MTR: 'متر', CMT: 'سنتيمتر', MTQ: 'متر مكعب', MTK: 'متر مربع',
  HUR: 'ساعة', DAY: 'يوم', ANN: 'سنة', IE: 'عدد أفراد',
  BOX: 'صندوق', CT: 'كرتونة', BO: 'زجاجة', BG: 'كيس', PR: 'زوج',
};

/** VAT subtypes (T1). V009 = general item sales, the normal case for a shop sale. */
export const VAT_SUBTYPES = {
  V001: 'تصدير للخارج', V002: 'تصدير مناطق حرة', V003: 'معفاة',
  V004: 'غير خاضعة للضريبة', V005: 'إعفاءات دبلوماسية', V006: 'إعفاءات دفاع وأمن قومي',
  V007: 'إعفاءات اتفاقيات', V008: 'إعفاءات خاصة', V009: 'سلع وخدمات عامة', V010: 'نسب أخرى',
};

export const DEFAULT_VAT_SUBTYPE = 'V009';

const isNum = (v) => typeof v === 'number' && Number.isFinite(v);

export function money(n) {
  if (!isNum(n)) throw new TypeError('money() needs a finite number, got ' + n);
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function qty(n) {
  if (!isNum(n) || n <= 0) throw new TypeError('quantity must be > 0, got ' + n);
  return Math.round((n + Number.EPSILON) * 100000) / 100000;
}

/** Stable number text for hashing: no exponents, no trailing zeros. */
function numText(n) {
  if (Number.isInteger(n)) return String(n);
  return String(Number(n.toFixed(5)));
}

/** Deterministic one-line serialization used for the receipt UUID. */
export function canonicalize(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return '[' + value.map(canonicalize).join(',') + ']';
  if (typeof value === 'number') return numText(value);
  if (typeof value === 'object') {
    return '{' + Object.keys(value).sort()
      .filter((k) => value[k] !== undefined)
      .map((k) => JSON.stringify(k) + ':' + canonicalize(value[k]))
      .join(',') + '}';
  }
  return JSON.stringify(value);
}

/** UTC timestamp in ETA format: YYYY-MM-DDTHH:mm:ssZ */
export function utcStamp(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(d.getTime())) throw new TypeError('invalid date');
  return d.toISOString().replace(/\.\d{3}Z$/, 'Z');
}

/** SHA-256 hex of a string, in the browser and in Node. */
export async function sha256Hex(text) {
  const bytes = new TextEncoder().encode(text);
  const buf = await globalThis.crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * UUID per ETA procedure: empty uuid in the object, serialize and flatten,
 * SHA-256, 64 hex characters.
 */
export async function computeUuid(receipt) {
  const clone = JSON.parse(JSON.stringify(receipt));
  clone.header.uuid = '';
  return sha256Hex(canonicalize(clone));
}

/**
 * Build a receipt from a shop order.
 * @param {object} order  {receiptNumber, dateTimeIssued?, paymentMethod?, buyer?, items:[{internalCode,description,itemCode?,itemType?,unitType?,quantity,unitPrice,discount?}]}
 * @param {object} seller {rin, companyTradeName, branchCode, branchAddress{country,governate,regionCity,street,buildingNumber}, deviceSerialNumber, activityCode, syndicateLicenseNumber?}
 * @param {object} opts   {previousUUID?, currency?, vatRate?}
 */
export function buildReceipt(order, seller, opts = {}) {
  const vatRate = opts.vatRate ?? VAT_RATE;
  const previousUUID = opts.previousUUID ?? '';
  if (!order || !Array.isArray(order.items) || order.items.length === 0) {
    throw new Error('receipt needs at least one item');
  }
  if (!order.receiptNumber) throw new Error('receiptNumber is required');

  let totalSales = 0, totalDiscount = 0, netAmount = 0, vatTotal = 0;
  const itemData = order.items.map((it, i) => {
    const quantity = qty(it.quantity);
    const unitPrice = money(it.unitPrice);
    const totalSale = money(quantity * unitPrice);
    const discount = money(it.discount ?? 0);
    const netSale = money(totalSale - discount);
    if (netSale < 0) throw new Error(`item ${i + 1}: discount is larger than the line total`);
    const lineRate = it.exempt ? 0 : (it.vatRate ?? vatRate);
    const vat = money((netSale * lineRate) / 100);
    totalSales += totalSale;
    totalDiscount += discount;
    netAmount += netSale;
    vatTotal += vat;
    const line = {
      internalCode: it.internalCode ?? String(i + 1),
      description: it.description ?? '',
      itemType: it.itemType ?? 'EGS',
      itemCode: it.itemCode ?? it.internalCode ?? String(i + 1),
      unitType: it.unitType ?? 'EA',
      quantity,
      unitPrice,
      netSale,
      totalSale,
      total: money(netSale + vat),
    };
    if (lineRate > 0) {
      line.taxableItems = [{
        taxType: 'T1',
        amount: vat,
        subType: it.subType ?? opts.vatSubType ?? DEFAULT_VAT_SUBTYPE,
        rate: lineRate,
      }];
    }
    return line;
  });

  const receipt = {
    header: {
      dateTimeIssued: utcStamp(order.dateTimeIssued ?? new Date()),
      receiptNumber: String(order.receiptNumber),
      uuid: '',
      previousUUID,
      currency: opts.currency ?? CURRENCY,
    },
    documentType: { receiptType: RECEIPT_TYPE, typeVersion: TYPE_VERSION },
    seller: {
      rin: String(seller.rin),
      companyTradeName: seller.companyTradeName,
      branchCode: String(seller.branchCode),
      branchAddress: { ...seller.branchAddress },
      deviceSerialNumber: String(seller.deviceSerialNumber),
      activityCode: String(seller.activityCode),
    },
    buyer: order.buyer ?? { type: 'P' },
    itemData,
    totalSales: money(totalSales),
    netAmount: money(netAmount),
    totalAmount: money(netAmount + vatTotal),
    paymentMethod: order.paymentMethod ?? 'C',
  };
  if (seller.syndicateLicenseNumber) receipt.seller.syndicateLicenseNumber = String(seller.syndicateLicenseNumber);
  if (totalDiscount > 0) receipt.totalCommercialDiscount = money(totalDiscount);
  if (vatTotal > 0) receipt.taxTotals = [{ taxType: 'T1', amount: money(vatTotal) }];
  return receipt;
}

/** Adds the computed UUID to a receipt (mutates a copy) and returns it. */
export async function sign(receipt) {
  const out = JSON.parse(JSON.stringify(receipt));
  out.header.uuid = await computeUuid(out);
  return out;
}

/** Local core-field checks, mirroring the ETA core validator list where possible. */
export function validate(receipt, now = new Date()) {
  const errors = [];
  const h = receipt?.header, s = receipt?.seller, d = receipt?.documentType;
  if (!h) return ['header is missing'];
  if (!d) errors.push('documentType is missing');
  else {
    if (d.receiptType !== 's' && d.receiptType !== 'r') errors.push('receiptType must be s or r');
    if (String(d.typeVersion) !== TYPE_VERSION) errors.push('typeVersion must be 1.2');
  }
  if (!h.receiptNumber) errors.push('receiptNumber is required');
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(h.dateTimeIssued ?? '')) errors.push('dateTimeIssued must be UTC YYYY-MM-DDTHH:mm:ssZ');
  else if (new Date(h.dateTimeIssued) > now) errors.push('dateTimeIssued cannot be in the future');
  if (!/^[0-9a-f]{64}$/.test(h.uuid ?? '')) errors.push('uuid must be 64 lowercase hex characters');
  if (h.previousUUID !== '' && !/^[0-9a-f]{64}$/.test(h.previousUUID ?? '')) errors.push('previousUUID must be 64 hex characters or empty');
  if (h.referenceOldUUID && h.referenceOldUUID === h.uuid) errors.push('referenceOldUUID cannot equal uuid');
  if (h.currency !== CURRENCY && !h.exchangeRate) errors.push('exchangeRate is required when currency is not EGP');
  if (h.currency === CURRENCY && h.exchangeRate) errors.push('exchangeRate must not be sent for EGP');
  if (!s) errors.push('seller is missing');
  else {
    for (const f of ['rin', 'companyTradeName', 'branchCode', 'deviceSerialNumber', 'activityCode']) {
      if (!s[f]) errors.push('seller.' + f + ' is required');
    }
    const a = s.branchAddress ?? {};
    for (const f of ['country', 'governate', 'regionCity', 'street', 'buildingNumber']) {
      if (!a[f]) errors.push('seller.branchAddress.' + f + ' is required');
    }
    if (a.country && a.country !== 'EG') errors.push('branchAddress.country must be EG');
  }
  const b = receipt.buyer;
  if (!b?.type) errors.push('buyer.type is required');
  else if (!['B', 'P', 'F'].includes(b.type)) errors.push('buyer.type must be B, P or F');
  if (b && b.type !== 'P' && (!b.id || !b.name)) errors.push('buyer id and name are required when type is not P');
  if (b && b.type === 'P' && (receipt.totalAmount ?? 0) >= NATIONAL_ID_THRESHOLD && (!b.id || !b.name)) {
    errors.push('buyer id and name are required for type P at or above ' + NATIONAL_ID_THRESHOLD + ' EGP');
  }
  if (!Array.isArray(receipt.itemData) || receipt.itemData.length === 0) errors.push('itemData is required');
  else receipt.itemData.forEach((it, i) => {
    for (const f of ['internalCode', 'description', 'itemType', 'itemCode', 'unitType']) if (!it[f]) errors.push(`item ${i + 1}: ${f} is required`);
    for (const f of ['quantity', 'unitPrice', 'netSale', 'totalSale', 'total']) if (!isNum(it[f])) errors.push(`item ${i + 1}: ${f} must be a number`);
    if (!['GS1', 'EGS'].includes(it.itemType)) errors.push(`item ${i + 1}: itemType must be GS1 or EGS`);
    if (it.unitType && !UNIT_TYPES[it.unitType]) errors.push(`item ${i + 1}: unitType ${it.unitType} is not in the ETA unit table`);
    const seen = new Set();
    for (const t of it.taxableItems ?? []) {
      if (seen.has(t.taxType)) errors.push(`item ${i + 1}: taxType ${t.taxType} is repeated`);
      seen.add(t.taxType);
      if (!t.subType) errors.push(`item ${i + 1}: tax subType is required`);
      else if (t.taxType === 'T1' && !VAT_SUBTYPES[t.subType]) errors.push(`item ${i + 1}: tax subType ${t.subType} is not in the ETA table`);
      else if (t.taxType === 'T1' && (t.subType === 'V001' || t.subType === 'V002')) errors.push(`item ${i + 1}: subType ${t.subType} is an export subtype, not for a local sale`);
    }
  });
  for (const f of ['totalSales', 'netAmount', 'totalAmount']) if (!isNum(receipt[f])) errors.push(f + ' must be a number');
  if (!receipt.paymentMethod) errors.push('paymentMethod is required');
  else if (!PAYMENT_METHODS[receipt.paymentMethod]) errors.push(`paymentMethod ${receipt.paymentMethod} is not in the ETA payment table`);
  const sumNet = (receipt.itemData ?? []).reduce((a, it) => a + (it.netSale ?? 0), 0);
  if (Math.abs(money(sumNet) - (receipt.netAmount ?? 0)) > 0.01) errors.push('netAmount does not match the item lines');
  return errors;
}

/** QR content per the ETA template: URL#Total:{total},IssuerRIN:{rin} */
export function qrContent(receipt, portalUrl = 'https://invoicing.eta.gov.eg') {
  const stamp = String(receipt.header.dateTimeIssued).replace(/:\d{2}Z$/, 'Z');
  const total = Number(receipt.totalAmount).toFixed(3);
  return `${portalUrl}/receipts/search/${receipt.header.uuid}/share/${stamp}#Total:${total},IssuerRIN:${receipt.seller.rin}`;
}

/**
 * Offline chain store. Pass anything with getItem/setItem (localStorage) or a Map-like
 * object with get/set. Keeps the last UUID issued by this device.
 */
export class ReceiptChain {
  constructor(store, key = 'eta.lastUuid') {
    this.store = store;
    this.key = key;
  }
  _read() {
    if (typeof this.store.getItem === 'function') return this.store.getItem(this.key) || '';
    return this.store.get?.(this.key) || '';
  }
  _write(v) {
    if (typeof this.store.setItem === 'function') this.store.setItem(this.key, v);
    else this.store.set?.(this.key, v);
  }
  get previousUUID() { return this._read(); }
  /** Builds + signs a receipt that links to the previous one, then advances the chain. */
  async issue(order, seller, opts = {}) {
    const receipt = buildReceipt(order, seller, { ...opts, previousUUID: this._read() });
    const signed = await sign(receipt);
    const errors = validate(signed);
    if (errors.length) {
      const e = new Error('receipt failed local validation');
      e.errors = errors;
      throw e;
    }
    this._write(signed.header.uuid);
    return signed;
  }
  /** Corrects a rejected receipt: new uuid, same previousUUID, old uuid in referenceOldUUID. */
  async correct(rejected, order, seller, opts = {}) {
    const fixed = buildReceipt(order, seller, { ...opts, previousUUID: rejected.header.previousUUID });
    fixed.header.referenceOldUUID = rejected.header.uuid;
    return sign(fixed);
  }
}

/** Submission body for the ETA receipts API. */
export function submission(receipts) {
  return { documents: receipts.map((r) => JSON.parse(JSON.stringify(r))) };
}
