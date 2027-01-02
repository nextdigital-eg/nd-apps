/* مدرسة برو — الموديول ٨: الصلاحيات والأدوار */
'use strict';

var PERM_ACTIONS = [
  { id: 'money.collect', name: 'تحصيل دفعة', desc: 'تسجيل دفعة من ولي الأمر' },
  { id: 'money.expense', name: 'تسجيل مصروف', desc: 'إضافة مصروف على الخزينة' },
  { id: 'money.close', name: 'تقفيل الخزينة', desc: 'تقفيل الشهر وفتحه تاني' },
  { id: 'hr.attend', name: 'تحضير الموظفين', desc: 'تسجيل حاضر/غايب' },
  { id: 'att.mark', name: 'تحضير الطلبة', desc: 'تسجيل حاضر/غايب/إذن للطلبة وإشعار أولياء الأمور' },
  { id: 'hr.payroll', name: 'المرتبات', desc: 'شوف المرتبات والخصومات' },
  { id: 'fac.issue', name: 'صرف المخزن', desc: 'صرف وإضافة أصناف' },
  { id: 'control.marks', name: 'رصد الدرجات', desc: 'إدخال درجات الامتحانات وأعمال السنة' },
  { id: 'control.certs', name: 'طباعة الشهادات', desc: 'إصدار شهادات الفصل' },
  { id: 'settings.edit', name: 'تعديل الإعدادات', desc: 'بيانات المدرسة والنسخ الاحتياطي' }
];

var PERM_TAB_LIST = [
  { id: 'home', name: 'الرئيسية' },
  { id: 'students', name: 'الطلبة' },
  { id: 'att', name: 'الحضور' },
  { id: 'control', name: 'الكنترول' },
  { id: 'results', name: 'النتيجة' },
  { id: 'money', name: 'الحسابات' },
  { id: 'academy', name: 'الأكاديمية' },
  { id: 'videos', name: 'الفيديوهات' },
  { id: 'hr', name: 'الموظفين' },
  { id: 'bus', name: 'الحافلات' },
  { id: 'fac', name: 'المكتبة والمخازن' },
  { id: 'settings', name: 'الإعدادات' }
];

function defaultPerms() {
  var all = ['home', 'students', 'att', 'control', 'results', 'money', 'academy', 'videos', 'hr', 'bus', 'fac', 'settings'];
  function mk(tabs, acts) {
    var o = { tabs: tabs };
    PERM_ACTIONS.forEach(function (a) { o[a.id] = acts.indexOf(a.id) >= 0; });
    return o;
  }
  var allActs = PERM_ACTIONS.map(function (a) { return a.id; });
  return {
    admin: mk(all, allActs),
    accountant: mk(['home', 'money', 'hr', 'settings'], ['money.collect', 'money.expense', 'money.close', 'hr.payroll']),
    registrar: mk(['home', 'students', 'att', 'control', 'bus', 'fac'], ['fac.issue', 'att.mark']),
    teacher: mk(['home', 'students', 'att', 'control', 'results', 'academy', 'videos', 'hr'], ['hr.attend', 'att.mark', 'control.marks', 'control.certs']),
    parent: mk(['home', 'att', 'bus', 'results', 'money'], [])
  };
}

function permsOf(r) {
  DB.perms = DB.perms || defaultPerms();
  if (!DB.perms[r]) DB.perms[r] = defaultPerms()[r] || { tabs: ['home'] };
  /* المدرس بيشوف شاشة الموظفين عشان حضوره وكشف مرتبه بس */
  if (r === 'teacher' && DB.perms[r].tabs.indexOf('hr') < 0) DB.perms[r].tabs.push('hr');
  /* ولي الأمر بيشوف حضور ابنه — التاب دي مش بتتقفل */
  if (r === 'parent' && DB.perms[r].tabs.indexOf('att') < 0) DB.perms[r].tabs.push('att');
  if (r === 'parent' && DB.perms[r].tabs.indexOf('bus') < 0) DB.perms[r].tabs.push('bus');
  /* الإعدادات فيها تبديل الدور، فبتفضل مفتوحة للكل — التعديل جواها بصلاحية */
  if (DB.perms[r].tabs.indexOf('settings') < 0) DB.perms[r].tabs.push('settings');
  return DB.perms[r];
}
function can(ability) { return !!permsOf(role())[ability]; }
function canSee(tab) { return permsOf(role()).tabs.indexOf(tab) >= 0; }
function roleName(r) {
  var x = (DB.roles || []).filter(function (y) { return y.id === r; })[0];
  return x ? x.name : r;
}

