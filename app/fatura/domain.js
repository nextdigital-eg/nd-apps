/* فاتورة برو — على محرّك المصنع v2.8.
   المرحلة الحالية: عملاء + فواتير (رقم · تاريخ · حالة · مدة سداد · ملاحظات) + تحصيل.
   البنود والخصم وحساب الضريبة والترقيم التلقائي وطباعة الفاتورة جايين من المحرّك v2.9. */
window.DOMAIN = {
  slug: 'fatura',
  name: 'فاتورة برو',
  sub: 'فواتير وعروض أسعار ومتابعة التحصيل',
  brand: '#0f766e',
  brandDark: '#115e59',
  brandSoft: '#ccfbf1',
  units: { one: 'فاتورة', two: 'فاتورتين', many: 'فواتير' },
  record: { key: 'invoices', label: 'الفواتير', one: 'فاتورة', title: 'number' },
  seed: {
    records: [
      { number: '١٠٠١', customerId: '', title: 'فاتورة ١٠٠١', amount: 4200, daysAgo: 40, term: '٣٠ يوم', vat: 'ضريبة ١٤٪', notes: 'توريد مستلزمات — ضريبة ١٤٪ مسجلة على الفاتورة', status: 'paid' },
      { number: '١٠٠٢', customerId: '', title: 'فاتورة ١٠٠٢', amount: 1850, daysAgo: 28, term: 'عند الاستلام', vat: 'بدون ضريبة', notes: 'صيانة شهرية', status: 'paid' },
      { number: '١٠٠٣', customerId: '', title: 'فاتورة ١٠٠٣', amount: 7300, daysAgo: 21, term: '٦٠ يوم', vat: 'ضريبة ١٤٪', notes: 'دفع ٣٠٠٠ مقدم والباقي بعد التركيب', status: 'partial' },
      { number: '١٠٠٤', customerId: '', title: 'فاتورة ١٠٠٤', amount: 2600, daysAgo: 14, term: '٣٠ يوم', vat: 'بدون ضريبة', notes: 'متابعة التحصيل يوم الخميس', status: 'unpaid' },
      { number: '١٠٠٥', customerId: '', title: 'فاتورة ١٠٠٥', amount: 980, daysAgo: 7, term: 'عند الاستلام', vat: 'بدون ضريبة', notes: '', status: 'unpaid' },
      { number: '١٠٠٦', customerId: '', title: 'فاتورة ١٠٠٦', amount: 5400, daysAgo: 2, term: '٩٠ يوم', vat: 'ضريبة ١٤٪', notes: 'عميل جديد — أول فاتورة', status: 'unpaid' }
    ],
    payments: [
      { r: 0, amount: 4200, daysAgo: 35, note: 'تحويل بنكي' },
      { r: 1, amount: 1850, daysAgo: 20, note: 'كاش' },
      { r: 2, amount: 3000, daysAgo: 10, note: 'مقدم' }
    ],
    att: [],
    sales: [],
    mods: {
      customers: [
        { name: 'مؤسسة النور للتوريدات', phone: '01001234567', taxNo: '٥٤٢-١١٨-٩٩٠', notes: 'بتدفع تحويل بنكي' },
        { name: 'كافيه سموحة', phone: '01123456789', taxNo: '', notes: 'فواتير شهرية' },
        { name: 'ورشة الأمانة', phone: '01234567891', taxNo: '٣٣١-٧٧٢-٠٤٥', notes: '' },
        { name: 'ماركت المدينة', phone: '01098765432', taxNo: '', notes: 'بتحب فاتورة ورقية' },
        { name: 'مركز د. سامي', phone: '01287654321', taxNo: '٨٨٠-٤٤٦-٢٢١', notes: 'ضريبة مسجلة دايماً' }
      ]
    }
  },
  payments: { enabled: true, label: 'التحصيل' },
  sales: { enabled: false },
  stock: { enabled: false },
  attendance: { enabled: false },
  shift: false,
  ext: { status: { mod: 'invoices', date: 'date', promise: 'due', price: 'amount' } },
  modules: [
    {
      k: 'invoices', t: 'invoice', label: 'الفواتير', one: 'فاتورة',
      title: 'number', date: 'date', price: 'amount', priceLabel: 'قيمة الفاتورة',
      nav: true,
      statuses: [
        { k: 'unpaid', label: 'غير مدفوعة', tone: 'new' },
        { k: 'partial', label: 'مدفوعة جزئيًا', tone: 'active' },
        { k: 'paid', label: 'مدفوعة', tone: 'done' }
      ],
      fields: [
        { k: 'number', label: 'رقم الفاتورة', type: 'text', req: true },
        { k: 'customerId', label: 'العميل', type: 'ref', mod: 'customers' },
        { k: 'date', label: 'تاريخ الفاتورة', type: 'date' },
        { k: 'term', label: 'مدة السداد', type: 'select', options: ['عند الاستلام', '٣٠ يوم', '٦٠ يوم', '٩٠ يوم'] },
        { k: 'due', label: 'تاريخ الاستحقاق', type: 'date' },
        { k: 'amount', label: 'قيمة الفاتورة', type: 'num', money: true },
        { k: 'vat', label: 'الضريبة', type: 'select', options: ['بدون ضريبة', 'ضريبة ١٤٪'] },
        { k: 'notes', label: 'ملاحظات', type: 'note' },
        { k: 'status', label: 'الحالة', type: 'status' }
      ]
    },
    {
      k: 'customers', t: 'customer', label: 'العملاء', one: 'عميل',
      title: 'name', date: 'since', nav: true,
      fields: [
        { k: 'name', label: 'الاسم', type: 'text', req: true },
        { k: 'phone', label: 'الموبايل', type: 'tel' },
        { k: 'taxNo', label: 'الرقم الضريبي', type: 'text' },
        { k: 'notes', label: 'ملاحظات', type: 'note' }
      ]
    }
  ]
};
