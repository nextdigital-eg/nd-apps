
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
      app_title: "إدارة الجيم", nav_today: "النهاردة", nav_members: "الأعضاء", nav_money: "المدفوعات", nav_settings: "إعدادات",
      today_title: "النهاردة", today_checkin: "تسجيل حضور", today_soon: "اشتراكات بتنتهي قريب", today_expired: "اشتراكات منتهية",
      stat_today: "حضور النهاردة", stat_active: "أعضاء نشطين", stat_soon: "قربوا يخلصوا",
      search_member: "دوّر على عضو بالاسم أو الموبايل", members_title: "الأعضاء", members_count: "عضو",
      add_member: "+ إضافة عضو", member_file: "ملف العضو", member_phone: "الموبايل", member_name: "اسم العضو", member_plan: "الاشتراك", member_start: "بداية الاشتراك",
      member_end: "آخر يوم", member_coach: "الكابتن", member_att: "حضور الشهر", member_pay: "مدفوعات", member_notes: "ملاحظات",
      renew: "تجديد الاشتراك", call: "اتصال", msg_member: "رسالة",
      status_active: "نشط", status_soon: "قرب يخلص", status_expired: "منتهي",
      money_title: "المدفوعات", money_expected: "المتوقع", money_collected: "المتحصل", money_gap: "الفرق",
      money_list: "دفعات الشهر", record_pay: "تسجيل دفعة", amount: "المبلغ", plan: "الاشتراك", months: "المدة (شهور)",
      settings_title: "إعدادات الجيم", gym_data: "بيانات الجيم", gym_name: "اسم الجيم (عربي)", gym_name_en: "اسم الجيم (إنجليزي)",
      gym_addr: "العنوان", gym_ig: "رقم واتساب", plans: "الاشتراكات", coaches: "الكباتن", language: "اللغة", data: "البيانات",
      save: "حفظ", cancel: "إلغاء", close: "إغلاق", add: "إضافة", edit: "تعديل", del: "حذف",
      plan_name: "اسم الاشتراك", plan_months: "المدة (شهور)", plan_price: "السعر (جنيه)",
      coach_name: "اسم الكابتن", coach_spec: "التخصص",
      export: "تصدير نسخة", import: "استيراد نسخة", reset: "إعادة تعيين البيانات التجريبية",
      saved: "اتحفظ", need_name: "اكتب الاسم الأول", confirm_del: "متأكد من الحذف؟",
      paid_toast: "الدفعة اتسجلت", renewed: "الاشتراك اتجدد", checked: "تم تسجيل الحضور", unchecked: "اتشال الحضور",
      demo_note: "البيانات كلها تجريبية ومحفوظة على الجهاز ده بس (localStorage). مفيش سيرفر ولا بيانات حقيقية.",
      empty: "مفيش حاجة هنا", sessions: "حضور", egp: "جنيه", day: "يوم", days: "يوم", no_plan: "بدون اشتراك"
    },
    en: {
      app_title: "Gym manager", nav_today: "Today", nav_members: "Members", nav_money: "Payments", nav_settings: "Settings",
      today_title: "Today", today_checkin: "Check-in", today_soon: "Expiring soon", today_expired: "Expired memberships",
      stat_today: "Checked in today", stat_active: "Active members", stat_soon: "Expiring soon",
      search_member: "Search a member by name or phone", members_title: "Members", members_count: "members",
      add_member: "+ Add member", member_file: "Member file", member_phone: "Phone", member_name: "Member name", member_plan: "Plan", member_start: "Started",
      member_end: "Ends", member_coach: "Coach", member_att: "Visits this month", member_pay: "Payments", member_notes: "Notes",
      renew: "Renew plan", call: "Call", msg_member: "Message",
      status_active: "Active", status_soon: "Ending soon", status_expired: "Expired",
      money_title: "Payments", money_expected: "Expected", money_collected: "Collected", money_gap: "Gap",
      money_list: "Payments this month", record_pay: "Record payment", amount: "Amount", plan: "Plan", months: "Months",
      settings_title: "Gym settings", gym_data: "Gym details", gym_name: "Gym name (Arabic)", gym_name_en: "Gym name (English)",
      gym_addr: "Address", gym_ig: "WhatsApp number", plans: "Plans", coaches: "Coaches", language: "Language", data: "Data",
      save: "Save", cancel: "Cancel", close: "Close", add: "Add", edit: "Edit", del: "Delete",
      plan_name: "Plan name", plan_months: "Months", plan_price: "Price (EGP)",
      coach_name: "Coach name", coach_spec: "Specialty",
      export: "Export backup", import: "Import backup", reset: "Reset demo data",
      saved: "Saved", need_name: "Name is required", confirm_del: "Delete?",
      paid_toast: "Payment recorded", renewed: "Plan renewed", checked: "Checked in", unchecked: "Check-in removed",
      demo_note: "All data is demo data stored on this device only (localStorage). No server, no real data.",
      empty: "Nothing here", sessions: "visits", egp: "EGP", day: "day", days: "days", no_plan: "No plan"
    }
  };
  window.t = function (k, vars) {
    var l = (window.STATE && window.STATE.lang) || "ar";
    var s = (D[l] && D[l][k]) || D.ar[k] || k;
    if (vars) Object.keys(vars).forEach(function (v) { s = s.replace(new RegExp("\\{" + v + "\\}", "g"), vars[v]); });
    return s;
  };
})();
