/* فاتورة برو — على محرّك المصنع v2.8.
   المرحلة الحالية: عملاء + فواتير (رقم · تاريخ · حالة · مدة سداد · ملاحظات) + تحصيل.
   البنود والخصم وحساب الضريبة والترقيم التلقائي وطباعة الفاتورة جايين من المحرّك v2.9. */
window.DOMAIN = {
  hero: '../../assets/hero/fatura.jpg',
  cats: [
    { k: 'invoice', label: 'فاتورة', img: '../../assets/cat/fatura/invoice.jpg' },
    { k: 'quotes', label: 'عروض أسعار', img: '../../assets/cat/fatura/quotes.jpg' },
    { k: 'collection', label: 'تحصيل', img: '../../assets/cat/fatura/collection.jpg' },
    { k: 'reports', label: 'تقارير', img: '../../assets/cat/fatura/reports.jpg' },
    { k: 'customers', label: 'عملاء', img: '../../assets/cat/fatura/customers.jpg' },
  ],

  slug: 'fatura',
  name: 'فاتورة برو',
  demoName: 'مكتب الفواتير',
  sub: 'فواتير وعروض أسعار ومتابعة التحصيل',
  brand: '#0f766e',
  brandDark: '#115e59',
  brandSoft: '#ccfbf1',
  units: { one: 'فاتورة', two: 'فاتورتين', many: 'فواتير' },
  record: { key: 'invoices', label: 'الفواتير', one: 'فاتورة', title: 'cust' },
  seed: {
    records: [
      { no: '1001', cust: 'مؤسسة النور للتوريدات', title: 'فاتورة 1001', amount: 4047, customerId: '', daysAgo: 40, term: '30 يوم', notes: 'توريد مستلزمات — ضريبة 14٪ مسجلة', status: 'paid',
        items: [{ name: 'ورق A4 — 5 رزم', qty: 5, price: 180 }, { name: 'أحبار طابعة', qty: 2, price: 850 }, { name: 'ملفات أرشيف', qty: 10, price: 95 }] },
      { no: '1002', cust: 'كافيه سموحة', title: 'فاتورة 1002', amount: 1850, customerId: '', daysAgo: 28, term: 'عند الاستلام', notes: 'صيانة شهرية', status: 'paid',
        items: [{ name: 'صيانة شهرية', qty: 1, price: 1500 }, { name: 'قطع غيار', qty: 1, price: 350 }] },
      { no: '1003', cust: 'ورشة الأمانة', title: 'فاتورة 1003', amount: 8322, customerId: '', daysAgo: 45, term: '60 يوم', notes: 'دفع 3000 مقدم والباقي بعد التركيب', status: 'partial',
        items: [{ name: 'تركيب وتشغيل', qty: 1, price: 4500 }, { name: 'تدريب الفريق', qty: 2, price: 900 }, { name: 'زيارة متابعة', qty: 2, price: 500 }] },
      { no: '1004', cust: 'ماركت المدينة', title: 'فاتورة 1004', amount: 2600, customerId: '', daysAgo: 14, term: '30 يوم', notes: 'متابعة التحصيل يوم الخميس', status: 'unpaid',
        items: [{ name: 'توريد أسبوعي', qty: 4, price: 500 }, { name: 'نقل وتوصيل', qty: 2, price: 300 }] },
      { no: '1005', cust: 'مركز د. سامي', title: 'فاتورة 1005', amount: 980, customerId: '', daysAgo: 7, term: 'عند الاستلام', notes: '', status: 'unpaid',
        items: [{ name: 'استشارة', qty: 1, price: 980 }] },
      { no: '1006', cust: 'مؤسسة النور للتوريدات', title: 'فاتورة 1006', amount: 6156, customerId: '', daysAgo: 2, term: '90 يوم', notes: 'عميل جديد — أول فاتورة', status: 'unpaid',
        items: [{ name: 'باقة تأسيس', qty: 1, price: 3600 }, { name: 'لوحات دعائية', qty: 3, price: 600 }] }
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
        { name: 'مؤسسة النور للتوريدات', phone: '01001234567', taxNo: '542-118-990', notes: 'بتدفع تحويل بنكي' },
        { name: 'كافيه سموحة', phone: '01123456789', taxNo: '', notes: 'فواتير شهرية' },
        { name: 'ورشة الأمانة', phone: '01234567891', taxNo: '331-772-045', notes: '' },
        { name: 'ماركت المدينة', phone: '01098765432', taxNo: '', notes: 'بتحب فاتورة ورقية' },
        { name: 'مركز د. سامي', phone: '01287654321', taxNo: '880-446-221', notes: 'ضريبة مسجلة دايماً' }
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
      title: 'cust', date: 'date', price: 'amount', priceLabel: 'إجمالي الفاتورة',
      nav: true,
      statuses: [
        { k: 'unpaid', label: 'غير مدفوعة', tone: 'new' },
        { k: 'partial', label: 'مدفوعة جزئيًا', tone: 'active' },
        { k: 'paid', label: 'مدفوعة', tone: 'done' }
      ],
      fields: [
        { k: 'no', label: 'رقم الفاتورة', type: 'text', no: true },
        { k: 'items', label: 'البنود', type: 'items' },
        { k: 'cust', label: 'اسم العميل', type: 'text', req: true },
        { k: 'customerId', label: 'العميل', type: 'ref', mod: 'customers' },
        { k: 'date', label: 'تاريخ الفاتورة', type: 'date' },
        { k: 'term', label: 'مدة السداد', type: 'select', options: ['عند الاستلام', '30 يوم', '60 يوم', '90 يوم'] },
        { k: 'due', label: 'تاريخ الاستحقاق', type: 'date' },
        { k: 'amount', label: 'إجمالي الفاتورة', type: 'num', money: true },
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
