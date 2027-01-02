
  function arPlural(n, one, two, few, many) {
    n = Number(n) || 0;
    if (n === 1) return one;
    if (n === 2) return two;
    if (n >= 3 && n <= 10) return few;
    return many;
  }
  function cnt(n, key) {
    var ar = { group_students: ["طالب","طالبين","طلبة","طالب"],
               nav_groups: ["مجموعة","مجموعتين","مجموعات","مجموعة"],
               common_tables: ["طاولة","طاولتين","طاولات","طاولة"],
               stat_active: ["عضو نشط","عضوين نشطين","أعضاء نشطين","عضو نشط"],
               payments: ["دفعة","دفعتين","دفعات","دفعة"] };
    var f = ar[key];
    if (!f || (window.STATE && window.STATE.lang === "en")) return window.t(key);
    return arPlural(n, f[0], f[1], f[2], f[3]);
  }
(function () {
  var D = {
    ar: {
      app_title: "إدارة المطعم",
      nav_hall: "الصالة", nav_orders: "الطلبات", nav_menu: "المنيو", nav_cash: "الحساب", nav_settings: "إعدادات",
      hall_title: "الصالة", tables_count: "طاولة",
      stat_busy: "مشغولة", stat_free: "فاضية", stat_today: "إيراد اليوم",
      state_free: "فاضية", state_busy: "مشغولة", state_bill: "محتاجة حساب",
      seats: "كرسي", order_no: "طلب", open_table: "افتح طلب", current_order: "الطلب الحالي",
      orders_title: "الطلبات", kitchen: "المطبخ",
      st_new: "جديد", st_prep: "بيتجهز", st_ready: "جاهز", st_served: "اتقدم", st_paid: "مدفوع", st_open: "مفتوح",
      act_start: "ابدأ التحضير", act_ready: "خلص", act_serve: "اتقدم",
      filter_all: "الكل", empty_kitchen: "مفيش طلبات شغالة",
      menu_title: "المنيو", add_item: "+ صنف جديد", item_name: "اسم الصنف", item_name_en: "الاسم بالإنجليزي",
      item_price: "السعر", item_cat: "القسم", available: "متاح", unavailable: "خلص",
      cash_title: "الحساب اليومي", sales: "المبيعات", orders_count: "عدد الطلبات", avg: "متوسط الفاتورة",
      by_method: "حسب طريقة الدفع", cash: "كاش", card: "فيزا", wallet: "محفظة",
      paid_list: "فواتير اليوم", close_day: "إغلاق اليوم", day_closed: "اليوم اتقفل — الإجمالي",
      settings_title: "إعدادات المطعم", venue_data: "بيانات المطعم", venue_name: "اسم المطعم (عربي)",
      venue_name_en: "اسم المطعم (إنجليزي)", venue_tag: "الوصف المختصر", address: "العنوان", hours: "المواعيد",
      gym_ig: "رقم واتساب", tables: "الطاولات", add_table: "إضافة طاولة", table_name: "اسم الطاولة",
      table_seats: "عدد الكراسي", zone: "المنطقة", categories: "الأقسام", data: "البيانات",
      export: "تصدير نسخة", import: "استيراد نسخة", reset: "إعادة تعيين البيانات التجريبية", language: "اللغة",
      save: "حفظ", cancel: "إلغاء", close: "إغلاق", add: "إضافة", edit: "تعديل", del: "حذف",
      saved: "اتحفظ", need_name: "اكتب الاسم الأول", confirm_del: "متأكد من الحذف؟",
      new_order: "طلب جديد", send_kitchen: "أرسل للمطبخ", sent: "راح للمطبخ", empty_cart: "اختار أصناف من المنيو",
      bill: "الحساب", pay_now: "تم الدفع", paid_toast: "الفاتورة اتقفلت", method: "طريقة الدفع",
      total: "الإجمالي", items: "أصناف", cancel_order: "إلغاء الطلب", cancelled: "الطلب اتلغى",
      empty: "مفيش حاجة هنا", egp: "جنيه", qty: "كمية", note: "ملاحظة",
      demo_note: "البيانات كلها تجريبية ومحفوظة على الجهاز ده بس (localStorage). مفيش سيرفر ولا مزامنة.",
      msg_member: "رسالة", print: "طباعة"
    },
    en: {
      app_title: "Restaurant manager",
      nav_hall: "Floor", nav_orders: "Orders", nav_menu: "Menu", nav_cash: "Cash", nav_settings: "Settings",
      hall_title: "Floor", tables_count: "tables",
      stat_busy: "Busy", stat_free: "Free", stat_today: "Today's sales",
      state_free: "Free", state_busy: "Busy", state_bill: "Needs bill",
      seats: "seats", order_no: "Order", open_table: "Open order", current_order: "Current order",
      orders_title: "Orders", kitchen: "Kitchen",
      st_new: "New", st_prep: "Preparing", st_ready: "Ready", st_served: "Served", st_paid: "Paid", st_open: "Open",
      act_start: "Start preparing", act_ready: "Ready", act_serve: "Served",
      filter_all: "All", empty_kitchen: "No active orders",
      menu_title: "Menu", add_item: "+ New item", item_name: "Item name", item_name_en: "English name",
      item_price: "Price", item_cat: "Category", available: "Available", unavailable: "Out",
      cash_title: "Daily cash", sales: "Sales", orders_count: "Orders", avg: "Average bill",
      by_method: "By payment method", cash: "Cash", card: "Card", wallet: "Wallet",
      paid_list: "Today's bills", close_day: "Close the day", day_closed: "Day closed — total",
      settings_title: "Restaurant settings", venue_data: "Restaurant details", venue_name: "Name (Arabic)",
      venue_name_en: "Name (English)", venue_tag: "Short tagline", address: "Address", hours: "Hours",
      gym_ig: "WhatsApp number", tables: "Tables", add_table: "Add table", table_name: "Table name",
      table_seats: "Seats", zone: "Zone", categories: "Categories", data: "Data",
      export: "Export a copy", import: "Import a copy", reset: "Reset demo data", language: "Language",
      save: "Save", cancel: "Cancel", close: "Close", add: "Add", edit: "Edit", del: "Delete",
      saved: "Saved", need_name: "Enter a name first", confirm_del: "Delete it?",
      new_order: "New order", send_kitchen: "Send to kitchen", sent: "Sent to kitchen", empty_cart: "Pick items from the menu",
      bill: "Bill", pay_now: "Paid", paid_toast: "Bill closed", method: "Payment method",
      total: "Total", items: "items", cancel_order: "Cancel order", cancelled: "Order cancelled",
      empty: "Nothing here", egp: "EGP", qty: "Qty", note: "Note",
      demo_note: "All data is sample data stored on this device only (localStorage). No server, no sync.",
      msg_member: "Message", print: "Print"
    }
  };
  window.t = function (k) {
    var l = (window.STATE && window.STATE.lang) || "ar";
    return (D[l] && D[l][k]) || (D.ar && D.ar[k]) || k;
  };
  window.DICT = D;
})();
