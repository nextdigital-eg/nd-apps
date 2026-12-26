/* ============================================================
   users.js — مستخدمين وأدوار + سجل عمليات (اختياري، مقفول افتراضيًا)
   ------------------------------------------------------------
   لما يتفتح: التطبيق بيسأل مين اللي بيفتح، وكل واحد بـPIN.
   وسجل عمليات بيسجل مين عمل إيه وامتى — كله على الجهاز.
   ============================================================ */
function usersOn() { return !!(DB.settings && DB.settings.usersOn); }
function usersList() {
  if (!Array.isArray(DB.users) || !DB.users.length) {
    DB.users = [{ id: 'u-owner', name: (DB.settings || {}).ownerName || 'المالك', role: 'owner', pin: null }];
  }
  return DB.users;
}
function currentUser() {
  var id = (DB.meta || {}).activeUser || '';
  if (!id) return null;
  return usersList().filter(function (u) { return u.id === id; })[0] || null;
}
function userName() { var u = currentUser(); return u ? u.name : '—'; }
function userSetActive(id) { DB.meta = DB.meta || {}; DB.meta.activeUser = id; save({ quiet: true }); }
function userAdd(name, role, pin) {
  var r = ROLE_DEFS[role] ? role : 'cashier';
  var u = { id: uid('us'), name: String(name || '').trim() || 'موظف', role: r, pin: null };
  usersList().push(u);
  if (pin) userSetPin(u.id, pin, function () { });
  save();
  return u;
}
function userSetPin(id, pin, cb) {
  var u = usersList().filter(function (x) { return x.id === id; })[0];
  if (!u) return;
  var salt = randCode(8);
  hashText(String(pin) + '|' + salt).then(function (h) { u.pin = { salt: salt, hash: h }; save({ quiet: true }); if (cb) cb(); });
}
function userCheckPin(id, pin, cb) {
  var u = usersList().filter(function (x) { return x.id === id; })[0];
  if (!u) return cb(false);
  if (!u.pin) return cb(true);
  hashText(String(pin) + '|' + u.pin.salt).then(function (h) { cb(h === u.pin.hash); });
}
function userRemove(id) {
  DB.users = usersList().filter(function (u) { return u.id !== id; });
  if ((DB.meta || {}).activeUser === id) DB.meta.activeUser = '';
  save();
}


/* ---------- الأدوار والصلاحيات ----------
   مالك: كل حاجة. كاشير: بيع وتحصيل من غير تكلفة ولا تقارير مالية.
   فني: شغله وبس، مفيش فلوس. استقبال: مواعيد وحضور وتسجيل عملاء. */
var ROLE_DEFS = {
  owner: { label: 'مالك', allow: ['*'] },
  cashier: { label: 'كاشير', allow: ['sell', 'pay', 'att', 'list', 'search', 'print', 'shift', 'reports'] },
  tech: { label: 'فني', allow: ['list', 'att', 'search', 'status'] },
  reception: { label: 'استقبال', allow: ['list', 'att', 'search', 'appt', 'customer', 'shift'] }
};
function roleOf(u) {
  var r = (u && u.role) || 'owner';
  return ROLE_DEFS[r] ? r : 'owner';
}
function roleLabel(r) { return (ROLE_DEFS[r] || ROLE_DEFS.owner).label; }
function currentRole() {
  var u = currentUser();
  return u ? roleOf(u) : 'owner';
}
/* الصلاحية بتتشاف من الدور — والدور بيتحكم في الزراير والشاشات */
function can(perm) {
  if (!usersOn()) return true;           /* المستخدمين متوقفين = مفيش قيود */
  var r = currentRole();
  if (r === 'owner') return true;
  var def = ROLE_DEFS[r] || ROLE_DEFS.owner;
  if (def.allow.indexOf('*') >= 0) return true;
  return def.allow.indexOf(perm) >= 0;
}
function canSeeMoney() { return can('pay') || can('sell'); }

/* ---------- سجل العمليات ---------- */
function logAll() { if (!Array.isArray(DB.log)) DB.log = []; return DB.log; }
function logAct(act, ref) {
  if (!usersOn()) return;
  var a = logAll();
  a.push({ at: new Date().toISOString(), u: userName(), act: String(act || ''), ref: String(ref || '').slice(0, 80) });
  if (a.length > 500) DB.log = a.slice(-500);
  save({ quiet: true });
}

