/* ================== وحدة الموديولات ==================
   كل مجال = مجموعة موديولات (job · appt · contract · asset · part · staff · customer ...).
   الشكل (من مهندس المجالات):
     { k, t, label, one, title, sub, date, price, priceLabel, charge,
       statuses:[{k,label,tone}], fields:[{k,label,type,req,money,options,mod,multi}],
       nav:true|false, seed:[] }
   توافق: لو مفيش modules، بنحوّل record القديم لموديول واحد — كل التطبيقات القديمة شغالة زي ما هي.
*/
var MOD_CACHE = null;
function normStatus(s) {
  if (typeof s === 'string') return { k: s, label: s, tone: 'active' };
  return { k: String(s.k), label: String(s.label || s.k), tone: String(s.tone || 'active') };
}
function normMod(m) {
  var o = Object.assign({}, m);
  o.k = String(o.k || o.key || 'items');
  o.t = o.t || 'record';
  o.label = o.label || o.one || o.k;
  o.one = o.one || o.label;
  o.fields = (o.fields || []).map(function (f) { return Object.assign({}, f); });
  o.title = o.title || ((o.fields[0] || {}).k) || 'name';
  o.statuses = (o.statuses || []).map(normStatus);
  if (!o.statusField) o.statusField = o.statuses.length ? 'status' : '';
  if (o.statuses.length && !o.fields.some(function (f) { return f.k === 'status'; })) {
    o.fields.push({ k: 'status', label: 'الحالة', type: 'status', req: false });
  }
  o.date = o.date || ((o.fields.filter(function (f) { return f.type === 'date'; })[0] || {}).k) || '';
  /* سعر اختياري: موديول بيعلن سعر (priceLabel أو charge) ومفيهوش حقل فلوس →
     نضيف حقل «السعر» اختياري عشان السجل يبقى فيه مبلغ يتطبع في الإيصال. */
  if (!o.fields.some(function (f) { return f.money; }) && (m.priceLabel || m.charge) &&
      o.t !== 'recur' && o.t !== 'sched' && !o.fields.some(function (f) { return f.k === 'price'; })) {
    o.fields.push({ k: 'price', label: m.priceLabel || 'القيمة', type: 'num', money: true, req: false });
  }
  o.price = o.price || ((o.fields.filter(function (f) { return f.money; })[0] || {}).k) || '';
  o.priceLabel = o.priceLabel || 'القيمة';
  o.nav = o.nav !== false;
  return o;
}
var MOD_LANG = null;
function trMods(list, lang) {
  if (lang !== 'en') return list;
  return list.map(function (m) {
    var c = {};
    for (var k in m) c[k] = m[k];
    if (c.label && typeof t === 'function') c.label = t(c.label);
    if (c.one && typeof t === 'function') c.one = t(c.one);
    if (c.title && typeof t === 'function') c.title = t(c.title);
    if (c.sub && typeof t === 'function') c.sub = t(c.sub);
    return c;
  });
}
function MODS() {
  var _lang = (typeof langNow === 'function') ? langNow() : 'ar';
  if (MOD_CACHE && MOD_LANG === _lang) return MOD_CACHE;
  var d = D(), out = [];
  if (Array.isArray(d.modules) && d.modules.length) {
    out = d.modules.map(normMod);
  } else if (Array.isArray(d.mods) && d.mods.length) {
    /* توافق: بعض الملفات بتكتب mods بدل modules */
    out = d.mods.map(normMod);
  } else {
    var r = d.record || { key: 'items', label: 'السجلات', one: 'سجل', fields: [] };
    out = [normMod({
      k: r.key, t: 'record', label: r.label, one: r.one, title: r.title, sub: r.sub,
      fields: r.fields, nav: true,
      price: (d.stock && d.stock.enabled) ? (d.stock.price || 'price') : ((r.fields || []).filter(function (f) { return f.money; })[0] || {}).k,
      statuses: [], seed: d.seed && d.seed.records
    })];
  }
  out = trMods(out, _lang);
  MOD_CACHE = out;
  MOD_LANG = _lang;
  return out;
}
function modOf(k) { return MODS().filter(function (m) { return m.k === k; })[0] || MODS()[0]; }
function navMods() { return MODS().filter(function (m) { return m.nav; }); }
function mrecs(k) {
  if (!Array.isArray(DB.data[k])) {
    /* توافق: بيانات مكتوبة بمفتاح m_<k> بتترحّل مرة واحدة لمكانها */
    var alt = DB['m_' + k];
    if (Array.isArray(alt)) { DB.data[k] = alt; try { delete DB['m_' + k]; } catch (e) { } }
    else DB.data[k] = [];
  }
  return DB.data[k];
}
function mrec(k, id) { return mrecs(k).filter(function (x) { return x.id === id; })[0] || { id: id }; }
function mfields(m) { return m.fields || []; }
function mtitle(m, r) {
  if (!r) return 'بدون اسم';
  var v = r[m.title];
  /* المعرّفات الداخلية (rc-… · sl-…) مش أسماء — لو حقل العنوان فيه معرّف، نكمل لاسم حقيقي */
  if (/^(rc|sl|fb|py|br|unit|u)-/i.test(String(v == null ? '' : v).trim())) v = '';
  if (v === undefined || v === null || String(v).trim() === '') {
    /* احتياطي: أول حقل نصي فيه قيمة، وبعده رقم المستند — عشان مايطلعش سطر «بدون اسم» */
    var fs2 = m.fields || [];
    for (var i = 0; i < fs2.length; i++) {
      var f = fs2[i], x = r[f.k];
      /* ما ناخدش معرّف داخلي (rc-… / sl-…) كلقب للمستند — بيطلع لاتيني في ورقة عربية */
      if (/^(rc|sl|fb|py|br)-/.test(String(x || ''))) continue;
      if (f.type === 'ref' && x) { try { var rl = refLabel(f, x); if (rl && !/^(rc|sl|fb|py|br)-/i.test(String(rl))) { v = rl; break; } } catch (e0) { } }
      if ((f.type === 'text' || f.type === 'tel' || !f.type) && x !== undefined && x !== null && String(x).trim() !== '' && !/^(rc|sl|fb|py|br)-/i.test(String(x))) { v = x; break; }
    }
    if (v === undefined || v === null || String(v).trim() === '') {
      var dd = m.date ? r[m.date] : '';
      v = (m.one || 'مستند') + (dd && typeof fullDate === 'function' ? ' — ' + fullDate(dd) : '');
    }
  }
  /* المقاس/الدفعة/اللوط لازم يبانوا في العنوان — «كوتشي رياضي» لوحده مش بيفرّق صف عن صف */
  try {
    var szK = '', szL = '';
    (m.fields || []).forEach(function (f) {
      if (szK || !f || !f.k) return;
      var lab = String(f.label || '');
      if (/^(size|size_from|size_to|measure|batch|lot)$/i.test(f.k) || /مقاس|دفعة|لوط|فرق/.test(lab)) { szK = f.k; szL = /مقاس/.test(lab) ? 'مقاس' : (/دفعة|لوط/.test(lab) ? 'دفعة' : 'فرق'); }
    });
    if (szK && r[szK] !== undefined && r[szK] !== null && String(r[szK]).trim() !== '' && String(v).indexOf(String(r[szK])) < 0) {
      v = String(v) + ' — ' + szL + ' ' + String(r[szK]).trim();
    }
  } catch (eSz) { }
  return String(v);
}
function statusOf(m, r) {
  if (!m.statuses.length) return null;
  var k = r && r[m.statusField || 'status'];
  var s = m.statuses.filter(function (x) { return x.k === k; })[0];
  return s || m.statuses[0];
}
function nextStatus(m, r) {
  var cur = statusOf(m, r);
  if (!cur) return null;
  var i = m.statuses.indexOf(cur);
  return m.statuses[i + 1] || null;
}
function statusBadge(m, r) {
  var s = statusOf(m, r);
  if (!s) return '';
  return '<span class="st tone-' + attr(s.tone) + '">' + esc(s.label) + '</span>';
}
function refMod(f) {
  if (!f || !f.mod) return null;
  var m = MODS().filter(function (x) { return x.k === f.mod; })[0];
  if (m) return m;
  /* السجل الرئيسي (العملاء/الأوردرات) مش جوه MODS — بنعمله موديول وهمي عشان المراجع تشتغل */
  var main = D().record || {};
  if (main.key && f.mod === main.key) return { k: main.key, label: main.label || 'سجل', one: main.one || 'سجل', title: main.title || 'name', fields: main.fields || [] };
  return null;
}
function refLabel(f, id) {
  var m = refMod(f);
  if (!m || !id) return '';
  var r = mrec(m.k, id);
  return r && r.id ? mtitle(m, r) : '';
}
function refOptions(f, sel) {
  var m = refMod(f);
  if (!m) return '';
  var list = mrecs(m.k).slice().sort(function (a, b) { return String(mtitle(m, a)).localeCompare(String(mtitle(m, b)), 'ar'); });
  return '<option value="">— اختار —</option>' + list.map(function (r) {
    return '<option value="' + attr(r.id) + '"' + (String(sel) === String(r.id) ? ' selected' : '') + '>' + esc(mtitle(m, r)) + '</option>';
  }).join('');
}
/* كل السجلات في أي موديول بتشاور على السجل ده */
function linkedTo(modK, id) {
  var out = [];
  MODS().forEach(function (m) {
    (m.fields || []).forEach(function (f) {
      if (f.type !== 'ref' || f.mod !== modK) return;
      mrecs(m.k).forEach(function (r) {
        var v = r[f.k];
        if (f.multi && Array.isArray(v)) { if (v.indexOf(id) >= 0) out.push({ mod: m, field: f, rec: r }); }
        else if (String(v) === String(id)) out.push({ mod: m, field: f, rec: r });
      });
    });
  });
  return out;
}
/* الموديول اللي بيمثل العملاء (للحملات والمستحقات) */
function customerMod() {
  var d = D();
  if (d.customerModule) return MODS().filter(function (m) { return m.k === d.customerModule; })[0] || null;
  return MODS().filter(function (m) { return m.t === 'customer'; })[0] || null;
}

