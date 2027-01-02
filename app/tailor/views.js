/* ===== واجهات المصنع v2 — من نفس الكود لكل مجال ===== */
function recWord(n) {
  var u = D().units || { one: 'سجل', many: 'سجلات' };
  if (n === 1) return u.one || 'سجل';
  if (n === 2) return u.two || (arNum(2) + ' ' + (u.many || 'سجلات'));
  if (n >= 3 && n <= 10) return arNum(n) + ' ' + (u.many || 'سجلات');
  return arNum(n) + ' ' + (u.one || 'سجل');
}
function val(r, f) {
  var v = r[f.k];
  if (v == null || v === '') return '—';
  if (f.money) return money(v);
  if (f.type === 'date') return fullDate(v);
  if (f.type === 'num') return arNum(v);
  return String(v);
}
function recTitle(r) { return r[titleKey()] || 'بدون اسم'; }
function badgeOf(r) {
  if (hasStock()) {
    if (qtyOf(r) <= 0) return '<span class="st noshow">خلص</span>';
    if (isExpired(r)) return '<span class="st noshow">منتهي</span>';
    if (isNearExp(r)) return '<span class="st booked">قرب ينتهي</span>';
    if (isLow(r)) return '<span class="st booked">ناقص</span>';
    return '';
  }
  var t = totals(r);
  if (t.due > 0) return '<span class="st noshow">' + money(t.due) + '</span>';
  if (hasAtt() && isHere(r.id)) return '<span class="st done">حاضر</span>';
  return '<span class="st done">منتظم</span>';
}
function subOf(r) {
  var parts = [];
  if (subKey() && r[subKey()]) parts.push(String(r[subKey()]));
  if (hasStock() && isStockMod()) parts.push('المخزون ' + arNum(qtyOf(r)) + ' · ' + money(r[st().price || 'price']));
  else { var f = feeField(); if (f && num(r[f.k]) > 0) parts.push(f.label + ' ' + money(r[f.k])); }
  return parts.join(' · ');
}

/* ---------- أيقونات الموديولات والتابات ----------
   كل موديول بياخد أيقونة SVG تخصه: بالمفتاح الأول، وبعدين بالنوع، وبعدين بكلمة في الاسم.
   مفيش fallback موحّد: اللي ملقاش أيقونة بياخد أيقونة من مخزون احتياطي مختلفة،
   وممنوع تابين في نفس الشاشة يطلعوا بنفس الأيقونة. */