/* ---------- شاشات ---------- */
function userPickSheet() {
  var us = usersList();
  return openSheet(sheetHead('مين اللي بيفتح؟') +
    '<div class="note mb8">التطبيق عليه أكتر من مستخدم — اختار اسمك واكتب الرقم السري.</div>' +
    us.map(function (u) {
      return '<button class="btn block mb8" data-a="user-pick" data-id="' + attr(u.id) + '" type="button">' + esc(u.name) + (u.role === 'owner' ? ' (مالك)' : '') + '</button>';
    }).join(''), 'مين اللي بيفتح؟');
}
function userPinSheet(id) {
  var u = usersList().filter(function (x) { return x.id === id; })[0] || { name: '' };
  return openSheet(sheetHead(u.name) +
    '<div class="field"><label for="u-pin">الرقم السري</label><input id="u-pin" type="password" inputmode="numeric" autocomplete="off"></div>' +
    '<div id="u-msg" class="hintline" role="alert" aria-live="polite"></div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="user-enter" data-id="' + attr(id) + '" type="button">دخول</button></div>', u.name);
}
function usersSheet() {
  var us = usersList();
  return openSheet(sheetHead('المستخدمين والصلاحيات') +
    '<div class="note mb8">اختياري: لو شغّال، كل واحد بيدخل باسمه ورقمه السري، وكل عملية بتتسجل باسمه.</div>' +
    '<div class="card tight">' + us.map(function (u) {
      return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(u.name) + '</div>' +
        '<div class="l-sub">' + roleLabel(roleOf(u)) + (u.pin ? ' · عليه رقم سري' : ' · بدون رقم') + '</div></div>' +
        (u.role === 'owner' ? '' : '<button class="btn sm" data-a="user-del" data-id="' + attr(u.id) + '" type="button">حذف</button>') + '</div>';
    }).join('') + '</div>' +
    '<div class="field mt12"><label for="u-name">اسم المستخدم الجديد</label><input id="u-name" placeholder="اسم الموظف"></div>' +
    '<div class="field"><label for="u-role">الدور</label><select id="u-role">' +
    ['cashier', 'reception', 'tech', 'owner'].map(function (k) { return '<option value="' + k + '">' + ROLE_DEFS[k].label + '</option>'; }).join('') + '</select></div>' +
    '<div class="field"><label for="u-npin">الرقم السري</label><input id="u-npin" type="password" inputmode="numeric" autocomplete="off"></div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="user-add" type="button">إضافة مستخدم</button></div>' +
    '<div class="btn-row mt8"><button class="btn block" data-a="users-toggle" data-v="' + (usersOn() ? '0' : '1') + '" type="button">' + (usersOn() ? 'إيقاف المستخدمين' : 'تشغيل المستخدمين') + '</button></div>' +
    '<div class="btn-row mt8"><button class="btn block" data-a="log-open" type="button">سجل العمليات</button></div>' +
    '<div class="btn-row mt8"><button class="btn block" data-a="close-sheet" type="button">إغلاق</button></div>', 'المستخدمين');
}
function logSheet() {
  var a = logAll().slice(-100).reverse();
  return openSheet(sheetHead('سجل العمليات') +
    (a.length
      ? '<div class="card tight">' + a.map(function (x) {
          var d = new Date(x.at);
          return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(x.act) + '</div>' +
            '<div class="l-sub">' + esc(x.u) + ' · ' + esc(fmtNum(d.getDate()) + '/' + fmtNum(d.getMonth() + 1) + ' ' + fmtTime(pad(d.getHours()) + ':' + pad(d.getMinutes()))) + (x.ref ? ' · ' + esc(x.ref) : '') + '</div></div></div>';
        }).join('') + '</div>'
      : '<div class="hintline center">مفيش عمليات مسجلة لسه.</div>') +
    '<div class="btn-row mt12"><button class="btn block" data-a="close-sheet" type="button">إغلاق</button></div>', 'سجل العمليات');
}