/* ---------- الاسم اللي بيتعرض في القوائم ---------- */
function arText(v) {
  var t = String(v == null ? '' : v);
  try { if (typeof prettyCode === 'function') t = prettyCode(t); } catch (e) { }
  try { if (typeof codeText === 'function') t = codeText(t); } catch (e) { }
  try { if (typeof arNumText === 'function') t = arNumText(t); } catch (e) { }
  return t;
}
function rowTitle(m, r) { return arText(mtitle(m, r)); }
/* حرف الأفاتار: أول حرف من اسم العميل المرتبط، مش من كلمة عامة زي «اشتراك»
   (كان «ا» بيبان «١» في كل صف). */
function avatarOf(m, r) {
  var ref = '';
  (m.fields || []).forEach(function (f) {
    if (ref || !f || f.type !== 'ref' || !r[f.k]) return;
    try { var v = refLabel(f, r[f.k]); if (v) ref = String(v); } catch (e) { }
  });
  var src = ref || String(rowTitle(m, r) || '').trim();
  if (!ref) {
    var one = String(m.one || '').trim();
    if (one && src.indexOf(one) === 0) src = src.slice(one.length).trim();
  }
  src = src.replace(/^ال/, '');
  return src.charAt(0) || '?';
}
function rowSub(m, r, isList) {
  var parts = [];
  /* مواعيد بأي تسمية: appt أو sched أو أي سجل فيه حقل وقت — الساعة لازم تبان في الصف */
  var hasTime = r && r.time && /^\d{1,2}:\d{2}/.test(String(r.time));
  if (hasTime || ((m.t === 'appt' || m.t === 'sched') && r[m.date])) {
    var when = [];
    if (hasTime && typeof fmtTime === 'function') when.push(fmtTime(String(r.time).slice(0, 5)));
    var dday = r[m.date] || r.date;
    if (dday && typeof prettyDate === 'function') when.push(prettyDate(String(dday).slice(0, 10)));
    if (when.length) parts.push(when.join(' · '));
  }
  if (m.sub && r[m.sub]) {
    var sv = String(r[m.sub]);
    /* التقنيع للأرقام اللي شكلها موبايل بس — مش لأي رقم في النص */
    var isPhone = /(^|\D)(01\d{9}|\u0660\u0661[\u0660-\u0669]{9})(\D|$)/.test(sv);
    if (isPhone) parts.push(isList && typeof maskVal === 'function' ? maskVal(sv) : sv);
    else parts.push(arText(sv));
  }
  (m.fields || []).forEach(function (f) {
    if (parts.length >= 2) return;
    if (f.type === 'ref') { var v = refLabel(f, r[f.k]); if (v) parts.push(v); }
    else if (f.type === 'tel' && r[f.k]) parts.push(isList && typeof maskVal === 'function' ? maskVal(String(r[f.k])) : String(r[f.k]));
  });
  /* الجرد: في النظام / المعدود / الفرق — والمرتجع: السبب */
  try {
    if (r && num(r.sys) && num(r.counted) !== 0 && r.counted !== undefined && r.counted !== '') {
      var diff = num(r.counted) - num(r.sys);
      parts.push('في النظام ' + r.sys);
      parts.push('المعدود ' + r.counted);
      if (diff !== 0) parts.push('الفرق ' + (diff > 0 ? '+' : '') + diff);
    } else if (r && r.reason) {
      parts.push('السبب: ' + arText(String(r.reason)));
    }
  } catch (eInv) { }
  if (m.price && num(r[m.price])) parts.push(m.priceLabel + ' ' + money(r[m.price]));
  /* حقول فلوس في السجل نفسه (تكلفة/سعر) — الصف مكانه «—» قبل كده */
  if (parts.length < 2 && r) {
    if (num(r.cost) && num(r.price)) {
      parts.push('تكلفة ' + money(r.cost));
      var _mg = num(r.price) - num(r.cost);
      parts.push('هامش ' + money(_mg));
    } else {
      ['cost', 'price', 'amount', 'total', 'fee'].forEach(function (k) {
        if (parts.length >= 2) return;
        if (k === m.price) return;   /* السعر اتحط فوق خلاص — مايتكررش مرتين في نفس السطر */
        if (r[k] !== undefined && r[k] !== '' && num(r[k])) {
          var lab = '';
          (m.fields || []).forEach(function (f) { if (f.k === k) lab = f.label || ''; });
          var KL = { price: 'سعر', cost: 'تكلفة', amount: 'المبلغ', total: 'الإجمالي', fee: 'رسوم', paid: 'مدفوع', due: 'متبقي' };
          parts.push((lab || KL[k] || k) + ' ' + money(r[k]));
        }
      });
    }
  }
  /* مفيش أي معلومة في الصف؟ بنعرض أول حقلين فيهم قيمة بدل «—» */
  if (!parts.length && r) {
    var shown = 0, skip = { name: 1, status: 1 };
    if (m.statusField) skip[m.statusField] = 1;
    (m.fields || []).forEach(function (f) {
      if (shown >= 2 || !f || skip[f.k]) return;
      var v = r[f.k];
      if (v === undefined || v === null || v === '') return;
      if (f.type === 'num' || f.type === 'money') parts.push((f.label ? f.label + ' ' : '') + fmtNum(v));
      else if (f.type === 'date') parts.push(typeof prettyDate === 'function' ? prettyDate(String(v).slice(0, 10)) : String(v));
      else parts.push(arText(v));
      shown++;
    });
  }
  return parts.join(' · ');
}