/* شاشة الصلاحيات جوه الإعدادات */
function permsSection() {
  var editing = PERMS.role || 'admin';
  var p = permsOf(editing);
  var h = '<div class="sec"><div class="sec-head"><h2>الصلاحيات</h2><span class="hint">اضغط الدور وحدد اللي يشوفه</span></div>'
    + '<div class="chips wrap2" style="margin-bottom:10px">';
  (DB.roles || []).forEach(function (r) {
    h += '<button class="chip' + (editing === r.id ? ' on' : '') + '" data-perm-role="' + r.id + '">' + esc(r.name) + '</button>';
  });
  h += '</div>';

  h += '<div class="card" style="margin-bottom:10px"><div class="sec-head" style="margin:0 0 6px"><h2 style="font-size:14px">الشاشات</h2></div>'
    + '<div class="perm-grid">';
  PERM_TAB_LIST.forEach(function (t) {
    var on = p.tabs.indexOf(t.id) >= 0;
    h += '<button class="perm' + (on ? ' on' : '') + '" data-perm-tab="' + t.id + '">'
      + '<span class="pm-dot"></span>' + esc(t.name) + '</button>';
  });
  h += '</div></div>';

  h += '<div class="card"><div class="sec-head" style="margin:0 0 6px"><h2 style="font-size:14px">الأفعال</h2></div>';
  PERM_ACTIONS.forEach(function (a) {
    var on = !!p[a.id];
    h += '<div class="list-row" style="cursor:default"><span class="grow"><span class="nm">' + esc(a.name) + '</span>'
      + '<span class="sub">' + esc(a.desc) + '</span></span>'
      + '<button class="switch' + (on ? ' on' : '') + '" data-perm-act="' + a.id + '"><i></i></button></div>';
  });
  h += '</div>';
  h += '<div class="note">الدور الشغّال دلوقتي: ' + esc(roleName(role())) + '. أي تغيير هنا بيطبّق على طول — الشاشات بتقفل والأفعال بتختفي من غير ما تعمل تسجيل خروج.</div></div>';
  return h;
}

var PERMS = { role: '' };

/* عرض للقراءة بس — لغير المدير */
function myPermsSection() {
  var p = permsOf(role());
  var tabsOn = PERM_TAB_LIST.filter(function (t) { return p.tabs.indexOf(t.id) >= 0; }).map(function (t) { return t.name; });
  var actsOn = PERM_ACTIONS.filter(function (a) { return !!p[a.id]; }).map(function (a) { return a.name; });
  var h = '<div class="sec"><div class="sec-head"><h2>صلاحياتي</h2><span class="tag mut">قراءة فقط</span></div><div class="card">'
    + '<div class="sub" style="font-weight:800;margin-bottom:6px">الشاشات</div>'
    + '<div class="chips wrap2" style="margin-bottom:12px">' + tabsOn.map(function (n) { return '<span class="chip">' + esc(n) + '</span>'; }).join('') + '</div>'
    + '<div class="sub" style="font-weight:800;margin-bottom:6px">الأفعال</div>'
    + (actsOn.length ? '<div class="chips wrap2">' + actsOn.map(function (n) { return '<span class="chip">' + esc(n) + '</span>'; }).join('') + '</div>'
      : '<div class="empty">مفيش أفعال إدارية لدورك</div>')
    + '<div class="note">تعديل الصلاحيات لمدير المدرسة بس.</div></div></div>';
  return h;
}

function bindPerms() {
  $$('[data-perm-role]').forEach(function (b) {
    b.onclick = function () { PERMS.role = b.getAttribute('data-perm-role'); render(); };
  });
  $$('[data-perm-tab]').forEach(function (b) {
    b.onclick = function () {
      var r = PERMS.role || 'admin', p = permsOf(r), id = b.getAttribute('data-perm-tab');
      var i = p.tabs.indexOf(id);
      if (i >= 0) { if (p.tabs.length > 1) p.tabs.splice(i, 1); } else p.tabs.push(id);
      save(); render();
    };
  });
  $$('[data-perm-act]').forEach(function (b) {
    b.onclick = function () {
      var r = PERMS.role || 'admin', p = permsOf(r), id = b.getAttribute('data-perm-act');
      p[id] = !p[id];
      save(); render();
    };
  });
}

function noAccess(name) {
  return '<div class="sec"><div class="card" style="text-align:center;padding:26px 16px">'
    + '<div style="font-size:34px;line-height:1">🔒</div>'
    + '<h2 style="margin:8px 0 4px">مش مسموح لك بالشاشة دي</h2>'
    + '<div class="sub">دورك (' + esc(roleName(role())) + ') مش فيه صلاحية «' + esc(name) + '». كلّم مدير المدرسة لو محتاجها.</div>'
    + '</div></div>';
}
