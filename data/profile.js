/* =====================================================================
   بيانات المهندس الشخصية  |  Engineer profile
   ---------------------------------------------------------------------
   - عدّل النصوص بين علامات التنصيص فقط " ... "
   - كل نص له نسختان:  ar = عربي ,  en = English
   - أي حقل تتركه فارغًا ""  لن يظهر في الموقع
   ===================================================================== */

window.PROFILE = {
  name: {
    ar: "م. محمد عمر الحبشي",
    en: "Eng. Mohammed Omar",
  },
  shortName: "m.omar",          // الشعار أعلى الصفحة

  title: {
    ar: "مهندس مدني — تصميم المنشآت المعدنية",
    en: "Civil Engineer — Steel Structures Design",
  },

  bio: {
    ar: "مهندس مدني متخصص في تحليل وتصميم المنشآت المعدنية؛ من تعليات الأدوار والمخازن الاستراتيجية إلى جسور المشاة والسلالم والمظلات. أعمل على مشاريع في مصر والإمارات واليمن وفق الكود المصري (ECP) والأمريكي (AISC / ASCE) والسعودي (SBC)، بداية من النموذج التحليلي وتصميم الوصلات وحتى لوحات التنفيذ، مع التركيز على أقل وزن ممكن بتصميم آمن.",
    en: "Civil engineer specialised in the analysis and design of steel structures — from vertical floor extensions and strategic warehouses to pedestrian bridges, stairs and canopies. I deliver projects across Egypt, the UAE and Yemen to Egyptian (ECP), American (AISC / ASCE) and Saudi (SBC) codes, covering the analytical model, connection design and construction drawings, always targeting the lightest safe design.",
  },

  /* بيانات التواصل — ضع بياناتك الحقيقية هنا (الحقول الفارغة تختفي) */
  contact: {
    email: "",                   // مثال: "m.omar@gmail.com"
    phone: "+967 781 044 077",   // مثال: "+20 100 000 0000"
    whatsapp: "967735483011",    // رقم بدون + أو مسافات، مثال: "201000000000"
    linkedin: "",                // رابط حسابك على لينكدإن
    website: "https://alihesahm.github.io/portfolio/",   // رابط الموقع (يظهر في ملف الـ PDF)
    location: "",                // مثال: { ar: "القاهرة، مصر", en: "Cairo, Egypt" }
  },

  /* ملف الـ PDF للتحميل — نسخة لكل لغة (اتركه "" لإخفاء الزر)
     لإعادة إنشائه بعد إضافة مشروع: bash tools/make-pdf.sh  (انظر README) */
  pdf: { ar: "files/portfolio-ar.pdf", en: "files/portfolio-en.pdf" },

  /* الخدمات — تظهر كبطاقات ملونة مرقمة 01 02 03 04 */
  services: [
    {
      icon: "frame",
      title: { ar: "التحليل والتصميم", en: "Analysis & Design" },
      text: {
        ar: "نمذجة المنشأ على SAP2000 و ETABS وتصميم العناصر وفق الأكواد المعتمدة.",
        en: "Modelling in SAP2000 & ETABS and member design to the governing codes.",
      },
    },
    {
      icon: "connection",
      title: { ar: "تصميم الوصلات", en: "Connection Design" },
      text: {
        ar: "تصميم وتحقيق الوصلات المسمارية واللحام باستخدام IDEA StatiCa وجداول Excel.",
        en: "Bolted & welded connections checked in IDEA StatiCa and custom Excel sheets.",
      },
    },
    {
      icon: "drawing",
      title: { ar: "لوحات التنفيذ", en: "Construction Drawings" },
      text: {
        ar: "لوحات تصميمية وتفصيلية واضحة جاهزة للورشة والموقع.",
        en: "Clear design & detail drawings ready for the workshop and site.",
      },
    },
    {
      icon: "weight",
      title: { ar: "تقليل الوزن", en: "Weight Optimisation" },
      text: {
        ar: "مراجعة التصميمات القائمة وإعادة تصميم العناصر لأقل وزن مع الحفاظ على الأمان.",
        en: "Reviewing existing designs and re-sizing members for minimum safe weight.",
      },
    },
  ],

  /* البرامج */
  software: ["SAP2000", "ETABS", "IDEA StatiCa", "Revit", "AutoCAD", "Excel"],

  /* أنواع القطاعات */
  sections: {
    ar: ["قطاعات مدرفلة على الساخن", "قطاعات مجمعة (Built-up)", "قطاعات مشكلة على البارد"],
    en: ["Hot-rolled sections", "Built-up sections", "Cold-formed sections"],
  },
};