/* صف الحركة: النوع + الساعة + التاريخ — الساعة أول حاجة بتتقرا في المواعيد */
function rowWhen(m, r, d) {
  var bits = [];
  /* اسم الحركة («أوردر»/«فاتورة») بيتبني على تاريخ فعلي — لوحده ما بيكفيش:
     الصف كان بيطلع ليبل معلّق زي «سعر» من غير أي رقم. */
  if (d) bits.push((m && m.one) || '');
  try {
    var t = r && r.time;
    if (t && /^\d{1,2}:\d{2}/.test(String(t)) && typeof fmtTime === 'function') bits.push(fmtTime(String(t).slice(0, 5)));
  } catch (e0) { }
  if (d) { try { bits.push(typeof prettyDate === 'function' ? prettyDate(d) : d); } catch (e1) { bits.push(d); } }
  /* مفيش تاريخ: نعرض القيمة نفسها بدل ليبل فاضي */
  if (!bits.length && r) {
    var pv = 0, pk = '';
    ['price', 'total', 'amount', 'fee', 'cost'].forEach(function (k) { if (!pv && typeof num === 'function' && num(r[k])) { pv = num(r[k]); pk = k; } });
    if (pv) { try { bits.push(typeof money === 'function' ? money(pv) : String(pv)); } catch (e2) { bits.push(String(pv)); } }
    else if (m && m.price) bits.push('السعر على الطلب');
  }
  return bits.filter(Boolean).join(' · ');
}

/* السجل الأساسي: الوقت والتاريخ يتحطوا في الصف — شاشة المواعيد بتتقرا بالساعة */
function mainSub(r) {
  var s = (typeof subOf === 'function') ? subOf(r) : '';
  var bits = [];
  try {
    var t = r && r.time;
    if (t && /^\d{1,2}:\d{2}/.test(String(t)) && typeof fmtTime === 'function') bits.push(fmtTime(String(t).slice(0, 5)));
    var d = r && (r.date || r.day);
    if (d && /^\d{4}-\d{2}-\d{2}/.test(String(d)) && typeof prettyDate === 'function') bits.push(prettyDate(String(d).slice(0, 10)));
  } catch (e0) { }
  if (s && s !== '—' && bits.indexOf(s) < 0) bits.push(s);
  return bits.join(' · ') || '—';
}

/* ---------- عرض قائمة ---------- */
var LIST_LIMIT = 60;
function viewModList(m) {
  var q = UI.q.trim().toLowerCase(), st = UI.filter;
  /* ملاحظة المحل على الموديول (زي «التكلفة تقديرية») — بتظهر فوق القايمة */
  var _note = '';
  try { if (m && m.costNote) _note = '<div class="hintline mb8" role="note">' + esc(arText(m.costNote)) + '</div>'; } catch (eN) { }
  /* فلتر من موديول تاني مالوش وجود هنا → اعتبره «الكل» بدل ما القايمة تطلع فاضية */
  if (st && st !== 'all' && !(m.statuses || []).some(function (x) { return x.k === st; })) st = 'all';
  var all = mrecs(m.k);
  var list = all.filter(function (r) {
    if (typeof branchMatch === 'function' && !branchMatch(r)) return false;
    if (st && st !== 'all') {
      var s = statusOf(m, r);
      if (!s || s.k !== st) return false;
    }
    if (!q) return true;
    var hay = (m.fields || []).map(function (f) {
      var v = r[f.k];
      if (f.type === 'ref') return refLabel(f, v);
      return v == null ? '' : String(v);
    }).join(' ');
    return hay.toLowerCase().indexOf(q) >= 0;
  });
  if (m.t === 'appt') {
    /* المواعيد: النهاردة واللي جاي الأول، وبعدهم اللي فات */
    var t0 = todayISO();
    list.sort(function (a, b) {
      var da = String(a[m.date] || ''), db2 = String(b[m.date] || '');
      var fa = da >= t0 ? 0 : 1, fb = db2 >= t0 ? 0 : 1;
      if (fa !== fb) return fa - fb;
      if (da !== db2) return fa === 0 ? da.localeCompare(db2) : db2.localeCompare(da);
      return String(a.time || '').localeCompare(String(b.time || ''));
    });
  } else {
    list.sort(function (a, b) {
      if (m.date) { var da2 = String(a[m.date] || ''), db3 = String(b[m.date] || ''); if (da2 !== db3) return db3.localeCompare(da2); }
      return String(rowTitle(m, a)).localeCompare(String(rowTitle(m, b)), 'ar');
    });
  }
  var h = '';
  if (MODS().length > 1) {
    h += '<div class="chips mod-chips">' + MODS().map(function (x) {
      return '<button class="chip' + (x.k === m.k ? ' on' : '') + '" data-a="mod" data-id="' + attr(x.k) + '" type="button">' + esc(x.label) + '</button>';
    }).join('') + '</div>';
  }
  if (typeof branchChips === 'function') h += branchChips();
  h += '<div class="searchbar"><input type="search" id="rq" placeholder="دوّر" value="' + attr(UI.q) + '" data-a="rec-q" aria-label="بحث في ' + attr(m.label) + '"></div>';
  if (m.statuses.length) {
    h += '<div class="chips">' +
      '<button class="chip' + (UI.filter === 'all' || !UI.filter ? ' on' : '') + '" data-a="filter" data-id="all" type="button">الكل ' + arNum(all.length) + '</button>' +
      m.statuses.map(function (s) {
        var c = all.filter(function (r) { var x = statusOf(m, r); return x && x.k === s.k; }).length;
        return '<button class="chip' + (UI.filter === s.k ? ' on' : '') + '" data-a="filter" data-id="' + attr(s.k) + '" type="button">' + esc(s.label) + ' ' + arNum(c) + '</button>';
      }).join('') + '</div>';
  }
  h += '<div class="btn-row mb8"><button class="btn primary block" data-a="new-rec" data-id="' + attr(m.k) + '" type="button">+ ' + esc(m.one) + '</button></div>';
  var shown = list.slice(0, LIST_LIMIT);
  var isMain = m.k === ((D().record || {}).key);
  h += '<div class="card tight">' + (shown.length ? shown.map(function (r) {
    var sub = isMain ? mainSub(r) : rowSub(m, r, true);
    /* تقنيع أي رقم موبايل ظاهر في القايمة وقت الديمو/التجربة */
    try { if (typeof maskVal === 'function' && !exAllowed()) sub = String(sub).replace(/(01\d{9}|٠١[٠-٩]{9})/g, function (x) { return maskVal(x); }); } catch (e0) { }
    var badge = m.statuses.length ? statusBadge(m, r) : (isMain ? badgeOf(r) : '');
    /* التطبيق يقدر يضيف زر في الصف (زي «كشف حساب ولي الأمر» في السنتر) */
    var extra = '';
    try {
      if (typeof window !== 'undefined' && typeof window.appRowAction === 'function') {
        var act = window.appRowAction(m, r);
        if (act && act.label) extra = '<button class="btn sm soft" data-a="app-row-act" data-mod="' + attr(m.k) + '" data-id="' + attr(r.id) + '" type="button">' + esc(act.label) + '</button>';
      }
    } catch (e9) { extra = ''; }
    return '<div class="list-row" data-a="open-rec" data-id="' + attr(r.id) + '" data-mod="' + attr(m.k) + '">' +
      (r && r.img ? '<img class="row-thumb" src="' + attr(r.img) + '" alt="" loading="lazy" style="width:48px;height:48px;border-radius:12px;object-fit:cover;flex:0 0 48px;background:#eef1f5" onerror="this.style.visibility=\'hidden\'">' : '<div class="avatar" aria-hidden="true">' + esc(avatarOf(m, r)) + '</div>') +
      '<div class="l-main"><div class="l-title">' + esc(rowTitle(m, r)) + '</div><div class="l-sub">' + esc(sub) + '</div></div>' +
      extra + badge + '</div>';
  }).join('') : '<div class="empty">' + (q || (UI.filter && UI.filter !== 'all') ? 'مفيش نتايج' : 'لسه مفيش ' + esc(m.label) + ' — ابدأ بزرار فوق') + '</div>') + '</div>';
  if (list.length > shown.length) {
    h += '<div class="btn-row mt8"><button class="btn block" data-a="more-rows" type="button">اعرض الباقي (' + arNum(list.length - shown.length) + ')</button></div>';
  }
  /* تصدير وطباعة القايمة المفلترة زي ما هي على الشاشة */
  try { window.__lastList = list; } catch (e0) {}
  h += '<div class="btn-row mt8"><button class="btn sm soft" data-a="list-csv" data-mod="' + attr(m.k) + '" type="button">تصدير ملف</button>' +
    '<button class="btn sm soft" data-a="list-print" data-mod="' + attr(m.k) + '" type="button">طباعة أ٤</button></div>';
  /* الفوتر: العدد الكلي الأول (٥ لوحده بيتقري صح)، والمعروض بس لما يختلف —
     عشان «٥ من ٥» كانت بتتقري «٠ من ٠» لأن ٥ العربية-هندية دايرة زي الصفر */
  /* سطر العدّ: عدد + اسم الوحدة + الإجمالي لو الموديول فيه فلوس — بدل «التالف والهالك 3» المقلوب */
  var _sumK = m.price || (function () {
    var ks = ['comp', 'total', 'amount'];
    for (var i = 0; i < ks.length; i++) {
      var f = (m.fields || []).filter(function (x) { return x.k === ks[i]; })[0];
      if (f) return ks[i];
    }
    return '';
  })();
  var _sum = 0;
  if (_sumK) all.forEach(function (r) { if (typeof num === 'function' && num(r[_sumK])) _sum += num(r[_sumK]); });
  h += '<div class="hintline center mt8" data-total="' + attr(all.length) + '" data-shown="' + attr(list.length) + '">' +
    esc(countLabel(all.length, m)) + (list.length !== all.length ? ' · معروض ' + arNum(list.length) : '') +
    (_sum ? ' · ' + (typeof money === 'function' ? money(_sum) : String(_sum)) : '') + '</div>';
  /* شرح الموديول تحت القايمة (زي «تحذير استرشادي — راجع الطبيب») */
  if (m.hint) h += '<div class="hintline center mt4">' + esc(arText(m.hint)) + '</div>';
  return h;
}

