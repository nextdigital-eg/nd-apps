/* مدرسة برو — المستخدمين والدخول (كل دور له حساب) */
'use strict';

function hashCode(s) {
  var h = 5381;
  s = String(s || '');
  for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return 'h' + h.toString(36);
}
function isDemo() {
  try {
    if (/[?&]demo=1/.test(location.search)) { localStorage.setItem('school.demo', '1'); return true; }
    if (/[?&]demo=0/.test(location.search)) { localStorage.removeItem('school.demo'); return false; }
    return localStorage.getItem('school.demo') === '1';
  } catch (e) { return false; }
}
function users() { return DB.users || []; }
function userById(id) { return users().filter(function (u) { return u.id === id; })[0] || null; }
function currentUser() { return SESSION.userId ? userById(SESSION.userId) : null; }

function loginAs(u) {
  SESSION.userId = u.id;
  setRole(u.role);
  if (u.role === 'teacher' && u.teacherId) SESSION.teacherId = u.teacherId;
  if (u.role === 'parent' && u.studentId) SESSION.studentId = u.studentId;
  try { localStorage.setItem('school.user', u.id); } catch (e) {}
}
function logout() {
  SESSION.userId = '';
  try { localStorage.removeItem('school.user'); localStorage.removeItem('school.role'); } catch (e) {}
  renderLogin();
}

/* شاشة الدخول */
function renderLogin() {
  document.body.classList.add('locked');
  var v = document.getElementById('view');
  var h = '<div class="login-wrap"><div class="login-card">'
    + '<div class="login-logo">مدرسة برو</div>'
    + '<div class="login-sub">اختار حسابك واكتب الكود</div>'
    + '<div class="field"><label>الحساب</label><div class="chips wrap2" id="lg-users">';
  users().forEach(function (u) {
    h += '<button class="chip' + (LOGIN.userId === u.id ? ' on' : '') + '" data-login-user="' + u.id + '">' + esc(u.name) + '</button>';
  });
  h += '</div>';
  var sel = userById(LOGIN.userId);
  if (sel) h += '<div class="hintline" style="margin-top:2px">' + esc(roleName(sel.role)) + '</div>';
  h += '</div>'
    + '<div class="field"><label>الكود</label><input id="lg-code" inputmode="numeric" maxlength="6" placeholder="••••" style="text-align:center;letter-spacing:8px;font-size:20px"></div>'
    + '<button class="btn primary block" id="lg-go">دخول</button>'
    + '<div class="login-hint" id="lg-err"></div>'
    + '</div></div>';
  v.innerHTML = h;
  document.querySelectorAll('[data-login-user]').forEach(function (b) {
    b.onclick = function () { LOGIN.userId = b.getAttribute('data-login-user'); renderLogin(); };
  });
  var code = document.getElementById('lg-code');
  code.onkeydown = function (e) { if (e.key === 'Enter') document.getElementById('lg-go').click(); };
  document.getElementById('lg-go').onclick = function () {
    var u = userById(LOGIN.userId);
    var err = document.getElementById('lg-err');
    if (!u) { err.textContent = 'اختار الحساب الأول'; return; }
    if (hashCode(normDigits(code.value).trim()) !== u.code) { err.textContent = 'الكود غلط — جرّب تاني'; code.value = ''; return; }
    loginAs(u);
    document.body.classList.remove('locked');
    toast('أهلًا ' + u.name);
    if (!location.hash || location.hash === '#/' ) location.hash = '#/home';
    render();
  };
}
var LOGIN = { userId: '' };

/* إدارة المستخدمين — للمدير بس */
function usersSection() {
  var list = users();
  var h = '<div class="sec"><div class="sec-head"><h2>المستخدمين</h2><span class="hint">' + ar(list.length) + ' حساب</span></div><div class="card tight">';
  list.forEach(function (u) {
    h += '<div class="list-row" style="cursor:default"><span class="av">' + esc(initials(u.name)) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(u.name) + '</span>'
      + '<span class="sub">' + esc(roleName(u.role)) + (u.active === false ? ' · موقوف' : '') + '</span></span>'
      + '<button class="btn sm soft" data-user-code="' + u.id + '">كود جديد</button>'
      + '<button class="btn sm" data-user-toggle="' + u.id + '">' + (u.active === false ? 'تفعيل' : 'إيقاف') + '</button></div>';
  });
  h += '</div>';
  h += '<div class="btn-row" style="margin-top:10px"><button class="btn primary" id="user-add">+ مستخدم جديد</button></div>';
  h += '<div class="note">الدور بييجي من الحساب اللي داخل — مفيش تبديل دور من الشاشة في النسخة العادية. الأكواد متخزنة مشفّرة، والمدير بس يقدر يعمل كود جديد.</div></div>';
  return h;
}

function bindUsers() {
  var add = document.getElementById('user-add');
  if (add) add.onclick = function () {
    var name = prompt('اسم المستخدم؟');
    if (!name) return;
    var roleKey = prompt('الدور؟ (admin / accountant / registrar / teacher / parent)', 'teacher');
    if (!roleKey) return;
    var code = prompt('الكود (٤ أرقام)؟', '1234');
    if (!code) return;
    DB.users = DB.users || [];
    DB.users.push({ id: 'u-' + (DB.users.length + 1), name: name.trim(), role: roleKey.trim(), code: hashCode(normDigits(code).trim()), active: true });
    save(); toast('اتضاف ' + name); render();
  };
  document.querySelectorAll('[data-user-toggle]').forEach(function (b) {
    b.onclick = function () {
      var u = userById(b.getAttribute('data-user-toggle'));
      if (!u) return;
      u.active = u.active === false;
      save(); render();
    };
  });
  document.querySelectorAll('[data-user-code]').forEach(function (b) {
    b.onclick = function () {
      var u = userById(b.getAttribute('data-user-code'));
      if (!u) return;
      var code = prompt('الكود الجديد لـ' + u.name + ' (٤ أرقام)', '1234');
      if (!code) return;
      u.code = hashCode(normDigits(code).trim());
      save(); toast('اتغير كود ' + u.name); render();
    };
  });
}
