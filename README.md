# ملف أعمال م. محمد عمر — المنشآت المعدنية

موقع شخصي ثابت (HTML + CSS + JavaScript) بلغتين عربي / English، لا يحتاج سيرفر ولا قاعدة بيانات ولا أي برامج بناء.
يعمل مباشرة بفتح `index.html`، ويمكن استضافته مجانًا على GitHub Pages أو Netlify أو Cloudflare Pages.

---

## هيكل الملفات

```
site/
├── index.html              ← الصفحة الرئيسية (لا تحتاج تعديلها)
├── data/
│   ├── profile.js          ← بياناتك: الاسم، النبذة، التواصل، الخدمات، البرامج
│   └── projects.js         ← المشاريع  ✏️  (هنا تضيف مشاريعك الجديدة)
├── images/projects/p01…p09 ← صور كل مشروع في مجلد مستقل
├── files/portfolio.pdf     ← ملف الـ PDF الكامل للتحميل
├── tools/new-project.html  ← أداة تكتب لك كود المشروع الجديد
├── css/style.css
└── js/main.js
```

---

## 1) أول خطوة: أضف بيانات التواصل

افتح `data/profile.js` بأي محرر نصوص (Notepad / VS Code) واملأ:

```js
contact: {
  email: "your@email.com",
  phone: "+20 100 000 0000",
  whatsapp: "201000000000",          // بدون + أو مسافات
  linkedin: "https://www.linkedin.com/in/…",
  ...
}
```

أي حقل يبقى فارغًا `""` لن يظهر في الموقع.

---

## 2) إضافة مشروع جديد

### الطريقة السهلة (بالأداة)
1. افتح `tools/new-project.html` في المتصفح.
2. املأ البيانات (عربي + إنجليزي) وأسماء الصور.
3. اضغط **نسخ الكود**.
4. افتح `data/projects.js` والصق الكود بعد السطر `window.PROJECTS = [` مباشرة.

### الطريقة اليدوية
انسخ أي مشروع موجود في `data/projects.js` من `{` إلى `},` والصقه، ثم عدّل البيانات.

### الصور
- أنشئ مجلدًا جديدًا مثل `images/projects/p10` وضع فيه الصور: `01.jpg`, `02.jpg`, …
- مجموعات الصور المتاحة:

| المفتاح | يظهر في الموقع |
|---|---|
| `model` | النموذج التحليلي (SAP / ETABS) |
| `architectural` | النموذج المعماري / Revit |
| `connections` | الوصلات (IDEA StatiCa) |
| `calcs` | الحسابات / Excel |
| `drawings` | اللوحات |
| `site` | صور من الموقع |

- يفضّل أن يكون حجم الصورة أقل من 500KB. لضغط الصور مجانًا: <https://squoosh.app>

### تنبيهات لتجنب الأخطاء
- كل نص يكون بين علامتي تنصيص `"..."`.
- لا تنسَ الفاصلة `,` بعد كل سطر وبعد قوس المشروع `},`.
- إذا ظهر الموقع فارغًا بعد التعديل، فغالبًا هناك فاصلة أو علامة تنصيص ناقصة — راجع آخر تعديل.

### التصنيفات
موجودة أعلى `data/projects.js` في `CATEGORIES`. يمكنك إضافة تصنيف جديد:
```js
towers: { ar: "أبراج", en: "Towers" },
```
ثم استخدم `category: "towers"` في المشروع.

---

## 3) الاستضافة المجانية

### الخيار الأسرع — Netlify Drop (بدون حساب GitHub)
1. ادخل <https://app.netlify.com/drop>
2. اسحب مجلد `site` كاملًا وأفلته في الصفحة.
3. ستحصل على رابط فوري مثل `https://xxxx.netlify.app` (أنشئ حسابًا مجانيًا ليبقى الموقع دائمًا ولتغيير الاسم).
4. للتحديث لاحقًا: من لوحة الموقع ← **Deploys** ← اسحب المجلد مرة أخرى.

### GitHub Pages (الأفضل للتحديث المستمر)
1. أنشئ حسابًا على <https://github.com> ثم مستودعًا جديدًا باسم مثل `portfolio` (Public).
2. اضغط **uploading an existing file** وارفع **محتويات** مجلد `site` (وليس المجلد نفسه).
3. من **Settings ← Pages**: اختر `Branch: main` و `/ (root)` ثم **Save**.
4. بعد دقيقة يصبح الموقع على: `https://USERNAME.github.io/portfolio`
5. لإضافة مشروع: افتح `data/projects.js` على GitHub ← أيقونة القلم ✏️ ← الصق ← **Commit changes**، وارفع الصور عبر **Add file ← Upload files** داخل `images/projects/`.

### Cloudflare Pages
<https://pages.cloudflare.com> ← Create project ← Direct Upload ← ارفع مجلد `site`.

---

## اللغة
- زر **EN / عربي** أعلى الصفحة يبدّل اللغة ويتذكر اختيار الزائر.
- يمكنك مشاركة رابط بلغة محددة: `…/?lang=en` أو `…/?lang=ar`
- رابط مشروع مباشر: `…/#project-3`