/* ---------- مخطط الأسنان (FDI) ----------
   شبكة ٣٢ سن: فك علوي ١٨→١١ | ٢١→٢٨، وفك سفلي ٤٨→٤١ | ٣١→٣٨.
   حالة كل سن بتتحسب من جلسات العلاج المرتبطة بيه — مش بتتخزن لوحدها. */
var FDI_UPPER = ['18', '17', '16', '15', '14', '13', '12', '11', '21', '22', '23', '24', '25', '26', '27', '28'];
var FDI_LOWER = ['48', '47', '46', '45', '44', '43', '42', '41', '31', '32', '33', '34', '35', '36', '37', '38'];
function toothMod() {
  return MODS().filter(function (m) {
    return mfields(m).some(function (f) { return f.k === 'tooth'; });
  })[0] || null;
}
function toothJobs(patientId, tooth) {
  var m = toothMod();
  if (!m) return [];
  var refF = mfields(m).filter(function (f) { return f.type === 'ref'; })[0];
  return mrecs(m.k).filter(function (x) {
    if (String(x.tooth) !== String(tooth)) return false;
    return refF ? String(x[refF.k]) === String(patientId) : true;
  });
}
function toothState(patientId, tooth) {
  var list = toothJobs(patientId, tooth);
  if (!list.length) return '';
  var m = toothMod();
  var open = list.some(function (x) {
    var s = statusOf(m, x);
    return !s || (s.tone !== 'done' && s.tone !== 'cancel');
  });
  return open ? 'hold' : 'done';
}
/* التخصص: أسنان (افتراضي) · عيون · جلدية · عام — نفس التطبيق يخدم أي عيادة */
function specOf() {
  var v = (DB.settings && DB.settings.specialty) || (D().specialty) || 'dental';
  return /^(dental|eye|skin|general)$/.test(String(v)) ? String(v) : 'dental';
}
function specLabel() {
  var v = specOf();
  return v === 'eye' ? 'العيون' : v === 'skin' ? 'الجلدية' : v === 'general' ? 'عام' : 'الأسنان';
}
/* اسم الوحدة اللي بنعلّم عليها: سن · عين · منطقة */
function specUnit() {
  var v = specOf();
  return v === 'eye' ? 'عين' : v === 'skin' ? 'منطقة' : 'سن';
}
function toothChartHTML(patientId) {
  if (!D().toothChart || !toothMod()) return '';
  var spec = specOf();
  if (spec === 'general') return '';
  /* كل مخطط: خانات متساوية في صف واحد، نص على سطر واحد، وكارت قد المحتوى */
  function cell(val, label, cols) {
    var st = toothState(patientId, val);
    return '<button class="tooth' + (st ? ' on tone-' + st : '') + '" data-a="tooth" data-tooth="' + attr(val) + '" data-id="' + attr(patientId) + '" type="button" aria-label="' + esc(label) + '"' +
      ' style="width:100%;min-height:56px;display:flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;padding:8px 6px">' +
      '<span class="tn" style="font-size:13px;line-height:1.2">' + esc(label) + '</span>' + (st ? '<i class="td"></i>' : '') + '</button>';
  }
  function grid(items, cols) {
    return '<div style="display:grid;grid-template-columns:repeat(' + cols + ',minmax(0,1fr));gap:8px">' + items + '</div>';
  }
  if (spec === 'eye') {
    return '<div class="sec"><div class="sec-head"><h2>مخطط العيون</h2><span class="hint">دوس على العين</span></div>' +
      '<div class="card">' + grid(cell('R', 'العين اليمنى') + cell('L', 'العين اليسرى'), 2) + '</div></div>';
  }
  if (spec === 'skin') {
    var zones = [['face', 'الوجه'], ['chest', 'الصدر'], ['back', 'الظهر'], ['arms', 'الذراعين'], ['legs', 'الساقين'], ['scalp', 'الرأس']];
    return '<div class="sec"><div class="sec-head"><h2>مخطط المناطق</h2><span class="hint">دوس على المنطقة</span></div>' +
      '<div class="card">' + grid(zones.map(function (z) { return cell(z[0], z[1]); }).join(''), 3) + '</div></div>';
  }
  function row(list, label) {
    return '<div class="teeth-row-label">' + esc(label) + '</div><div class="teeth">' +
      list.map(function (t) {
        var st = toothState(patientId, t);
        return '<button class="tooth' + (st ? ' on tone-' + st : '') + '" data-a="tooth" data-tooth="' + t + '" data-id="' + attr(patientId) + '" type="button" aria-label="سن ' + t + '">' +
          '<span class="tn mono">' + arNum(t) + '</span>' + (st ? '<i class="td"></i>' : '') + '</button>';
      }).join('') + '</div>';
  }
  return '<div class="sec"><div class="sec-head"><h2>مخطط الأسنان</h2><span class="hint">دوس على أي سن</span></div>' +
    '<div class="card">' + row(FDI_UPPER, 'الفك العلوي') + '<div class="teeth-gap"></div>' + row(FDI_LOWER, 'الفك السفلي') + '</div></div>';
}

/* ---------- أفعال المجال (تسليم/ضمان · زيارة عقد · صرف قطعة · طباعة أمر شغل) ---------- */
function hasField(m, k) { return mfields(m).some(function (f) { return f.k === k; }); }
function jobActions(m) {
  if (m.t !== 'job') return [];
  var out = [];
  if (hasField(m, 'delivered')) out.push({ a: 'deliver', label: 'تسليم + بدء ضمان' });
  if (hasField(m, 'parts') && partMod()) out.push({ a: 'issue-part', label: 'صرف قطعة من المخزن' });
  out.push({ a: 'print-job', label: 'طباعة أمر الشغل' });
  return out;
}
function contractActions(m) {
  if (m.t !== 'contract') return [];
  var out = [];
  if (hasField(m, 'lastVisit') || hasField(m, 'nextVisit')) out.push({ a: 'contract-visit', label: 'تسجيل زيارة عقد' });
  return out;
}
function modActions(m) { return jobActions(m).concat(contractActions(m)); }