var MOD_ICON = {
  /* عملاء وموظفين */
  staff: 'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7M2 21v-1.5A5.5 5.5 0 017.5 14h3A5.5 5.5 0 0116 19.5V21M17 4.5a3.5 3.5 0 010 7M18 14h.5a4.5 4.5 0 014.5 4.5V21',
  team: 'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7M2 21v-1.5A5.5 5.5 0 017.5 14h3A5.5 5.5 0 0116 19.5V21M17 4.5a3.5 3.5 0 010 7M18 14h.5a4.5 4.5 0 014.5 4.5V21',
  customers: 'M12 12a4 4 0 100-8 4 4 0 000 8M4 21v-1a6 6 0 016-6h4a6 6 0 016 6v1',
  clients: 'M12 12a4 4 0 100-8 4 4 0 000 8M4 21v-1a6 6 0 016-6h4a6 6 0 016 6v1',
  patients: 'M12 21a9 9 0 100-18 9 9 0 000 18M7 12h3l2-3 2 5 1-2h2',
  students: 'M3 9l9-4 9 4-9 4zM7 11v5c0 1 2 2 5 2s5-1 5-2v-5M21 9v5',
  members: 'M3 6h18v12H3zM8 13a2 2 0 100-4 2 2 0 000 4M5 16c0-1.5 1.5-2 3-2s3 .5 3 2M14 10h4M14 14h3',
  teachers: 'M3 9l9-4 9 4-9 4zM7 11v5c0 1 2 2 5 2s5-1 5-2v-5M21 9v5',
  trainers: 'M3 9l9-4 9 4-9 4zM7 11v5c0 1 2 2 5 2s5-1 5-2v-5M21 9v5',
  translators: 'M12 21a9 9 0 100-18 9 9 0 000 18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  agents: 'M4 8h16v11H4zM9 8V6a1 1 0 011-1h4a1 1 0 011 1v2M4 13h16',
  suppliers: 'M3 8h11v9H3zM14 11h4l3 3v3h-7M6 20a2 2 0 100-4 2 2 0 000 4M18 20a2 2 0 100-4 2 2 0 000 4',

  /* مواعيد وحصص */
  appts: 'M7 3v4M17 3v4M3 9h18M5 5h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2',
  visits: 'M13 4a2 2 0 100-4 2 2 0 000 4M12 8l-3 3v4M12 8l3 2 1 4M9 21l1-6M15 21l-1-6',
  sessions: 'M12 21a9 9 0 100-18 9 9 0 000 18M12 7v5l4 2',
  schedule: 'M7 3v4M17 3v4M3 9h18M5 5h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2M8 13h3M8 17h3',
  deadlines: 'M12 21a7 7 0 100-14 7 7 0 000 14M12 10v4l3 2M5 4L3 6M19 4l2 2',
  homeVisits: 'M3 11l9-8 9 8M5 10v10h14V10M12 17a2 2 0 100-4 2 2 0 000 4M9 17v-1a3 3 0 016 0v1',
  exams: 'M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6zM12 15a3 3 0 100-6 3 3 0 000 6',
  halaqat: 'M4 4h7v16H4zM13 4h7v16h-7zM11 4v16',
  shifts: 'M12 21a9 9 0 100-18 9 9 0 000 18M12 7v5l4 2',

  /* خطط وروشتات ومتابعة */
  plans: 'M9 4h6v3H9zM7 4H5v17h14V4h-2M9 12h6M9 16h4',
  tasks: 'M5 3h14a1 1 0 011 1v16a1 1 0 01-1 1H5a1 1 0 01-1-1V4a1 1 0 011-1M8 12l3 3 5-6',
  procs: 'M9 4h6v3H9zM7 4H5v17h14V4h-2M9 12h6M9 16h4',
  treatments: 'M8 3c2 0 3 1 4 1s2-1 4-1 3 2 3 5c0 4-2 4-2 7s-1 6-2 6-1-4-2-4-1 4-2 4-2-3-2-6-2-3-2-7c0-3 1-5 3-5',
  rx: 'M14.5 3.5l6 6a4 4 0 01-5.7 5.7l-6-6a4 4 0 015.7-5.7M11.5 6.5l6 6',
  vaccines: 'M17 3l4 4M15 5l4 4M13 7l4 4-8 8H5v-4zM11 9l4 4',
  recalls: 'M15 18H9a1 1 0 01-1-1v-1l2-2v-4a4 4 0 118 0v4l2 2v1a1 1 0 01-1 1M10 21h4',
  exercises: 'M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12',
  progress: 'M4 19V5M4 19h16M7 15l4-5 3 3 4-6',
  certs: 'M12 14a5 5 0 100-10 5 5 0 000 10M8.5 13L7 22l5-3 5 3-1.5-9',
  courses: 'M4 4h7v16H4zM13 4h7v16h-7zM11 4v16',
  school: 'M3 21V9l9-5 9 5v12M9 21v-6h6v6M3 21h18',
  tests: 'M9 3h6M10 3v5l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3M7.5 15h9',
  lens: 'M3 14a3 3 0 116 0 3 3 0 01-6 0M15 14a3 3 0 116 0 3 3 0 01-6 0M9 14h6M3 14V9M21 14V9',

  /* أوردرات وشغل */
  orders: 'M3 4h2l2.5 11h11L21 7H6M9 20a1 1 0 100-2 1 1 0 000 2M18 20a1 1 0 100-2 1 1 0 000 2',
  jobs: 'M14.5 3a5 5 0 00-4.7 6.8L3 16.6V21h4.4l6.8-6.8A5 5 0 0021 9.5l-3 1.5-2.5-2.5z',
  tickets: 'M3 9V7h18v2a2 2 0 000 4v2H3v-2a2 2 0 000-4zM9 7v12',
  repairs: 'M14.5 3a5 5 0 00-4.7 6.8L3 16.6V21h4.4l6.8-6.8A5 5 0 0021 9.5l-3 1.5-2.5-2.5z',
  printJobs: 'M7 8V3h10v5M7 18H5a1 1 0 01-1-1v-6a1 1 0 011-1h14a1 1 0 011 1v6a1 1 0 01-1 1h-2M7 14h10v7H7z',
  install: 'M15 3l6 6-3 3-2-2-7 7-3 1 1-3 7-7-2-2z',
  installs: 'M15 3l6 6-3 3-2-2-7 7-3 1 1-3 7-7-2-2z',
  projects: 'M12 3v5M6 21v-4M18 21v-4M6 17h12M6 13h12v4H6zM9 8h6v4H9z',

  /* توصيل واستلام */
  deliveries: 'M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 100-4 2 2 0 000 4M18 19a2 2 0 100-4 2 2 0 000 4',
  delivery: 'M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 100-4 2 2 0 000 4M18 19a2 2 0 100-4 2 2 0 000 4',
  moves: 'M4 8h13M14 5l3 3-3 3M20 16H7M10 13l-3 3 3 3',
  shipments: 'M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 100-4 2 2 0 000 4M18 19a2 2 0 100-4 2 2 0 000 4',
  pickups: 'M3 8l9-5 9 5v8l-9 5-9-5zM8 12l4-2 4 2M12 10V3',
  pickup: 'M13 4a2 2 0 100-4 2 2 0 000 4M12 8l-3 3v4M12 8l3 2 1 4M9 21l1-6M15 21l-1-6',
  fleet: 'M5 17a2 2 0 104 0M15 17a2 2 0 104 0M3 17V11l2-4h10l4 4h2v6h-2M5 17H3M9 17h6',
  cars: 'M5 17a2 2 0 104 0M15 17a2 2 0 104 0M3 17V11l2-4h10l4 4h2v6h-2M5 17H3M9 17h6',

  /* مخزون وخامات */
  parts: 'M12 15a3 3 0 100-6 3 3 0 000 6M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1',
  raw: 'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8',
  supplies: 'M10 3h4v3l2 3v12H8V9l2-3zM8 13h8',
  products: 'M10 3h4v3l2 3v12H8V9l2-3zM8 13h8',
  stocktake: 'M9 4h6v3H9zM7 4H5v17h14V4h-2M9 13l2 2 4-4',
  samples: 'M12 3s6 6.5 6 10a6 6 0 01-12 0c0-3.5 6-10 6-10z',
  fruit: 'M12 8c0-2 2-4 5-4 0 3-2 5-5 5M12 8c-3-1-6 1-6 5s3 8 6 8 6-4 6-8-3-6-6-5M12 4v3',
  mixes: 'M9 3h6M10 3v5l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3M7.5 15h9',
  mix: 'M12 3a9 9 0 100 18 9 9 0 000-18M12 3v9l7 5M12 12L5 17',
  batches: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5',
  runs: 'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8',
  items: 'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8',
  units: 'M8 3h8a1 1 0 011 1v16a1 1 0 01-1 1H8a1 1 0 01-1-1V4a1 1 0 011-1M11 18h2',
  devices: 'M8 3h8a1 1 0 011 1v16a1 1 0 01-1 1H8a1 1 0 01-1-1V4a1 1 0 011-1M11 18h2',
  kitchen: 'M12 3s5 4 5 8a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 1 0 1-4 1-7z',
  recipes: 'M6 3h12v18l-6-4-6 4zM9 8h6M9 12h6',
  paper: 'M6 3h9l3 3v15H6zM9 8h6M9 12h6M9 16h4',
  tables: 'M3 9h18M6 9v11M18 9v11M6 14h12',

  /* فلوس وفواتير */
  invoices: 'M6 3h12a1 1 0 011 1v16l-3-2-3 2-3-2-3 2V4a1 1 0 011-1zM9 8h6M9 12h6',
  fees: 'M2 7h20v10H2zM12 15a3 3 0 100-6 3 3 0 000 6M5 10h.01M19 14h.01',
  payments: 'M3 6h18v12H3zM3 10h18M7 14h3',
  payroll: 'M2 7h20v10H2zM12 15a3 3 0 100-6 3 3 0 000 6M5 10h.01M19 14h.01',
  expenses: 'M3 7h16a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2zM3 7V6a2 2 0 012-2h11M17 13h.01',
  installments: 'M3 6h18v12H3zM3 10h18M7 14h3M16 14h1',
  prices: 'M20 4h-6L3 15l6 6L20 10zM15 6h.01',
  quotes: 'M6 3h9l4 4v14H6zM9 9h6M9 13h6M9 17h4',
  discount: 'M6 18L18 6M8 6a2 2 0 100 4 2 2 0 000-4M16 14a2 2 0 100 4 2 2 0 000-4',
  offers: 'M6 18L18 6M8 6a2 2 0 100 4 2 2 0 000-4M16 14a2 2 0 100 4 2 2 0 000-4',
  calc: 'M6 3h12a1 1 0 011 1v16a1 1 0 01-1 1H6a1 1 0 01-1-1V4a1 1 0 011-1M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01',
  declarations: 'M14 3H7a1 1 0 00-1 1v16a1 1 0 001 1h10a1 1 0 001-1V7zM14 3v4h4M9 14l2 2 4-4',
  docs: 'M3 6h6l2 2h10v11H3z',
  meters: 'M12 21a9 9 0 110-18 9 9 0 010 18M12 12l4-4M12 12h.01',

  /* بيع وتجارة */
  purchases: 'M3 6h11l-1 9H6zM3 6L2 3H0M6 20a1 1 0 100-2 1 1 0 000 2M14 20a1 1 0 100-2 1 1 0 000 2M15 9h7M18.5 5.5v7',
  returns: 'M4 10h11a4 4 0 010 8H9M4 10l4-4M4 10l4 4',
  waste: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6',
  sizes: 'M3 9l6-6 12 12-6 6zM8 8l2 2M11 5l2 2M5 11l2 2',
  cuts: 'M6 6a2 2 0 100 4 2 2 0 000-4M6 14a2 2 0 100 4 2 2 0 000-4M8 8l12 12M20 4L8 16',
  seasons: 'M4 20c8 2 14-4 14-12V4h-4C6 4 2 10 4 20zM4 20l8-8',
  tradein: 'M4 8h13M14 5l3 3-3 3M20 16H7M10 13l-3 3 3 3',
  occasions: 'M4 20h16M5 20v-6a2 2 0 012-2h10a2 2 0 012 2v6M9 12V9M12 12V9M15 12V9M9 6a1 1 0 100-2 1 1 0 000 2M12 6a1 1 0 100-2 1 1 0 000 2M15 6a1 1 0 100-2 1 1 0 000 2',
  extras: 'M5 3h14a1 1 0 011 1v16a1 1 0 01-1 1H5a1 1 0 01-1-1V4a1 1 0 011-1M12 8v8M8 12h8',
  warranty: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4',
  incidents: 'M12 3l9 16H3zM12 9v5M12 17h.01',
  leads: 'M12 21a9 9 0 100-18 9 9 0 000 18M12 16a4 4 0 100-8 4 4 0 000 8M12 13a1 1 0 100-2 1 1 0 000 2',
  age: 'M12 21a9 9 0 110-18 9 9 0 010 18M12 12l4-4M12 12h.01',
  daily: 'M12 17a5 5 0 100-10 5 5 0 000 10M12 2v2M12 20v2M4 12H2M22 12h-2M6 6L4.5 4.5M19.5 19.5L18 18M18 6l1.5-1.5M4.5 19.5L6 18',
  contracts: 'M14 3H7a1 1 0 00-1 1v16a1 1 0 001 1h5M14 3v4h4M20 12l-6 6-3 1 1-3 6-6z',
  packages: 'M4 9h16v4H4zM5 13v8h14v-8M12 9v12M12 9C9 9 7 8 7 6a2 2 0 014 0c0 2 1 3 1 3M12 9c3 0 5-1 5-3a2 2 0 00-4 0c0 2-1 3-1 3',
  subs: 'M4 9a5 5 0 015-5h9M18 4l-3-2M18 4l-3 2M20 15a5 5 0 01-5 5H6M6 20l3 2M6 20l3-2',
  services: 'M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z',
  powers: 'M14 3H7a1 1 0 00-1 1v16a1 1 0 001 1h5M14 3v4h4M20 12l-6 6-3 1 1-3 6-6z',
  progressBar: 'M4 19V5M4 19h16M7 15l4-5 3 3 4-6'
};
/* مخزون احتياطي: أيقونات مختلفة بتتوزع لو حصل تعارض أو مفيش أيقونة مناسبة */
var ICON_RESERVE = [
  'M4 5h16v14H4zM4 10h16M10 10v9',
  'M12 3l8 4v10l-8 4-8-4V7zM12 11v10M4 7l8 4 8-4',
  'M3 12h4l2-5 3 10 2-5h4',
  'M7 4h10v6a5 5 0 01-10 0zM12 15v4M8 21h8',
  'M6 3h12v18H6zM9 7h6M9 11h6M9 15h3',
  'M4 12a8 8 0 1116 0 8 8 0 01-16 0M8 12h8M12 8v8',
  'M12 3v18M3 12h18M5 5l14 14M19 5L5 19',
  'M5 7h14l-2 13H7zM9 7V4h6v3M9 11v5M15 11v5',
  'M4 6h7l9 9-4 4-9-9zM7 9l2 2',
  'M3 20V9l4-3 4 3v11M13 20V5l4-2 4 2v15M3 20h18'
];
var ICON_BY_TYPE = {
  customer: MOD_ICON.customers,
  appt: MOD_ICON.appts,
  job: MOD_ICON.jobs,
  part: MOD_ICON.parts,
  group: 'M8 11a3 3 0 100-6 3 3 0 000 6M2 21v-1a5 5 0 015-5h2a5 5 0 015 5v1M17 8a3 3 0 110 6M22 21v-1a5 5 0 00-4-4.9',
  contract: MOD_ICON.contracts,
  service: MOD_ICON.services,
  staff: MOD_ICON.staff,
  record: 'M4 6h16M4 12h16M4 18h10',
  car: MOD_ICON.cars,
  invoice: MOD_ICON.invoices,
  stock: 'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8',
  asset: MOD_ICON.units,
  contract2: MOD_ICON.contracts,
  pickup: MOD_ICON.pickups,
  install: MOD_ICON.install,
  flow: 'M4 8h13M14 5l3 3-3 3M20 16H7M10 13l-3 3 3 3',
  sched: MOD_ICON.appts,
  recur: MOD_ICON.subs,
  list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01'
};
/* كلمات مفتاحية إنجليزية/عربية — احتياطي أخير قبل المخزون */
var ICON_BY_WORD = [
  [/recall|متابع|تذكير/i, 'recalls'],
  [/rx|prescri|روشت|وصف/i, 'rx'],
  [/plan|خطة|خطط/i, 'plans'],
  [/staff|doctor|tech|موظف|فني|طبيب|أطباء|مدرس|مدرب|خبير/i, 'staff'],
  [/supplier|vendor|مورد/i, 'suppliers'],
  [/purchas|توريد|مشتري/i, 'purchases'],
  [/waste|تالف|مرتجع|هالك/i, 'waste'],
  [/deliver|توصيل|تسليم/i, 'deliveries'],
  [/pickup|استلام/i, 'pickups'],
  [/price|سعر|أسعار/i, 'prices'],
  [/offer|عرض|عروض/i, 'offers'],
  [/discount|خصم/i, 'discount'],
  [/return|مرتجع|استبدال/i, 'returns'],
  [/invoice|فاتور/i, 'invoices'],
  [/fee|رسوم|مصاريف/i, 'fees'],
  [/pay|دفع|دفعة|دفعات/i, 'payments'],
  [/order|طلب|أوردر|طلبات/i, 'orders'],
  [/appt|appoint|موعد|مواعي|حجز/i, 'appts'],
  [/session|حصة|حصة|جلس/i, 'sessions'],
  [/course|كورس/i, 'courses'],
  [/cert|شهاد/i, 'certs'],
  [/stock|مخزون|جرد/i, 'stocktake'],
  [/part|قط/i, 'parts'],
  [/car|سيار|عربي/i, 'cars'],
  [/table|طاول/i, 'tables'],
  [/kitchen|مطبخ/i, 'kitchen'],
  [/recipe|وصف/i, 'recipes'],
  [/batch|تشغيل/i, 'batches'],
  [/lab|معمل|تحليل/i, 'tests'],
  [/exam|فحص|كشف/i, 'exams'],
  [/vaccin|تطعيم/i, 'vaccines'],
  [/lead|عميل محتمل/i, 'leads'],
  [/member|عضو/i, 'members'],
  [/student|طالب|طلبة/i, 'students'],
  [/group|مجموع/i, 'group'],
  [/contract|عقد|عقود/i, 'contracts'],
  [/task|مهمة|مهام/i, 'tasks'],
  [/doc|مستند/i, 'docs'],
  [/payroll|مرتب/i, 'payroll'],
  [/expense|مصروف/i, 'expenses'],
  [/shift|وردي/i, 'shifts'],
  [/sample|عينة|عينات/i, 'samples'],
  [/warranty|ضمان/i, 'warranty'],
  [/incident|حادث|بلاغ/i, 'incidents'],
  [/project|مشروع/i, 'projects'],
  [/fleet|أسطول/i, 'fleet'],
  [/ship|شحنة|شحن/i, 'shipments'],
  [/quote|عرض سعر/i, 'quotes'],
  [/course|دورة/i, 'courses'],
  [/print|طباعة/i, 'printJobs'],
  [/size|مقاس/i, 'sizes'],
  [/season|موسم/i, 'seasons'],
  [/cut|قص/i, 'cuts'],
  [/exercise|تمرين/i, 'exercises'],
  [/translat|ترجم/i, 'translators'],
  [/job|شغل|أمر شغل/i, 'jobs'],
  [/customer|client|عميل|عملاء|مريض/i, 'customers']
];
function hashStr(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
/* أيقونة الموديول: مفتاح → نوع → كلمة في الاسم */
function modIcon(m) {
  if (!m) return ICON_RESERVE[0];
  /* أيقونة الجلسات بتتبع التخصص: سن · عين · جسم · ملف — عشان العيادة العامة ما تلبسش سن */
  try {
    if (typeof toothMod === 'function' && typeof specOf === 'function') {
      var tm0 = toothMod();
      if (tm0 && m.k === tm0.k) {
        var sp0 = specOf();
        if (sp0 === 'eye') return 'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6M12 15a3 3 0 100-6 3 3 0 000 6';
        if (sp0 === 'skin') return 'M12 3a5 5 0 015 5c0 3-2 4-2 7a3 3 0 01-6 0c0-3-2-4-2-7a5 5 0 015-5M9 9h.01M14 11h.01';
        if (sp0 === 'general') return 'M6 3h9l4 4v14H6zM9 8h6M9 12h6M9 16h4';
      }
    }
  } catch (eSpec) { }
  if (MOD_ICON[m.k]) return MOD_ICON[m.k];
  var probe = String(m.k || '') + ' ' + String(m.label || '');
  for (var i = 0; i < ICON_BY_WORD.length; i++) if (ICON_BY_WORD[i][0].test(probe)) { var v = MOD_ICON[ICON_BY_WORD[i][1]]; if (v) return v; }
  if (ICON_BY_TYPE[m.t]) return ICON_BY_TYPE[m.t];
  return ICON_RESERVE[hashStr(String(m.k || '')) % ICON_RESERVE.length];
}
var modTabIcon = modIcon;
var TAB_ICON = {
  home: 'M3 11l9-8 9 8M5 10v10h14V10',
  list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',
  camp: 'M4 5h16v12H8l-4 4z',
  rep: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  alert: 'M12 3l9 16H3zM12 9v5M12 17h.01',
  more: 'M6 6h.01M12 6h.01M18 6h.01M6 12h.01M12 12h.01M18 12h.01M6 18h.01M12 18h.01M18 18h.01',
  sell: 'M6 6h15l-1.5 9h-12zM6 6L5 3H2M9 20a1 1 0 100-2 1 1 0 000 2M18 20a1 1 0 100-2 1 1 0 000 2'
};
/* أرقام كروت الإحصاء: لاتينية — ١ و٠ العربي-هندي بيتقروا شرطة/نقطة في الكارت الكبير */
function statNum(v) { return groupNum(Math.round(num(v) * 100) / 100); }
/* أسماء قصيرة للتابات: الاسم الكامل بيفضل في عناوين الشاشات، والتاب بياخد الشكل القصير */
var MOD_SHORT = {
  'مواعيد الطعن والاستئناف': 'الطعون',
  'طلبات الطباعة والتصوير': 'الطباعة',
  'استلام وتسليم الأجهزة': 'الاستلام',
  'أوردرات القص والتركيب': 'القص',
  'مخزون العدسات بالدرجة': 'العدسات',
  'الفواتير الإلكترونية': 'الفواتير',
  'أوامر توريد المشاريع': 'المشتريات',
  'التشغيلات والصلاحية': 'التشغيلات',
  'الصلاحية والتشغيلات': 'الصلاحية',
  'الاشتراكات والأقساط': 'الاشتراكات',
  'الإقرارات الضريبية': 'الإقرارات',
  'المستندات المطلوبة': 'المستندات',
  'المرتجع والاستبدال': 'المرتجع',
  'المصروفات والأقساط': 'المصروفات',
  'العملاء والمتابعة': 'العملاء',
  'القصاصات والتالف': 'القصاصات',
  'الأتعاب والأقساط': 'الأتعاب',
  'قطع غيار الصيانة': 'قطع الغيار',
  'التعبئة والخلطات': 'الخلطات',
  'المقاسات الناقصة': 'المقاسات',
  'أوردرات الصيانة': 'الصيانة',
  'الخلطات الجاهزة': 'الخلطات',
  'تشغيلات الإنتاج': 'الإنتاج',
  'الباقات المسبقة': 'الباقات',
  'أوردرات التنظيف': 'التنظيف',
  'مناسبات العملاء': 'المناسبات',
  'طلبات المقاولين': 'المقاولين',
  'أوردرات المغسلة': 'المغسلة',
  'الحلقات اليومية': 'الحلقات',
  'مواعيد الدليفري': 'الدليفري',
  'طلبات المزارعين': 'المزارعين',
  'أوردرات الترجمة': 'الترجمة',
  'طلبات ومناسبات': 'الطلبات',
  'تذاكر الزيارات': 'الزيارات',
  'أوردرات الورشة': 'الورشة',
  'دراجات العملاء': 'الدراجات',
  'طلبات الطاولات': 'الطلبات',
  'أوردرات الغسيل': 'الغسيل',
  'مواد ومستلزمات': 'المستلزمات',
  'العقود الشهرية': 'العقود',
  'تركيبات وتوصيل': 'التركيبات',
  'استبدال مستعمل': 'الاستبدال',
  'طلبات التحاليل': 'التحاليل',
  'طلبات العيادات': 'الطلبات',
  'مواعيد العملاء': 'المواعيد',
  'التقرير اليومي': 'اليومي',
  'الاستلام الآمن': 'الاستلام',
  'طلبات السباكين': 'الطلبات',
  'الورق والخامات': 'الورق',
  'مواعيد التسليم': 'التسليم',
  'أوردرات الشغل': 'الأوردرات',
  'وحدات العملاء': 'الوحدات',
  'طلبات التوريد': 'التوريد',
  'باقات الجلسات': 'الباقات',
  'استلام وتسليم': 'الاستلام',
  'غسيل النهاردة': 'الغسيل',
  'توريد المواسم': 'المواسم',
  'طلبات التفصيل': 'التفصيل',
  'توريد الأتواب': 'الأتواب',
  'أوامر التفصيل': 'التفصيل',
  'صيانة الأجهزة': 'الصيانة',
  'طلبات الهدايا': 'الهدايا',
  'توصيل الهدايا': 'التوصيل',
  'تذاكر الصيانة': 'الصيانة',
  'أجهزة العملاء': 'الأجهزة',
  'تكلفة الوصفات': 'الوصفات',
  'أوردرات النقل': 'النقل',
  'جدول العربيات': 'العربيات',
  'حساب المساحات': 'المساحات',
  'أوامر الطباعة': 'الطباعة',
  'تذاكر الزيارة': 'الزيارات',
  'متابعة دورية': 'متابعة',
  'خطط العلاج': 'الخطط',
  'شاشة المطبخ': 'المطبخ',
  'خطط علاج': 'الخطط',
  'كشف المقاسات': 'المقاسات',
  'حصص المذكرات': 'المذكرات',
};
/* التاب بياخد الاسم القصير لو موجود، أو لو الاسم أطول من ١٢ حرف */
function tabLabel(m) {
  if (!m) return '';
  if (m.short) return String(m.short);
  var s = MOD_SHORT[m.label];
  if (s) return s;
  var lbl = String(m.label || '');
  if (lbl.length > 12) {
    var w = lbl.split(' ').filter(function (x) { return x && x !== 'و' && x !== 'وال'; });
    return w[0] || lbl.slice(0, 12);
  }
  return lbl;
}
/* تابات التطبيق: بنحترم tabs اللي المجال كاتبه، وبنكمّل الباقي من الموديولات الظاهرة */
function tabMods() {
  var mods = MODS(), out = [], cap = D().sellTab ? 3 : 4;   /* أقصى ٤ أقسام في الشريط — الأسماء بتتقصّر لوحدها */
  var want = D().tabs;
  if (Array.isArray(want) && want.length) {
    want.forEach(function (k) {
      var m = mods.filter(function (x) { return x.k === k; })[0];
      if (m && out.indexOf(m) < 0) out.push(m);
    });
  }
  if (!out.length) out = navMods();
  /* لو المجال سمّى تاب أو اتنين بس، بنكمّل من باقي الأقسام الظاهرة عشان التاب بار مايبقاش فاضي */
  navMods().forEach(function (m) { if (out.length < cap && out.indexOf(m) < 0) out.push(m); });
  return out.slice(0, cap);
}
/* ممنوع تابين بنفس الأيقونة: اللي بيتعارض بياخد أيقونة تانية من المخزون */
function dedupeTabIcons(list) {
  var seen = {};
  list.forEach(function (t) { if (t.k === 'home' || t.k === 'more' || t.k === 'campaigns' || t.k === 'reports' || t.k === 'risk' || t.k === 'sell') seen[t.icon] = 1; });
  list.forEach(function (t) {
    if (t.k.indexOf('mod:') !== 0) return;
    if (!seen[t.icon]) { seen[t.icon] = 1; return; }
    var h = hashStr(t.k), pick = '';
    for (var i = 0; i < ICON_RESERVE.length; i++) {
      var c = ICON_RESERVE[(h + i) % ICON_RESERVE.length];
      if (!seen[c]) { pick = c; break; }
    }
    if (pick) { t.icon = pick; seen[pick] = 1; }
  });
  /* أقصى ٥ عناصر في الشريط — الزيادة تروح جوه «المزيد».
     تاب «تقارير» مستثنى من الحد: يفضل ظاهر في كل التطبيقات (شريط ٦ أقصى) */
  var _hasRep = list.some(function (t) { return t.k === 'sx' || t.k === 'reports'; });
  var _cap = _hasRep ? 6 : 5;
  if (list.length > _cap) {
    var keep = [], moreTab = null, repTab = null;
    list.forEach(function (t) { if (t.k === 'more') moreTab = t; else if (t.k === 'sx' || t.k === 'reports') repTab = t; });
    list.forEach(function (t) {
      if (t.k === 'more' || t.k === 'sx' || t.k === 'reports') return;
      if (keep.length < (_cap - 2)) keep.push(t);
    });
    if (repTab) keep.push(repTab);
    if (!moreTab) moreTab = { k: 'more', label: 'المزيد', icon: TAB_ICON.more };
    list = keep.concat([moreTab]);
  }

  return list;
}
function tabDefs() {
  var mods = MODS(), picks = tabMods();
  /* الصالة بتحل محل تاب الطاولات وبتقصّر الشريط */
  if (typeof fnbOn === 'function' && fnbOn()) {
    var hide = (D().fnb || {}).hideTabs || ['tables', 'orders', 'kitchen', 'runs', 'delivery'];
    picks = picks.filter(function (m) { return hide.indexOf(m.k) < 0; });
    picks = picks.slice(0, 2);
  }
  var sellTab = { k: 'sell', label: 'بيع', icon: TAB_ICON.sell };
  if (D().sellTab) {
    var out2 = [{ k: 'home', label: 'الرئيسية', icon: TAB_ICON.home }, sellTab];
    picks.forEach(function (m) { out2.push({ k: 'mod:' + m.k, label: tabLabel(m), icon: modIcon(m) }); });
    if (typeof sxOn === 'function' && sxOn()) out2.push({ k: 'sx', label: (sxCfg().terms && sxCfg().terms.title) || 'تقارير', icon: (TAB_ICON.rep || TAB_ICON.more) });
    out2.push({ k: 'more', label: 'المزيد', icon: TAB_ICON.more });
    return dedupeTabIcons(out2);
  }
  if (mods.length === 1) {
    return dedupeTabIcons([
      { k: 'home', label: 'الرئيسية', icon: TAB_ICON.home },
      { k: 'mod:' + mods[0].k, label: tabLabel(mods[0]), icon: modIcon(mods[0]) },
      { k: 'campaigns', label: 'الحملات', icon: TAB_ICON.camp },
      (typeof sxOn === 'function' && sxOn()) ? { k: 'sx', label: 'تقارير', icon: TAB_ICON.rep } : ((typeof can === 'function' && !can('reports')) ? { k: 'more', label: 'المزيد', icon: TAB_ICON.more } : { k: 'reports', label: 'التقارير', icon: TAB_ICON.rep }),
      { k: 'more', label: 'المزيد', icon: TAB_ICON.more }
    ]);
  }
  var out = [{ k: 'home', label: 'الرئيسية', icon: TAB_ICON.home }];
  if (typeof svcList === 'function' && svcList().length) out.push({ k: 'svc', label: 'الخدمات', icon: TAB_ICON.list || TAB_ICON.more });
  /* أي تطبيق فيه مخزون لازم يبقى فيه تاب «بيع» */
  if (!D().sellTab && D().stock && D().stock.enabled) out.push({ k: 'sell', label: 'بيع', icon: TAB_ICON.sell });
  if (typeof fnbOn === 'function' && fnbOn()) out.push({ k: 'fnb', label: (D().fnb && D().fnb.short) || 'الصالة', icon: 'M3 10h18M6 10V6h12v4M6 10v11M18 10v11' });
  picks.forEach(function (m) { out.push({ k: 'mod:' + m.k, label: tabLabel(m), icon: modIcon(m) }); });
  if (typeof sxOn === 'function' && sxOn()) out.push({ k: 'sx', label: (sxCfg().terms && sxCfg().terms.title) || 'تقارير', icon: (TAB_ICON.rep || TAB_ICON.more) });
  if (typeof riskOn === 'function' && riskOn()) out.push({ k: 'risk', label: (D().ext && D().ext.risk ? D().ext.risk.label : 'في خطر') || 'في خطر', icon: TAB_ICON.alert });
  out.push({ k: 'more', label: 'المزيد', icon: TAB_ICON.more });
  return dedupeTabIcons(out);
}

/* ---------- الرئيسية ---------- */
/* ---------- الحضور: بلوك واحد بيتعرض في الرئيسية (موديول واحد أو أكتر) ---------- */
function attModule() {
  var mods = MODS();
  for (var i = 0; i < mods.length; i++) if (mods[i].t === 'customer') return mods[i];
  return mods[0];
}
function attCountLine(m) {
  var all = attTodayAll(), n = mrecs(m.k).length, c = { present: 0, late: 0, absent: 0 };
  all.forEach(function (a) { var k = a.s || 'present'; if (c[k] != null) c[k]++; });
  if (!all.length) return (typeof enNow === 'function' && enNow()) ? ('Nothing logged today since ' + n) : ('مفيش تسجيل النهاردة من ' + arNum(n));
  var bits = [];
  if (c.present) bits.push(fmtNum(c.present) + ' حاضر');
  if (c.late) bits.push(fmtNum(c.late) + ' متأخر');
  if (c.absent) bits.push(fmtNum(c.absent) + ' غايب');
  if (!bits.length) bits.push(fmtNum(all.length) + ' مسجل');
  return bits.join(' · ') + ' من ' + arNum(n);
}
function attBadge(id) {
  var st2 = attSt(id);
  var cls = st2 === 'absent' ? 'bad' : st2 === 'late' ? 'booked' : 'ok';
  var lbl = st2 === 'absent' ? 'غايب' : st2 === 'late' ? 'متأخر' : st2 === 'present' ? 'حاضر' : 'سجّل';
  return '<button class="btn sm ' + cls + '" data-a="att-toggle" data-id="' + attr(id) + '" type="button">' + lbl + '</button>';
}
function attSectionHTML(m) {
  if (!m || !hasAtt()) return '';
  var list = mrecs(m.k);
  return '<div class="sec"><div class="sec-head"><h2>' + esc((D().attendance || {}).label || 'حضور النهاردة') + '</h2><span class="hint">' + attCountLine(m) + '</span></div><div class="card tight">' +
    (list.length ? list.slice(0, 40).map(function (r) {
      return '<div class="list-row"><div class="l-main" data-a="open-rec" data-id="' + attr(r.id) + '" data-mod="' + attr(m.k) + '"><div class="l-title">' + esc(typeof rowTitle === 'function' ? rowTitle(m, r) : recTitle(r)) + '</div><div class="l-sub">' + esc(typeof rowSub === 'function' ? rowSub(m, r, true) : subOf(r)) + '</div></div>' + attBadge(r.id) + '</div>';
    }).join('') : '<div class="empty">لسه مفيش ' + esc(m.label) + ' — ابدأ بزرار فوق</div>') + '</div></div>';
}
/* ---------- ضمان الوحدة: محسوب من تاريخ التركيب + سنوات الضمان ---------- */
function unitWarranty(r) {
  var start = String(r.installDate || '').slice(0, 10);
  var yrs = num(r.warrantyYears);
  if (!start || !(yrs > 0)) return null;
  var end = new Date(start + 'T00:00:00');
  if (isNaN(end.getTime())) return null;
  end.setFullYear(end.getFullYear() + yrs);
  var iso = end.toISOString().slice(0, 10);
  return { end: iso, days: daysTo(iso) };
}
function unitsWarrantyList() {
  return mrecs('units').map(function (r) { return { r: r, w: unitWarranty(r) }; }).filter(function (x) { return x.w; });
}
function domainIndicatorsExtra() {
  var out = [];
  var wl = unitsWarrantyList();
  var expired = wl.filter(function (x) { return x.w.days !== null && x.w.days < 0; }).length;
  var soon = wl.filter(function (x) { return x.w.days !== null && x.w.days >= 0 && x.w.days <= 60; }).length;
  if (expired) out.push({ t: 'وحدات خارج الضمان', n: expired, mod: 'units', tone: 'noshow' });
  if (soon) out.push({ t: 'ضمان بيخلص قريب', n: soon, mod: 'units', tone: 'booked' });
  /* وحدات اتشحنت الشهر ده — من عدد الوحدات في أوردرات الفريون */
  var jm = MODS().filter(function (m2) { return hasField(m2, 'gas') && hasField(m2, 'units'); })[0];
  if (jm) {
    var mo = monthOf(todayISO());
    var tot = mrecs(jm.k).filter(function (r) {
      return String(r[jm.date] || '').slice(0, 7) === mo && String(r.gas || '').trim() && String(r.issue || '').indexOf('فريون') >= 0;
    }).reduce(function (s3, r) { return s3 + (num(r.units) || 1); }, 0);
    if (tot) out.push({ t: 'وحدات اتشحنت الشهر', n: tot, mod: jm.k, tone: 'active' });
  }
  return out;
}
function domainRecExtra(m, r) {
  if (m.k !== 'units') return '';
  var w = unitWarranty(r);
  if (!w) return '';
  var lbl = w.days === null ? '—' : (w.days < 0 ? ('خلص من ' + arNum(Math.abs(w.days)) + ' يوم') : ('باقي ' + arNum(w.days) + ' يوم'));
  var tone = w.days === null ? 'active' : (w.days < 0 ? 'noshow' : (w.days <= 60 ? 'booked' : 'active'));
  return '<div class="sec"><div class="sec-head"><h2>الضمان</h2><span class="hint">' + esc(fullDate(w.end)) + '</span></div>' +
    '<div class="card tight"><div class="list-row"><div class="l-main"><div class="l-title">' + esc(r.brand || 'وحدة') + (r.model ? ' · ' + esc(r.model) : '') + '</div>' +
    '<div class="l-sub">تركيب ' + esc(fullDate(String(r.installDate || '').slice(0, 10))) + ' · ضمان ' + arNum(num(r.warrantyYears)) + ' سنة</div></div>' +
    '<span class="st ' + tone + '">' + lbl + '</span></div></div></div>';
}

/* ---------- حاسبة قدرة التكييف (مساحة → BTU/حصان) ---------- */
function hpCalc() {
  var area = num((document.getElementById('hc-area') || {}).value);
  var n = Math.max(1, num((document.getElementById('hc-units') || {}).value) || 1);
  var sun = num((document.getElementById('hc-sun') || {}).value) ? 1.1 : 1;
  var btu = Math.round(area * 700 * sun);
  var per = Math.round(btu / n);
  var sizes = [9000, 12000, 18000, 22000, 24000, 30000, 36000, 48000];
  var pick = sizes.filter(function (s2) { return s2 >= per; })[0] || sizes[sizes.length - 1];
  return { area: area, n: n, btu: btu, per: per, pick: pick, hp: Math.round((pick / 9000) * 100) / 100 };
}
function hpCalcRender() {
  var box = document.getElementById('hc-out');
  if (!box) return;
  var c = hpCalc();
  if (!(c.area > 0)) { box.innerHTML = '<div class="hint">اكتب مساحة الغرفة الأول</div>'; return; }
  box.innerHTML = '<div class="stat-grid">' +
    statBox('cash', 'إجمالي القدرة', statNum(c.btu) + ' BTU', null) +
    statBox('box', 'لكل وحدة', statNum(c.hp) + ' حصان', null) + '</div>' +
    '<div class="hint">' + arNum(c.area) + ' م² على ' + arNum(c.n) + ' وحدة · أقرب مقاس للوحدة ' + arNum(c.pick) + ' BTU (' + arNum(Math.round((c.pick / 9000) * 100) / 100) + ' حصان)</div>';
}
function hpCalcSheet() {
  var h = sheetHead('حاسبة قدرة التكييف') +
    '<div class="fld"><label for="hc-area">مساحة الغرفة (م²)</label><input class="inp" id="hc-area" type="number" inputmode="decimal" value="20" data-a="hc-in"></div>' +
    '<div class="fld"><label for="hc-units">عدد الوحدات</label><input class="inp" id="hc-units" type="number" inputmode="numeric" value="1" data-a="hc-in"></div>' +
    '<div class="fld"><label for="hc-sun">الشمس / الدور الأخير</label><select class="inp" id="hc-sun" data-a="hc-in"><option value="0">عادي</option><option value="1">شمس قوية أو دور أخير (+١٠٪)</option></select></div>' +
    '<div class="card" id="hc-out"></div>' +
    '<div class="btn-row mt12"><button class="btn ok block" data-a="hc-save" type="button">سجّل وحدة بالقدرة دي</button>' +
    '<button class="btn soft block" data-a="close-sheet" type="button">إغلاق</button></div>';
  openSheet(h, 'حاسبة قدرة التكييف');
  hpCalcRender();
}
function viewHome() {
  var mods = MODS();
  var h = '';
  if (typeof heroBand === 'function') { try { var _hb = heroBand(); if (_hb) h += '<div class="sec">' + _hb + '</div>'; } catch (e0) { } }
  /* تنبيهات حقيقية أول حاجة */
  var alerts = [];
  if (hasStock()) {
    var low = lowList().length, near = nearExpList().length;
    if (low) alerts.push({ t: 'نواقص', n: low, tab: 'mod:' + (mods[0] || {}).k, tone: 'booked' });
    if (near) alerts.push({ t: 'قرب ينتهي', n: near, tab: 'mod:' + (mods[0] || {}).k, tone: 'booked' });
  }
  if (typeof domainIndicators === 'function') {
    domainIndicators().forEach(function (x) { alerts.push({ t: x.t, n: x.n, tab: 'mod:' + x.mod, tone: x.tone }); });
  }
  /* وقت انتهاء التجربة مفيش حفط أصلاً، فمانعرضش تنبيه الوردية جنب بانر التفعيل (مكرر) */
  if (hasShift() && !shiftOpen() && !(typeof licCanWrite === 'function' && !licCanWrite())) alerts.push({ t: 'الوردية مقفولة', n: 0, act: 'shift-open', tone: 'noshow' });
  if (alerts.length) {
    h += '<div class="alert-row">' + alerts.map(function (a) {
      var inner = '<span class="st ' + a.tone + '">' + esc(a.t) + '</span>' + (a.n ? '<b class="mono chip-n">' + arNum(a.n) + '</b>' : '');
      return a.act
        ? '<button class="alert-chip" data-a="' + attr(a.act) + '" type="button">' + inner + '</button>'
        : '<button class="alert-chip" data-a="tab" data-tab="' + attr(a.tab) + '" type="button">' + inner + '</button>';
    }).join('') + '</div>';
  }
  if (typeof maintOn === 'function' && maintOn()) {
      var ml = maintList();
      if (ml.length) {
        var mm = modOf(maintCfg().mod || (maintCfg().mods && maintCfg().mods[0] && maintCfg().mods[0].mod));
        h += '<div class="sec"><div class="sec-head"><h2>' + esc(maintCfg().label || 'صيانة مستحقة') + '</h2><span class="hint">' + fmtNum(ml.length) + '</span></div><div class="card tight">' +
          ml.slice(0, 8).map(function (r) {
            var fm = r.__field || maintCfg().field;
            var rm = (r.__mod ? modOf(r.__mod) : mm) || mm;
            var dd = daysTo(r[fm]);
            var when = dd < 0 ? ('متأخرة ' + fmtNum(Math.abs(dd)) + ' يوم') : dd === 0 ? 'النهاردة' : ('بعد ' + fmtNum(dd) + ' يوم');
            var ttl = rm && rm.k === (D().record || {}).key ? recTitle(r) : rowTitle(rm, r);
            return '<div class="list-row" data-a="open-rec" data-id="' + attr(r.id) + '" data-mod="' + attr(rm.k) + '"><div class="l-main"><div class="l-title">' + esc(ttl) + '</div><div class="l-sub">' + esc(when) + ' · ' + esc(fullDate(r[fm])) + '</div></div><span class="st ' + (dd < 0 ? 'noshow' : 'booked') + '">صيانة</span></div>';
          }).join('') + '</div></div>';
      }
    }
  if (mods.length === 1) {
    h += viewHomeSingle(mods[0]);
  } else {
    h += '<div class="stat-grid">' + mods.map(function (m) {
      var n = mrecs(m.k).length;
      var open = m.statuses.length ? mrecs(m.k).filter(function (r) { var s = statusOf(m, r); return s && s.tone !== 'done' && s.tone !== 'cancel'; }).length : 0;
      return '<button class="stat stat-btn" data-a="mod" data-id="' + attr(m.k) + '" type="button">' +
        '<div class="k"><svg class="sti mi" viewBox="0 0 24 24" aria-hidden="true"><path d="' + modIcon(m) + '"/></svg><span class="kl">' + esc(m.label) + '</span></div>' +
        '<div class="v mono">' + statNum(n) + (open && open < n ? ' <span class="trend">منهم ' + statNum(open) + ' شغّال</span>' : '') + '</div>' +
        '</button>';
    }).join('') + '</div>';
    h += attSectionHTML(attModule());
    var recent = [];
    mods.forEach(function (m) {
      mrecs(m.k).forEach(function (r) { recent.push({ m: m, r: r, d: String(r[m.date] || r.since || '').slice(0, 10) }); });
    });
    recent.sort(function (a, b) { return String(b.d).localeCompare(String(a.d)); });
    h += '<div class="sec"><div class="sec-head"><h2>أدوات المشغل</h2></div><div class="card"><div class="btn-row">' + '<button class="btn primary block" data-a="mod" data-id="units" type="button">القطع والقياسات</button>' + '<button class="btn soft block" data-a="mod" data-id="parts" type="button">الأقمشة</button>' + '</div></div></div>';
    h += '<div class="sec"><div class="sec-head"><h2>تقفيل اليوم</h2></div><div class="card"><div class="btn-row"><button class="btn primary block" data-a="day-close" type="button">اقفل يومي</button></div></div></div>';
    h += '<div class="sec"><div class="sec-head"><h2>آخر الحركة</h2></div><div class="card tight">' +
      (recent.length ? recent.slice(0, 8).map(function (x) {
        return '<div class="list-row" data-a="open-rec" data-id="' + attr(x.r.id) + '" data-mod="' + attr(x.m.k) + '"><div class="l-main"><div class="l-title">' + esc(rowTitle(x.m, x.r)) + '</div><div class="l-sub">' + esc(typeof rowWhen === 'function' ? rowWhen(x.m, x.r, x.d) : (x.m.one + ' · ' + (x.d ? prettyDate(x.d) : ''))) + '</div></div>' + statusBadge(x.m, x.r) + '</div>';
      }).join('') : '<div class="empty">لسه مفيش حركة</div>') + '</div></div>';
  }
  return h;
}
var STAT_ICON = {
  box: 'M3 7.5 12 3l9 4.5v9L12 21 3 16.5z M3 7.5 12 12l9-4.5 M12 12v9',
  cash: 'M3 6.5h18v11H3z M12 9.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6z',
  alert: 'M12 3.5 21.5 20H2.5z M12 9.5v4.2 M12 16.6h.01',
  credit: 'M3 6.5h18v11H3z M3 10.5h18',
  people: 'M9 11.2a3.1 3.1 0 1 0 0-6.2 3.1 3.1 0 0 0 0 6.2z M3 20.5c0-3 2.7-5 6-5s6 2 6 5 M17.5 20.5c0-2-1.1-3.5-3-4.2',
  cal: 'M4 6.5h16v14H4z M8 3.5v5 M16 3.5v5 M4 10.5h16'
};
function statIcon(k) {
  return '<svg class="sti" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="' + (STAT_ICON[k] || STAT_ICON.box) + '"/></svg>';
}
function statTrend(delta) {
  if (delta === null || delta === undefined) return '';
  var n = Math.round(num(delta) * 100) / 100;
  if (!isFinite(n) || n === 0) return '';
  var up = n > 0;
  return '<span class="trend ' + (up ? 'up' : 'down') + '">' +
    '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="' + (up ? 'M5 1.4 9 8H1z' : 'M5 8.6 1 2h8z') + '"/></svg>' +
    (up ? '+' : '\u2212') + statNum(Math.abs(n)) + '</span>';
}
function statBox(icon, label, valueHTML, delta) {
  return '<div class="stat"><div class="k">' + statIcon(icon) + '<span class="kl">' + esc(label) + '</span></div>' +
    '<div class="v mono">' + valueHTML + statTrend(delta) + '</div></div>';
}
function viewHomeSingle(m) {
  var d = dayStats(todayISO());
  var _yest = (function () { try { var d2 = new Date(); d2.setDate(d2.getDate() - 1); return dayStats(todayISO(d2)); } catch (e) { return { sales: 0, collected: 0 }; } })();
  var h = '<div class="stat-grid">' +
    statBox('box', D().record.label || m.label, statNum(mrecs(m.k).length), null) +
    (hasStock()
      ? statBox('cash', 'مبيعات النهاردة', statNum(d.sales) + " جنيه", num(d.sales) - num(_yest.sales)) +
        statBox('alert', 'نواقص', statNum(lowList().length), null) +
        statBox('credit', 'إجمالي الآجل', statNum(debtTotal()) + " جنيه", null)
      : statBox('cash', 'محصّل النهاردة', statNum(d.collected) + " جنيه", num(d.collected) - num(_yest.collected)) +
        statBox('credit', 'المستحق', statNum(debtTotal()) + " جنيه", null) +
        (hasAtt() ? statBox('people', 'حضور النهاردة', statNum(d.att), null)
                  : statBox('cal', 'دفعات الشهر', statNum(monthStats(monthOf(todayISO())).payCount), null))) +
    '</div>';
  var _tools = '<div class="sec tools-sec"><div class="sec-head"><h2>أدوات سريعة</h2></div><div class="card"><div class="btn-row">' +
    '<button class="btn primary block" data-a="new-rec" data-id="' + attr(m.k) + '" type="button">+ ' + esc(m.one || 'سجل جديد') + '</button>' +
    '<button class="btn soft block" data-a="mod" data-id="' + attr(m.k) + '" type="button">' + esc(m.label) + '</button>' +
    (hasDailyPrice() ? '<button class="btn block" data-a="day-prices" type="button">أسعار النهاردة</button>' : '') +
    (hasShift() ? '' : '<button class="btn ok block" data-a="day-close" type="button">اقفل يومي</button>') + '</div></div></div>';
  var _shift = '';
  if (hasShift()) {
    var sh = shiftOpen();
    _shift = '<div class="sec"><div class="sec-head"><h2>الوردية</h2><span class="hint">' + (sh ? 'مفتوحة' : 'مقفولة') + '</span></div><div class="card">' +
      (sh
        ? '<div class="kv"><span class="k">بدأت</span><span class="v mono">' + esc(fmtTime(isoHM(sh.at))) + '</span></div>' +
          '<div class="kv"><span class="k">نقدية البداية</span><span class="v mono">' + money(sh.opening) + '</span></div>' +
          '<div class="kv"><span class="k">كاش متوقع دلوقتي</span><span class="v mono">' + money(shiftExpected()) + '</span></div>' +
          '<div class="btn-row mt12"><button class="btn primary block" data-a="shift-close" type="button">تقفيل الوردية</button></div>'
        : '<div class="hintline">لما تفتح وردية، البرنامج بيحسب الكاش المتوقع ويقارنه بالمعدود وقت التقفيل — والعجز أو الزيادة بتتسجل.</div>' +
          '<div class="btn-row mt12"><button class="btn primary block" data-a="shift-open" type="button">فتح وردية</button></div>') +
      '</div></div>';
  }
  h += attSectionHTML(m);
  if (hasStock()) {
    var low2 = lowList().slice(0, 8), near2 = nearExpList().slice(0, 8);
    h += '<div class="sec"><div class="sec-head"><h2>ناقص</h2><span class="hint">' + arNum(lowList().length) + '</span></div><div class="card tight">' +
      (low2.length ? low2.map(function (r) {
        return '<div class="list-row" data-a="open-rec" data-id="' + attr(r.id) + '" data-mod="' + attr(m.k) + '"><div class="l-main"><div class="l-title">' + esc(recTitle(r)) + '</div><div class="l-sub">' + esc(subOf(r)) + '</div></div><span class="st booked">ناقص</span></div>';
      }).join('') : '<div class="empty">مفيش نواقص</div>') + '</div></div>';
    h += '<div class="sec"><div class="sec-head"><h2>قرب ينتهي</h2><span class="hint">' + arNum(nearExpList().length) + '</span></div><div class="card tight">' +
      (near2.length ? near2.map(function (r) {
        return '<div class="list-row" data-a="open-rec" data-id="' + attr(r.id) + '" data-mod="' + attr(m.k) + '"><div class="l-main"><div class="l-title">' + esc(recTitle(r)) + '</div><div class="l-sub">ينتهي ' + esc(fullDate(r[st().exp])) + '</div></div><span class="st booked">قرب ينتهي</span></div>';
      }).join('') : '<div class="empty">مفيش حاجة قرب تنتهي</div>') + '</div></div>';
  } else if (hasPay()) {
    var due = mrecs(m.k).map(function (r) { return { r: r, t: totals(r) }; }).filter(function (x) { return x.t.due > 0; })
      .sort(function (a, b) { return b.t.due - a.t.due; }).slice(0, 5);
    h += '<div class="sec"><div class="sec-head"><h2>عليهم مستحق</h2><span class="hint">' + recWord(due.length) + '</span></div><div class="card tight">' +
      (due.length ? due.map(function (x) {
        return '<div class="list-row"><div class="l-main" data-a="open-rec" data-id="' + attr(x.r.id) + '" data-mod="' + attr(m.k) + '"><div class="l-title">' + esc(recTitle(x.r)) + '</div><div class="l-sub">' + esc(subOf(x.r)) + '</div></div>' +
          '<span class="st noshow">' + money(x.t.due) + '</span><button class="btn sm" data-a="debt-wa" data-id="' + attr(x.r.id) + '" type="button">واتساب</button></div>';
      }).join('') : '<div class="empty">مفيش حد عليه مستحق</div>') + '</div></div>';
  }
  h += _shift;
  h += _tools;
  return h;
}

/* ---------- تاب البيع السريع ----------
   للجزار/السمك/الفراخ: البيع طول اليوم بالكيلو، مش جوه سجل الصنف. */
function viewSell() {
    /* شاشة البيع لازم تبيع من موديول الأصناف — مش من أول موديول في القايمة
     (كانت بتفتح على الموردين/الخلطات فالسعر يطلع فاضي والبيع يتوقف) */
  var m = (function () {
    var ms = MODS() || [];
    var rec0 = (typeof D === 'function' && D().record) ? D().record : {};
    var rk = rec0.key || '';
    var hit = rk ? ms.filter(function (x) { return x.k === rk; })[0] : null;
    /* الموديول الأساسي بيتاخد بس لو فيه سعر فعلي — غير كده (زي مغسلة سيارات: العميل مش خدمة)
       بندوّر على موديول بأسعار حقيقية ونبيع منه */
    /* تاب البيع بيعرض أصناف تتباع — مش سجلات أوردرات/مبيعات/حجوزات */
    function _sellable(x) {
      if (!x) return false;
      var t = String(x.t || '').toLowerCase(), k = String(x.k || '').toLowerCase();
      if (/order|sale|invoice|booking|receipt|quote/.test(k)) return false;
      if (String(x.title || '') === 'price') return false;   /* عنوانه هو السعر — مفيش اسم منتج */
      return t !== 'orders' && t !== 'sales' && t !== 'invoices' && t !== 'bookings' && t !== 'order';
    }
    function _hasPrices(x) {
      if (!x) return false;
      var pk = x.price || (typeof st === 'function' && st().price) || 'price';
      return mrecs(x.k).some(function (r) { return num(r[pk]) > 0; });
    }
    /* الأصناف هي المرجع للبيع حتى لو مش مسجلة كموديول — الخامات/الخلطات مش بديل عنها */
    var _rk = rec0.key || '';
    if (!hit && _rk && !/order|sale|invoice|booking|receipt|quote/i.test(_rk)) {
      var _arr0 = (DB.data[_rk] || []);
      var _pk0 = rec0.price || (typeof st === 'function' && st().price) || 'price';
      if (_arr0.some(function (r) { return num(r[_pk0]) > 0 || num(r.price) > 0; })) {
        return { k: _rk, t: 'stock', label: rec0.label || 'الأصناف', one: rec0.one || 'صنف',
          title: rec0.title || 'name', fields: rec0.fields || [], price: _pk0,
          qty: (typeof st === 'function' && st().qty) || 'qty' };
      }
    }
    if (hit && _sellable(hit) && _hasPrices(hit)) return hit;
    var _priced = ms.filter(function (x) { return _sellable(x) && _hasPrices(x); });
    var _pref = _priced.filter(function (x) { return x.t === 'stock' || x.t === 'list' || x.t === 'part'; })[0] || _priced[0];
    if (_pref) return _pref;
    /* السجل الأساسي بتاعه أوردرات/مبيعات؟ مفيش أصناف تتباع — منعرضش أوردرات في تاب البيع */
    if (hit && _sellable(hit)) return hit;
    if (hit) return { k: '__nosell', t: 'stock', label: 'الأصناف', one: 'صنف', title: 'name', fields: [], price: 'price', qty: 'qty' };
    /* الأصناف مش بالضرورة في قايمة الموديولات — بنبنيها من تعريف السجل نفسه */
    if (rk) {
      return {
        k: rk,
        t: 'stock',
        label: rec0.label || 'الأصناف',
        one: rec0.one || 'صنف',
        title: rec0.title || 'name',
        fields: rec0.fields || (typeof fields === 'function' ? fields() : []),
        price: (typeof st === 'function' && st().price) || 'price',
        qty: (typeof st === 'function' && st().qty) || 'qty'
      };
    }
    var stk = ms.filter(function (x) { return typeof isStockMod === 'function' && isStockMod(x); })[0];
    return stk || ms[0];
  })();
  var q = (UI.sellQ || '').trim().toLowerCase();
  var list = mrecs(m.k).filter(function (r) {
    if (!q) return true;
    var hay = (mtitle(m, r) + ' ' + (r.barcode || '') + ' ' + (r.barcode2 || '')).toLowerCase();
    return hay.indexOf(q) >= 0;
  });
  var h = '';
  if (scaleCfg().enabled) {
    h += '<div class="card mb8"><div class="field" style="margin:0"><label for="sell-scan">باركود الميزان</label>' +
      '<div class="two"><input id="sell-scan" inputmode="numeric" dir="ltr" placeholder="امسح الباركود">' +
      '<button class="btn primary" data-a="sell-scan" type="button">اقرأ</button></div>' +
      '<div id="sell-msg" class="hintline" role="status" aria-live="polite"></div></div></div>';
  }
  h += '<div class="searchbar"><input type="search" id="sq" placeholder="دوّر على صنف أو امسح باركود" value="' + attr(UI.sellQ || '') + '" data-a="sell-q" aria-label="بحث في الأصناف"></div>';
  /* قايمة البيع خدمات/أصناف بس: أي صف من غير سعر (زي سجل عميل) بيتشال */
  list = (list || []).filter(function (r) {
    var _dp = dayPriceOf(r.id), _p = _dp != null ? _dp : num(r[m.price || st().price || 'price']);
    return _p > 0;
  });
  /* صنف متكرر بنفس الاسم والسعر بيتعرض مرة واحدة */
  var _seenSell = {};
  list = list.filter(function (r) {
    var _dp2 = dayPriceOf(r.id), _p2 = _dp2 != null ? _dp2 : num(r[m.price || st().price || 'price']);
    var key = mtitle(m, r) + '|' + _p2;
    if (_seenSell[key]) return false;
    _seenSell[key] = 1; return true;
  });
  h += '<div class="card tight">' + (list.length ? list.slice(0, LIST_LIMIT).map(function (r) {
    var dp = dayPriceOf(r.id), price = dp != null ? dp : num(r[m.price || st().price || 'price']);
    /* صنف مخزونه صفر مايتباعش — يقول «خلص» بدل ما يفتح شاشة بيع فاضية */
    var _qk = (typeof st === 'function' && st().qty) || 'qty';
    var _qty = (r[_qk] === undefined || r[_qk] === null || r[_qk] === '') ? null : num(r[_qk]);
    var _out = (_qty !== null && _qty <= 0);
    return '<div class="list-row"' + (_out ? ' aria-disabled="true" style="opacity:.55"' : ' data-a="sell-pick" data-id="' + attr(r.id) + '" data-price="' + attr(price) + '"') + '>' +
      (r && r.img ? '<img class="row-thumb" src="' + attr(r.img) + '" alt="" loading="lazy" style="width:48px;height:48px;border-radius:12px;object-fit:cover;flex:0 0 48px;background:#eef1f5" onerror="this.style.visibility=\'hidden\'">' : '') +
      (r && r.img ? '<img class="row-thumb" src="' + attr(r.img) + '" alt="" loading="lazy" style="width:48px;height:48px;border-radius:12px;object-fit:cover;flex:0 0 48px;background:#eef1f5" onerror="this.style.visibility=\'hidden\'">' : '') +
      '<div class="l-main"><div class="l-title">' + esc(mtitle(m, r)) + '</div>' +
      '<div class="l-sub">' + money(price) + (dp != null ? ' · سعر النهاردة' : '') + ((m.qty || (m.fields || []).some(function (f) { return f && f.k === 'qty'; })) ? ' · متاح ' + arNum(num(r[st().qty || 'qty'])) : '') + '</div></div>' +
      (_out ? '<span class="btn sm" aria-hidden="true" style="opacity:.7">خلص</span>' : '<span class="btn sm primary" aria-hidden="true">بيع</span>') + '</div>';
  }).join('') : '<div class="empty">مفيش أصناف مطابقة</div>') + '</div>';
  h += '<div class="btn-row mt8"><button class="btn block" data-a="day-prices" type="button">أسعار النهاردة</button></div>';
  return h;
}

/* ---------- التقارير ---------- */
function viewWeek() {
  var w = weekStats();
  var h = '<div class="sec"><div class="sec-head"><h2>تقرير الأسبوع</h2><span class="hint">' + esc(fullDate(w.start)) + ' → ' + esc(fullDate(w.end)) + '</span></div>';
  h += '<div class="stat-grid">' +
    (hasSales() ? '<div class="stat"><div class="k">مبيعات الأسبوع</div><div class="v mono">' + arNum(w.sales) + " جنيه" + '</div></div>' : '') +
    (hasPay() ? '<div class="stat"><div class="k">محصّل الأسبوع</div><div class="v mono">' + arNum(w.collected) + " جنيه" + '</div></div>' : '') +
    '<div class="stat"><div class="k">عدد العمليات</div><div class="v mono">' + arNum(w.ops) + '<span class="unit">عملية</span></div></div>' +
    '<div class="stat"><div class="k">إجمالي المستحق</div><div class="v mono">' + arNum(w.debt) + " جنيه" + '</div></div>' +
    '<div class="stat"><div class="k">جداد الأسبوع</div><div class="v mono">' + arNum(w.newCount) + ' <span class="unit">' + esc(D().record.one || 'سجل') + '</span></div></div>' +
    '</div>';
  if (w.top.length) {
    h += '<div class="card tight mt8">' + w.top.map(function (x) {
      return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(x.name) + '</div></div><span class="mono">' + arNum(x.qty) + '</span></div>';
    }).join('') + '</div>';
  }
  h += '<div class="btn-row mt12"><button class="btn primary block" data-a="week-wa" type="button">تقرير الأسبوع على واتساب</button>' +
    '<button class="btn block" data-a="day-wa" type="button">تقرير النهاردة على واتساب</button></div>';
  h += '<div class="hintline mt8">التقرير بيتحسب على جهازك من غير نت. الواتساب بس هو اللي محتاج نت عشان يفتح.</div></div>';
  return h;
}
function viewReports() {
  if (typeof viewReportsSmart === 'function') return viewReportsSmart();
  var m = UI.month || monthOf(todayISO()), s = monthStats(m);
  var h = '<div class="sec"><div class="sec-head"><h2>التقارير</h2><span class="hint">' + esc(monthLabel(m)) + '</span></div>' +
    '<div class="btn-row"><button class="btn sm" data-a="month-prev" type="button">الشهر السابق</button>' +
    '<button class="btn sm" data-a="month-next" type="button">الشهر التالي</button>' +
    '<button class="btn sm soft" data-a="print-report" type="button">طباعة</button></div>' +
    '<div class="btn-row mt8"><button class="btn sm soft" data-a="export-xlsx" type="button">تصدير إكسل</button>' +
    '<button class="btn sm soft" data-a="export-pdf" type="button">تصدير التقرير</button></div></div>';
  h += viewWeek();
  h += '<div class="stat-grid">' +
    (hasSales()
      ? '<div class="stat"><div class="k">المبيعات</div><div class="v mono">' + arNum(s.sales) + " جنيه" + '</div></div>' +
        '<div class="stat"><div class="k">عدد الفواتير</div><div class="v mono">' + arNum(s.salesCount) + '</div></div>' +
        '<div class="stat"><div class="k">الربح التقديري</div><div class="v mono">' + arNum(s.profit) + " جنيه" + '</div></div>'
      : '<div class="stat"><div class="k">المحصّل</div><div class="v mono">' + arNum(s.collected) + " جنيه" + '</div></div>' +
        '<div class="stat"><div class="k">عدد الدفعات</div><div class="v mono">' + arNum(s.payCount) + '</div></div>') +
    '<div class="stat"><div class="k">إجمالي المستحق</div><div class="v mono">' + arNum(s.debt) + " جنيه" + '</div></div></div>';
  if (s.top.length) {
    h += '<div class="sec"><div class="sec-head"><h2>أكتر مبيعات</h2></div><div class="card tight">' + s.top.map(function (x) {
      return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(x.name) + '</div></div><span class="mono">' + arNum(x.qty) + '</span></div>';
    }).join('') + '</div></div>';
  }
  if (s.topPay.length) {
    h += '<div class="sec"><div class="sec-head"><h2>أكبر دفعات</h2></div><div class="card tight">' + s.topPay.map(function (x) {
      return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(x.name) + '</div></div><span class="mono">' + money(x.amount) + '</span></div>';
    }).join('') + '</div></div>';
  }
  h += '<div class="sec"><div class="sec-head"><h2>نظرة عامة</h2></div><div class="card">' +
    '<div class="kv"><span class="k">' + esc(D().record.label) + '</span><span class="v mono">' + arNum(mrecs(D().record.key).length) + '</span></div>' +
    (hasStock() ? '<div class="kv"><span class="k">قيمة المخزون (شراء)</span><span class="v mono">' + money(stockValue()) + '</span></div>' +
      '<div class="kv"><span class="k">أصناف ناقصة</span><span class="v mono">' + arNum(lowList().length) + '</span></div>' +
      '<div class="kv"><span class="k">قرب تنتهي</span><span class="v mono">' + arNum(nearExpList().length) + '</span></div>' : '') +
    '<div class="kv"><span class="k">إجمالي المستحق</span><span class="v mono">' + money(debtTotal()) + '</span></div></div></div>';
  return h;
}

/* ---------- المزيد ---------- */
function viewMore() {
  var s = DB.settings || {};
  var h = licCard();
  h += '<div class="sec"><div class="sec-head"><h2>بيانات ' + esc(D().name) + '</h2></div><div class="card">' +
    '<div class="kv"><span class="k">الاسم</span><span class="v">' + esc(s.name || D().name) + '</span></div>' +
    '<div class="kv"><span class="k">الموبايل</span><span class="v mono">' + esc(s.phone || 'مش متسجل') + '</span></div>' +
    '<div class="kv"><span class="k">العنوان</span><span class="v">' + esc(s.address || 'مش متسجل') + '</span></div>' +
    '<div class="btn-row mt12"><button class="btn block" data-a="edit-shop" type="button">تعديل البيانات</button></div></div></div>';
  /* أقسام الشغل: كل موديول في التطبيق له طريق من هنا — حتى اللي مش في التابات */
  h += '<div class="sec"><div class="sec-head"><h2>أقسام الشغل</h2><span class="hint">' + arNum(MODS().length) + '</span></div><div class="card tight">' + MODS().map(function (m) {
    var n = mrecs(m.k).length;
    return '<div class="list-row" data-a="mod" data-id="' + attr(m.k) + '"><span class="mico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + modIcon(m) + '"/></svg></span>' +
      '<div class="l-main"><div class="l-title">' + esc(m.label) + '</div><div class="l-sub">' + (n ? esc(countLabel(n, m)) : 'مفيش بيانات لسه') + '</div></div><span class="mono">›</span></div>';
  }).join('') + '</div></div>';
  if (MODS().length > 1) {
    h += '<div class="sec"><div class="btn-row"><button class="btn block" data-a="tab" data-tab="reports" type="button">التقارير والتصدير</button></div>' +
      '<div class="btn-row"><button class="btn block" data-a="tab" data-tab="campaigns" type="button">الحملات والواتساب</button></div></div>';
  }
  if (hasShift()) {
    var hist = (DB.shifts || []).slice(-5).reverse();
    h += '<div class="sec"><div class="sec-head"><h2>الورديات والخزينة</h2><span class="hint">' + arNum((DB.shifts || []).length) + '</span></div><div class="card">' +
      (shiftOpen()
        ? '<div class="kv"><span class="k">الوردية الحالية</span><span class="v mono">' + money(shiftExpected()) + '</span></div><div class="btn-row mt12"><button class="btn primary block" data-a="shift-close" type="button">تقفيل الوردية</button></div>'
        : '<div class="btn-row"><button class="btn primary block" data-a="shift-open" type="button">فتح وردية</button></div>') +
      (hist.length ? '<div class="card tight mt12">' + hist.map(function (x) {
        var diff = num(x.counted) - num(x.expected);
        return '<div class="list-row"><div class="l-main"><div class="l-title">' + esc(fullDate(x.date)) + '</div><div class="l-sub">متوقع ' + money(x.expected) + ' · معدود ' + money(x.counted) + '</div></div>' +
          '<span class="st ' + (diff === 0 ? 'done' : 'noshow') + '">' + (diff === 0 ? 'مطابق' : money(diff)) + '</span></div>';
      }).join('') + '</div>' : '') +
      '<div class="hintline mt8">المتوقع = نقدية البداية + الكاش اللي اتقبض في الوردية. الفرق بيتسجل، ومش بيتصلح لوحده.</div></div></div>';
  }
  h += '<div class="sec"><div class="sec-head"><h2>الحماية والنسخ</h2></div><div class="card">' +
    '<div class="kv"><span class="k">قفل الشاشة</span><span class="v">' + ((DB.meta || {}).pin ? 'شغال' : 'متوقف') + '</span></div>' +
    '<div class="kv"><span class="k">آخر حفظ</span><span class="v mono">' + esc(lastSavedText()) + '</span></div>' +
    '<div class="kv"><span class="k">آخر نسخة احتياطية</span><span class="v">' + esc(backupInfo().txt) + '</span></div>' +
    '<div class="kv"><span class="k">عن التطبيق</span><span class="v mono" style="font-size:11.5px;direction:ltr">' + esc(appVersionLine()) + '</span></div>' +
    (typeof bookOn === 'function' && bookOn() ? '<div class="btn-row mt12"><button class="btn primary block" data-a="book-open" type="button">حجز أونلاين + كود مسح</button></div>' : '') +
    (typeof duesTotal === 'function' && duesTotal() > 0 ? '<div class="btn-row mt8"><button class="btn block" data-a="dues-open" type="button">' + ((typeof enNow === 'function' && enNow()) ? ('Overdue and collection (' + money(duesTotal()) + ')') : ('المتأخرات والتحصيل (' + money(duesTotal()) + ')')) + '</button></div>' : '') +
    (typeof window !== 'undefined' && typeof window.appMoreButtons === 'function' ? (function(){ try { return window.appMoreButtons(); } catch (e) { return ''; } })() : '') +
    (typeof fnbOn === 'function' && fnbOn() ? '<div class="btn-row mt8"><button class="btn block" data-a="fnb-tab" type="button">الصالة والطلبات</button><button class="btn block" data-a="fnb-kds" type="button">شاشة التحضير</button></div>' : '') +
    (typeof sxOn === 'function' && sxOn() ? '<div class="btn-row mt8"><button class="btn block" data-a="sx-tab" type="button">' + esc((sxCfg().terms && sxCfg().terms.title) || 'تقارير') + '</button></div>' : '') +
    (typeof sxAbout === 'function' && typeof sxOn === 'function' && sxOn() ? sxAbout() : '') +
    (typeof fnbAbout === 'function' && typeof fnbOn === 'function' && fnbOn() ? fnbAbout() : '') +
    (typeof appAbout === 'function' ? appAbout() : '') +
    (typeof window !== 'undefined' && typeof window.storeMoreButton === 'function' ? window.storeMoreButton() : '') +
    (typeof remindMoreButton === 'function' ? remindMoreButton() : '') +
    (typeof pkgMoreButtons === 'function' ? pkgMoreButtons() : '') +
    (typeof membersMoreButtons === 'function' ? membersMoreButtons() : '') +
    '<div class="btn-row mt12"><button class="btn block" data-a="users-open" type="button">المستخدمين والصلاحيات</button></div>' +
    '<div class="btn-row mt8"><button class="btn block" data-a="branches-open" type="button">الفروع</button></div>' +
    (typeof I18N_READY !== 'undefined' && I18N_READY
      ? '<div class="btn-row mt8"><button class="btn block" data-a="lang-open" type="button">' + (typeof tr === 'function' ? tr('اللغة') : 'اللغة') + ': ' + (typeof langNow === 'function' && langNow() === 'en' ? 'English' : 'عربي') + '</button></div>'
      : '') +
    '<div class="btn-row mt8"><button class="btn block" data-a="theme-open" type="button">شكل التطبيق (لون وشعار ووضع ليلي)</button></div>' +
    '<div class="btn-row mt8"><button class="btn block" data-a="bill-settings" type="button">إعدادات الفاتورة (ضريبة وخصم وترقيم)</button></div>' +
    '<div class="btn-row mt8"><button class="btn block" data-a="pin-set" type="button">' + ((DB.meta || {}).pin ? 'تغيير الرقم السري' : 'تشغيل قفل الشاشة') + '</button></div>' +
    '<div class="btn-row"><button class="btn block" data-a="backup" type="button">تنزيل نسخة احتياطية</button>' +
    '<button class="btn block" data-a="restore" type="button">استرجاع نسخة</button></div>' +
    '<div class="hintline mt8">النسخة ملف على جهازك — خزّنها في مكان آمن. مفيش مزامنة بين الأجهزة.</div></div></div>';
  h += '<div class="sec"><div class="sec-head"><h2>تصدير</h2></div><div class="card">' +
    '<div class="btn-row"><button class="btn block" data-a="export-xlsx" type="button">كل البيانات في إكسل</button>' +
    '<button class="btn block" data-a="export-pdf" type="button">تقرير للطباعة</button></div>' +
    '<div class="btn-row"><button class="btn block" data-a="export-csv" type="button">ملف للعملاء</button></div>' +
    '<div class="hintline mt8">ملف إكسل بيفتح في إكسل وجوجل شيتس. تقرير جاهز للطباعة للطباعة أو الإرسال.</div></div></div>';
  h += '<div class="sec"><div class="sec-head"><h2>البيانات</h2></div><div class="card">' +
    '<div class="kv"><span class="k">' + esc(D().record.label) + '</span><span class="v mono">' + arNum(recs().length) + '</span></div>' +
    '<div class="kv"><span class="k">دفعات</span><span class="v mono">' + arNum(DB.payments.length) + '</span></div>' +
    (hasSales() ? '<div class="kv"><span class="k">مبيعات</span><span class="v mono">' + arNum(DB.sales.length) + '</span></div>' : '') +
    '<div class="btn-row mt12"><button class="btn block danger" data-a="wipe" type="button">ابدأ من الأول (مسح كل البيانات)</button></div></div></div>';
  /* فوتر المزيد: اسم التطبيق ورقم النسخة بس — مفيش أي معرّف بناء داخلي قدام العميل */
  h += '<div class="hintline center">' + esc((typeof t === 'function' ? t(D().name) : D().name)) + ((typeof enNow === 'function' && enNow()) ? ' · v' : ' · نسخة ') + ((typeof enNow === 'function' && enNow()) ? APP_VER : arNum(APP_VER)) + '</div>' +
    '<div class="hintline center">البيانات على جهازك</div>';
  return h;
}
function lastSavedText() {
  var at = (DB.meta || {}).savedAt;
  if (!at) return '—';
  var d = new Date(at);
  if (isNaN(d.getTime())) return '—';
  return fmtTime(pad(d.getHours()) + ':' + pad(d.getMinutes())) + ' · ' + prettyDate(todayISO(d));
}

/* ---------- الرسم ---------- */
var _lastScroll = 0;
/* ---------- الخدمات والأسعار (بتظهر بس لو المحل عنده قايمة خدمات) ---------- */
function svcList() {
  /* قايمة الخدمات: تعديلات صاحب المحل (DB) الأول، وإلا القايمة الجاية من domain.js */
  var a = (DB.data && DB.data.services && DB.data.services.length) ? DB.data.services : ((D() || {}).services || []);
  if (!a || !a.length) return [];
  return a.filter(function (x) { return x && x.name; });
}
function svcActive() { return svcList().filter(function (x) { return x.on !== false; }); }
function viewSvc() {
  var a = svcList();
  if (!a.length) return '';
  var on = svcActive().length;
  var cards = a.map(function (x, i) {
    var off = x.on === false;
    var media = x.img
      ? '<img src="' + attr(x.img) + '" alt="' + attr(x.name) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block">'
      : '<span style="font-size:22px;font-weight:800;color:var(--brand-d);opacity:.55">' + esc((x.name || '').charAt(0)) + '</span>';
    return '<div class="card" style="padding:10px;opacity:' + (off ? '.55' : '1') + '">' +
      '<div style="display:flex;gap:10px;align-items:center">' +
      '<div style="flex:0 0 64px;width:64px;height:64px;border-radius:12px;overflow:hidden;background:var(--brand-soft);display:flex;align-items:center;justify-content:center">' + media + '</div>' +
      '<div style="flex:1;min-width:0">' +
      '<div style="font-weight:800;font-size:14.5px">' + esc(x.name) + '</div>' +
      '<div style="font-size:13px;color:var(--brand-d);font-weight:700;margin-top:2px">' + money(Number(x.price) || 0) + '</div>' +
      (off ? '<div style="font-size:11.5px;color:var(--muted);margin-top:2px">موقوفة</div>' : '') +
      '</div>' +
      '<button class="btn ' + (off ? 'soft' : '') + '" style="padding:8px 12px;font-size:12.5px" data-svc-toggle="' + i + '" type="button">' + (off ? 'تفعيل' : 'إيقاف') + '</button>' +
      '</div></div>';
  }).join('');
  return '<div class="hintline mb8">' + arNum(on) + ' خدمة شغالة من ' + arNum(a.length) + ' — العميل بيختار منها في الأوردر والسعر بيتعبّى لوحده.</div>' +
    '<div class="btn-row mb8"><button class="btn primary block" data-svc-add="1" type="button">+ خدمة</button></div>' + cards;
}
document.addEventListener('click', function (e) {
  var add = e.target && e.target.closest ? e.target.closest('[data-svc-add]') : null;
  if (add) {
    var nm = window.prompt('اسم الخدمة؟', '');
    if (!nm) return;
    var pr = window.prompt('السعر (جنيه)؟', '');
    if (!(DB.data.services && DB.data.services.length)) DB.data.services = svcList().map(function (x) { return Object.assign({}, x); });
    DB.data.services.push({ name: String(nm).trim(), price: Math.max(0, Number(pr) || 0), on: true, img: '' });
    try { save(); } catch (e3) { }
    render(true);
    return;
  }
  var b = e.target && e.target.closest ? e.target.closest('[data-svc-toggle]') : null;
  if (!b) return;
  if (!(DB.data.services && DB.data.services.length)) DB.data.services = svcList().map(function (x) { return Object.assign({}, x); });
  var arr = DB.data.services;
  var i = Number(b.getAttribute('data-svc-toggle'));
  if (!arr[i]) return;
  arr[i].on = arr[i].on === false;
  try { save(); } catch (e2) { }
  render(true);
});

function render(keep) {
  if (UI.locked) return;
  var s = DB.settings || {};
  if (!keep) _lastScroll = window.scrollY;
  if (UI.rec) {
    var cm = UI.mod ? modOf(UI.mod) : MODS()[0];
    var rr = mrec(cm.k, UI.rec);
    $('#topbar').innerHTML = '<div class="row-between"><div><h1>' + esc(rowTitle(cm, rr)) + '</h1><div class="sub">' + esc(rowSub(cm, rr)) + '</div></div>' +
      '<div class="row-gap"><button class="back" data-a="search-open" type="button" aria-label="بحث">' + SVG_ICON.search + '</button>' +
      (typeof bellHTML === 'function' ? bellHTML() : '') +
      '<button class="back" data-a="back" type="button" aria-label="رجوع">‹</button></div></div>';
  } else {
    var d = new Date();
    var _lg = (typeof themeCfg === 'function' ? themeCfg().logo : '');
    $('#topbar').innerHTML = '<div class="row-between"><div>' + (_lg ? '<img class="brand-logo" src="' + attr(_lg) + '" alt="">' : '') + '<h1>' + esc(s.name || D().name) + '</h1>' +
      '<div class="sub">' + esc(s.address || D().sub || '') + '</div></div><div class="row-gap"><button class="back" data-a="search-open" type="button" aria-label="بحث">' + SVG_ICON.search + '</button>' + (typeof bellHTML === 'function' ? bellHTML() : '') + '<div class="pill">' + esc(dayName(d.getDay())) + ' ' + (typeof enNow === 'function' && enNow() ? d.getDate() : arNum(d.getDate())) + ' ' + monthName(d.getMonth()) + '</div></div>';
  }
  /* التاب بار بيتبني من الموديولات */
  var tabs = tabDefs(), cur = UI.rec ? '' : (UI.tab.indexOf('mod:') === 0 ? UI.tab : UI.tab);
  /* سقف التاب بار: ٥ عناصر (الرئيسية + ٣ + المزيد). الزيادة بتتاح من «المزيد» */
  if (tabs.length > 5) {
    var _more = tabs.filter(function (t) { return t.k === 'more'; })[0];
    var _rep = tabs.filter(function (t) { return t.k === 'sx' || t.k === 'reports'; })[0];
    var _svc = tabs.filter(function (t) { return t.k === 'svc'; })[0];
    var _keep = (_rep ? 3 : (_more ? 4 : 5)) - (_svc ? 1 : 0);
    var _rest = tabs.filter(function (t) { return t.k !== 'more' && t.k !== 'sx' && t.k !== 'reports' && t.k !== 'svc'; }).slice(0, _keep);
    /* تاب الخدمات بياخد مكانه جنب الرئيسية قبل أي قص */
    if (_svc) _rest.splice(1, 0, _svc);
    if (_rep) _rest.push(_rep);
    tabs = _more ? _rest.concat([_more]) : _rest;
  }
  var tb = $('#tabbar');
  if (tb) {
    tb.innerHTML = tabs.map(function (t) {
      var on = !UI.rec && t.k === cur;
      return '<button class="tab' + (on ? ' on' : '') + '" data-a="tab" data-tab="' + attr(t.k) + '" type="button"' + (on ? ' aria-current="page"' : '') + '>' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + t.icon + '"/></svg><span>' + esc(typeof trTab === 'function' ? trTab(t.label) : (typeof tr === 'function' ? tr(t.label) : t.label)) + '</span></button>';
    }).join('') + '' + ((typeof licActive === 'function' && licActive()) ? '' : '<a class="nd-credit" href="' + attr(creditHref()) + '" target="_blank" rel="noopener">من نكست ديجيتال</a>') + '';
  }
  var v = $('#view');
  if (UI.rec) { v.innerHTML = viewModRec(cm, UI.rec); return; }
  if (UI.tab === 'home') v.innerHTML = viewHome();
  else if (UI.tab === 'sell') v.innerHTML = viewSell();
  else if (UI.tab.indexOf('mod:') === 0) v.innerHTML = viewModList(modOf(UI.tab.slice(4)));
  else if (UI.tab === 'fnb' && typeof viewFnb === 'function') v.innerHTML = viewFnb();
  else if (UI.tab === 'kds' && typeof viewKds === 'function') v.innerHTML = viewKds();
  else if (UI.tab === 'fnbrec' && typeof fnbRecipesView === 'function') v.innerHTML = fnbRecipesView();
  else if (UI.tab === 'sx' && typeof viewSx === 'function') v.innerHTML = viewSx();
  else if (UI.tab === 'risk' && typeof viewRisk === 'function') v.innerHTML = viewRisk();
  else if (UI.tab === 'svc') v.innerHTML = viewSvc();
  else if (UI.tab === 'campaigns') v.innerHTML = viewCampaigns();
  else if (UI.tab === 'reports') v.innerHTML = viewReports();
  else v.innerHTML = viewMore();
  if (!keep) window.scrollTo(0, 0);
  if (typeof translateDOM === 'function') { try { translateDOM(document.body); } catch (e5) {} }
}

/* سطر الإصدار — للمطور والدعم بس، مش على وش التطبيق */
function appVersionLine() {
  /* واجهة العميل: الإصدار والمحرّك بس — مفيش hash بناء ولا أي رقم داخلي */
  var v = (typeof APP_VER !== 'undefined' && APP_VER !== '') ? (typeof arNum === 'function' ? arNum(APP_VER) : APP_VER) : '';
  return (typeof enNow === 'function' && enNow() ? 'Version ' : 'الإصدار ') + (typeof arNum === 'function' ? arNum(typeof APP_REL !== 'undefined' ? APP_REL : '3.7') : (typeof APP_REL !== 'undefined' ? APP_REL : '3.7')) + (v ? ((typeof enNow === 'function' && enNow()) ? ' · engine ' : ' · محرّك ') + v : '');
}
