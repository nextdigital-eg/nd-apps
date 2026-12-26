/* ============================================================
   rows.js — بنود الفاتورة كسطور (type: 'rows')
   ------------------------------------------------------------
   • محرّر سطور: اسم الصنف + كمية + سعر وحدة، والإجمالي لكل سطر.
   • `sum` بيتكتب أوتوماتيك في حقل الإجمالي (total) وقت الحفظ.
   • `migrateRows()`: نص حر قديم في نفس الحقل يتحول لملاحظة والبنود تبقى [].
   • `applyStock()`: لما الحالة تبقى `stockOn` المخزون بيتزوّد بالبنود.
   ============================================================ */

function rowsField(mod) {
  return (mfields(mod) || []).filter(function (f) { return f.type === 'rows'; })[0] || null;
}
function rowsOf(rec, f) {
  if (!f) return [];
  var v = rec ? rec[f.k] : null;
  return Array.isArray(v) ? v.filter(function (x) { return x && (String(x.name || '').trim() || num(x.price)); }) : [];
}
function rowsSum(rec, f) {
  return Math.round(rowsOf(rec, f).reduce(function (s, x) { return s + num(x.qty != null ? x.qty : 1) * num(x.price); }, 0) * 100) / 100;
}
/* ---------- الترحيل: نص حر قديم → ملاحظة + بنود فاضية ---------- */
function migrateRows(mod, rec) {
  var f = rowsField(mod);
  if (!f || !rec) return false;
  var v = rec[f.k];
  if (v === undefined || v === null) return false;
  if (Array.isArray(v)) return false;
  var txt = String(v).trim();
  if (!txt) { rec[f.k] = []; return true; }
  var noteK = (mfields(mod).filter(function (x) { return x.type === 'note' || /note|ملاحظ/i.test(String(x.k) + ' ' + String(x.label)); })[0] || {}).k;
  if (noteK) rec[noteK] = (String(rec[noteK] || '').trim() ? String(rec[noteK]).trim() + ' · ' : '') + txt;
  else rec.rowsNote = txt;
  rec[f.k] = [];
  return true;
}
/* ---------- التطبيق على المخزون ---------- */
function rowsStockOn(mod) { return String(mod && mod.stockOn || ''); }
function applyStock(mod, rec, prev) {
  var sm = (typeof stockMod === 'function') ? stockMod() : null;
  var f = rowsField(mod);
  if (!sm || !f || !rec) return 0;
  var on = rowsStockOn(mod);
  if (!on) return 0;
  var nowOn = String(rec[mod.statusField || 'status'] || '') === on;
  var wasOn = prev ? String(prev[mod.statusField || 'status'] || '') === on : false;
  if (!nowOn || wasOn) return 0;
  var qk = st().qty || 'qty', n = 0;
  rowsOf(rec, f).forEach(function (ln) {
    var qty = num(ln.qty != null ? ln.qty : 1);
    if (!qty) return;
    var item = null;
    if (ln.ref) item = mrec(sm.k, ln.ref);
    if (!item || !item.id) {
      var nm = String(ln.name || '').trim();
      if (!nm) return;
      mrecs(sm.k).forEach(function (x) { if (!item && String(x[sm.title] || '').trim() === nm) item = x; });
    }
    if (!item) {
      item = { id: uid('it') };
      item[sm.title] = String(ln.name || '').trim();
      item[qk] = 0;
      if (st().price) item[st().price] = num(ln.price);
      if (st().cost) item[st().cost] = num(ln.price);
      mrecs(sm.k).push(item);
    }
    item[qk] = Math.round((num(item[qk]) + qty) * 100) / 100;
    n++;
  });
  if (n && typeof logAct === 'function') logAct('مخزون من ' + (mod.label || 'فاتورة'), arNum(n) + ' صنف');
  return n;
}
/* ---------- الإجمالي الأوتوماتيك ---------- */
function rowsApplyTotal(mod, data) {
  var f = rowsField(mod);
  if (!f) return;
  var total = rowsSum(data, f);
  var tF = (mfields(mod).filter(function (x) { return x.money && /^(total|sum|الإجمالي|الاجمالي|اجمالي)$/i.test(String(x.k) + '|' + String(x.label || '').replace(/\s*\([^)]*\)\s*/g, '')); })[0])
    || (mfields(mod).filter(function (x) { return x.money; })[0]);
  if (tF) data[tF.k] = total;
}
