/* =========================================================
   Printable portfolio — builds A4 pages from the site data.
   print.html?lang=en | print.html?lang=ar
   ========================================================= */
(function () {
  "use strict";

  const P = window.PROFILE || {};
  const PROJECTS = window.PROJECTS || [];
  const CATS = window.CATEGORIES || {};
  const lang = new URLSearchParams(location.search).get("lang") === "ar" ? "ar" : "en";
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  const T = {
    en: {
      word: "portfolio", doc: "Structural design portfolio", about: "about", services: "what i do",
      projects: "projects", projectsSub: "Project register — every project with its location and design codes.",
      no: "Project no.", page: "Page", cont: "continued",
      colProject: "Project", colLocation: "Location", colCodes: "Codes",
      spec: "Specialisation", countries: "Countries", contact: "Contact",
      codes: "Design codes", software: "Software", sections: "Section types",
      stProjects: "Projects", stCountries: "Countries", stCodes: "Design codes", stSoftware: "Software tools",
      location: "Location", sectionsL: "Sections", scope: "Scope", notes: "Notes",
      model: "Analytical model", architectural: "Architectural / BIM model", connections: "Connections — IDEA StatiCa",
      calcs: "Calculations", drawings: "Drawings", site: "On site",
      build: "let's build", buildSub: "Have a steel structure to design, check or optimise? Let's talk.",
      phone: "Phone", whatsapp: "WhatsApp", email: "Email", linkedin: "LinkedIn", website: "Website",
    },
    ar: {
      word: "ملف الأعمال", doc: "ملف أعمال التصميم الإنشائي", about: "نبذة عني", services: "ماذا أقدّم",
      projects: "المشاريع", projectsSub: "سجل المشاريع — كل مشروع مع موقعه وأكواد التصميم المستخدمة.",
      no: "مشروع رقم", page: "صفحة", cont: "تابع",
      colProject: "المشروع", colLocation: "الموقع", colCodes: "الأكواد",
      spec: "التخصص", countries: "الدول", contact: "التواصل",
      codes: "أكواد التصميم", software: "البرامج", sections: "أنواع القطاعات",
      stProjects: "مشاريع", stCountries: "دول", stCodes: "أكواد تصميم", stSoftware: "برامج هندسية",
      location: "الموقع", sectionsL: "القطاعات", scope: "نطاق العمل", notes: "ملاحظات",
      model: "النموذج التحليلي", architectural: "النموذج المعماري / BIM", connections: "الوصلات — IDEA StatiCa",
      calcs: "الحسابات", drawings: "اللوحات", site: "من الموقع",
      build: "لنبنِ معًا", buildSub: "لديك منشأ معدني تريد تصميمه أو مراجعته أو تقليل وزنه؟ تواصل معي.",
      phone: "الهاتف", whatsapp: "واتساب", email: "البريد", linkedin: "لينكدإن", website: "الموقع",
    },
  }[lang];
  const GROUP_ORDER = ["model", "architectural", "connections", "calcs", "drawings", "site"];
  const PER_PAGE = 6;

  const L = (v) => (v == null ? "" : typeof v === "string" || Array.isArray(v) ? v : v[lang] || v.en || v.ar || "");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  // "03 / 25" kept left-to-right inside Arabic text (LRI … PDI)
  const frac = (a, b) => `\u2066${pad(a)} / ${pad(b)}\u2069`;
  const sep = lang === "ar" ? "، " : ", ";
  const rawSrc = (p, file) => (/^(https?:)?\/\//.test(file) || file.includes("/") ? file : `${p.folder}/${file}`);
  // PDFs can embed JPEG as-is but WebP gets re-encoded (≈2× bigger), so prefer a .jpg twin when one exists.
  const imgSrc = (p, file) => rawSrc(p, file).replace(/\.webp$/i, ".jpg");
  const tags = (arr) => (arr && arr.length ? `<ul class="tags">${arr.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>` : "");
  const name = L(P.name);
  const c = P.contact || {};
  const waDigits = (c.whatsapp || "").replace(/\D/g, "");
  const waShown = waDigits && `+${waDigits.slice(0, 3)} ${waDigits.slice(3).replace(/(\d{3})(?=\d)/g, "$1 ")}`;

  // profile.js lists win; when a list there is empty, gather it from the projects
  const codes = (P.codes || []).length ? P.codes : [...new Set(PROJECTS.flatMap((p) => p.codes || []))];
  // countries listed in profile.js first, then any new country found in the projects (no duplicates)
  const countries = [...[...(P.countries || []), ...PROJECTS.map((p) => p.country).filter(Boolean)]
    .reduce((m, c) => { const k = String(c.en || c).trim().toLowerCase(); if (k && !m.has(k)) m.set(k, c); return m; }, new Map())
    .values()];

  /* ---------- Plan the pages first so the register can show page numbers ---------- */
  const plan = PROJECTS.map((p) => {
    const groups = Object.keys(p.images || {}).sort((a, b) => {
      const ia = GROUP_ORDER.indexOf(a), ib = GROUP_ORDER.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
    const cover = p.cover || (groups[0] && p.images[groups[0]][0]);
    const items = [];
    groups.forEach((g) => p.images[g].forEach((file, i) => {
      if (file !== cover) items.push({ file, label: T[g] || g, n: i + 1, of: p.images[g].length });
    }));
    const inline = items.slice(0, 2);            // first two fill the space under the spec table
    const rest = items.slice(2);
    const chunks = [];
    for (let i = 0; i < rest.length; i += PER_PAGE) chunks.push(rest.slice(i, i + PER_PAGE));
    return { p, cover, inline, chunks };
  });
  let pageNo = 3;                                // cover, about, register
  plan.forEach((pl) => { pl.first = ++pageNo; pageNo += pl.chunks.length; });
  const TOTAL = pageNo + 1;                      // + back cover

  const pages = [];
  const foot = (title, n) => `<div class="foot mono"><b>${esc(name)}</b><span>${esc(title)}</span><span>${frac(n, TOTAL)}</span></div>`;
  const page = (cls, inner, title) => {
    const n = pages.length + 1;
    pages.push(`<section class="page ${cls}">${inner}${title != null ? foot(title, n) : ""}</section>`);
  };

  /* ---------- 1. Cover ---------- */
  const contactLines = [c.phone, waShown && `WhatsApp ${waShown}`, c.email]
    .filter(Boolean).map((s) => `<span>${esc(s)}</span>`).join("");
  page("cover grid-bg", `
    <div class="cover__top"><span class="logo">${esc(P.shortName || "")}</span><span class="mono">${esc(T.doc)} · ${new Date().getFullYear()}</span></div>
    <div class="cover__mid">
      <svg class="art" id="coverArt" viewBox="0 0 640 400" aria-hidden="true"></svg>
      <h1 class="word">${esc(T.word)}</h1>
      <p class="cover__name">${esc(name)}</p>
      <p class="cover__role">${esc(L(P.title))}</p>
    </div>
    <dl class="block">
      <div><dt>${esc(T.spec)}</dt><dd>${esc(L(P.specialisation))}</dd></div>
      <div><dt>${esc(T.countries)}</dt><dd>${esc(countries.map(L).join(" · "))}</dd></div>
      <div><dt>${esc(T.contact)}</dt><dd>${contactLines}</dd></div>
    </dl>`, null);

  /* ---------- 2. About ---------- */
  const stats = [[PROJECTS.length, T.stProjects], [codes.length, T.stCodes], [(P.software || []).length, T.stSoftware]];
  page("", `
    <h2 class="title">${esc(T.about)}<i>.</i></h2>
    <p class="bio">${esc(L(P.bio))}</p>
    <div class="stats">${stats.map(([n, l]) => `<div><b>${pad(n)}</b><span>${esc(l)}</span></div>`).join("")}</div>
    <h3 class="h2">${esc(T.services)}<i>.</i></h3>
    <div class="services">${(P.services || []).map((s, i) => `
      <div class="svc"><b>${pad(i + 1)}</b><div><h3>${esc(L(s.title))}</h3><p>${esc(L(s.text))}</p></div></div>`).join("")}
    </div>
    <div class="specs">
      <div><h4>${esc(T.codes)}</h4><ul class="chips">${codes.map((x) => `<li class="ltr">${esc(x)}</li>`).join("")}</ul></div>
      <div><h4>${esc(T.software)}</h4><ul class="chips">${(P.software || []).map((x) => `<li class="ltr">${esc(x)}</li>`).join("")}</ul></div>
    </div>`, T.about);

  /* ---------- 3. Project register ---------- */
  page("", `
    <h2 class="title">${esc(T.projects)}<i>.</i></h2>
    <p class="sub">${esc(T.projectsSub)}</p>
    <table class="register">
      <thead><tr><th></th><th></th><th>${esc(T.colProject)}</th><th>${esc(T.colLocation)}</th><th>${esc(T.colCodes)}</th><th>${esc(T.page)}</th></tr></thead>
      <tbody>${plan.map((pl, i) => `
        <tr>
          <td class="no">${pad(i + 1)}</td>
          <td class="thumb">${pl.cover ? `<img src="${esc(imgSrc(pl.p, pl.cover))}" alt="">` : ""}</td>
          <td><strong>${esc(L(pl.p.title))}</strong><small>${esc(L(CATS[pl.p.category]) || "")}</small></td>
          <td>${esc([L(pl.p.location), L(pl.p.country)].filter(Boolean).join(sep))}</td>
          <td class="codes">${(pl.p.codes || []).map((x) => `<span>${esc(x)}</span>`).join("")}</td>
          <td class="pg">${pad(pl.first)}</td>
        </tr>`).join("")}
      </tbody>
    </table>`, T.projects);

  /* ---------- 4. Projects ---------- */
  const fig = (pl, it) => `
    <figure class="fig">
      <div class="im"><img src="${esc(imgSrc(pl.p, it.file))}" alt=""></div>
      <figcaption class="mono"><span>${esc(it.label)}</span><span>${frac(it.n, it.of)}</span></figcaption>
    </figure>`;

  plan.forEach((pl, i) => {
    const p = pl.p;
    const head = `<div class="p-head mono"><b>${esc(T.no)} ${frac(i + 1, PROJECTS.length)}</b><span>${esc(L(CATS[p.category]) || "")}</span></div>`;
    const row = (label, val, wide) => (val ? `<div${wide ? ' class="wide"' : ""}><dt>${esc(label)}</dt><dd>${val}</dd></div>` : "");
    const title = L(p.title);
    page("", `
      ${head}
      <h2 class="p-title">${esc(title)}</h2>
      <div class="p-cover">${pl.cover ? `<img src="${esc(imgSrc(p, pl.cover))}" alt="">` : ""}</div>
      <dl class="p-spec">
        ${row(T.location, esc([L(p.location), L(p.country)].filter(Boolean).join(sep)))}
        ${row(T.codes, tags(p.codes))}
        ${row(T.sectionsL, esc(L(p.sections)))}
        ${row(T.software, tags(p.software))}
        ${row(T.scope, esc(L(p.scope)), true)}
        ${row(T.notes, esc(L(p.notes)), true)}
      </dl>
      ${pl.inline.length ? `<div class="gallery after-spec">${pl.inline.map((it) => fig(pl, it)).join("")}</div>` : ""}`, title);

    pl.chunks.forEach((chunk) => page("", `
      ${head}
      <p class="p-cont">${esc(title)} <span class="mono">— ${esc(T.cont)}</span></p>
      <div class="gallery">${chunk.map((it) => fig(pl, it)).join("")}</div>`, title));
  });

  /* ---------- 5. Back cover ---------- */
  const links = [
    c.phone && [T.phone, `tel:${c.phone.replace(/\s+/g, "")}`, c.phone],
    waDigits && [T.whatsapp, `https://wa.me/${waDigits}`, waShown],
    c.email && [T.email, `mailto:${c.email}`, c.email],
    c.linkedin && [T.linkedin, c.linkedin, c.linkedin.replace(/^https?:\/\/(www\.)?/, "")],
    c.website && [T.website, c.website, c.website.replace(/^https?:\/\//, "").replace(/\/$/, "")],
  ].filter(Boolean);
  page("back grid-bg", `
    <div class="cover__top"><span class="logo">${esc(P.shortName || "")}</span><span class="mono">${esc(T.doc)}</span></div>
    <div class="back__mid">
      <h2 class="word">${esc(T.build)}</h2>
      <p class="back__sub">${esc(T.buildSub)}</p>
      <div class="links">${links.map(([l, href, text]) => `<a href="${esc(href)}"><span class="k">${esc(l)}</span><span class="v">${esc(text)}</span></a>`).join("")}</div>
    </div>`, T.contact);

  document.getElementById("doc").innerHTML = pages.join("");
  document.querySelectorAll("#doc img").forEach((img) => {   // no .jpg twin → fall back to the .webp file
    const back = () => { if (/\.jpg$/i.test(img.src) && !img.dataset.fb) { img.dataset.fb = "1"; img.src = img.src.replace(/\.jpg$/i, ".webp"); } };
    img.addEventListener("error", back);
    if (img.complete && !img.naturalWidth) back();
  });
  if (window.drawSteelFrame) window.drawSteelFrame(document.getElementById("coverArt"), { animate: false });
  document.title = `${name} — ${T.doc}`;

  /* ---------- Screen-only toolbar: lets the owner save the PDF from any browser ---------- */
  const TB = {
    en: { save: "Save as PDF", other: "عربي", hint: "In the print window choose “Save as PDF”, then save it in the site’s files folder as", file: "portfolio-en.pdf" },
    ar: { save: "حفظ كملف PDF", other: "English", hint: "في نافذة الطباعة اختر «Save as PDF» (حفظ كـ PDF)، ثم احفظه داخل مجلد files باسم", file: "portfolio-ar.pdf" },
  }[lang];
  const bar = document.createElement("div");
  bar.className = "toolbar";
  bar.innerHTML = `
    <button type="button" class="tb-save">${esc(TB.save)}</button>
    <a class="tb-lang" href="?lang=${lang === "ar" ? "en" : "ar"}">${esc(TB.other)}</a>
    <span class="tb-hint">${esc(TB.hint)} <b>${esc(TB.file)}</b></span>`;
  document.body.prepend(bar);
  bar.querySelector(".tb-save").addEventListener("click", () => {
    const old = document.title;
    document.title = TB.file.replace(/\.pdf$/, ""); // Chrome uses the title as the default file name
    window.print();
    setTimeout(() => (document.title = old), 500);
  });
})();