function deliverJob(m, id) {
  var r = mrec(m.k, id);
  if (!r || !r.id) return { ok: false, err: 'السجل مش موجود' };
  var months = num(r.warrantyMonths != null ? r.warrantyMonths : (m.warrantyMonths != null ? m.warrantyMonths : (D().warrantyMonths || 12)));
  var t = todayISO();
  r.delivered = t;
  if (hasField(m, 'warrantyEnd')) {
    var d = new Date(t + 'T12:00:00');
    d.setMonth(d.getMonth() + Math.max(0, months));
    r.warrantyEnd = todayISO(d);
  }
  if (m.statuses.length) {
    var done = m.statuses.filter(function (x) { return x.tone === 'done'; })[0] || m.statuses[m.statuses.length - 1];
    r[m.statusField || 'status'] = done.k;
  }
  save();
  return { ok: true, months: months, until: r.warrantyEnd || '' };
}
function contractVisit(m, id) {
  var r = mrec(m.k, id);
  if (!r || !r.id) return { ok: false, err: 'السجل مش موجود' };
  var every = num(m.visitEvery != null ? m.visitEvery : (r.visitEvery != null ? r.visitEvery : (D().visitEvery || 30)));
  var t = todayISO();
  r.lastVisit = t;
  if (hasField(m, 'nextVisit')) {
    var d = new Date(t + 'T12:00:00');
    d.setDate(d.getDate() + Math.max(1, every));
    r.nextVisit = todayISO(d);
  }
  r.visits = num(r.visits) + 1;
  save();
  return { ok: true, next: r.nextVisit || '', count: r.visits };
}
/* صرف قطعة: بنخصم من مخزون موديول القطع ونسجلها على أمر الشغل */
function partMod() {
  return MODS().filter(function (m) { return m.t === 'part'; })[0] || null;
}
function issuePartSheet(m, id) {
  var pm = partMod();
  if (!pm) { toast('مفيش موديول قطع في التطبيق', true); return; }
  var qk = (pm.stock && pm.stock.qty) || 'qty';
  openSheet(sheetHead('صرف قطعة') +
    '<div class="note mb8">القطعة بتتخصم من المخزون وبتتسجل على أمر الشغل.</div>' +
    '<div class="field"><label for="ip-part">القطعة</label><select id="ip-part">' +
    mrecs(pm.k).map(function (r) {
      return '<option value="' + attr(r.id) + '">' + esc(mtitle(pm, r)) + ' — المتاح ' + arNum(num(r[qk])) + '</option>';
    }).join('') + '</select></div>' +
    '<div class="field"><label for="ip-qty">الكمية</label><input id="ip-qty" inputmode="numeric" value="1"></div>' +
    '<div id="ip-msg" class="hintline" role="alert" aria-live="polite"></div>' +
    '<div class="btn-row"><button class="btn primary block" data-a="issue-part-save" data-id="' + attr(id) + '" data-mod="' + attr(m.k) + '" type="button">اصرف</button>' +
    '<button class="btn block" data-a="close-sheet" type="button">إلغاء</button></div>', 'صرف قطعة');
}
function issuePart(m, jobId, partId, qty) {
  var pm = partMod();
  if (!pm) return { ok: false, err: 'مفيش موديول قطع' };
  var qk = (pm.stock && pm.stock.qty) || 'qty';
  var p = mrec(pm.k, partId);
  if (!p || !p.id) return { ok: false, err: 'القطعة مش موجودة' };
  var q = num(qty);
  if (q <= 0) return { ok: false, err: 'الكمية لازم تكون أكبر من صفر' };
  if (q > num(p[qk])) return { ok: false, err: 'المتاح ' + arNum(num(p[qk])) + ' بس' };
  var job = mrec(m.k, jobId);
  p[qk] = Math.round((num(p[qk]) - q) * 100) / 100;
  var list = Array.isArray(job.parts) ? job.parts : [];
  var price = num(p[(pm.price) || 'price']);
  list.push({ partId: p.id, name: mtitle(pm, p), qty: q, price: price, at: todayISO() });
  job.parts = list;
  job.partsCost = Math.round(sum(list, function (x) { return num(x.price) * num(x.qty); }) * 100) / 100;
  save();
  return { ok: true, left: p[qk], cost: job.partsCost };
}
/* رقم أمر شغل متسلسل على الجهاز — زيه زي رقم الفاتورة، ما بيرجعش لورا */
function woNextNo() {
  DB.meta = DB.meta || {};
  var devKey = 'nd.woseq.' + ((typeof D === 'function' && D().slug) || 'app');
  var dev = 0;
  try { dev = num(localStorage.getItem(devKey)) || 0; } catch (e0) { dev = 0; }
  var n = Math.max(num(DB.meta.__woseq) || 1, dev + 1);
  try { localStorage.setItem(devKey, String(n)); } catch (e1) { }
  DB.meta.__woseq = n + 1;
  var s2 = String(n);
  while (s2.length < 4) s2 = '0' + s2;
  return 'WO-' + s2;
}
function jobPrintHTML(m, id) {
  var r = mrec(m.k, id), s = DB.settings || {};
  if (!r) return '';
  /* مستند مالي: رقم متسلسل · بنود · إجمالي · حالة دفع */
  if (!r.woNo) { r.woNo = woNextNo(); if (typeof save === 'function') save(); }
  var priceK = m.price || 'price';
  var labor = num(r[priceK]);
  var parts = Array.isArray(r.parts) ? r.parts : [];
  var partsTotal = parts.reduce(function (a, x) { return a + num(x.price) * num(x.qty); }, 0);
  var total = Math.round((labor + partsTotal) * 100) / 100;
  var paid = (typeof paidFor === 'function') ? paidFor(r.id) : 0;
  var due = Math.round((total - paid) * 100) / 100;
  var payState = paid <= 0 ? 'غير مدفوع (آجل)' : (due > 0.5 ? 'مدفوع جزئي · الباقي ' + money(due) : 'مدفوع');
  var rows = mfields(m).filter(function (f) { return f.type !== 'status' && f.type !== 'ref' && f.type !== 'items' && f.k !== priceK && f.k !== 'parts'; }).map(function (f) {
    var v = r[f.k];
    if (v == null || v === '') return '';
    return '<div class="kv"><span class="k">' + esc(f.label) + '</span><span class="v">' + esc(f.money ? money(v) : (f.type === 'date' ? fullDate(v) : arText(v))) + '</span></div>';
  }).join('');
  var itemsHTML = '<table class="tbl"><thead><tr><th>#</th><th>البند</th><th class="n">كمية</th><th class="n">سعر</th><th class="n">إجمالي</th></tr></thead><tbody>' +
    (labor > 0 ? '<tr><td>1</td><td>' + esc(mtitle(m, r)) + '</td><td class="n">1</td><td class="n">' + money(labor) + '</td><td class="n">' + money(labor) + '</td></tr>' : '') +
    parts.map(function (x, i) {
      return '<tr><td>' + (labor > 0 ? i + 2 : i + 1) + '</td><td>' + esc(arText(x.name)) + '</td><td class="n">' + arNum(x.qty) + '</td><td class="n">' + money(x.price) + '</td><td class="n">' + money(num(x.price) * num(x.qty)) + '</td></tr>';
    }).join('') + '</tbody></table>';
  return '<div class="receipt"><h2>' + esc(s.name || D().name) + '</h2>' +
    '<div>' + esc(s.address || '') + (s.phone ? ' · ' + esc(s.phone) : '') + '</div><hr>' +
    '<div><b>أمر شغل</b> ' + esc(r.woNo) + ' · ' + esc(fullDate(todayISO())) + '</div>' +
    '<div>' + esc(mtitle(m, r)) + '</div><hr>' + rows + '<hr>' + itemsHTML +
    '<div class="kv"><span class="k"><b>الإجمالي</b></span><span class="v"><b>' + money(total) + '</b></span></div>' +
    '<div class="kv"><span class="k">حالة الدفع</span><span class="v"><b>' + esc(payState) + '</b></span></div>' +
    '<hr><div>توقيع الاستلام: ....................</div></div>';
}

