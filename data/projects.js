/* =====================================================================
   المشاريع  |  Projects
   ---------------------------------------------------------------------
   طريقة إضافة مشروع جديد:
   1) أنشئ مجلدًا جديدًا للصور، مثلًا:  images/projects/p10
      وضع فيه صور المشروع (01.jpg , 02.jpg , ...)
   2) انسخ أي مشروع من القائمة بالأسفل (من { إلى } مع الفاصلة بعدها)
      والصقه في أول القائمة (ليظهر أولًا) أو في آخرها.
   3) عدّل البيانات. أي حقل اختياري يمكنك حذفه بالكامل.
   4) احفظ الملف وارفعه — انتهى! ترقيم المشاريع يتم تلقائيًا.

   أو استخدم الأداة الجاهزة:  tools/new-project.html
   (تملأ نموذجًا وهي تكتب لك كود المشروع لتلصقه هنا)

   مجموعات الصور المتاحة داخل images:
     model         = النموذج التحليلي (SAP / ETABS)
     architectural = النموذج المعماري / Revit
     connections   = الوصلات (IDEA StatiCa)
     calcs         = حسابات وجداول Excel
     drawings      = اللوحات
     site          = صور من الموقع
   ===================================================================== */

/* تصنيفات الفلترة أعلى قسم المشاريع */
window.CATEGORIES = {
  extension:  { ar: "تعليات معدنية",   en: "Vertical Extensions" },
  stairs:     { ar: "سلالم وجسور",     en: "Stairs & Bridges" },
  industrial: { ar: "مخازن وقاعات",    en: "Warehouses & Halls" },
  buildings:  { ar: "مبانٍ ومظلات",    en: "Buildings & Canopies" },
};

