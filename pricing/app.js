/* بكام أبيع؟ — حساب السعر الصح للبائع اللي بيبيع دفع عند الاستلام
   كل المعادلات هنا، وبتتاختبر لوحدها (module.exports). */
(function (g) {
  'use strict';

  var DEFAULTS = {
    cost: 130,        // تكلفة المنتج
    ship: 60,         // الشحن اللي بتدفعه للشركة على كل أوردر مشحون
    feePct: 1.5,      // نسبة شركة الشحن من مبلغ التحصيل
    returnPct: 15,    // نسبة المرتجع المتوقعة
    adCost: 40,       // مصروف الإعلان لكل أوردر (أو نصيب الأوردر)
    target: 100,      // الربح المطلوب لكل أوردر مشحون
    returnFactor: 2   // شحن المرتجع: 1 أو 2
  };

  function n(v, d) { var x = Number(String(v == null ? '' : v).replace(/[^\d.-]/g, '')); return isFinite(x) ? x : (d || 0); }
  function r2(v) { return Math.round((v + Number.EPSILON) * 100) / 100; }
  function money(v) {
    var neg = v < 0; var x = Math.abs(r2(v));
    var s = x.toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
    var p = s.split('.');
    p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '-' : '') + p.join('.');
  }
  function pct(v) { return money(v) + '%'; }

  function clean(i) {
    var c = {
      cost: Math.max(0, n(i.cost)),
      ship: Math.max(0, n(i.ship)),
      feePct: Math.min(90, Math.max(0, n(i.feePct))),
      returnPct: Math.min(95, Math.max(0, n(i.returnPct))),
      adCost: Math.max(0, n(i.adCost)),
      target: n(i.target),
      returnFactor: n(i.returnFactor) === 1 ? 1 : 2
    };
    return c;
  }

  /* ربح متوقع لكل أوردر مشحون عند سعر معيّن */
  function expectedProfit(price, i) {
    var c = clean(i);
    var r = c.returnPct / 100;
    var delivered = price * (1 - c.feePct / 100) - c.cost - c.ship - c.adCost;
    var returnedLoss = c.ship * c.returnFactor + c.adCost;
    return r2((1 - r) * delivered - r * returnedLoss);
  }

  /* ربح أوردر واحد اتسلّم فعلاً */
  function deliveredProfit(price, i) {
    var c = clean(i);
    return r2(price * (1 - c.feePct / 100) - c.cost - c.ship - c.adCost);
  }

  /* السعر اللي بيحقق الربح المطلوب لكل أوردر مشحون */
  function suggestPrice(i, roundTo) {
    var c = clean(i);
    var r = c.returnPct / 100;
    var fee = 1 - c.feePct / 100;
    if (fee <= 0) return null;
    if (r >= 0.95) return null;
    var returnedLoss = c.ship * c.returnFactor + c.adCost;
    var need = (c.target + r * returnedLoss) / (1 - r);
    var raw = (need + c.cost + c.ship + c.adCost) / fee;
    var step = roundTo || 5;
    return Math.ceil(raw / step) * step;
  }

  /* أقل سعر من غير خسارة (الربح = صفر) */
  function breakEvenPrice(i, roundTo) {
    var c = clean(i); c.target = 0;
    return suggestPrice(c, roundTo);
  }

  /* عندي سعر السوق: الربح المتوقع، وأقصى نسبة مرتجع أقدر أستحملها */
  function reverse(price, i) {
    var c = clean(i);
    var fee = 1 - c.feePct / 100;
    var A = price * fee - c.cost - c.ship - c.adCost;   // ربح الأوردر المسلّم
    var B = c.ship * c.returnFactor + c.adCost;         // خسارة الأوردر المرتجع
    var maxReturn = null;
    if (A + B > 0) maxReturn = r2(Math.max(0, A / (A + B)) * 100);
    return {
      profitPerShipped: expectedProfit(price, i),
      profitPerDelivered: r2(A),
      maxReturnPct: maxReturn
    };
  }

  /* جدول: نفس السعر عند نسب مرتجع مختلفة */
  function returnTable(price, i, rates) {
    return (rates || [5, 10, 15, 20, 25]).map(function (r) {
      var c = clean(i); c.returnPct = r;
      return { rate: r, profit: expectedProfit(price, c) };
    });
  }

  var API = {
    DEFAULTS: DEFAULTS, clean: clean, money: money, pct: pct, r2: r2, n: n,
    expectedProfit: expectedProfit, deliveredProfit: deliveredProfit,
    suggestPrice: suggestPrice, breakEvenPrice: breakEvenPrice,
    reverse: reverse, returnTable: returnTable
  };
  g.PR = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