/* ---------- مواعيد: منع تعارض + تسجيل البيع لما الموعد يتم ---------- */
function apptConflict(m, rec, id) {
  if (m.t !== 'appt' || !rec || !rec.date || !rec.time) return null;
  var stf = rec.staffId || rec.staff || '';
  var clash = mrecs(m.k).filter(function (x) {
    if (x.id === id) return false;
    if (String(x.date) !== String(rec.date) || String(x.time) !== String(rec.time)) return false;
    var sx = x[m.statusField || 'status'];
    var sObj = m.statuses.filter(function (z) { return z.k === sx; })[0];
    if (sObj && (sObj.tone === 'cancel' || sObj.tone === 'done')) return false;
    if (stf) return String(x.staffId || x.staff || '') === String(stf);
    return true;
  })[0];
  return clash ? mtitle(m, clash) : null;
}
/* لما موعد يبقى «تم» وليه سعر — بيتسجل في المبيعات عشان التقارير تتحسب صح */
function maybeRecordSale(m, rec, status) {
  var eligible = m.t === 'appt' || m.saleOnDone;
  if (!eligible || !status || status.tone !== 'done' || !m.price) return false;
  var price = num(rec[m.price]);
  if (price <= 0) return false;
  var already = DB.sales.filter(function (x) { return x.recId === rec.id && (x.src === 'appt' || x.src === 'job'); })[0];
  if (already) return false;
  DB.sales.push({
    id: uid('sl'), at: new Date().toISOString(), date: todayISO(), recId: rec.id,
    recName: mtitle(m, rec), qty: 1, price: price, cost: 0, total: price, pay: 'cash', no: (typeof invSeqNext === 'function' ? invSeqNext() : ''), src: (m.t === 'appt' ? 'appt' : 'job'),
    shift: ((typeof shiftOpen === 'function' && shiftOpen()) ? shiftOpen().id : '')
  });
  return true;
}

/* ---------- مؤشرات المجال على الرئيسية ---------- */
function domainIndicators() {
  var out = [];
  MODS().forEach(function (m) {
    var list = mrecs(m.k);
    if (!list.length) return;
    /* وعود تسليم النهاردة: أي حقل تاريخ اسمه delivered/date بقيمته النهاردة */
    if (hasField(m, 'delivered')) {
      var n = list.filter(function (r) { return String(r.delivered || '').slice(0, 10) === todayISO(); }).length;
      if (n) out.push({ t: 'وعد تسليم النهاردة', n: n, mod: m.k, tone: 'booked' });
    }
    /* مواعيد النهاردة */
    if (m.t === 'appt') {
      var tAppt = list.filter(function (r) {
        if (String(r.date || '') !== todayISO()) return false;
        var so = m.statuses.filter(function (z) { return z.k === r[m.statusField || 'status']; })[0];
        return !so || (so.tone !== 'cancel' && so.tone !== 'done');
      }).length;
      if (tAppt) out.push({ t: 'مواعيد النهاردة', n: tAppt, mod: m.k, tone: 'active' });
    }
    /* عقود مستحقة: nextVisit خلال ٧ أيام أو فات */
    if (hasField(m, 'nextVisit')) {
      var due = list.filter(function (r) { var d = daysTo(r.nextVisit); return d !== null && d <= 7; }).length;
      if (due) out.push({ t: 'عقود مستحقة', n: due, mod: m.k, tone: 'noshow' });
    }
  });
  /* مؤشرات الباكات (كل باك بيسجّل نفسه في ND_PACKS) + أي دالة خاصة بالتطبيق */
  try { (window.ND_PACKS || []).forEach(function (pk) { if (pk && typeof pk.indicators === 'function') out = out.concat(pk.indicators() || []); }); } catch (eP) { }
  if (typeof domainIndicatorsExtra === 'function') { try { out = out.concat(domainIndicatorsExtra() || []); } catch (eD) { } }
  return out;
}

/* ---------- عرض سجل ---------- */

/* ============================================================
   سجل الشخص — ملف واحد يبان في كل تطبيق
   الاسم · الموبايل · كل تعامل بتاريخه · المدفوع · المستحق · آخر زيارة · ملاحظات
   ============================================================ */
function personModKey() {
  var mods = MODS() || [], i;
  for (i = 0; i < mods.length; i++) { if (mods[i].t === 'customer') return mods[i].k; }
  var names = ['clients', 'customers', 'patients', 'students', 'members', 'guests', 'owners', 'suppliers'];
  for (i = 0; i < mods.length; i++) { if (names.indexOf(mods[i].k) >= 0) return mods[i].k; }
  return '';
}
function personMoneyField(mm) { return (mm.fields || []).filter(function (f) { return f && f.money; })[0] || null; }
function personDateField(mm) {
  return (mm.fields || []).filter(function (f) { return f && f.type === 'date'; })[0] || null;
}
function personRowsFor(m, r) {
  var id = String(r.id), out = [];
  (MODS() || []).forEach(function (mm) {
    if (!mm || mm.k === m.k) return;
    var refF = (mm.fields || []).filter(function (f) { return f && f.type === 'ref' && f.mod === m.k; })[0];
    if (!refF) return;
    var mf = personMoneyField(mm), df = personDateField(mm);
    (DB.data[mm.k] || []).forEach(function (x) {
      if (!x || String(x[refF.k]) !== id) return;
      out.push({
        date: df ? String(x[df.k] || '') : String(x.date || x.at || ''),
        kind: mm.label || mm.k,
        what: String(x[mm.title || 'name'] || x.name || x.title || ''),
        amount: mf ? num(x[mf.k]) : 0,
        dir: 'out'
      });
    });
  });
  (DB.payments || []).forEach(function (p) {
    var pid = String(p.recId || p.patientId || p.clientId || p.studentId || p.customerId || '');
    if (pid !== id) return;
    out.push({ date: String(p.date || ''), kind: 'دفعة', what: String(p.note || p.method || p.pay || 'دفعة'), amount: num(p.amount), dir: 'in' });
  });
  (DB.att || []).forEach(function (a) {
    if (String(a.recId || '') !== id) return;
    out.push({ date: String(a.date || ''), kind: 'حضور', what: a.s === 'absent' ? 'غياب' : (a.s === 'late' ? 'متأخر' : 'حضور'), amount: 0, dir: 'none' });
  });
  out.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
  return out;
}
function personBlock(m, r) {
  try {
    if (!m || !r || !r.id) return '';
    if (String(m.k) !== String(personModKey())) return '';
    var rows = personRowsFor(m, r);
    var paid = rows.filter(function (x) { return x.dir === 'in'; }).reduce(function (a, b) { return a + b.amount; }, 0);
    var charged = rows.filter(function (x) { return x.dir === 'out'; }).reduce(function (a, b) { return a + b.amount; }, 0);
    var due = Math.round((charged - paid) * 100) / 100;
    var last = rows.length ? rows[0].date : '';
    var tel = String(r[personTelKey(m)] || '').replace(/[^0-9]/g, '');
    var h = '<div class="card mt8"><div class="row-between"><h2>سجل التعاملات</h2><span class="pill">' + arNum(rows.length) + ' تعامل</span></div>';
    h += '<div class="stat-grid" style="margin-top:8px">' +
      '<div class="stat"><div class="k">المدفوع</div><div class="v mono">' + money(paid) + '</div></div>' +
      (due < 0
        ? '<div class="stat"><div class="k">رصيد له</div><div class="v mono">' + money(Math.abs(due)) + '</div></div>'
        : '<div class="stat"><div class="k">المستحق</div><div class="v mono">' + money(due) + '</div></div>') +
      '<div class="stat"><div class="k">آخر تعامل</div><div class="v mono">' + (last ? fullDate(last) : '—') + '</div></div>' +
      '</div>';
    var _acts = '';
    if (tel) _acts += '<a class="btn soft block" href="https://wa.me/2' + attr(tel.replace(/^0/, '')) + '" target="_blank" rel="noopener">واتساب</a>';
    if (typeof hasPay === 'function' && hasPay()) _acts += '<button class="btn block" data-a="add-pay" data-id="' + attr(r.id) + '" type="button">تسجيل دفعة</button>';
    _acts += '<button class="btn block" data-a="edit-rec" data-id="' + attr(r.id) + '" data-mod="' + attr(m.k) + '" type="button">تعديل البيانات</button>';
    h += '<div class="btn-row mt8">' + _acts + '</div>';
    h += rows.length
      ? '<div class="card tight mt8">' + rows.slice(0, 40).map(function (x) {
        return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(x.kind) + (x.what ? ' — ' + esc(x.what) : '') + '</div>' +
          '<div class="l-sub">' + (x.date ? fullDate(x.date) : '') + '</div></div>' +
          (x.amount ? '<span class="mono">' + (x.dir === 'in' ? '+' : '') + money(x.amount) + '</span>' : '') + '</div>';
      }).join('') + '</div>'
      : '<div class="empty mt8">لسه مفيش تعاملات مسجلة للشخص ده</div>';
    h += '</div>';
    return h;
  } catch (e) { return ''; }
}
function personTelKey(m) {
  var f = (m.fields || []).filter(function (x) { return x && (x.type === 'tel' || /phone|mobile|tel/i.test(String(x.k))); })[0];
  return f ? f.k : '';
}

