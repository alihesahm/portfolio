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
    ar: "مهندس مدني — التصميم الإنشائي (منشآت معدنية وخرسانية)",
    en: "Civil Engineer — Structural Design (Steel & Concrete)",
  },

  /* يظهران في المربع أعلى يسار الصفحة الرئيسية وعلى غلاف الـ PDF */
  specialisation: {
    ar: "التصميم الإنشائي (معدني وخرساني)",
    en: "Structural design (steel & concrete)",
  },
  scope: {
    ar: "التحليل · تصميم العناصر · الوصلات المعدنية · اللوحات الإنشائية · لوحات الورشة",
    en: "Analysis · Member design · Steel connections · Structural design drawings · Shop drawings",
  },

  bio: {
    ar: "مهندس مدني متخصص في تحليل وتصميم المنشآت المعدنية والخرسانية؛ من الفلل والأبراج السكنية إلى المخازن الصناعية وتعليات الأدوار وجسور المشاة والسلالم والمظلات. أقدّم حلولًا إنشائية وفق الأكواد الدولية والإقليمية، تشمل التحليل الإنشائي وتصميم العناصر والوصلات ولوحات التنفيذ ولوحات الورشة (Shop Drawings)، مع التركيز دائمًا على التصميم الأكثر اقتصادًا وكفاءة وأمانًا.",
    en: "Civil Engineer specialized in the analysis and design of steel and reinforced concrete structures — from villas and high-rise buildings to industrial warehouses, vertical floor extensions, pedestrian bridges, stairs and canopies. Providing structural engineering solutions in accordance with international and regional design codes, covering structural analysis, member and connection design, construction drawings and shop drawings, always targeting the most economical, efficient and safe design.",
  },

  /* بيانات التواصل — ضع بياناتك الحقيقية هنا (الحقول الفارغة تختفي) */
  contact: {
    email: "",                   // مثال: "m.omar@gmail.com"
    phone: "+967 781 044 077",   // مثال: "+20 100 000 0000"
    whatsapp: "967735483011",    // رقم بدون + أو مسافات، مثال: "201000000000"
    linkedin: "",                // رابط حسابك على لينكدإن
    website: "https://portfolio-three-gold-99.vercel.app/",   // رابط الموقع (يظهر في ملف الـ PDF)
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

  /* أكواد التصميم — تظهر في قسم «نبذة عني» ويُحسب عددها تلقائيًا
     (إذا تركتها فارغة [] تُجمع تلقائيًا من أكواد المشاريع) */
  codes: ["ECP 205 (ASD)", "ECP 203", "ECP 201", "AISC 360", "ACI 318", "ASCE 7", "SBC 301", "SBC 306"],

  /* البرامج — يُحسب عددها تلقائيًا */
  software: ["SAP2000", "ETABS", "SAFE", "IDEA StatiCa", "RFEM", "Tekla", "CFS", "Revit", "AutoCAD", "Excel"],

  /* الدول التي عملت بها — تظهر في الصفحة الرئيسية وغلاف الـ PDF
     (إذا تركتها فارغة [] تُجمع تلقائيًا من دول المشاريع) */
  countries: [
    { ar: "مصر", en: "Egypt" },
    { ar: "الإمارات", en: "UAE" },
    { ar: "اليمن", en: "Yemen" },
    { ar: "السعودية", en: "Saudi Arabia" },
  ],
};
