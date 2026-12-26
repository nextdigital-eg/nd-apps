/* ============================================================
   branches.js — فروع (اختياري، مقفول افتراضيًا)
   ------------------------------------------------------------
   كل سجل بياخد فرع، وكل قايمة/تقرير بيتفلتر بالفرع. لون لكل فرع.
   ============================================================ */
function branchesOn() { return !!(DB.settings && DB.settings.branchesOn); }
function branchesList() {
  if (!Array.isArray(DB.branches)) DB.branches = [];
  return DB.branches;
}
function branchAdd(name, color) {
  var b = { id: uid('br'), name: String(name || '').trim() || 'فرع', color: color || '#0f766e' };
  branchesList().push(b);
  save();
  return b;
}
function branchDel(id) {
  DB.branches = branchesList().filter(function (b) { return b.id !== id; });
  save();
}
function branchById(id) {
  return branchesList().filter(function (b) { return b.id === id; })[0] || null;
}
function branchName(id) { var b = branchById(id); return b ? b.name : ''; }
function branchOf(r) { return (r && r.branch) || ''; }
function branchMatch(r) {
  if (!branchesOn()) return true;
  var want = UI.branch || 'all';
  if (!want || want === 'all') return true;
  return String(branchOf(r)) === String(want);
}
function branchChips() {
  if (!branchesOn()) return '';
  var list = branchesList();
  if (!list.length) return '';
  return '<div class="chips">' +
    '<button class="chip' + ((UI.branch || 'all') === 'all' ? ' on' : '') + '" data-a="branch-pick" data-id="all" type="button">كل الفروع</button>' +
    list.map(function (b) {
      return '<button class="chip' + (UI.branch === b.id ? ' on' : '') + '" data-a="branch-pick" data-id="' + attr(b.id) + '" type="button">' +
        '<span class="br-dot" style="background:' + attr(b.color) + '"></span>' + esc(b.name) + '</button>';
    }).join('') + '</div>';
}
function branchFieldHTML(r) {
  if (!branchesOn()) return '';
  var list = branchesList();
  if (!list.length) return '';
  var cur = branchOf(r);
  return '<div class="field"><label for="f-branch">الفرع</label><select id="f-branch">' +
    '<option value="">بدون فرع</option>' +
    list.map(function (b) { return '<option value="' + attr(b.id) + '"' + (String(cur) === String(b.id) ? ' selected' : '') + '>' + esc(b.name) + '</option>'; }).join('') +
    '</select></div>';
}
function branchesSheet() {
  var list = branchesList();
  return openSheet(sheetHead('الفروع') +
    '<div class="note mb8">اختياري: لو عندك أكتر من فرع، كل سجل بياخد فرع، وكل قايمة وتقرير بيتفلتر بالفرع.</div>' +
    (list.length ? '<div class="card tight">' + list.map(function (b) {
      return '<div class="list-row"><div class="l-main"><div class="l-title"><span class="br-dot" style="background:' + attr(b.color) + '"></span>' + esc(b.name) + '</div></div>' +
        '<button class="btn sm" data-a="branch-del" data-id="' + attr(b.id) + '" type="button">حذف</button></div>';
    }).join('') + '</div>' : '<div class="hintline">مفيش فروع لسه.</div>') +
    '<div class="field mt12"><label for="br-name">اسم الفرع</label><input id="br-name" placeholder="فرع سموحة"></div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="branch-add" type="button">إضافة فرع</button></div>' +
    '<div class="btn-row mt8"><button class="btn block" data-a="branch-toggle" data-v="' + (branchesOn() ? '0' : '1') + '" type="button">' + (branchesOn() ? 'إيقاف الفروع' : 'تشغيل الفروع') + '</button></div>' +
    '<div class="btn-row mt8"><button class="btn block" data-a="close-sheet" type="button">إغلاق</button></div>', 'الفروع');
}