function viewModRec(m, id) {
  /* سجل قديم/مستورد: بنود موجودة وحقول الفلوس فاضية → نحسبها بنفس دالة المحرّك */
  try { var _r0 = mrec(m.k, id); if (_r0 && typeof fillComputedRec === 'function') fillComputedRec(_r0, m); } catch (e4) {}
  var r = mrec(m.k, id);
  var h = '<div class="card">';
  /* رقم الدفعة موجود في السجل بس مش من ضمن حقول الموديول (الصيدلية) — بنعرضه جنب الصلاحية */
  var _hasBatchF = (m.fields || []).some(function (f) { return f && f.k === 'batch'; });
  var _batchDone = false;
  function _batchKV() {
    if (_batchDone || _hasBatchF || !r || !r.batch) return '';
    _batchDone = true;
    return '<div class="kv"><span class="k">الدفعة</span><span class="v">' + esc(arText(r.batch)) + '</span></div>';
  }
  (m.fields || []).forEach(function (f) {
    /* حقول التخصص (زي قياسات النظر) بتظهر في تخصصها بس */
    if (f.spec && typeof specOf === 'function' && f.spec !== specOf()) return;
    var v = r[f.k];
    var shown;
    if (v && typeof v === 'object') return;   /* قيم مركبة بتتعرض في قسم لوحدها */
    if (f.type === 'ref') shown = refLabel(f, v) || '—';
    else if (f.money) shown = v == null || v === '' ? '—' : money(v);
    else if (f.type === 'date') shown = v ? fullDate(v) : '—';
    else if (f.type === 'time') shown = v ? fmtTime(v) : '—';
    else if (f.type === 'num') shown = v == null || v === '' ? '—' : arNum(v);
    else if (f.type === 'status') return;
    else if (f.type === 'select' && (v === 'true' || v === 'false')) shown = v === 'true' ? 'أيوه' : 'لأ';
    else if (f.type === 'tel') shown = v == null || v === '' ? '—' : String(v);   /* التليفون بيفضل لاتيني */
    else if (/^(imei|serial|serialno|barcode|barcode2|sku|code|isbn|plate|vin|chassis)$/i.test(String(f.k || ''))) shown = v == null || v === '' ? '—' : String(v);   /* معرّفات الأجهزة والكودات لاتينية */
    else shown = v == null || v === '' ? '—' : arNumText(prettyCode(String(v)));
    h += '<div class="kv"><span class="k">' + esc(f.label) + '</span><span class="v' + (f.type === 'num' || f.money || f.type === 'tel' ? ' mono' : '') + '">' + esc(shown) + '</span></div>';
    if (f.k === 'exp') h += _batchKV();
  });
  h += _batchKV();
  /* الإجمالي المحسوب: سعر × كمية — بيظهر بس لو الاتنين متسجلين */
  var _qk = ((m.fields || []).filter(function (f) { return f.k === 'qty'; })[0] || {}).k;
  if (m.price && _qk && num(r[m.price]) > 0 && num(r[_qk]) > 0) {
    h += '<div class="kv"><span class="k">الإجمالي (' + esc(arNum(num(r[_qk]))) + ' × ' + esc(money(num(r[m.price]))) + ')</span><span class="v mono">' + esc(money(Math.round(num(r[m.price]) * num(r[_qk]) * 100) / 100)) + '</span></div>';
  }
  h += '</div>';
  if (hasPay() && m.k === (typeof chargeOwnerKey === 'function' ? chargeOwnerKey() : (D().record || {}).key)) {
    var tt = totals(r);
    h += '<div class="card mt8"><div class="kv"><span class="k">إجمالي المستحق عليه</span><span class="v mono">' + money(tt.charge) + '</span></div>' +
      '<div class="kv"><span class="k">دفع</span><span class="v mono">' + money(tt.paid) + '</span></div>' +
      '<div class="kv"><span class="k">الباقي</span><span class="v mono">' + money(tt.due) + '</span></div></div>';
  }
  if (typeof itemsBlockHTML === 'function') { var ib = itemsBlockHTML(r, m); if (ib) h += ib; }
  if (typeof invoiceDoneHTML === 'function') { var vd = invoiceDoneHTML(r, m); if (vd) h += vd; }
  if (typeof approveBlockHTML === 'function') { var ab = approveBlockHTML(r, m); if (ab) h += ab; }
  if (typeof statusOn === 'function' && statusOn() && (statusCfg() || {}).mod === m.k) {
    h += '<div class="btn-row mt8"><button class="btn block" data-a="status-link" data-id="' + attr(r.id) + '" type="button">لينك الحالة للعميل</button></div>';
  }
  if (m.statuses.length) {
    var nx = nextStatus(m, r);
    h += '<div class="sec"><div class="sec-head"><h2>الحالة</h2>' + statusBadge(m, r) + '</div><div class="card">' +
      '<div class="status-track">' + m.statuses.map(function (s) {
        var cur = statusOf(m, r);
        var i = m.statuses.indexOf(s), ci = m.statuses.indexOf(cur);
        return '<span class="status-dot' + (i <= ci ? ' on' : '') + ' tone-' + attr(s.tone) + '">' + esc(s.label) + '</span>';
      }).join('') + '</div>' +
      '<div class="btn-row mt12">' +
      (nx ? '<button class="btn primary block" data-a="status-next" data-id="' + attr(r.id) + '" data-mod="' + attr(m.k) + '" type="button">التالي: ' + esc(nx.label) + '</button>' : '') +
      '<button class="btn block" data-a="status-set" data-id="' + attr(r.id) + '" data-mod="' + attr(m.k) + '" type="button">تغيير الحالة</button>' +
      '</div></div></div>';
  }
  var acts = '';
  var _mf = (m.fields || []).filter(function (f) { return (f.money || /^(fee|total|price|amount|cost)$/i.test(f.k)) && num(r[f.k]) > 0; })[0];
  if (_mf && !(m.fields || []).some(function (f) { return f.type === 'items'; })) {
    acts += (r.inv && r.inv.no)
      ? '<button class="btn block" data-a="inv-rec-print" data-id="' + attr(r.id) + '" data-mod="' + attr(m.k) + '" type="button">طباعة الفاتورة ' + esc(r.inv.no) + '</button>'
      : '<button class="btn ok block" data-a="inv-rec-make" data-id="' + attr(r.id) + '" data-mod="' + attr(m.k) + '" type="button">إصدار فاتورة</button>';
  }

  if (hasPay() && m.k === (D().record && D().record.key)) acts += '<button class="btn primary block" data-a="add-pay" data-id="' + attr(r.id) + '" type="button">تسجيل دفعة</button>';
  if (typeof waTplSheet === 'function' && waRecPhone(m, r)) {
    acts += '<button class="btn block" data-a="wa-tpl-open" data-id="' + attr(r.id) + '" data-mod="' + attr(m.k) + '" type="button">رسالة واتساب</button>';
  }
  var hasItems = (m.fields || []).some(function (f) { return f.type === 'items'; });
  if (hasItems) {
    acts += (r.inv && r.inv.no)
      ? '<button class="btn block" data-a="invoice-print" data-id="' + attr(r.id) + '" data-mod="' + attr(m.k) + '" type="button">طباعة الفاتورة ' + esc(r.inv.no) + '</button>'
      : '<div class="btn-row" style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' +
        '<button class="btn ok block" data-a="make-invoice" data-pay="cash" data-id="' + attr(r.id) + '" data-mod="' + attr(m.k) + '" type="button">إصدار · كاش</button>' +
        '<button class="btn block" data-a="make-invoice" data-pay="wallet" data-id="' + attr(r.id) + '" data-mod="' + attr(m.k) + '" type="button">إصدار · فودافون</button>' +
        '<button class="btn block" data-a="make-invoice" data-pay="instapay" data-id="' + attr(r.id) + '" data-mod="' + attr(m.k) + '" type="button">إصدار · إنستاباي</button>' +
        '<button class="btn block" data-a="make-invoice" data-pay="credit" data-id="' + attr(r.id) + '" data-mod="' + attr(m.k) + '" type="button">إصدار · آجل</button>' +
        '</div>';
  } else if (hasSales() && m.k === (D().record && D().record.key)) {
    acts += '<button class="btn ok block" data-a="sell" data-id="' + attr(r.id) + '" type="button">بيع</button>';
  }
  if (hasAtt() && m.k === (D().record && D().record.key)) acts += '<button class="btn soft block" data-a="att-toggle" data-id="' + attr(r.id) + '" type="button">' + (isHere(r.id) ? 'إلغاء حضور النهاردة' : 'تسجيل حضور النهاردة') + '</button>';
  var telF = (m.fields || []).filter(function (f) { return f.type === 'tel'; })[0];
  if (telF && r[telF.k]) acts += '<button class="btn block" data-a="rec-wa" data-id="' + attr(r.id) + '" data-mod="' + attr(m.k) + '" type="button">واتساب</button>';
  if (st().exp && m.k === (D().record && D().record.key)) acts += '<button class="btn ok block" data-a="recv-batch" data-id="' + attr(r.id) + '" type="button">استلام تشغيلة</button>';
  acts += '<button class="btn block" data-a="edit-rec" data-id="' + attr(r.id) + '" data-mod="' + attr(m.k) + '" type="button">تعديل</button>';
  modActions(m).forEach(function (x) {
    acts += '<button class="btn block soft" data-a="' + attr(x.a) + '" data-id="' + attr(r.id) + '" data-mod="' + attr(m.k) + '" type="button">' + esc(x.label) + '</button>';
  });
  h += '<div class="card mt8"><div class="btn-row">' + acts + '</div></div>';
  try { (window.ND_PACKS || []).forEach(function (pk) { if (pk && typeof pk.rec === 'function') h += pk.rec(m, r) || ''; }); } catch (eP2) { }
  if (typeof domainRecExtra === 'function') { try { h += domainRecExtra(m, r) || ''; } catch (eE) { } }
  if (Array.isArray(r.parts) && r.parts.length) {
    h += '<div class="sec"><div class="sec-head"><h2>القطع المستخدمة</h2><span class="hint">' + arNum(r.parts.length) + '</span></div><div class="card tight">' +
      r.parts.map(function (x) {
        return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(arText(x.name)) + '</div><div class="l-sub">' + arNum(x.qty) + ' × ' + money(x.price) + ' · ' + esc(prettyDate(x.at)) + '</div></div><span class="mono">' + money(num(x.price) * num(x.qty)) + '</span></div>';
      }).join('') + '</div></div>';
  }
  /* روابط: سجلات موديولات تانية بتشاور على ده */
  var links = linkedTo(m.k, id);
  if (links.length) {
    var byMod = {};
    links.forEach(function (l) { (byMod[l.mod.k] = byMod[l.mod.k] || { mod: l.mod, rows: [] }).rows.push(l); });
    Object.keys(byMod).forEach(function (k) {
      var g = byMod[k];
      h += '<div class="sec"><div class="sec-head"><h2>' + esc(g.mod.label) + '</h2><span class="hint">' + arNum(g.rows.length) + '</span></div><div class="card tight">' +
        g.rows.slice(0, 20).map(function (l) {
          return '<div class="list-row" data-a="open-rec" data-id="' + attr(l.rec.id) + '" data-mod="' + attr(g.mod.k) + '"><div class="l-main"><div class="l-title">' + esc(rowTitle(g.mod, l.rec)) + '</div><div class="l-sub">' + esc(rowSub(g.mod, l.rec)) + '</div></div>' + statusBadge(g.mod, l.rec) + '</div>';
        }).join('') + '</div></div>';
    });
  }
  /* مخطط الأسنان في ملف المريض */
  if (m.k === (D().record || {}).key && D().toothChart) h += toothChartHTML(r.id);
  /* الحضور للطالب */
  if (hasAtt() && m.k === (D().record && D().record.key)) {
    var as = attSummary(r.id);
    h += '<div class="sec"><div class="sec-head"><h2>الحضور</h2><span class="hint">' + arNum(as.present + as.absent) + '</span></div><div class="card">' +
      '<div class="kv"><span class="k">مرات الحضور</span><span class="v mono">' + arNum(as.present) + '</span></div>' +
      '<div class="kv"><span class="k">مرات الغياب</span><span class="v mono">' + arNum(as.absent) + '</span></div></div></div>';
  }
  /* الدفعات والمبيعات للعميل */
  if (m.k === (D().record && D().record.key)) {
    if (hasPay()) {
      var pays = paysOf(r.id);
      h += '<div class="sec"><div class="sec-head"><h2>الدفعات</h2><span class="hint">' + arNum(pays.length) + '</span></div><div class="card tight">' +
        (pays.length ? pays.slice(0, 30).map(function (p) {
          return '<div class="list-row"><div class="l-main"><div class="l-title">' + money(p.amount) + '</div><div class="l-sub">' + esc(fullDate(p.date)) + (p.note ? ' · ' + esc(p.note) : '') + '</div></div></div>';
        }).join('') : '<div class="empty">مفيش دفعات</div>') + '</div></div>';
    }
    if (hasSales()) {
      var ss = salesOf(r.id);
      h += '<div class="sec"><div class="sec-head"><h2>المبيعات</h2><span class="hint">' + arNum(ss.length) + '</span></div><div class="card tight">' +
        (ss.length ? ss.slice(0, 30).map(function (s) {
          return '<div class="list-row"><div class="l-main"><div class="l-title">' + money(s.total) + '</div><div class="l-sub">' + esc(prettyDate(s.date)) + ' · ' + arNum(s.qty) + ' × ' + money(s.price) + ' · ' + (s.pay === 'credit' ? 'آجل' : 'كاش') + '</div></div>' +
            '<button class="btn sm" data-a="receipt" data-id="' + attr(s.id) + '" type="button">إيصال</button></div>';
        }).join('') : '<div class="empty">مفيش مبيعات</div>') + '</div></div>';
    }
  }
  try { h += personBlock(m, r); } catch (eP) { }
  return h;
}

/* ============================================================
   تذكير الصيانة بيتكتب على العميل كمان
   ------------------------------------------------------------
   أمر شغل فيه «تذكير الصيانة الجاية» + مربوط بعميل → التاريخ بيتنقل
   لسجل العميل، فالتذكير في الرئيسية بيفضل شغال حتى بعد ما الأمر يتقفل.
   ============================================================ */
function carryMaintenance(mod, r) {
  if (!mod || !r) return false;
  var nf = (mod.fields || []).filter(function (f) { return f.k === 'nextService'; })[0];
  if (!nf || !r.nextService) return false;
  var refF = (mod.fields || []).filter(function (f) {
    if (f.type !== 'ref' || !f.mod) return false;
    var cm = MODS().filter(function (x) { return x.k === f.mod; })[0];
    return cm && (cm.fields || []).some(function (x) { return x.k === 'nextService'; });
  })[0];
  if (!refF) return false;
  var cust = mrec(refF.mod, r[refF.k]);
  if (!cust || !cust.id) return false;
  var cur = cust.nextService ? String(cust.nextService) : '';
  if (String(r.nextService) > cur) { cust.nextService = r.nextService; return true; }
  return false;
}
