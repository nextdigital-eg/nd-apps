/* ================== وحدة الحملات ==================
   سجل عملاء + أقسام محسوبة + واتساب بضغطة (بدون إرسال أوتوماتيك) + قوالب + منع تكرار ٧ أيام + تصدير.
   v2: بقت بتقرا من فهرس المحرّك (سريعة على آلاف السجلات) وبتشتغل مع موديول العملاء لو موجود. */

var CAMP_TPL_DEFAULT = {
  reminder: 'أهلاً {name}، إحنا في {shop}. حسابك عندنا {due}. لو تحب نراجعه أي وقت تحت أمرنا.',
  offer: 'أهلاً {name}، عندنا عرض الشهر في {shop}. لو حابب تعرف التفاصيل ابعتنى.',
  thanks: 'شكراً {name} على زيارتك لـ{shop}. نورتنا، ومستنيينك تاني.',
  birth: 'كل سنة وانت طيب يا {name}! من {shop}، خصم بسيط كهدية مننا لو حبيت.'
};
var CAMP_TPL_NAMES = { reminder: 'تذكير بالحساب', offer: 'عرض', thanks: 'شكر بعد زيارة', birth: 'عيد ميلاد' };

function campStore() {
  if (!DB.meta) DB.meta = {};
  if (!DB.meta.camp || typeof DB.meta.camp !== 'object') DB.meta.camp = { tpl: {}, log: [] };
  var c = DB.meta.camp;
  if (!c.tpl || typeof c.tpl !== 'object') c.tpl = {};
  if (!Array.isArray(c.log)) c.log = [];
  return c;
}
function campTpl(kind) {
  var c = campStore(), k = kind || 'reminder';
  return String(c.tpl[k] || CAMP_TPL_DEFAULT[k] || CAMP_TPL_DEFAULT.reminder);
}
function campTplSave(kind, text) {
  var c = campStore(), t = String(text == null ? '' : text).trim();
  if (!t) delete c.tpl[kind]; else c.tpl[kind] = t.slice(0, 600);
  save();
}
function campPhone(phone) {
  var d = normDigits(String(phone == null ? '' : phone)).replace(/[^0-9]/g, '');
  if (!d) return '';
  if (d.indexOf('0020') === 0) d = d.slice(2);
  else if (d.indexOf('00') === 0) d = d.slice(2);
  if (d.indexOf('20') === 0 && d.length === 12) return d;
  if (/^01[0125]\d{8}$/.test(d)) return '20' + d.slice(1);
  if (/^1[0125]\d{8}$/.test(d)) return '20' + d;
  if (d.length >= 11 && d.length <= 15) return d;
  return '';
}
function campWaLink(phone, msg) {
  var p = campPhone(phone);
  if (!p) return '';
  return 'https://wa.me/' + p + '?text=' + encodeURIComponent(msg);
}
function campBook() { if (!Array.isArray(DB.customers)) DB.customers = []; return DB.customers; }
function campPhoneField(mod) {
  var fs = mfields(mod || MODS()[0]);
  var f = fs.filter(function (x) { return x.type === 'tel'; })[0];
  if (f) return f;
  return fs.filter(function (x) { return /phone|mobile|whats|tel|موبايل|تليفون|هاتف|واتس/i.test(String(x.k) + ' ' + String(x.label || '')); })[0] || null;
}
function campBirthField(mod) {
  return mfields(mod || MODS()[0]).filter(function (x) { return /birth|bday|ميلاد/i.test(String(x.k) + ' ' + String(x.label || '')); })[0] || null;
}
/* كل العملاء: سجل العملاء + سجلات التطبيق اللي فيها موبايل — بفهرس واحد */
function campCustomers() {
  var out = [], ix = index();
  campBook().forEach(function (c) {
    out.push({ id: c.id, name: String(c.name || ''), phone: String(c.phone || ''), birth: String(c.birth || ''), since: String(c.since || ''), last: String(c.last || ''), due: num(c.due), src: 'book' });
  });
  var mods = [MODS()[0]];
  var cm = customerMod();
  if (cm && cm.k !== mods[0].k) mods.push(cm);
  mods.forEach(function (m) {
    var pf = campPhoneField(m);
    if (!pf) return;
    var bf = campBirthField(m);
    mrecs(m.k).forEach(function (r) {
      var ph = String(r[pf.k] || '').trim();
      if (!ph) return;
      out.push({
        id: r.id, name: mtitle(m, r), phone: ph,
        birth: bf ? String(r[bf.k] || '') : '',
        since: r.since ? String(r.since).slice(0, 10) : String(r[m.date] || '').slice(0, 10),
        last: ix.lastBy[r.id] || (r.since ? String(r.since).slice(0, 10) : ''),
        due: m.k === (D().record || {}).key ? totals(r).due : num(r[m.price] || 0),
        src: 'rec', mod: m.k
      });
    });
  });
  return out;
}
function campGet(id) { return campCustomers().filter(function (c) { return c.id === id; })[0] || null; }
function campCustSave(id, data) {
  var b = campBook(), c = id ? b.filter(function (x) { return x.id === id; })[0] : null;
  if (!c) { c = { id: uid('cu'), since: todayISO() }; b.push(c); }
  c.name = String(data.name || '').trim().slice(0, 60);
  c.phone = String(data.phone || '').trim().slice(0, 24);
  c.birth = String(data.birth || '').trim().slice(0, 10);
  c.last = String(data.last || '').trim().slice(0, 10);
  if (data.since) c.since = String(data.since).slice(0, 10);
  c.due = num(data.due);
  save();
  return c.id;
}
function campCustDel(id) { DB.customers = campBook().filter(function (x) { return x.id !== id; }); save(); }
function campVisit(id) {
  var c = campBook().filter(function (x) { return x.id === id; })[0];
  if (!c) return;
  c.last = todayISO();
  save();
}
function campSegs() {
  var t = todayISO(), c30 = shiftISO(t, -30), c60 = shiftISO(t, -60), mo = t.slice(5, 7);
  var list = campCustomers();
  var out = { due: [], gone30: [], gone60: [], fresh: [], birth: [], all: list };
  list.forEach(function (c) {
    if (c.due > 0) out.due.push(c);
    if (c.since && c.since >= c30) out.fresh.push(c);
    if (c.last && c.last < c30) out.gone30.push(c);
    if (c.last && c.last < c60) out.gone60.push(c);
    if (c.birth && c.birth.length >= 7 && c.birth.slice(5, 7) === mo) out.birth.push(c);
  });
  return out;
}
function campSegList() {
  var s = campSegs();
  return [
    { k: 'due', t: 'عليه فلوس', h: 'عملاء عليهم مستحق', list: s.due },
    { k: 'gone30', t: 'مش جاي من ٣٠ يوم', h: 'اختفوا من شهر', list: s.gone30 },
    { k: 'gone60', t: 'مش جاي من ٦٠ يوم', h: 'اختفوا من شهرين', list: s.gone60 },
    { k: 'fresh', t: 'عملاء جداد', h: 'أول زيارة في آخر ٣٠ يوم', list: s.fresh },
    { k: 'birth', t: 'عيد ميلاده الشهر ده', h: 'من تاريخ الميلاد', list: s.birth },
    { k: 'all', t: 'كل العملاء', h: 'القايمة كاملة', list: s.all }
  ];
}
function campLogOf(recId) {
  var c = campStore();
  return c.log.filter(function (x) { return x.recId === recId; }).sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); })[0] || null;
}
function campSentWithin7(recId) {
  var e = campLogOf(recId);
  if (!e) return false;
  return String(e.date) >= shiftISO(todayISO(), -6);
}
function campLogAdd(recId, kind) {
  var c = campStore(), t = todayISO();
  var same = c.log.filter(function (x) { return x.recId === recId && x.date === t; })[0];
  if (same) same.kind = kind; else c.log.push({ recId: recId, date: t, kind: kind });
  if (c.log.length > 800) c.log = c.log.slice(-800);
  save();
}
function campDayMonth(iso) {
  if (!iso) return '';
  var p = String(iso).split('-');
  if (p.length < 3) return '';
  return arNum(Number(p[2])) + ' ' + MONTHS[Number(p[1]) - 1];
}
function campFill(kind, c) {
  var shop = (DB.settings || {}).name || D().name;
  return campTpl(kind)
    .replace(/\{name\}/g, c.name || '')
    .replace(/\{shop\}/g, shop)
    .replace(/\{due\}/g, c.due > 0 ? money(c.due) : 'مفيش مستحق')
    .replace(/\{last\}/g, c.last ? fullDate(c.last) : 'لسه مفيش');
}
function campRowHTML(c, segKey) {
  var ok = campPhone(c.phone), sent = campLogOf(c.id);
  return '<div class="camp-row">' +
    '<div class="camp-info"><div class="camp-name">' + esc(c.name || 'من غير اسم') + '</div>' +
    '<div class="camp-meta mono">' + (ok ? esc((typeof maskVal === 'function' && typeof exAllowed === 'function' && !exAllowed()) ? maskVal(ok) : ok) : '<span class="bad">رقم غير صالح</span>') + '</div>' +
    '<div class="camp-meta">' + (c.last ? 'آخر زيارة ' + esc(fullDate(c.last)) : 'مفيش زيارات') +
    (c.due > 0 ? ' · عليه <b class="mono">' + money(c.due) + '</b>' : '') +
    (sent ? ' · <span class="camp-sent">اتبعتله ' + esc(campDayMonth(sent.date)) + '</span>' : '') + '</div></div>' +
    '<div class="camp-acts">' +
    (ok
      ? '<button class="btn sm primary" data-a="camp-wa" data-id="' + attr(c.id) + '" data-seg="' + attr(segKey) + '" type="button">واتساب</button>'
      : '<button class="btn sm" disabled type="button">رقم غير صالح</button>') +
    (c.src === 'book' ? '<button class="btn sm soft" data-a="camp-edit" data-id="' + attr(c.id) + '" type="button">تعديل</button>' : '') +
    '</div></div>';
}
function viewCampaigns() {
  var segs = campSegList(), showAll = !!UI.campShow, seg = UI.campSeg;
  var h = '<div class="sec"><div class="sec-head"><h2>الحملات</h2>' +
    '<span class="hint">' + (showAll ? 'بنعرض اللي اتبعتله' : 'بنستثني اللي اتبعتله آخر ٧ أيام') + '</span></div>';
  h += '<div class="btn-row">' +
    '<button class="btn sm primary" data-a="camp-new" type="button">ضيف عميل</button>' +
    '<button class="btn sm soft" data-a="camp-show" type="button">' + (showAll ? 'استثني المُرسل' : 'اعرض المُرسل كمان') + '</button>' +
    '<button class="btn sm soft" data-a="camp-tpl" type="button">قوالب الرسائل</button>' +
    '<button class="btn sm soft" data-a="camp-csv" data-seg="' + attr(seg || 'all') + '" type="button">تصدير CSV</button></div></div>';
  if (!seg) {
    h += '<div class="camp-grid">' + segs.map(function (s) {
      return '<button class="camp-card" data-a="camp-seg" data-seg="' + attr(s.k) + '" type="button">' +
        '<div class="camp-count mono">' + arNum(s.list.length) + '</div>' +
        '<div class="camp-title">' + esc(s.t) + '</div>' +
        '<div class="camp-hint">' + esc(s.h) + '</div></button>';
    }).join('') + '</div>';
    h += '<p class="hintline">الأرقام محسوبة من عملاء التطبيق نفسه. مفيش إرسال أوتوماتيك: كل عميل بتفتحله واتساب بنفسك وبتدوس إرسال.</p>';
    return h;
  }
  var cur = segs.filter(function (s) { return s.k === seg; })[0] || segs[segs.length - 1];
  var list = cur.list.filter(function (c) { return showAll || !campSentWithin7(c.id); });
  h += '<div class="sec"><div class="sec-head"><h2>' + esc(cur.t) + '</h2>' +
    '<span class="hint">' + arNum(list.length) + ' من ' + arNum(cur.list.length) + '</span></div>' +
    '<div class="btn-row"><button class="btn sm" data-a="camp-seg" data-seg="" type="button">كل الأقسام</button></div></div>';
  h += list.length ? list.slice(0, LIST_LIMIT).map(function (c) { return campRowHTML(c, cur.k); }).join('')
    : '<p class="hintline">مفيش حد في القسم ده دلوقتي.</p>';
  return h;
}
function campCustSheet(id) {
  var c = id ? campGet(id) : null;
  var d = c || { name: '', phone: '', birth: '', last: '', due: '' };
  openSheet(sheetHead(id ? 'تعديل عميل' : 'عميل جديد') +
    '<div class="field"><label for="cu-name">الاسم</label><input id="cu-name" value="' + attr(d.name) + '"></div>' +
    '<div class="field"><label for="cu-phone">الموبايل</label><input id="cu-phone" type="tel" inputmode="numeric" dir="ltr" value="' + attr(d.phone) + '"></div>' +
    '<div class="field"><label for="cu-birth">تاريخ الميلاد (اختياري)</label><input id="cu-birth" type="date" value="' + attr(d.birth) + '"></div>' +
    '<div class="field"><label for="cu-last">آخر زيارة</label><input id="cu-last" type="date" value="' + attr(d.last) + '"></div>' +
    '<div class="field"><label for="cu-due">عليه فلوس (جنيه)</label><input id="cu-due" inputmode="decimal" value="' + attr(d.due) + '"></div>' +
    '<div class="btn-row"><button class="btn primary" data-a="camp-cust-save" data-id="' + attr(id || '') + '" type="button">حفظ</button>' +
    (id ? '<button class="btn soft" data-a="camp-visit" data-id="' + attr(id) + '" type="button">سجّل زيارة النهاردة</button>' : '') +
    (id ? '<button class="btn danger" data-a="camp-del" data-id="' + attr(id) + '" type="button">امسح</button>' : '') +
    '<button class="btn" data-a="close-sheet" type="button">إلغاء</button></div>', 'عميل');
}
function campWaSheet(id) {
  var c = campGet(id), ok = c && campPhone(c.phone);
  if (!ok) { toast('رقم غير صالح', true); return; }
  var kinds = ['reminder', 'offer', 'thanks', 'birth'];
  if (!(c.due > 0)) kinds = kinds.filter(function (k) { return k !== 'reminder'; });
  var first = kinds[0];
  openSheet(sheetHead('واتساب لـ' + c.name) +
    '<div class="hintline mono">' + esc(ok) + '</div>' +
    '<div class="field"><label for="camp-kind">نوع الرسالة</label><select id="camp-kind">' +
    kinds.map(function (k) { return '<option value="' + k + '">' + esc(CAMP_TPL_NAMES[k]) + '</option>'; }).join('') +
    '</select></div>' +
    '<div class="field"><label for="camp-text">الرسالة (تقدر تعدلها قبل الإرسال)</label><textarea id="camp-text" rows="5">' + esc(campFill(first, c)) + '</textarea></div>' +
    '<div class="btn-row"><button class="btn primary" data-a="camp-open" data-id="' + attr(id) + '" type="button">افتح واتساب</button>' +
    '<button class="btn" data-a="close-sheet" type="button">إلغاء</button></div>' +
    '<p class="hintline">إحنا بنفتحلك المحادثة بس. الإرسال بيدك انت.</p>', 'واتساب');
  window.__campKind = first;
  var sel = $('#camp-kind'), tx = $('#camp-text');
  if (sel) sel.onchange = function () { window.__campKind = sel.value; tx.value = campFill(sel.value, c); };
}
function campTplSheet() {
  var kinds = ['reminder', 'offer', 'thanks', 'birth'];
  openSheet(sheetHead('قوالب الرسائل') +
    kinds.map(function (k) {
      return '<div class="field"><label for="tpl-' + k + '">' + esc(CAMP_TPL_NAMES[k]) + '</label>' +
        '<textarea id="tpl-' + k + '" rows="3">' + esc(campTpl(k)) + '</textarea></div>';
    }).join('') +
    '<p class="hintline">{name} و{shop} و{due} بيتغيروا لوحدهم لكل عميل. سيبهم زي ما هما.</p>' +
    '<div class="btn-row"><button class="btn primary" data-a="camp-tpl-save" type="button">حفظ القوالب</button>' +
    '<button class="btn" data-a="close-sheet" type="button">إلغاء</button></div>', 'قوالب الرسائل');
}
function campCSV(segKey) {
  var segs = campSegList(), seg = segs.filter(function (s) { return s.k === (segKey || 'all'); })[0] || segs[segs.length - 1];
  var rows = [['الاسم', 'الرقم', 'آخر زيارة', 'الرصيد', 'القسم']];
  seg.list.forEach(function (c) { rows.push([c.name, campPhone(c.phone) || c.phone, c.last || '', String(c.due || 0), seg.t]); });
  return csvText(rows);
}
function campDownload(segKey) {
  var csv = campCSV(segKey), name = 'campaign-' + (segKey || 'all') + '-' + todayISO() + '.csv';
  if (download(name, csv, 'text/csv;charset=utf-8')) toast('اتنزل الملف');
}

