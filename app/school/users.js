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

/* شاشة الدخول: تليفون أو اسم مستخدم + كود. قايمة الأسماء في وضع العرض بس */
function findByHandle(v) {
  var s = String(v || '').trim().toLowerCase();
  if (!s) return null;
  var d = normDigits(s).replace(/\D/g, '');
  var hit = users().filter(function (u) {
    if (u.active === false) return false;
    if (u.username && String(u.username).toLowerCase() === s) return true;
    if (u.phone && d.length >= 8 && normDigits(u.phone).replace(/\D/g, '') === d) return true;
    return false;
  })[0];
  return hit || null;
}

function renderLogin() {
  document.body.classList.add('locked');
  var v = document.getElementById('view');
  var demo = isDemo();
  var h = '<div class="login-wrap"><div class="login-card">'
    + '<div class="login-logo">مدرسة برو</div>'
    + '<div class="login-sub">' + esc(DB.school.name) + '</div>'
    + '<div class="field"><label>تليفونك أو اسم المستخدم</label>'
    + '<input id="lg-user" autocomplete="username" placeholder="' + (demo ? '01000000001' : '') + '" style="text-align:center"></div>'
    + '<div class="field"><label>الكود</label><input id="lg-code" inputmode="numeric" maxlength="6" autocomplete="current-password" placeholder="••••" style="text-align:center;letter-spacing:8px;font-size:20px"></div>'
    + '<button class="btn primary block" id="lg-go">دخول</button>'
    + '<div class="login-hint" id="lg-err"></div>';
  if (demo) {
    h += '<div class="hintline" style="margin-top:14px">وضع العرض — اختار حساب يدخلك:</div><div class="chips wrap2" id="lg-users">';
    users().forEach(function (u) {
      h += '<button class="chip" data-login-user="' + u.id + '">' + esc(u.name) + '</button>';
    });
    h += '</div>';
  }
  h += '<div class="login-hint" style="margin-top:12px">الكود من مدير المدرسة — مش بتاعك؟ كلّمه.</div>';
  h += '</div></div>';
  v.innerHTML = h;
  var inp = document.getElementById('lg-user'), code = document.getElementById('lg-code');
  if (demo) {
    document.querySelectorAll('[data-login-user]').forEach(function (b) {
      b.onclick = function () {
        var u = userById(b.getAttribute('data-login-user'));
        if (!u) return;
        inp.value = phoneIn(u.phone || u.username || '');
        document.querySelectorAll('[data-login-user]').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        code.focus();
      };
    });
  }
  function go() {
    var err = document.getElementById('lg-err');
    var u = findByHandle(inp.value);
    if (!u || hashCode(normDigits(code.value).trim()) !== u.code) {
      err.textContent = 'التليفون أو الكود غلط — جرّب تاني';
      code.value = '';
      return;
    }
    loginAs(u);
    document.body.classList.remove('locked');
    toast('أهلًا ' + u.name);
    if (!location.hash || location.hash === '#/') location.hash = '#/home';
    render();
  }
  document.getElementById('lg-go').onclick = go;
  [inp, code].forEach(function (el) { el.onkeydown = function (e) { if (e.key === 'Enter') go(); }; });
}
var LOGIN = { userId: '' };

/* إدارة المستخدمين — للمدير بس */
function usersSection() {
  var list = users();
  var h = '<div class="sec"><div class="sec-head"><h2>المستخدمين</h2><span class="hint">' + qtyAr(list.length, 'حساب') + '</span></div><div class="card tight">';
  list.forEach(function (u) {
    h += '<div class="list-row" style="cursor:default"><span class="av">' + esc(initials(u.name)) + '</span>'
      + '<span class="grow"><span class="nm">' + esc(u.name) + '</span>'
      + '<span class="sub">' + esc(roleName(u.role)) + (u.active === false ? ' · موقوف' : '') + '</span>'
      + (u.phone ? '<span class="sub" style="direction:ltr;text-align:right;font-size:11.5px">' + phone(u.phone) + '</span>' : '')
      + '</span>'
      + '<button class="btn sm soft" data-user-code="' + u.id + '">كود جديد</button>'
      + '<button class="btn sm" data-user-toggle="' + u.id + '">' + (u.active === false ? 'تفعيل' : 'إيقاف') + '</button></div>';
  });
  h += '</div>';
  h += '<div class="btn-row" style="margin-top:10px"><button class="btn primary" id="user-add">+ مستخدم جديد</button></div>';
  h += '<div class="note">كل حساب بيدخل بتليفونه (أو اسم المستخدم) + الكود. الدور بييجي من الحساب اللي داخل — مفيش تبديل دور من الشاشة في النسخة العادية. الأكواد متخزنة مشفّرة، والمدير بس يقدر يعمل كود جديد.</div></div>';
  return h;
}

function bindUsers() {
  var add = document.getElementById('user-add');
  if (add) add.onclick = function () {
    var name = prompt('اسم المستخدم؟');
    if (!name) return;
    var roleKey = prompt('الدور؟ (admin / accountant / registrar / teacher / parent)', 'teacher');
    if (!roleKey) return;
    var ph = prompt('تليفون المستخدم (للدخول)؟', '010');
    if (!ph) return;
    var code = prompt('الكود (٤ أرقام)؟', '1234');
    if (!code) return;
    DB.users = DB.users || [];
    DB.users.push({ id: 'u-' + (DB.users.length + 1), name: name.trim(), role: roleKey.trim(), phone: normDigits(ph).replace(/\D/g, ''), code: hashCode(normDigits(code).trim()), active: true });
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