window.PROJECTS = [
  {
    folder: "images/projects/p01",
    cover: "01.jpg",
    category: "extension",
    title:    { ar: "تعلية أدوار معدنية", en: "Vertical Floor Extension" },
    location: { ar: "القاهرة", en: "Cairo" },
    country:  { ar: "مصر", en: "Egypt" },
    codes: ["ECP 205 (ASD)", "ECP 201"],
    sections: { ar: "قطاعات مجمعة (Built-up) من صلب ST 37", en: "Built-up sections, steel grade ST 37" },
    software: ["SAP2000", "IDEA StatiCa"],
    images: {
      model:       ["01.jpg"],
      connections: ["02.jpg", "03.jpg", "04.jpg", "05.jpg"],
      drawings:    ["06.jpg", "07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg"],
    },
  },

  {
    folder: "images/projects/p02",
    cover: "01.jpg",
    category: "stairs",
    title:    { ar: "سلالم معدنية", en: "Steel Stairs" },
    location: { ar: "القاهرة", en: "Cairo" },
    country:  { ar: "مصر", en: "Egypt" },
    codes: ["ECP 205 (ASD)", "ECP 201"],
    sections: { ar: "قطاعات مدرفلة على الساخن", en: "Hot-rolled sections" },
    software: ["SAP2000"],
    images: {
      model:    ["01.jpg"],
      drawings: ["02.jpg", "03.jpg", "04.jpg"],
    },
  },

  {
    folder: "images/projects/p03",
    cover: "01.jpg",
    category: "extension",
    title:    { ar: "تعلية أدوار — قطاعات خفيفة", en: "Light-Gauge Floor Extension" },
    location: { ar: "القاهرة", en: "Cairo" },
    country:  { ar: "مصر", en: "Egypt" },
    codes: ["ECP 205 (ASD)", "ECP 201"],
    sections: { ar: "قطاعات مشكلة على البارد", en: "Cold-formed sections" },
    notes: {
      ar: "تغطية السقف بالخرسانة خفيفة الوزن، والجوانب بألواح Durawall.",
      en: "Lightweight concrete roof covering with Durawall panels for the sides.",
    },
    software: ["SAP2000", "IDEA StatiCa"],
    images: {
      model:       ["01.jpg"],
      connections: ["02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg"],
      drawings:    ["07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg"],
    },
  },

  {
    folder: "images/projects/p04",
    cover: "01.jpg",
    category: "industrial",
    title:    { ar: "مخزن استراتيجي", en: "Strategic Warehouse" },
    location: { ar: "القاهرة", en: "Cairo" },
    country:  { ar: "مصر", en: "Egypt" },
    codes: ["ECP 205 (ASD)", "ECP 201"],
    sections: { ar: "قطاعات مجمعة (Built-up)", en: "Built-up sections" },
    software: ["SAP2000"],
    images: {
      model:    ["01.jpg"],
      drawings: ["02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "09.jpg"],
    },
  },

  {
    folder: "images/projects/p05",
    cover: "01.jpg",
    category: "stairs",
    title:    { ar: "سلالم مع جسر معدني", en: "Stairs with Steel Bridge" },
    location: { ar: "أسيوط", en: "Assiut" },
    country:  { ar: "مصر", en: "Egypt" },
    codes: ["ECP 205 (ASD)", "ECP 201"],
    sections: { ar: "قطاعات مدرفلة على الساخن", en: "Hot-rolled sections" },
    notes: {
      ar: "تصميم الوصلة المفصلية (Pin) للجسر عبر جدول Excel مخصص.",
      en: "Bridge pin connection designed with a custom Excel sheet.",
    },
    software: ["SAP2000", "IDEA StatiCa", "Excel"],
    images: {
      model:       ["01.jpg"],
      connections: ["02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg"],
      calcs:       ["08.jpg", "09.jpg"],
    },
  },

  {
    folder: "images/projects/p06",
    cover: "01.jpg",
    category: "buildings",
    title:    { ar: "مبنى Bent House المعدني", en: "Steel Bent House" },
    location: { ar: "دبي", en: "Dubai" },
    country:  { ar: "الإمارات", en: "UAE" },
    codes: ["AISC 360-22"],
    sections: { ar: "قطاعات مجمعة (Built-up)", en: "Built-up sections" },
    scope: {
      ar: "مراجعة معاملات التصميم وإعادة تصميم العناصر لتحقيق أقل وزن مع تصميم آمن.",
      en: "Check design parameters and re-design members to ensure the lowest weight with a safe design.",
    },
    software: ["ETABS", "Revit"],
    images: {
      model:         ["01.jpg", "02.jpg", "05.jpg"],
      architectural: ["03.jpg", "04.jpg"],
    },
  },

  {
    folder: "images/projects/p07",
    cover: "01.jpg",
    category: "industrial",
    title:    { ar: "قاعة أفراح", en: "Wedding Hall" },
    location: { ar: "حضرموت", en: "Hadramout" },
    country:  { ar: "اليمن", en: "Yemen" },
    codes: ["AISC 360-22", "SBC 301-18"],
    sections: { ar: "قطاعات مدرفلة على الساخن", en: "Hot-rolled sections" },
    notes: {
      ar: "استُخدم الكود السعودي SBC 301 للأحمال لتقارب الظروف الطبوغرافية وظروف الرياح مع اليمن.",
      en: "SBC 301 was adopted for loads as its topographic and wind conditions are the closest match to Yemen.",
    },
    software: ["SAP2000", "IDEA StatiCa"],
    images: {
      model:       ["01.jpg"],
      connections: ["02.jpg", "03.jpg", "04.jpg", "05.jpg"],
      drawings:    ["06.jpg", "07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg", "15.jpg"],
    },
  },

  {
    folder: "images/projects/p08",
    cover: "01.jpg",
    category: "buildings",
    title:    { ar: "مظلة معدنية", en: "Steel Canopy" },
    location: { ar: "دبي", en: "Dubai" },
    country:  { ar: "الإمارات", en: "UAE" },
    codes: ["AISC 360-22", "ASCE 7"],
    sections: { ar: "قطاعات مجمعة (Built-up)", en: "Built-up sections" },
    scope: { ar: "النمذجة وتصميم العناصر.", en: "Modelling and member design." },
    software: ["SAP2000"],
    images: {
      model:         ["01.jpg"],
      architectural: ["02.jpg"],
    },
  },

  {
    folder: "images/projects/p09",
    cover: "02.jpg",
    category: "stairs",
    title:    { ar: "جسر مشاة معدني", en: "Pedestrian Steel Bridge" },
    location: { ar: "القاهرة", en: "Cairo" },
    country:  { ar: "مصر", en: "Egypt" },
    codes: ["ECP 205 (ASD)", "ECP 201"],
    scope: { ar: "النمذجة وتصميم العناصر.", en: "Modelling and member design." },
    software: ["SAP2000", "IDEA StatiCa"],
    images: {
      architectural: ["01.jpg"],
      model:         ["02.jpg"],
      connections:   ["03.jpg", "04.jpg", "05.jpg", "06.jpg"],
      drawings:      ["07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg", "12.jpg"],
    },
  },
];
