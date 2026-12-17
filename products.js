// Demo catalog — prices are illustrative (see README/footer), not live offers.
(function (root) {
  const PRODUCTS = [
    { id: "fw-60f", name: "جدار ناري FortiGate 60F", category: "شبكات", desc: "حماية وربط فروع VPN للشركات الصغيرة والمتوسطة.", specs: ["Throughput حتى 10Gbps", "Site-to-Site VPN", "فلترة ويب وتطبيقات"], price: 2899, stock: 8, rating: 4.8 },
    { id: "sw-poe24", name: "سويتش PoE مُدار 24 منفذ", category: "شبكات", desc: "تشغيل الكاميرات والهواتف والأكسس بوينت من كابل واحد.", specs: ["24× Gigabit PoE+", "ميزانية PoE 370W", "VLAN وQoS"], price: 1249, stock: 15, rating: 4.7 },
    { id: "ap-wifi6", name: "أكسس بوينت Wi-Fi 6", category: "شبكات", desc: "تغطية لاسلكية قوية للمكاتب والفروع المزدحمة.", specs: ["Wi-Fi 6 AX3000", "PoE", "إدارة مركزية سحابية"], price: 649, stock: 22, rating: 4.6 },
    { id: "cam-4mp", name: "كاميرا IP خارجية 4MP", category: "كاميرات", desc: "مراقبة واضحة ليلًا ونهارًا مع كشف حركة ذكي.", specs: ["دقة 4MP", "رؤية ليلية 40م", "IP67 وPoE"], price: 429, stock: 40, rating: 4.7 },
    { id: "cam-ptz", name: "كاميرا PTZ متحركة 4MP", category: "كاميرات", desc: "تتبع تلقائي وتغطية واسعة للمستودعات والساحات.", specs: ["زوم بصري 25×", "تتبع تلقائي", "رؤية ليلية 100م"], price: 1899, stock: 6, rating: 4.8 },
    { id: "nvr-16", name: "مسجل NVR 16 قناة", category: "كاميرات", desc: "تسجيل مركزي ومشاهدة عن بعد بصلاحيات آمنة.", specs: ["16 قناة PoE", "دعم حتى 12MP", "منفذا HDD"], price: 1599, stock: 9, rating: 4.6 },
    { id: "zk-eface", name: "جهاز بصمة وجه ZKTeco", category: "حضور وانصراف", desc: "حضور بالوجه والبصمة والكرت مع ربط سحابي ADMS.", specs: ["وجه + بصمة + كرت", "ADMS سحابي", "شاشة لمس"], price: 899, stock: 18, rating: 4.9 },
    { id: "zk-access", name: "كنترولر تحكم بالدخول", category: "حضور وانصراف", desc: "صلاحيات أبواب وجداول دخول وسجلات أحداث.", specs: ["بابان / 4 قارئات", "TCP/IP", "بطارية احتياطية"], price: 749, stock: 11, rating: 4.5 },
    { id: "pbx-yeastar", name: "سنترال IP PBX", category: "اتصالات", desc: "سنترال موحد للفروع مع IVR وتحويلات داخلية.", specs: ["حتى 200 تحويلة", "IVR عربي", "ربط فروع SIP"], price: 2199, stock: 7, rating: 4.7 },
    { id: "phone-ip", name: "هاتف IP مكتبي", category: "اتصالات", desc: "صوت واضح وشاشة ملونة وأزرار اختصار.", specs: ["شاشة ملونة", "PoE", "صوت HD"], price: 349, stock: 30, rating: 4.6 },
    { id: "cable-cat6", name: "كابل شبكة Cat6 — كرتون 305م", category: "بنية تحتية", desc: "تمديدات داتا موثوقة للمشاريع والمقرات.", specs: ["305 متر", "نحاس نقي", "UTP"], price: 549, stock: 25, rating: 4.8 },
    { id: "rack-18u", name: "راك شبكة 18U", category: "بنية تحتية", desc: "تنظيم السويتشات والباتش بانل والسنترال بأمان.", specs: ["18U عمق 600مم", "باب زجاجي بقفل", "مراوح تهوية"], price: 999, stock: 5, rating: 4.7 },
    { id: "fiber-kit", name: "طقم فايبر وSFP", category: "بنية تحتية", desc: "ربط غرف الاتصالات بسرعة عالية عبر الألياف.", specs: ["SFP 1.25G", "باتش كورد LC", "Single Mode"], price: 299, stock: 20, rating: 4.5 },
    { id: "ups-2kva", name: "UPS 2000VA للراك", category: "طاقة وعرض", desc: "حماية الشبكة والكاميرات من انقطاع الكهرباء.", specs: ["2000VA / 1600W", "تركيب راك", "شاشة LCD"], price: 1499, stock: 10, rating: 4.8 },
    { id: "led-wall", name: "شاشة LED داخلية P2.5", category: "طاقة وعرض", desc: "عرض إعلاني وغرف عمليات بصورة حادة.", specs: ["Pitch 2.5مم", "سطوع عالٍ", "تحكم مركزي"], price: 8999, stock: 3, rating: 4.9 },
    { id: "monitor-27", name: "شاشة مراقبة 27 بوصة", category: "طاقة وعرض", desc: "شاشة غرف تحكم تعمل على مدار الساعة.", specs: ["27 بوصة QHD", "تشغيل 24/7", "HDMI ×2"], price: 1199, stock: 0, rating: 4.6 },
  ];
  const CATEGORIES = ["الكل", ...new Set(PRODUCTS.map((p) => p.category))];
  if (typeof module !== "undefined" && module.exports) module.exports = { PRODUCTS, CATEGORIES };
  root.ZIG_PRODUCTS = PRODUCTS;
  root.ZIG_CATEGORIES = CATEGORIES;
})(typeof window !== "undefined" ? window : globalThis);
