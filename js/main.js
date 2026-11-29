/* =========================================================
   Steel Structures Portfolio — behaviour
   Content lives in data/profile.js and data/projects.js;
   this file only renders it. No build step, no libraries.
   ========================================================= */
(function () {
  "use strict";

  const P = window.PROFILE || {};
  const PROJECTS = window.PROJECTS || [];
  const CATS = window.CATEGORIES || {};

  /* ---------- UI strings ---------- */
  const I18N = {
    en: {
      "nav.services": "Services", "nav.projects": "Projects", "nav.about": "About", "nav.contact": "Contact",
      "hero.word": "portfolio",
      "hero.cta": "View projects", "hero.pdf": "Download PDF",
      "side.spec": "Specialisation", "side.specVal": "Steel structures",
      "side.scope": "Scope", "side.scopeVal": "Analysis · Connections · Drawings", "side.regions": "Countries",
      "services.title": "what i do",
      "services.sub": "From the analytical model to the last bolt — a complete steel design workflow.",
      "projects.title": "selected work",
      "projects.sub": "Open any project to browse its analytical model, connections and drawings.",
      "filter.all": "All",
      "about.title": "about", "about.codes": "Design codes", "about.software": "Software", "about.sections": "Section types",
      "stat.projects": "Projects", "stat.countries": "Countries", "stat.codes": "Design codes", "stat.software": "Software tools",
      "contact.title": "let's build",
      "contact.sub": "Have a steel structure to design, check or optimise? Let's talk.",
      "contact.empty": "Add your contact details in data/profile.js",
      "footer.top": "Back to top ↑",
      "project.no": "PROJECT NO.", "images": "images",
      "m.category": "Type", "m.location": "Location", "m.codes": "Codes", "m.sections": "Sections",
      "m.scope": "Scope", "m.notes": "Notes", "m.software": "Software",
      "g.model": "Analytical model", "g.architectural": "Architectural / BIM model",
      "g.connections": "Connections — IDEA StatiCa", "g.calcs": "Calculations",
      "g.drawings": "Drawings", "g.site": "On site",
      "c.email": "Email", "c.phone": "Phone", "c.whatsapp": "WhatsApp", "c.linkedin": "LinkedIn", "c.pdf": "Full portfolio (PDF)",
    },
    ar: {
      "nav.services": "الخدمات", "nav.projects": "المشاريع", "nav.about": "نبذة", "nav.contact": "تواصل",
      "hero.word": "ملف الأعمال",
      "hero.cta": "استعرض المشاريع", "hero.pdf": "تحميل الملف PDF",
      "side.spec": "التخصص", "side.specVal": "المنشآت المعدنية",
      "side.scope": "نطاق العمل", "side.scopeVal": "تحليل · وصلات · لوحات تنفيذ", "side.regions": "الدول",
      "services.title": "ماذا أقدّم",
      "services.sub": "من النموذج التحليلي حتى آخر مسمار — دورة تصميم متكاملة للمنشآت المعدنية.",
      "projects.title": "مشاريع مختارة",
      "projects.sub": "افتح أي مشروع لاستعراض النموذج التحليلي والوصلات واللوحات.",
      "filter.all": "الكل",
      "about.title": "نبذة عني", "about.codes": "أكواد التصميم", "about.software": "البرامج", "about.sections": "أنواع القطاعات",
      "stat.projects": "مشاريع", "stat.countries": "دول", "stat.codes": "أكواد تصميم", "stat.software": "برامج هندسية",
      "contact.title": "لنبنِ معًا",
      "contact.sub": "لديك منشأ معدني تريد تصميمه أو مراجعته أو تقليل وزنه؟ تواصل معي.",
      "contact.empty": "أضف بيانات التواصل في data/profile.js",
      "footer.top": "للأعلى ↑",
      "project.no": "مشروع رقم", "images": "صورة",
      "m.category": "النوع", "m.location": "الموقع", "m.codes": "الأكواد", "m.sections": "القطاعات",
      "m.scope": "نطاق العمل", "m.notes": "ملاحظات", "m.software": "البرامج",
      "g.model": "النموذج التحليلي", "g.architectural": "النموذج المعماري / BIM",
      "g.connections": "الوصلات — IDEA StatiCa", "g.calcs": "الحسابات",
      "g.drawings": "اللوحات", "g.site": "من الموقع",
      "c.email": "البريد", "c.phone": "الهاتف", "c.whatsapp": "واتساب", "c.linkedin": "لينكدإن", "c.pdf": "الملف الكامل (PDF)",
    },
  };
  const GROUP_ORDER = ["model", "architectural", "connections", "calcs", "drawings", "site"];

  /* ---------- Language ---------- */
  function initialLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "ar" || q === "en") return q;
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "ar" || saved === "en") return saved;
    } catch (e) { /* storage blocked */ }
    return (navigator.language || "").toLowerCase().startsWith("ar") ? "ar" : "en";
  }
  let lang = initialLang();

  const t = (key) => (I18N[lang] && I18N[lang][key]) || key;
  // value may be a plain string or { ar, en }
  const L = (v) => (v == null ? "" : typeof v === "string" || Array.isArray(v) ? v : v[lang] || v.en || v.ar || "");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const $ = (sel) => document.querySelector(sel);

  function setLang(next) {
    lang = next;
    try { localStorage.setItem("lang", lang); } catch (e) { /* ignore */ }
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $("#langBtn").textContent = lang === "ar" ? "EN" : "عربي";
    document.title = (lang === "ar" ? "م. محمد عمر — ملف أعمال المنشآت المعدنية" : "Mohammed Omar — Steel Structures Portfolio");
    renderAll();
  }

  /* ---------- Icons ---------- */
  const SERVICE_ICONS = {
    frame: '<svg viewBox="0 0 100 100"><path d="M10 88h80"/><path d="M18 88V44l32-20 32 20v44"/><path d="M18 44l9 6M82 44l-9 6"/><path d="M18 66h64M18 88l64-22M18 66l64 22" opacity=".45"/><circle class="f" cx="18" cy="88" r="2.6"/><circle class="f" cx="82" cy="88" r="2.6"/></svg>',
    connection: '<svg viewBox="0 0 100 100"><path d="M22 10v80M34 10v80M22 10h12M22 90h12"/><path d="M34 34h6v32h-6"/><path d="M40 40h50M40 60h50M40 40v20"/><path d="M40 44h50M40 56h50" opacity=".4"/><circle cx="37" cy="40" r="2.2"/><circle cx="37" cy="50" r="2.2"/><circle cx="37" cy="60" r="2.2"/><path d="M40 66l12-6M40 34l12 6" opacity=".6"/></svg>',
    drawing: '<svg viewBox="0 0 100 100"><rect x="12" y="14" width="76" height="72"/><path d="M12 72h76M58 72v14M58 79h30"/><path d="M30 24h28M30 30h28M42 30v28M30 58h28M30 52h28" /><path d="M66 24v34M64 24h4M64 58h4" opacity=".55"/><path d="M18 78h30" opacity=".5"/></svg>',
    weight: '<svg viewBox="0 0 100 100"><path d="M40 30a10 10 0 1 1 20 0"/><path d="M30 34h40l10 44H20z"/><text class="f" x="50" y="66" text-anchor="middle" style="font:600 17px var(--mono)">kg</text><path d="M50 82v10M44 87l6 6 6-6"/></svg>',
  };
  const ICON = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 7l9 6 9-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20l1.3-3.9A8.5 8.5 0 1 1 8 19z"/><path d="M9 9.5c.3 2 2.5 4.6 5 5l1.2-1.3-1.8-1-1 .8c-.9-.4-1.7-1.2-2.1-2.1l.8-1-1-1.8z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7M8 7v.01M12 17v-7M12 13a3 3 0 0 1 6 0v4"/></svg>',
    pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v12M7 10l5 5 5-5M4 20h16"/></svg>',
  };

  /* ---------- Static text ---------- */
  function renderStatic() {
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-bind]").forEach((el) => { el.textContent = L(P[el.dataset.bind]); });
    $("#year2").textContent = new Date().getFullYear();
    const pdfBtn = $("#pdfBtn");
    if (P.pdf) { pdfBtn.href = P.pdf; pdfBtn.hidden = false; } else { pdfBtn.hidden = true; }
  }

  /* ---------- Services ---------- */
  function renderServices() {
    $("#servicesGrid").innerHTML = (P.services || []).map((s, i) => `
      <article class="card reveal">
        <span class="card__no">${pad(i + 1)}</span>
        <div class="card__panel">
          <span class="card__tag">SEC.${pad(i + 1)}</span>
          ${SERVICE_ICONS[s.icon] || SERVICE_ICONS.frame}
        </div>
        <h3>${esc(L(s.title))}</h3>
        <p>${esc(L(s.text))}</p>
      </article>`).join("");
  }

  /* ---------- Projects ---------- */
  let activeFilter = "all";
  const imgSrc = (p, file) => (/^(https?:)?\/\//.test(file) || file.includes("/") ? file : `${p.folder}/${file}`);
  const imageCount = (p) => Object.values(p.images || {}).reduce((n, arr) => n + arr.length, 0);

  function renderFilters() {
    const used = [...new Set(PROJECTS.map((p) => p.category).filter(Boolean))];
    const btn = (key, label, count) =>
      `<button class="chip-btn" role="tab" data-filter="${esc(key)}" aria-selected="${activeFilter === key}">${esc(label)}<sup>${count}</sup></button>`;
    $("#filters").innerHTML =
      btn("all", t("filter.all"), PROJECTS.length) +
      used.map((k) => btn(k, L(CATS[k]) || k, PROJECTS.filter((p) => p.category === k).length)).join("");
  }

  function renderProjects() {
    $("#projectGrid").innerHTML = PROJECTS.map((p, i) => {
      const cover = p.cover || (p.images && Object.values(p.images)[0] && Object.values(p.images)[0][0]);
      const hidden = activeFilter !== "all" && p.category !== activeFilter;
      return `
      <button class="proj reveal${hidden ? " is-hidden" : ""}" type="button" data-index="${i}" data-cat="${esc(p.category || "")}">
        <div class="proj__img">
          ${cover ? `<img src="${esc(imgSrc(p, cover))}" alt="${esc(L(p.title))}" loading="lazy">` : ""}
          <span class="proj__no">${esc(t("project.no"))} ${pad(i + 1)}</span>
          <span class="proj__count">${imageCount(p)} ${esc(t("images"))}</span>
        </div>
        <div class="proj__body">
          <span class="proj__cat mono">${esc(L(CATS[p.category]) || "")}</span>
          <h3 class="proj__title">${esc(L(p.title))}</h3>
          <span class="proj__loc">${ICON.pin}${esc([L(p.location), L(p.country)].filter(Boolean).join(lang === "ar" ? "، " : ", "))}</span>
          <ul class="tags">${(p.codes || []).map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
        </div>
      </button>`;
    }).join("");
  }

  function applyFilter() {
    document.querySelectorAll("#filters .chip-btn").forEach((b) => b.setAttribute("aria-selected", b.dataset.filter === activeFilter));
    document.querySelectorAll("#projectGrid .proj").forEach((el) => {
      el.classList.toggle("is-hidden", activeFilter !== "all" && el.dataset.cat !== activeFilter);
    });
  }

  /* ---------- Figures derived from the data ---------- */
  const allCodes = () => [...new Set(PROJECTS.flatMap((p) => p.codes || []))];
  function allCountries() {
    const seen = new Map();   // keyed by English name, holds the { ar, en } value
    PROJECTS.forEach((p) => { if (p.country) seen.set(p.country.en || p.country, p.country); });
    return [...seen.values()];
  }

  /* ---------- Hero extras ---------- */
  function renderHero() {
    $("#heroBlock").innerHTML = [
      ["side.spec", t("side.specVal")],
      ["side.scope", t("side.scopeVal")],
      ["side.regions", allCountries().map(L).join(" · ")],
    ].map(([k, v]) => `<div><dt>${esc(t(k))}</dt><dd>${esc(v)}</dd></div>`).join("");
    $("#heroStats").innerHTML = [
      [PROJECTS.length, "stat.projects"],
      [allCountries().length, "stat.countries"],
      [allCodes().length, "stat.codes"],
    ].map(([n, k]) => `<div class="hero__stat"><b>${pad(n)}</b><span>${esc(t(k))}</span></div>`).join("");  }

  /* ---------- About ---------- */
  function renderAbout() {
    const codes = allCodes();
    const stats = [
      [PROJECTS.length, "stat.projects"],
      [allCountries().length, "stat.countries"],
      [codes.length, "stat.codes"],
      [(P.software || []).length, "stat.software"],
    ];
    $("#stats").innerHTML = stats.map(([n, k]) => `<div class="stat"><b>${pad(n)}</b><span>${esc(t(k))}</span></div>`).join("");
    $("#codesList").innerHTML = codes.map((c) => `<li class="ltr">${esc(c)}</li>`).join("");
    $("#softwareList").innerHTML = (P.software || []).map((s) => `<li class="ltr">${esc(s)}</li>`).join("");
    $("#sectionsList").innerHTML = (L(P.sections) || []).map((s) => `<li>${esc(s)}</li>`).join("");
  }

  /* ---------- Contact ---------- */
  function renderContact() {
    const c = P.contact || {};
    const links = [];
    if (c.email) links.push(["email", `mailto:${c.email}`, c.email]);
    if (c.phone) links.push(["phone", `tel:${c.phone.replace(/\s+/g, "")}`, c.phone]);
    if (c.whatsapp) links.push(["whatsapp", `https://wa.me/${c.whatsapp.replace(/\D/g, "")}`, t("c.whatsapp")]);
    if (c.linkedin) links.push(["linkedin", c.linkedin, t("c.linkedin")]);
    if (P.pdf) links.push(["pdf", P.pdf, t("c.pdf")]);
    const html = links.map(([k, href, label]) => {
      const ext = /^https?:/.test(href) || k === "pdf";
      return `<a href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${ICON[k]}<span class="${k === "email" || k === "phone" ? "ltr" : ""}">${esc(label)}</span></a>`;
    }).join("");
    const loc = L(c.location);
    $("#contactLinks").innerHTML =
      html +
      (loc ? `<a href="#contact" aria-disabled="true">${ICON.pin}<span>${esc(loc)}</span></a>` : "") +
      (!c.email && !c.phone && !c.whatsapp && !c.linkedin ? `<p class="contact__empty" style="flex-basis:100%">${esc(t("contact.empty"))}</p>` : "");
  }

  /* ---------- Project modal ---------- */
  const modal = $("#modal");
  let openIndex = -1;
  let pushedState = false;
  let gallery = [];   // flat list used by the lightbox

  function projectDetail(p, i) {
    gallery = [];
    const groups = Object.keys(p.images || {}).sort((a, b) => {
      const ia = GROUP_ORDER.indexOf(a), ib = GROUP_ORDER.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
    const coverFile = p.cover || (groups[0] && p.images[groups[0]][0]);

    const groupHtml = groups.map((g) => {
      const label = I18N[lang]["g." + g] || g;
      const items = p.images[g].map((file) => {
        const idx = gallery.push({ src: imgSrc(p, file), cap: `${L(p.title)} — ${label}` }) - 1;
        return `<button class="thumb" type="button" data-lb="${idx}"><img src="${esc(imgSrc(p, file))}" alt="${esc(label)}" loading="lazy"></button>`;
      }).join("");
      return `<section class="m-group"><h3>${esc(label)} <span class="mono">(${p.images[g].length})</span></h3><div class="thumbs">${items}</div></section>`;
    }).join("");

    const coverIdx = gallery.findIndex((g) => g.src === imgSrc(p, coverFile));
    const row = (key, val) => (val ? `<div><dt>${esc(t(key))}</dt><dd>${val}</dd></div>` : "");
    const tags = (arr) => (arr && arr.length ? `<ul class="tags">${arr.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>` : "");

    return `
      <div class="m-head">
        <div class="m-cover" data-lb="${Math.max(coverIdx, 0)}">${coverFile ? `<img src="${esc(imgSrc(p, coverFile))}" alt="${esc(L(p.title))}">` : ""}</div>
        <div>
          <span class="m-cat mono">${esc(L(CATS[p.category]) || "")}</span>
          <h2 class="m-title" id="mTitle">${esc(L(p.title))}</h2>
          <dl class="m-spec">
            ${row("m.location", esc([L(p.location), L(p.country)].filter(Boolean).join(lang === "ar" ? "، " : ", ")))}
            ${row("m.codes", tags(p.codes))}
            ${row("m.sections", esc(L(p.sections)))}
            ${row("m.scope", esc(L(p.scope)))}
            ${row("m.notes", esc(L(p.notes)))}
            ${row("m.software", tags(p.software))}
          </dl>
        </div>
      </div>
      ${groupHtml}`;
  }

  function openProject(i, push) {
    const p = PROJECTS[i];
    if (!p) return;
    openIndex = i;
    $("#mNo").textContent = `${t("project.no")} ${pad(i + 1)} / ${pad(PROJECTS.length)}`;
    $("#mBody").innerHTML = projectDetail(p, i);
    modal.hidden = false;
    modal.scrollTop = 0;
    document.body.classList.add("locked");
    $("#mClose").focus({ preventScroll: true });
    if (push) { history.pushState({ project: i }, "", `#project-${i + 1}`); pushedState = true; }
  }

  function closeProject(fromHistory) {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("locked");
    const card = document.querySelector(`.proj[data-index="${openIndex}"]`);
    openIndex = -1;
    if (!fromHistory) {
      if (pushedState) history.back();
      else history.replaceState(null, "", location.pathname + location.search + "#projects");
    }
    pushedState = false;
    if (card) card.focus({ preventScroll: true });
  }

  function syncFromHash() {
    const m = location.hash.match(/^#project-(\d+)$/);
    if (m) openProject(Number(m[1]) - 1, false);
    else closeProject(true);
  }

  /* ---------- Lightbox ---------- */
  const lb = $("#lightbox");
  let lbIndex = 0;
  function showLb(i) {
    if (!gallery.length) return;
    lbIndex = (i + gallery.length) % gallery.length;
    $("#lbImg").src = gallery[lbIndex].src;
    $("#lbCap").textContent = `${gallery[lbIndex].cap}  ·  ${lbIndex + 1}/${gallery.length}`;
    lb.hidden = false;
  }
  const hideLb = () => { lb.hidden = true; $("#lbImg").removeAttribute("src"); };

  /* ---------- Hero drawing: portal-frame shed + tower crane ---------- */
  function drawHero() {
    const svg = $("#heroArt");
    if (!svg || svg.childElementCount) return;
    const NS = "http://www.w3.org/2000/svg";
    let n = 0;
    const line = (x1, y1, x2, y2, cls) => {
      const el = document.createElementNS(NS, "line");
      el.setAttribute("x1", x1); el.setAttribute("y1", y1);
      el.setAttribute("x2", x2); el.setAttribute("y2", y2);
      el.setAttribute("pathLength", "1");
      el.setAttribute("class", "draw " + (cls || ""));
      el.style.animationDelay = Math.min(n++ * 0.012, 2.4) + "s";
      svg.appendChild(el);
    };

    const G = 372;                       // ground
    const L0 = 200, R0 = 420, EAVE = 110, RISE = 40;
    const DX = 32, DY = -17, BAYS = 6;
    const pt = (x, y, i) => [x + DX * i, y + DY * i];
    const frame = (i) => {
      const [lb, lbY] = pt(L0, G, i), [rb] = pt(R0, G, i);
      const eY = lbY - EAVE, rX = (lb + rb) / 2, rY = eY - RISE;
      return { lb, rb, gY: lbY, eY, rX, rY };
    };

    line(16, G, 624, G, "thin");
    for (let i = 0; i <= BAYS; i++) {      // portal frames
      const f = frame(i);
      const cls = i === 0 || i === BAYS ? "" : "thin";
      line(f.lb, f.gY, f.lb, f.eY, cls);
      line(f.rb, f.gY, f.rb, f.eY, cls);
      line(f.lb, f.eY, f.rX, f.rY, cls);
      line(f.rX, f.rY, f.rb, f.eY, cls);
    }
    const a = frame(0), b = frame(BAYS);
    line(a.lb, a.eY, b.lb, b.eY);           // eaves + ridge + base
    line(a.rb, a.eY, b.rb, b.eY);
    line(a.rX, a.rY, b.rX, b.rY);
    line(a.rb, a.gY, b.rb, b.gY, "thin");
    line(a.lb, a.gY, b.lb, b.gY, "thin");
    // purlins, one segment per bay; the crane installs the ones in PENDING_BAYS
    const PENDING_BAYS = [2, 3, 4];
    const pending = [];
    [1 / 3, 2 / 3].forEach((k, ki) => {
      line(a.rb, a.gY - EAVE * k, b.rb, b.gY - EAVE * k, "thin");   // side girts
      for (let j = 0; j < BAYS; j++) {
        const f = frame(j);
        [[f.lb + (f.rX - f.lb) * k, f.eY + (f.rY - f.eY) * k],
         [f.rX + (f.rb - f.rX) * k, f.rY + (f.eY - f.rY) * k]].forEach(([x, y], side) => {
          if (!PENDING_BAYS.includes(j)) return line(x, y, x + DX, y + DY, "thin");
          const el = document.createElementNS(NS, "line");
          el.setAttribute("x1", x); el.setAttribute("y1", y);
          el.setAttribute("x2", x + DX); el.setAttribute("y2", y + DY);
          el.setAttribute("class", "ghost");
          svg.appendChild(el);
          pending.push({ el, x1: x, y1: y, x2: x + DX, y2: y + DY, order: j * 4 + side * 2 + ki });
        });
      }
    });
    pending.sort((p, q) => p.order - q.order);   // front bay first, left slope before right
    [[0, 1], [BAYS - 1, BAYS]].forEach(([i, j]) => {   // wall + roof bracing
      const f = frame(i), g = frame(j);
      line(f.rb, f.gY, g.rb, g.eY, "hl");
      line(f.rb, f.eY, g.rb, g.gY, "hl");
      line(f.lb, f.eY, g.rX, g.rY, "hl");
      line(f.rX, f.rY, g.lb, g.eY, "hl");
    });

    // tower crane
    const M1 = 86, M2 = 104, TOP = 44, JB = 56;
    line(M1, G, M1, TOP); line(M2, G, M2, TOP);
    for (let y = G; y > TOP + 10; y -= 22) { line(M1, y, M2, y - 22, "thin"); line(M1, y - 22, M2, y - 22, "thin"); }
    line(M1, TOP, 95, 8); line(M2, TOP, 95, 8);
    line(M2, TOP, 548, TOP); line(M2, JB, 566, JB); line(548, TOP, 566, JB);
    for (let x = M2; x < 548; x += 18) line(x, JB, x + 9, TOP, "thin"), line(x + 9, TOP, x + 18, JB, "thin");
    line(M1, TOP, 22, TOP); line(M1, JB, 22, JB); line(22, TOP, 22, JB);
    line(26, JB, 26, 76); line(52, JB, 52, 76); line(26, 76, 52, 76);
    line(95, 8, 330, TOP, "thin"); line(95, 8, 30, TOP, "thin");
    // moving parts: trolley, hoist cable, slings and the member being lifted
    const live = document.createElementNS(NS, "g");
    live.setAttribute("class", "live");
    live.innerHTML = '<rect class="trolley"/><line class="cable"/><line class="sling"/><line class="sling"/><line class="load"/>';
    svg.appendChild(live);
    const [slingA, slingB] = live.querySelectorAll(".sling");
    runCrane({
      trolley: live.querySelector(".trolley"), cable: live.querySelector(".cable"),
      slingA, slingB, load: live.querySelector(".load"),
    }, pending, JB);

    // drafting callouts: target point -> elbow -> label
    const callout = (tx, ty, ex, ey, label, anchor) => {
      const g = document.createElementNS(NS, "g");
      g.setAttribute("class", "callout");
      const shoulder = anchor === "end" ? ex - 14 : ex + 14;
      g.innerHTML =
        `<circle cx="${tx}" cy="${ty}" r="2.2"/>` +
        `<line x1="${tx}" y1="${ty}" x2="${ex}" y2="${ey}"/>` +
        `<line x1="${ex}" y1="${ey}" x2="${shoulder}" y2="${ey}"/>` +
        `<text x="${anchor === "end" ? shoulder - 4 : shoulder + 4}" y="${ey + 3}" text-anchor="${anchor}">${label}</text>`;
      svg.appendChild(g);
    };
    const f0 = frame(0), f5 = frame(BAYS - 1), f6 = frame(BAYS);
    callout(M1, 118, 66, 104, "TOWER CRANE", "end");
    callout((f0.lb + f0.rX) / 2, (f0.eY + f0.rY) / 2, 232, 112, "PORTAL FRAME", "end");
    callout(a.lb + (b.rX - a.lb) * 0.55, a.eY + (b.rY - a.eY) * 0.55 - 6, 400, 96, "ROOF PURLINS", "start");
    callout((f5.rb + f6.rb) / 2, (f5.gY + f6.eY) / 2 + 6, 600, 104, "X-BRACING", "end");
  }

  /* ---------- Crane loop: lift a purlin, carry it, set it, go back ---------- */
  function runCrane(el, pending, JB) {
    const REST = 128, HIGH = 140, LOW = 330, SLING = 12;
    const PH = [1400, 1900, 1500, 700, 1100, 1700, 900];   // lift, travel, lower, set, raise, return, drop
    const CYCLE = PH.reduce((s, d) => s + d, 0);
    const HOLD = 2600;                                      // pause once the roof is complete
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const mix = (p, q, t) => p + (q - p) * t;
    const set = (node, attrs) => { for (const k in attrs) node.setAttribute(k, attrs[k]); };
    const hanging = (x, hy, len) => [x - len / 2, hy + SLING, x + len / 2, hy + SLING];

    function pose(x, hy, member) {
      set(el.trolley, { x: x - 7, y: JB, width: 14, height: 5 });
      set(el.cable, { x1: x, y1: JB + 5, x2: x, y2: hy });
      [el.slingA, el.slingB, el.load].forEach((n) => { n.style.display = member ? "" : "none"; });
      if (!member) return;
      const [x1, y1, x2, y2] = member;
      set(el.load, { x1, y1, x2, y2 });
      set(el.slingA, { x1: x, y1: hy, x2: x1, y2: y1 });
      set(el.slingB, { x1: x, y1: hy, x2, y2 });
    }

    if (!pending.length || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pending.forEach((p) => p.el.setAttribute("class", "thin"));
      return pose(REST, HIGH, hanging(REST, HIGH, 36));
    }

    let idx = 0, start = null, last = 0, visible = true;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(el.trolley.ownerSVGElement);
    }

    function tick(now) {
      if (start === null) { start = now; last = now; }
      const gap = now - last;
      last = now;
      if (!visible || gap > 250) start += gap;   // freeze while off screen or in a background tab
      let e = now - start;

      if (idx >= pending.length) {               // roof complete: hold, then clear and start again
        if (e < HOLD) { pose(REST, LOW, null); return requestAnimationFrame(tick); }
        pending.forEach((p) => p.el.setAttribute("class", "ghost"));
        idx = 0; start = now; e = 0;
      }
      if (e >= CYCLE) { idx++; start = now; return requestAnimationFrame(tick); }

      const s = pending[idx];
      const mx = (s.x1 + s.x2) / 2, my = (s.y1 + s.y2) / 2;
      const len = Math.hypot(s.x2 - s.x1, s.y2 - s.y1), setY = my - SLING;
      let ph = 0;
      while (e >= PH[ph]) e -= PH[ph++];
      const t = ease(e / PH[ph]);

      switch (ph) {
        case 0: { const hy = mix(LOW, HIGH, t); pose(REST, hy, hanging(REST, hy, len)); break; }
        case 1: { const x = mix(REST, mx, t); pose(x, HIGH, hanging(x, HIGH, len)); break; }
        case 2: {
          const hy = mix(HIGH, setY, t), h = hanging(mx, hy, len);
          pose(mx, hy, [mix(h[0], s.x1, t), mix(h[1], s.y1, t), mix(h[2], s.x2, t), mix(h[3], s.y2, t)]);
          break;
        }
        case 3: if (s.el.getAttribute("class") === "ghost") s.el.setAttribute("class", "placed"); pose(mx, setY, null); break;
        case 4: pose(mx, mix(setY, HIGH, t), null); break;
        case 5: pose(mix(mx, REST, t), HIGH, null); break;
        default: pose(REST, mix(HIGH, LOW, t), null);
      }
      requestAnimationFrame(tick);
    }

    pose(REST, HIGH, null);
    setTimeout(() => requestAnimationFrame(tick), 2000);   // begin once the drawing has appeared
  }

  /* ---------- Reveal on scroll ---------- */
  let io;
  function observeReveal() {
    const els = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    io = io || new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach((e) => io.observe(e));
  }

  /* ---------- Highlight the nav link of the section in view ---------- */
  const navLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
  const spySections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  function updateNav() {
    const line = window.scrollY + window.innerHeight * 0.4;
    let current = null;
    spySections.forEach((s) => { if (s.getBoundingClientRect().top + window.scrollY <= line) current = s.id; });
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (atBottom && spySections.length) current = spySections[spySections.length - 1].id;
    navLinks.forEach((a) => {
      const on = a.getAttribute("href") === "#" + current;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }

  /* ---------- Render + events ---------- */
  function renderAll() {
    renderStatic();
    renderHero();
    renderServices();
    renderFilters();
    renderProjects();
    renderAbout();
    renderContact();
    observeReveal();
    if (openIndex >= 0) {
      const i = openIndex;
      $("#mNo").textContent = `${t("project.no")} ${pad(i + 1)} / ${pad(PROJECTS.length)}`;
      $("#mBody").innerHTML = projectDetail(PROJECTS[i], i);
    }
  }

  $("#langBtn").addEventListener("click", () => setLang(lang === "ar" ? "en" : "ar"));

  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (!b) return;
    activeFilter = b.dataset.filter;
    applyFilter();
  });

  $("#projectGrid").addEventListener("click", (e) => {
    const card = e.target.closest(".proj");
    if (card) openProject(Number(card.dataset.index), true);
  });

  $("#mClose").addEventListener("click", () => closeProject(false));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) return closeProject(false);
    const tgt = e.target.closest("[data-lb]");
    if (tgt) showLb(Number(tgt.dataset.lb));
  });

  $("#lbClose").addEventListener("click", hideLb);
  $("#lbPrev").addEventListener("click", () => showLb(lbIndex - 1));
  $("#lbNext").addEventListener("click", () => showLb(lbIndex + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) hideLb(); });
  let touchX = null;
  lb.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (touchX == null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) < 40) return;
    const forward = lang === "ar" ? dx > 0 : dx < 0;
    showLb(lbIndex + (forward ? 1 : -1));
  });

  document.addEventListener("keydown", (e) => {
    if (!lb.hidden) {
      if (e.key === "Escape") hideLb();
      else if (e.key === "ArrowRight") showLb(lbIndex + (lang === "ar" ? -1 : 1));
      else if (e.key === "ArrowLeft") showLb(lbIndex + (lang === "ar" ? 1 : -1));
    } else if (!modal.hidden && e.key === "Escape") {
      closeProject(false);
    }
  });

  window.addEventListener("popstate", syncFromHash);
  window.addEventListener("scroll", updateNav, { passive: true });
  window.addEventListener("resize", updateNav);

  setLang(lang);
  drawHero();
  syncFromHash();
  updateNav();
})();
