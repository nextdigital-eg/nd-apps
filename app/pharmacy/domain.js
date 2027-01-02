/* صيدلية برو — على محرّك المصنع v2.
   الترحيل من `pharmacy.db.v1`: الأصناف والباركود والصلاحية والمخزون والمبيعات والدفعات. */
window.DOMAIN = {
  hero: '../../assets/hero/pharmacy.jpg',
  cats: [
    { k: 'meds', label: 'أدوية', img: '../../assets/cat/pharmacy/meds.jpg' },
    { k: 'vitamins', label: 'فيتامينات ومكملات', img: '../../assets/cat/pharmacy/vitamins.jpg' },
    { k: 'care', label: 'عناية وتجميل', img: '../../assets/cat/pharmacy/care.jpg' },
    { k: 'baby', label: 'مستلزمات أطفال', img: '../../assets/cat/pharmacy/baby.jpg' },
    { k: 'firstaid', label: 'إسعافات أولية', img: '../../assets/cat/pharmacy/firstaid.jpg' }
  ],

  slug: 'pharmacy',
  name: 'صيدلية برو',
  demoName: 'صيدلية الشفاء',
  sub: 'أصناف وصلاحية ومخزون ومبيعات',
  brand: '#0f766e',
  brandDark: '#0b5a54',
  brandSoft: '#ccfbf1',
  units: { one: 'صنف', two: 'صنفين', many: 'أصناف' },
  store: { askPrice: true, askLabel: 'السعر من الصيدلية', notice: 'المنصة مش صيدلية. الصرف بيتم من صيدلية مرخصة.' },
  record: { key: 'items', label: 'الأصناف', one: 'صنف', title: 'name' },
  seed: {
    records: [
      { name: 'Panadol Sinus Relief PE', desc: 'Paracetamol / Phenylephrine Hydrochloride · Tablets · 500 mg / 5 mg · بدون روشتة', price: 0, cost: 0, ask: true, qty: 24, min: 4, inDays: 240, supplier: 'ابن سينا', batch: 'B-2026-220', img: '../../assets/food/pharmacy/blister.jpg' },
      { name: 'Panadol Cold + Flu Vapour Release + Decongestant', desc: 'Paracetamol / Phenylephrine Hydrochloride · Powder for Oral Solution · 600 mg / 10 mg · بدون روشتة', price: 0, cost: 0, ask: true, qty: 12, min: 4, inDays: 277, supplier: 'ابن سينا', batch: 'B-2026-221', img: '../../assets/food/pharmacy/painkiller.jpg' },
      { name: 'Voltaren', desc: 'Diclofenac Diethylamine 1.16 gm equivalent to Diclofenac Sodium · Topical Emulgel · 1 gm / 100 gm · بدون روشتة', price: 0, cost: 0, ask: true, qty: 9, min: 4, inDays: 314, supplier: 'ابن سينا', batch: 'B-2026-222', img: '../../assets/food/pharmacy/ointment.jpg' },
      { name: 'Brufen 200 mg', desc: 'Ibuprofen · Sugar Coated Tablets · 200 mg · بدون روشتة', price: 0, cost: 0, ask: true, qty: 30, min: 4, inDays: 351, supplier: 'ابن سينا', batch: 'B-2026-223', img: '../../assets/food/pharmacy/blister.jpg' },
      { name: 'Brufen 400 mg', desc: 'Ibuprofen · Sugar Coated Tablets · 400 mg · بدون روشتة', price: 0, cost: 0, ask: true, qty: 18, min: 4, inDays: 388, supplier: 'ابن سينا', batch: 'B-2026-224', img: '../../assets/food/pharmacy/blister.jpg' },
      { name: 'Brufen', desc: 'Ibuprofen · Syrup · 100 mg / 5 ml · بدون روشتة', price: 0, cost: 0, ask: true, qty: 7, min: 4, inDays: 425, supplier: 'ابن سينا', batch: 'B-2026-225', img: '../../assets/food/pharmacy/capsules.jpg' },
      { name: 'Zyrtec', desc: 'Cetirizine dihydrochloride · Tablets · 10 mg · بدون روشتة', price: 0, cost: 0, ask: true, qty: 40, min: 4, inDays: 462, supplier: 'ابن سينا', batch: 'B-2026-226', img: '../../assets/food/pharmacy/blister.jpg' },
      { name: 'Claritine', desc: 'Loratadine · Tablets · 10 mg · بدون روشتة', price: 0, cost: 0, ask: true, qty: 22, min: 4, inDays: 499, supplier: 'ابن سينا', batch: 'B-2026-227', img: '../../assets/food/pharmacy/blister.jpg' },
      { name: 'Telfast 120 mg', desc: 'Fexofenadine Hydrochloride · Film Coated Tablets · 120 mg · بدون روشتة', price: 0, cost: 0, ask: true, qty: 0, min: 4, inDays: 536, supplier: 'ابن سينا', batch: 'B-2026-228', img: '../../assets/food/pharmacy/blister.jpg' },
      { name: 'Telfast 180 mg', desc: 'Fexofenadine Hydrochloride · Film Coated Tablets · 180 mg · بدون روشتة', price: 0, cost: 0, ask: true, qty: 14, min: 4, inDays: 573, supplier: 'ابن سينا', batch: 'B-2026-229', img: '../../assets/food/pharmacy/blister.jpg' },
      { name: 'Otrivin 0.1%', desc: 'Xylometazoline Hydrochloride · Nasal drops · 1 mg / 1 ml · بدون روشتة', price: 0, cost: 0, ask: true, qty: 3, min: 4, inDays: 610, supplier: 'ابن سينا', batch: 'B-2026-230', img: '../../assets/food/pharmacy/nasal.jpg' },
      { name: 'Buscopan', desc: 'Hyoscine N-Butyl Bromide · Sugar Coated Tablets · 10 mg · بدون روشتة', price: 0, cost: 0, ask: true, qty: 26, min: 4, inDays: 647, supplier: 'ابن سينا', batch: 'B-2026-231', img: '../../assets/food/pharmacy/blister.jpg' },
      { name: 'Gastrazole', desc: 'Omeprazole · Hard Gelatin Capsules · 20 mg · بدون روشتة', price: 0, cost: 0, ask: true, qty: 11, min: 4, inDays: 684, supplier: 'ابن سينا', batch: 'B-2026-232', img: '../../assets/food/pharmacy/capsules.jpg' },
      { name: 'Omez', desc: 'Omeprazole · Hard Gelatin Capsules · 20 mg · بدون روشتة', price: 0, cost: 0, ask: true, qty: 2, min: 4, inDays: 721, supplier: 'ابن سينا', batch: 'B-2026-233', img: '../../assets/food/pharmacy/capsules.jpg' },
      { name: 'Gaviscon Double Action', desc: 'Sodium Alginate / Sodium Hydrogen Carbonate / Calcium Carbonate · Oral Suspension in sachets · 500 mg / 213 mg / 325 mg · بدون روشتة', price: 0, cost: 0, ask: true, qty: 16, min: 4, inDays: 758, supplier: 'ابن سينا', batch: 'B-2026-234', img: '../../assets/food/pharmacy/ointment.jpg' },
      { name: 'كمامة طبية ٥٠ قطعة', price: 95, cost: 65, qty: 40, min: 10, inDays: 700, supplier: 'ابن سينا', batch: 'B-2026-201', img: '../../assets/food/pharmacy/mask.jpg' },
      { name: 'فيتامين سي جامي', price: 210, cost: 160, qty: 14, min: 5, inDays: 500, supplier: 'النهدي', batch: 'B-2026-205', img: '../../assets/food/pharmacy/vitgummy.jpg' },
      { name: 'مطهر يدين ٢٥٠ مل', price: 75, cost: 52, qty: 22, min: 6, inDays: 600, supplier: 'النهدي', batch: 'B-2026-208', img: '../../assets/food/pharmacy/antiseptic.jpg' },
      { name: 'قطن طبي', price: 30, cost: 20, qty: 30, min: 10, inDays: 900, supplier: 'سيدلي', batch: 'B-2026-209', img: '../../assets/food/pharmacy/cotton.jpg' },
      { name: 'أعواد قطنية', price: 20, cost: 12, qty: 45, min: 12, inDays: 900, supplier: 'سيدلي', batch: 'B-2026-210', img: '../../assets/food/pharmacy/swabs.jpg' },
      { name: 'جهاز ضغط رقمي', price: 850, cost: 640, qty: 6, min: 2, inDays: 1200, supplier: 'النهدي', batch: 'B-2026-211', img: '../../assets/food/pharmacy/bp.jpg' },
      { name: 'ترمومتر طبي', price: 180, cost: 120, qty: 2, min: 3, inDays: 1000, supplier: 'ابن سينا', batch: 'B-2026-212', img: '../../assets/food/pharmacy/thermometer.jpg' }
    ],
    payments: [ { r: 0, amount: 45, daysAgo: 3 }, { r: 3, amount: 30, daysAgo: 1 } ],
    mods: {
      customers: [
        { name: 'أم محمد', phone: '01012345678' },
        { name: 'عم صابر', phone: '01112345678' },
        { name: 'بسام عادل', phone: '01212345678' }
      ]
    }
  },
  payments: { enabled: true, label: 'الدفعات' },
  sales: { enabled: true },
  stock: { enabled: true, qty: 'qty', price: 'price', cost: 'cost', min: 'min', exp: 'exp' },
  attendance: { enabled: false },
  shift: true,
  modules: [
    {
      k: 'items', t: 'part', label: 'الأصناف', one: 'صنف',
      title: 'name', date: 'exp', price: 'price', priceLabel: 'سعر البيع',
      nav: true,
      fields: [
        { k: 'name', label: 'اسم الصنف', type: 'text', req: true },
        { k: 'barcode', label: 'الباركود', type: 'text' },
        { k: 'price', label: 'سعر البيع', type: 'num', money: true },
        { k: 'cost', label: 'التكلفة', type: 'num', money: true },
        { k: 'qty', label: 'المتاح', type: 'num' },
        { k: 'min', label: 'الحد الأدنى', type: 'num' },
        { k: 'exp', label: 'الصلاحية', type: 'date' },
        { k: 'supplier', label: 'المورد', type: 'text' },
        { k: 'alt', label: 'البديل المتاح', type: 'text' }
      ]
    },
    {
      k: 'customers', t: 'customer', label: 'العملاء', one: 'عميل',
      title: 'name', date: 'since', nav: true,
      fields: [
        { k: 'name', label: 'الاسم', type: 'text', req: true },
        { k: 'phone', label: 'الموبايل', type: 'tel' },
        { k: 'notes', label: 'ملاحظات', type: 'note' }
      ]
    },
    {
      k: 'rx', t: 'list', label: 'الروشتات', one: 'روشتة', short: 'روشتات',
      title: 'title',
      hint: 'روشتة كل عميل — الأدوية المطلوبة وملاحظات الصرف',
      seed: [
        { title: 'روشتة أم محمد · برد وحرارة', patientName: 'أم محمد', date: '2027-01-01', meds: 'بنادول 24 قرص · كونجستال', notes: 'قرص كل ٨ ساعات بعد الأكل' },
        { title: 'روشتة عم صابر · ضغط', patientName: 'عم صابر', date: '2026-12-30', meds: 'كونكور ٥ مجم', notes: 'قرص الصبح — متوقفش الدوا لوحده' }
      ],
      fields: [
        { k: 'title', label: 'عنوان الروشتة', type: 'text', req: true },
        { k: 'patientName', label: 'العميل', type: 'text' },
        { k: 'date', label: 'التاريخ', type: 'date' },
        { k: 'meds', label: 'الأدوية', type: 'text' },
        { k: 'notes', label: 'ملاحظات الصرف', type: 'note' }
      ]
    },
    {
      k: 'interactions', t: 'list', label: 'تحذيرات التفاعل', one: 'تحذير', short: 'تفاعل دوائي',
      title: 'title',
      hint: 'أسماء أدوية متعارضة مع بعض · تحذير استرشادي — راجع الطبيب',
      seed: [
        { title: 'أوجمنتين + زيثروماكس', drug1: 'أوجمنتين', drug2: 'زيثروماكس', level: 'راجع الطبيب', note: 'الاتنين مضاد حيوي — متجمعهمش بدون وصفة' },
        { title: 'فولتارين + أسبرين', drug1: 'فولتارين', drug2: 'أسبرين', level: 'راجع الطبيب', note: 'الاتنين مسكن — خطر على المعدة' },
        { title: 'كونجستال + بنادول', drug1: 'كونجستال', drug2: 'بنادول', level: 'راجع الطبيب', note: 'باراسيتامول مكرر — خطر زيادة الجرعة' }
      ],
      fields: [
        { k: 'title', label: 'التحذير', type: 'text', req: true },
        { k: 'drug1', label: 'الدوا الأول', type: 'text', req: true },
        { k: 'drug2', label: 'الدوا التاني', type: 'text', req: true },
        { k: 'level', label: 'المستوى', type: 'text' },
        { k: 'note', label: 'الملاحظة', type: 'text' }
      ]
    }
  ],
  legacy: { key: 'pharmacy.db.v1' },
  migrate: function (old) {
    var s = old.settings || {};
    var db = {
      v: 2, demo: false,
      meta: old.meta || {},
      settings: { name: s.name || 'صيدلية برو', phone: s.phone || '', address: s.address || '' },
      data: {}, payments: [], sales: [], att: [], customers: [], shifts: []
    };
    db.data.items = (old.items || []).map(function (x) {
      return {
        id: x.id, name: x.name || '', barcode: x.barcode || '',
        price: Number(x.price) || 0, cost: Number(x.cost) || 0,
        qty: Number(x.qty) || 0, min: Number(x.min) || 0,
        exp: x.exp || '', supplier: x.supplier || ''
      };
    });
    db.data.customers = (old.customers || []).map(function (c) {
      return { id: c.id, name: c.name || '', phone: c.phone || '', notes: c.notes || '', since: String(c.createdAt || '').slice(0, 10) };
    });
    var itemById = {};
    db.data.items.forEach(function (i) { itemById[i.id] = i; });
    /* كل سطر في فاتورة قديمة بيبقى سطر مبيعات في المحرّك (عشان تقارير الأصناف والربح تشتغل) */
    (old.sales || []).forEach(function (sale) {
      var lines = sale.lines || [];
      if (!lines.length) return;
      lines.forEach(function (l, i) {
        var it = itemById[l.itemId] || {};
        var price = Number(l.price != null ? l.price : it.price) || 0;
        var cost = Number(l.cost != null ? l.cost : it.cost) || 0;
        var qty = Number(l.qty) || 1;
        var credit = sale.pay === 'credit';
        db.sales.push({
          id: sale.id + '-' + i,
          at: sale.at || ((sale.date || '') + 'T12:00:00.000Z'),
          date: sale.date || '',
          recId: credit && sale.customerId ? sale.customerId : (l.itemId || ''),
          recName: l.name || it.name || '',
          itemId: l.itemId || '',
          qty: qty, price: price, cost: cost,
          total: Math.round(price * qty * 100) / 100,
          pay: credit ? 'credit' : 'cash'
        });
      });
    });
    db.payments = (old.moves || []).map(function (m) {
      return { id: m.id, recId: m.customerId || '', amount: Number(m.amount) || 0, date: m.date || '', note: m.note || '' };
    });
    return db;
  }
};