/* ============================================================
   رسائل واتساب جاهزة — قوالب بتتعبأ من بيانات السجل
   مفيش إرسال تلقائي: بتفتح واتساب والنص جاهز والمحل يبعت بإيده.
   ============================================================ */
function waRecPhone(mod, r) {
  var tel = (mfields(mod) || []).filter(function (f) { return f.type === 'tel'; })[0];
  if (tel && r[tel.k]) return String(r[tel.k]);
  var ref = (mfields(mod) || []).filter(function (f) {
    if (f.type !== 'ref' || !f.mod) return false;
    var cm = MODS().filter(function (x) { return x.k === f.mod; })[0];
    return cm && (cm.fields || []).some(function (x) { return x.type === 'tel'; });
  })[0];
  if (ref && r[ref.k]) {
    var cm2 = modOf(ref.mod), c2 = mrec(ref.mod, r[ref.k]);
    var tel2 = (cm2.fields || []).filter(function (f) { return f.type === 'tel'; })[0];
    if (tel2 && c2[tel2.k]) return String(c2[tel2.k]);
  }
  return '';
}
function waCtx(mod, r) {
  var st = DB.settings || {};
  var dateF = (mfields(mod) || []).filter(function (f) { return f.type === 'date'; })[0];
  var timeF = (mfields(mod) || []).filter(function (f) { return f.type === 'time'; })[0];
  var priceF = (mfields(mod) || []).filter(function (f) { return f.money; })[0];
  var cust = '';
  try { cust = partyName(r, mod) || ''; } catch (e) { cust = ''; }
  var it = itemsTotal(r, 'items');
  return {
    shop: String(st.name || D().name || ''),
    name: cust || (r[titleKey()] || ''),
    title: (mod.k === (D().record || {}).key) ? recTitle(r) : rowTitle(mod, r),
    date: dateF && r[dateF.k] ? fullDate(r[dateF.k]) : '',
    time: timeF && r[timeF.k] ? String(r[timeF.k]).slice(0, 5) : '',
    amount: priceF && r[priceF.k] ? money(num(r[priceF.k])) : '',
    total: it ? money(it.total) : '',
    next: r.nextService ? fullDate(r.nextService) : '',
    phone: waRecPhone(mod, r)
  };
}
function waTemplates() {
  return [
    { k: 'confirm', label: 'تأكيد موعد', build: function (c) {
      return 'أهلاً ' + c.name + '،\nموعدك في ' + c.shop + ' ' + (c.date ? 'يوم ' + c.date : '') + (c.time ? ' الساعة ' + c.time : '') + '.\nمستنيينك، ولو محتاج تغيّر الميعاد كلمنا.';
    } },
    { k: 'remind', label: 'تذكير قبل الموعد', build: function (c) {
      return 'تذكير ودّي من ' + c.shop + ':\nفاكرينك ' + (c.date ? 'يوم ' + c.date : 'قريب') + (c.time ? ' الساعة ' + c.time : '') + '.\nلو الميعاد مش مناسب، رد علينا ونغيّره.';
    } },
    { k: 'thanks', label: 'شكر بعد الزيارة', build: function (c) {
      return 'شكراً ' + c.name + '،\nنورت ' + c.shop + '. لو الخدمة عجبتك قول لأصحابك، ولو فيه أي حاجة مش عاجبتك قولها لنا الأول.';
    } },
    { k: 'maint', label: 'متابعة صيانة', build: function (c) {
      return 'أهلاً ' + c.name + '،\nمن ' + c.shop + ': ميعاد الصيانة الجاية ' + (c.next ? c.next : 'قرب') + '.\nتحب نحجزلك ميعاد؟';
    } },
    { k: 'due', label: 'تذكير بمبلغ متبقي', build: function (c) {
      return 'أهلاً ' + c.name + '،\nمن ' + c.shop + ': فاضل ' + (c.amount || c.total || 'مبلغ') + ' على حسابك.\nلو تحب نبعتهالك على واتساب أو تستلمها في المحل، قولنا.';
    } }
  ];
}
function waTplSheet(mod, id) {
  var r = mrec(mod.k, id), c = waCtx(mod, r);
  return openSheet(sheetHead('رسالة واتساب') +
    '<div class="note mb8">' + (c.phone ? 'هتفتح واتساب على رقم ' + esc(c.phone) + ' والنص جاهز — انت اللي بتبعت.' : 'مفيش رقم على السجل ده — ضيف موبايل الأول.') + '</div>' +
    waTemplates().map(function (t) {
      return '<button class="btn block mb8" data-a="wa-tpl" data-k="' + attr(t.k) + '" data-id="' + attr(id) + '" data-mod="' + attr(mod.k) + '" type="button">' + esc(t.label) + '</button>';
    }).join('') +
    '<div class="btn-row mt8"><button class="btn block" data-a="close-sheet" type="button">إلغاء</button></div>', 'رسالة واتساب');
}
function waTplSend(kind, mod, id) {
  var r = mrec(mod.k, id), c = waCtx(mod, r);
  var t = waTemplates().filter(function (x) { return x.k === kind; })[0];
  if (!t) return { ok: false, err: 'قالب مش موجود' };
  var msg = t.build(c);
  var link = campWaLink(c.phone, msg);
  if (!link) return { ok: false, err: 'مفيش رقم موبايل على السجل', msg: msg };
  try { window.open(link, '_blank'); } catch (e) { location.href = link; }
  return { ok: true, msg: msg, link: link };
}
