(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const $ = (id) => document.getElementById(id);
  const $$ = (sel) => document.querySelectorAll(sel);
  const getByPath = (obj, path) => path.split(".").reduce((acc, k) => (acc ? acc[k] : undefined), obj);

  let currentLang = localStorage.getItem("portfolio_lang") === "en" ? "en" : "vi";
  let activeProjectIndex = 0;
  let activeMilestoneIdx = 0;
  let activeDeptIdx = 0;
  let activeCertIdx = 0;
  let certAutoPlay = true;
  let certTimer = null;
  let topZ = 10;

  /* ------------------------------------------------------------------------
     0. SCROLL REVEAL & NAVBAR SCROLL SPY
     ------------------------------------------------------------------------ */
  const revealSections = $$(".sec");
  const navLinks = Array.from($$(".nav__links a"));

  if ("IntersectionObserver" in window && revealSections.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealSections.forEach((sec) => {
      sec.classList.add("reveal-sec");
      io.observe(sec);
    });

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`));
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    ["cf-about", "cf-work", "cf-journey", "cf-contact"].forEach((id) => {
      const el = $(id);
      if (el) spy.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     1. MOBILE NAVIGATION DRAWER
     ------------------------------------------------------------------------ */
  const navToggle = $("nav-toggle");
  const mobileDrawer = $("mobile-drawer");

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener("click", () => {
      const open = mobileDrawer.hidden;
      mobileDrawer.hidden = !open;
      navToggle.setAttribute("aria-expanded", String(open));
    });
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.hidden = true;
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. REAL LANYARD + PENDULUM ID CARD PHYSICS
     ------------------------------------------------------------------------ */
  const cardRig = $("id-card-rig");
  const idCard = $("id-card");
  const lanyardStage = $("lanyard-stage");
  const strapPaths = [
    $("lanyard-band-shadow"),
    $("lanyard-band"),
    $("lanyard-band-stripe")
  ].filter(Boolean);

  if (cardRig && idCard) {
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let x = 0;
    let y = 0;
    let vx = 11.5; // Stronger initial swing on load
    let vy = 1.6;
    let angle = 5;

    const renderPendulum = (dx, dy, rotDeg) => {
      const cx = Math.max(-150, Math.min(150, dx));
      const cy = Math.max(-50, Math.min(145, dy));
      cardRig.style.transform = `translate3d(${cx}px, ${cy}px, 0) rotate(${rotDeg.toFixed(2)}deg)`;

      // Lanyard SVG curve connects top anchor (190, -10) to moving card clip
      const endX = 190 + cx;
      const endY = 92 + cy;
      const ctrlX = 190 + cx * 0.45;
      const ctrlY = 42 + cy * 0.38;
      const d = `M190 -10 Q${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`;
      strapPaths.forEach((p) => p.setAttribute("d", d));
    };

    const tickPhysics = (time) => {
      if (!dragging) {
        const stiffness = 0.068;
        const damping = 0.945;
        vx = (vx - x * stiffness) * damping;
        vy = (vy - y * stiffness) * damping;
        x += vx;
        y += vy;

        const idleSwayX = Math.sin(time * 0.0022) * 9;
        const idleRot = Math.sin(time * 0.0022) * 3.8;
        angle = 2 + idleRot + x * 0.16 + vx * 0.95;
        renderPendulum(x + idleSwayX, y, angle);
      }
      requestAnimationFrame(tickPhysics);
    };
    requestAnimationFrame(tickPhysics);

    if (lanyardStage) {
      lanyardStage.addEventListener("pointermove", (e) => {
        if (dragging) return;
        const rect = cardRig.getBoundingClientRect();
        const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / (rect.width || 1)));
        const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / (rect.height || 1)));
        idCard.style.setProperty("--gx", `${Math.round(px * 100)}%`);
        const rx = (0.5 - py) * 9;
        const ry = (px - 0.5) * 13;
        const flipDeg = idCard.classList.contains("is-flipped") ? 180 : 0;
        idCard.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${(flipDeg + ry).toFixed(2)}deg)`;
      });
      lanyardStage.addEventListener("pointerleave", () => {
        idCard.style.setProperty("--gx", "50%");
        idCard.style.transform = "";
      });
    }

    cardRig.addEventListener("pointerdown", (e) => {
      dragging = true;
      moved = false;
      idCard.style.transform = "";
      startX = e.clientX - x;
      startY = e.clientY - y;
      vx = 0;
      vy = 0;
      cardRig.setPointerCapture(e.pointerId);
    });

    cardRig.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const nx = e.clientX - startX;
      const ny = e.clientY - startY;
      if (Math.hypot(nx - x, ny - y) > 4) moved = true;
      vx = (nx - x) * 0.6;
      vy = (ny - y) * 0.6;
      x = nx;
      y = ny;
      renderPendulum(x, y, 2.5 + x * 0.13);
    });

    const releaseCard = () => {
      if (!dragging) return;
      dragging = false;
      if (!moved) idCard.classList.toggle("is-flipped");
    };

    cardRig.addEventListener("pointerup", releaseCard);
    cardRig.addEventListener("pointercancel", releaseCard);
    cardRig.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        idCard.classList.toggle("is-flipped");
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. DOSSIER (2-PAGE BINDER)
     ------------------------------------------------------------------------ */
  const dossierFolder = $("dossier-folder");
  const dossierToggle = $("dossier-toggle");
  const dossierCover = $("dossier-cover");

  const setDossierOpen = (open) => {
    if (!dossierFolder || !dossierToggle) return;
    const t = DATA.ui[currentLang].dossier;
    dossierFolder.dataset.open = String(open);
    dossierToggle.textContent = open ? t.closeBtn : t.openBtn;
    dossierToggle.setAttribute("aria-expanded", String(open));
  };

  if (dossierToggle) {
    dossierToggle.addEventListener("click", () => setDossierOpen(dossierFolder.dataset.open !== "true"));
  }
  if (dossierCover) {
    dossierCover.addEventListener("click", () => setDossierOpen(true));
  }

  $$(".edge-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      $$(".edge-tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      $$(".dossier-sheet").forEach((sheet) => {
        const match = sheet.id === `sheet-${target}`;
        sheet.classList.toggle("is-active", match);
        sheet.hidden = !match;
      });
    });
  });

  function renderDossierContent() {
    const t = DATA.ui[currentLang].dossier;
    const certsList = $("certs-list");
    const skillsGrid = $("skills-grid");
    const expList = $("exp-list");

    if (certsList) {
      certsList.innerHTML = t.certs.map((c) => `<li>${c}</li>`).join("");
    }
    if (skillsGrid) {
      skillsGrid.innerHTML = DATA.skills[currentLang]
        .map((g) => `<div class="skill-card"><h4>${g.title}</h4><ul>${g.items.map((i) => `<li>${i}</li>`).join("")}</ul></div>`)
        .join("");
    }
    if (expList) {
      expList.innerHTML = DATA.experience[currentLang]
        .map((e) => `<div class="exp-item"><div class="exp-item__year">${e.year}</div><div><h4>${e.role} · ${e.place}</h4><p>${e.desc}</p></div></div>`)
        .join("");
    }
    setDossierOpen(dossierFolder ? dossierFolder.dataset.open !== "false" : true);
  }

  /* ------------------------------------------------------------------------
     4. PROJECT ARCHIVE + MODAL
     ------------------------------------------------------------------------ */
  const folderStack = $("folder-stack");
  const caseSheet = $("case-sheet");
  const projectModal = $("project-modal");
  const modalBody = $("modal-body");

  const getProjectArt = (id) => {
    const arts = {
      "colson-house": `<svg viewBox="0 0 420 220" fill="none">
        <rect x="135" y="18" width="260" height="162" rx="10" fill="rgba(247,245,239,0.1)" stroke="rgba(247,245,239,0.45)" stroke-width="1.5"/>
        <line x1="135" y1="46" x2="395" y2="46" stroke="rgba(245,196,206,0.4)" stroke-width="1.2"/>
        <circle cx="152" cy="32" r="4" fill="#f5c4ce"/><circle cx="166" cy="32" r="4" fill="rgba(247,245,239,0.5)"/><circle cx="180" cy="32" r="4" fill="rgba(247,245,239,0.3)"/>
        <rect x="155" y="62" width="120" height="72" rx="6" fill="rgba(245,196,206,0.2)" stroke="rgba(245,196,206,0.5)"/>
        <rect x="288" y="62" width="90" height="14" rx="3" fill="rgba(247,245,239,0.45)"/>
        <rect x="288" y="84" width="70" height="10" rx="3" fill="rgba(247,245,239,0.25)"/>
        <rect x="288" y="108" width="84" height="26" rx="13" fill="#f5c4ce"/>
        <text x="330" y="125" text-anchor="middle" fill="#142747" font-size="9" font-family="JetBrains Mono" font-weight="700">4 WEEKS</text>
      </svg>`,
      "reservesmith": `<svg viewBox="0 0 420 220" fill="none">
        <rect x="150" y="20" width="242" height="160" rx="10" fill="rgba(247,245,239,0.1)" stroke="rgba(247,245,239,0.45)" stroke-width="1.5"/>
        <rect x="170" y="42" width="96" height="44" rx="6" fill="rgba(247,245,239,0.18)" stroke="rgba(247,245,239,0.4)"/>
        <rect x="278" y="42" width="96" height="44" rx="6" fill="rgba(245,196,206,0.25)" stroke="#f5c4ce"/>
        <path d="M198 128 L224 152 L274 102" stroke="#f5c4ce" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="290" y="114" width="84" height="24" rx="12" fill="#f7f5ef"/>
        <text x="332" y="129" text-anchor="middle" fill="#b3262d" font-size="8.5" font-family="JetBrains Mono" font-weight="700">TX LOCKED</text>
      </svg>`,
      "danaevent": `<svg viewBox="0 0 420 220" fill="none">
        <rect x="155" y="22" width="236" height="154" rx="10" fill="rgba(247,245,239,0.1)" stroke="rgba(247,245,239,0.45)" stroke-width="1.5"/>
        <circle cx="215" cy="94" r="36" stroke="#f5c4ce" stroke-width="2" stroke-dasharray="5 4"/>
        <circle cx="215" cy="94" r="18" fill="rgba(245,196,206,0.28)"/>
        <rect x="268" y="56" width="102" height="14" rx="7" fill="rgba(247,245,239,0.38)"/>
        <rect x="268" y="80" width="80" height="14" rx="7" fill="rgba(245,196,206,0.45)"/>
        <rect x="268" y="106" width="96" height="24" rx="12" fill="#f5c4ce"/>
        <text x="316" y="121" text-anchor="middle" fill="#142747" font-size="8" font-family="JetBrains Mono" font-weight="700">WAITLIST ✓</text>
      </svg>`
    };
    return arts[id] || "";
  };

  const openProjectModal = (proj) => {
    const p = proj[currentLang];
    const lbl = DATA.ui[currentLang].work.labels;
    if (!projectModal || !modalBody) return;
    modalBody.innerHTML = `
      <p class="file-eyebrow">${p.fig} · ${p.category}</p>
      <h2 id="modal-title" style="margin:0 0 12px;font-family:var(--f-serif);color:var(--navy)">${proj.name} — ${p.title}</h2>
      <div class="archive-photo-visual" style="background:${proj.gradient};height:210px;margin-bottom:16px;padding:0">
        <img src="${proj.image}" alt="${proj.name}" style="width:100%;height:100%;object-fit:cover;display:block" />
      </div>
      <div class="case-meta-grid">
        <div><span>${lbl.client}</span><strong>${p.client}</strong></div>
        <div><span>${lbl.role}</span><strong>${p.deliverables}</strong></div>
        <div><span>${lbl.year}</span><strong>${proj.year}</strong></div>
      </div>
      <h4 style="margin:0 0 6px;color:var(--navy)">${lbl.challenge}</h4>
      <p style="margin:0 0 14px;color:var(--muted)">${p.challenge}</p>
      <h4 style="margin:0 0 6px;color:var(--navy)">${lbl.outcome}</h4>
      <p style="margin:0 0 14px;color:var(--muted)">${p.outcome}</p>
      ${proj.url ? `<a href="${proj.url}" target="_blank" rel="noopener" class="btn btn--red btn--sm">${lbl.link} ↗</a>` : ""}
    `;
    projectModal.hidden = false;
  };

  const closeProjectModal = () => { if (projectModal) projectModal.hidden = true; };
  if ($("modal-close")) $("modal-close").addEventListener("click", closeProjectModal);
  if ($("modal-backdrop")) $("modal-backdrop").addEventListener("click", closeProjectModal);

  const renderCaseSheet = (index) => {
    const proj = DATA.projects[index];
    if (!caseSheet || !proj) return;
    const p = proj[currentLang];
    const w = DATA.ui[currentLang].work;
    caseSheet.classList.remove("is-entering");
    void caseSheet.offsetWidth;
    caseSheet.classList.add("is-entering");
    caseSheet.innerHTML = `
      <div class="archive-board__index">FILE INDEX — THE CREATIVE FILES</div>
      <div class="archive-board__stage">
        <div class="archive-photo-card">
          <span class="paperclip" aria-hidden="true"></span>
          <div class="archive-photo-visual" style="background:${proj.gradient};padding:0">
            <img src="${proj.image}" alt="${proj.name}" style="width:100%;height:100%;object-fit:cover;display:block" />
          </div>
          <span class="archive-photo-cap">${p.fig}</span>
        </div>

        <div class="archive-note-card">
          <span class="archive-stamp" aria-hidden="true">SHIPPED ✓</span>
          <div class="archive-note-card__top">
            <span>Nº ${proj.num} / 0${DATA.projects.length}</span>
            <span>${p.category.toUpperCase()}</span>
          </div>
          <h3>${proj.name}</h3>
          <p class="archive-note-card__sub">${p.title}</p>
          <p class="archive-note-card__desc">${p.summary}</p>
          <div class="case-meta-grid">
            <div><span>${w.labels.client}</span><strong>${p.client}</strong></div>
            <div><span>${w.labels.role}</span><strong>${p.deliverables}</strong></div>
            <div><span>${w.labels.year}</span><strong>${proj.year}</strong></div>
          </div>
          <button type="button" class="btn btn--navy btn--sm" id="open-case-modal">${w.openCase}</button>
        </div>
      </div>
    `;
    const btn = $("open-case-modal");
    if (btn) btn.addEventListener("click", () => openProjectModal(proj));
  };

  const folderThemes = ["red", "cream", "kraft"];
  const tabOffsets = ["16px", "185px", "345px"];

  const renderFolderStack = () => {
    if (!folderStack) return;
    folderStack.innerHTML = DATA.projects
      .map(
        (proj, idx) => `
        <button type="button" class="project-folder project-folder--${folderThemes[idx % 3]} ${idx === activeProjectIndex ? "is-active" : ""}" style="--tab-x:${tabOffsets[idx % 3]}" role="tab" aria-selected="${idx === activeProjectIndex}" data-idx="${idx}">
          <span class="project-folder__tab">
            <strong>${proj.num} ${proj.name}</strong>
            <span>${proj.year}</span>
          </span>
          <div class="project-folder__row">
            <span>${proj[currentLang].category.toUpperCase()}</span>
            <span>${proj.code}</span>
          </div>
        </button>
      `
      )
      .join("");

    const buttons = folderStack.querySelectorAll(".project-folder");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeProjectIndex = Number(btn.dataset.idx);
        buttons.forEach((b, i) => {
          const active = i === activeProjectIndex;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderCaseSheet(activeProjectIndex);
      });
    });
  };

  /* ------------------------------------------------------------------------
     5. DRAGGABLE HELPER & PROCESS DESK
     ------------------------------------------------------------------------ */
  function makeDraggable(el, container, onTap) {
    let dragging = false;
    let moved = false;
    let sx = 0;
    let sy = 0;
    let ox = 0;
    let oy = 0;

    el.addEventListener("pointerdown", (e) => {
      dragging = true;
      moved = false;
      topZ += 1;
      el.style.zIndex = String(topZ);
      el.classList.add("is-lifted");
      sx = e.clientX;
      sy = e.clientY;
      ox = parseFloat(el.style.left || "0");
      oy = parseFloat(el.style.top || "0");
      el.setPointerCapture(e.pointerId);
    });

    el.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - sx;
      const dy = e.clientY - sy;
      if (Math.hypot(dx, dy) > 4) moved = true;
      const maxX = Math.max(0, container.clientWidth - el.offsetWidth - 8);
      const maxY = Math.max(0, container.clientHeight - el.offsetHeight - 8);
      el.style.left = `${Math.max(8, Math.min(maxX, ox + dx))}px`;
      el.style.top = `${Math.max(8, Math.min(maxY, oy + dy))}px`;
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove("is-lifted");
      if (!moved && typeof onTap === "function") onTap();
    };
    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);
  }

  const deskSurface = $("desk-surface");
  const deskVariants = ["", "process-paper--kraft", "process-paper--sticky", "process-paper--blueprint", "process-paper--stamp"];
  const deskPins = [
    `<span class="tape" aria-hidden="true"></span>`,
    `<span class="paperclip" aria-hidden="true" style="left:72%;top:-16px"></span>`,
    `<span class="pushpin" aria-hidden="true"></span>`,
    `<span class="tape" aria-hidden="true" style="background:rgba(36,84,198,0.22)"></span>`,
    `<span class="process-paper__badge" aria-hidden="true">PROD ✓</span>`
  ];

  const renderProcessDesk = () => {
    if (!deskSurface) return;
    const w = deskSurface.clientWidth || 1100;
    const narrow = w < 760;

    deskSurface.style.minHeight = narrow ? "760px" : "480px";
    deskSurface.innerHTML = narrow
      ? ""
      : `
      <svg class="desk-arrows" viewBox="0 0 1000 460" preserveAspectRatio="none" aria-hidden="true">
        <path d="M180 120 Q230 70 255 150" />
        <path d="M380 245 Q430 285 455 160" />
        <path d="M580 115 Q635 65 655 190" />
        <path d="M775 265 Q820 295 845 145" />
      </svg>
    `;

    // Full-width zig-zag layout so all 5 cards breathe with zero clipping
    const desktopSlots = [
      { leftPct: 0.03, top: 34 },
      { leftPct: 0.22, top: 186 },
      { leftPct: 0.41, top: 28 },
      { leftPct: 0.60, top: 184 },
      { leftPct: 0.78, top: 36 }
    ];

    DATA.processSteps[currentLang].forEach((step, idx) => {
      const card = document.createElement("article");
      card.className = `process-paper ${deskVariants[idx % deskVariants.length]}`;
      const leftPx = narrow ? (idx % 2 === 0 ? 16 : Math.max(24, w - 235)) : Math.round(w * desktopSlots[idx].leftPct);
      const topPx = narrow ? 20 + idx * 140 : desktopSlots[idx].top;
      card.style.left = `${leftPx}px`;
      card.style.top = `${topPx}px`;
      card.style.setProperty("--r", `${step.rot}deg`);
      card.style.zIndex = String(idx + 1);
      card.innerHTML = `
        ${deskPins[idx % deskPins.length]}
        <div class="process-paper__num">${step.num}</div>
        <h3>${step.title}</h3>
        <em class="process-paper__sub">${step.sub}</em>
        <p>${step.desc}</p>
        <div class="process-paper__tags">${step.tags}</div>
      `;
      deskSurface.appendChild(card);
      makeDraggable(card, deskSurface);
    });
  };
  if ($("reset-desk-btn")) $("reset-desk-btn").addEventListener("click", renderProcessDesk);

  /* ------------------------------------------------------------------------
     6. MEMORY CALENDAR & POLAROID
     ------------------------------------------------------------------------ */
  const polModal = $("polaroid-modal");
  const polModalBody = $("pol-modal-body");

  const openPolaroidModal = (m) => {
    if (!polModal || !polModalBody) return;
    polModalBody.innerHTML = `
      <div class="polaroid__frame" style="background:${m.bg};height:270px;overflow:hidden">
        <img src="${m.photo}" alt="${m[currentLang].caption}" style="width:100%;height:100%;object-fit:cover;object-position:center 20%" />
      </div>
      <p class="polaroid__cap" id="pol-modal-caption" style="position:static;font-size:1.35rem;margin:12px 0 0;">${m[currentLang].caption}</p>
    `;
    polModal.hidden = false;
  };
  const closePolaroidModal = () => { if (polModal) polModal.hidden = true; };
  if ($("pol-modal-close")) $("pol-modal-close").addEventListener("click", closePolaroidModal);
  if ($("pol-modal-backdrop")) $("pol-modal-backdrop").addEventListener("click", closePolaroidModal);

  const renderMilestone = (idx) => {
    const m = DATA.journeyMilestones[idx];
    if (!m) return;
    const loc = m[currentLang];
    if ($("cal-month-label")) $("cal-month-label").textContent = loc.monthLabel;
    if ($("cal-year-label")) $("cal-year-label").textContent = String(m.year);
    if ($("cal-counter")) $("cal-counter").textContent = `0${idx + 1}/0${DATA.journeyMilestones.length}`;
    if ($("hl-date")) $("hl-date").textContent = m.dateBadge;
    if ($("hl-title")) $("hl-title").textContent = loc.title;
    if ($("hl-note")) $("hl-note").textContent = loc.note;

    const calDays = $("cal-days");
    if (calDays) {
      const firstDay = new Date(m.year, m.monthIndex, 1).getDay();
      const daysInMonth = new Date(m.year, m.monthIndex + 1, 0).getDate();
      const prevDays = new Date(m.year, m.monthIndex, 0).getDate();
      const cells = [];
      for (let i = firstDay - 1; i >= 0; i--) cells.push(`<span class="cal-day is-dim">${prevDays - i}</span>`);
      for (let d = 1; d <= daysInMonth; d++) {
        cells.push(d === m.markedDay ? `<span class="cal-day is-marked">${d}</span>` : `<span class="cal-day">${d}</span>`);
      }
      calDays.classList.remove("is-swapping");
      void calDays.offsetWidth;
      calDays.classList.add("is-swapping");
      calDays.innerHTML = cells.join("");
    }

    const calMonths = $("cal-months");
    if (calMonths) {
      calMonths.innerHTML = DATA.journeyMilestones
        .map((item, i) => `<button type="button" class="cal-month-btn ${i === idx ? "is-active" : ""}" role="tab" aria-selected="${i === idx}" data-m="${i}">${item.chip}</button>`)
        .join("");
      calMonths.querySelectorAll(".cal-month-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeMilestoneIdx = Number(btn.dataset.m);
          renderMilestone(activeMilestoneIdx);
        });
      });
    }

    const polaroidBoard = $("polaroid-board");
    if (polaroidBoard) {
      polaroidBoard.innerHTML = "";
      const el = document.createElement("div");
      el.className = "polaroid";
      el.style.left = "50%";
      el.style.top = "26%";
      el.style.setProperty("--r", `${m.rot}deg`);
      el.style.transform = `rotate(${m.rot}deg)`;
      el.innerHTML = `
        <span class="pushpin" aria-hidden="true"></span>
        <div class="polaroid__frame" style="background:${m.bg};overflow:hidden">
          <img src="${m.photo}" alt="${loc.caption}" style="width:100%;height:100%;object-fit:cover;object-position:center 20%" />
        </div>
        <div class="polaroid__cap">${loc.caption}</div>
      `;
      polaroidBoard.appendChild(el);
      makeDraggable(el, polaroidBoard, () => openPolaroidModal(m));
    }
  };

  if ($("cal-prev")) {
    $("cal-prev").addEventListener("click", () => {
      activeMilestoneIdx = (activeMilestoneIdx - 1 + DATA.journeyMilestones.length) % DATA.journeyMilestones.length;
      renderMilestone(activeMilestoneIdx);
    });
  }
  if ($("cal-next")) {
    $("cal-next").addEventListener("click", () => {
      activeMilestoneIdx = (activeMilestoneIdx + 1) % DATA.journeyMilestones.length;
      renderMilestone(activeMilestoneIdx);
    });
  }

  /* ------------------------------------------------------------------------
     7. SERVICES / TECHNICAL DEPARTMENTS
     ------------------------------------------------------------------------ */
  const deptTabs = $("dept-tabs");
  const deptPanel = $("dept-panel");
  const deptThemes = ["red", "cream", "kraft", "navy", "pink"];

  const renderDeptPanel = (idx) => {
    const s = DATA.services[idx];
    const svc = s[currentLang];
    const labels = DATA.ui[currentLang].services;
    const theme = deptThemes[idx % deptThemes.length];
    if (!deptPanel || !s) return;
    deptPanel.className = `dept-folder-body dept-theme--${theme} is-entering`;
    void deptPanel.offsetWidth;
    deptPanel.innerHTML = `
      <div class="dept-grid">
        <div>
          <div class="dept-eyebrow-row">
            <span>DEPT. ${s.num} / 0${DATA.services.length}</span>
            <span>TECHNICAL DEPARTMENTS</span>
          </div>
          <h3 class="dept-title">${svc.name}</h3>
          <p style="margin:0;opacity:0.9">${svc.desc}</p>
          <ul class="dept-bullets">${svc.bullets.map((b) => `<li>✓ ${b}</li>`).join("")}</ul>
          <div class="dept-specs">
            <div><span>${labels.specA}</span><strong>${s.timeline}</strong></div>
            <div><span>${labels.specB}</span><strong>${s.budget}</strong></div>
          </div>
          <a href="#cf-contact" id="dept-book-btn" style="font-weight:700;text-decoration:underline">${labels.cta}</a>
        </div>
        <div class="dept-polaroids">
          <div class="dept-pol dept-pol--1">
            <span class="tape" aria-hidden="true"></span>
            <div class="dept-pol__img" style="background:#d7c3a5;padding:12px">
              <div style="width:100%;height:100%;background:#f7f5ef;border-radius:4px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;color:#142747">
                <span style="font-family:var(--f-mono);font-size:0.55rem;color:#b3262d">STACK</span>
                <strong style="font-family:var(--f-serif);font-size:1.1rem">${s.clients[0]}</strong>
                <span style="height:3px;width:44%;background:#b3262d"></span>
              </div>
            </div>
            <span>${s.clients[0]}</span>
          </div>
          <div class="dept-pol dept-pol--2">
            <span class="tape" aria-hidden="true"></span>
            <div class="dept-pol__img" style="background:#142747;padding:12px">
              <div style="width:100%;height:100%;background:#eeeae1;border-radius:4px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;color:#142747">
                <span style="font-family:var(--f-mono);font-size:0.55rem;color:#2454c6">PRODUCTION</span>
                <strong style="font-size:1.05rem;font-weight:800">${s.clients[1]}</strong>
                <span style="font-family:var(--f-hand);font-size:0.78rem;color:#b3262d">verified ✓</span>
              </div>
            </div>
            <span>${s.clients[1]}</span>
          </div>
        </div>
      </div>
    `;
    if ($("dept-book-btn")) $("dept-book-btn").addEventListener("click", () => openMailbox(true));
  };

  const renderDeptTabs = () => {
    if (!deptTabs) return;
    deptTabs.innerHTML = DATA.services
      .map(
        (s, i) => `
        <button type="button" class="dept-tab dept-theme--${deptThemes[i % deptThemes.length]} ${i === activeDeptIdx ? "is-active" : ""}" role="tab" aria-selected="${i === activeDeptIdx}" data-dept="${i}">
          <span>${s.num}</span>
          <strong>${s[currentLang].name}</strong>
        </button>
      `
      )
      .join("");
    deptTabs.querySelectorAll(".dept-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDeptIdx = Number(btn.dataset.dept);
        renderDeptTabs();
        renderDeptPanel(activeDeptIdx);
      });
    });
  };

  /* ------------------------------------------------------------------------
     7.5. 3D ROTATING CERTIFICATE CAROUSEL
     ------------------------------------------------------------------------ */
  const certRing = $("cert-ring");
  const certDots = $("cert-dots");
  const certBar = $("cert-active-bar");
  const certAutoBtn = $("cert-autoplay-btn");

  function openCertZoom(cert) {
    if (!polModal || !polModalBody) return;
    polModalBody.innerHTML = `
      <img src="${cert.image}" alt="${cert.title}" style="width:100%;border-radius:8px;border:1px solid var(--line)" />
      <p id="pol-modal-caption" style="font-weight:700;color:var(--navy);margin:12px 0 8px">${cert.title}</p>
      <a href="${cert.verifyUrl}" target="_blank" rel="noopener" class="btn btn--red btn--sm">${DATA.ui[currentLang].certs.verify}</a>
    `;
    polModal.hidden = false;
  }

  function updateCertPositions() {
    const list = DATA.certificates || [];
    const total = list.length;
    if (!certRing || !total) return;

    certRing.querySelectorAll(".cert-card").forEach((card, i) => {
      card.classList.remove("is-center", "is-left", "is-right");
      const diff = (i - activeCertIdx + total) % total;
      if (diff === 0) card.classList.add("is-center");
      else if (diff === 1) card.classList.add("is-right");
      else card.classList.add("is-left");
    });

    if (certDots) {
      certDots.querySelectorAll(".cert-dot").forEach((d, i) => d.classList.toggle("is-active", i === activeCertIdx));
    }

    const active = list[activeCertIdx];
    const t = DATA.ui[currentLang].certs;
    if (certBar && active) {
      const dateStr = currentLang === "vi" ? active.dateVi : active.dateEn;
      certBar.innerHTML = `
        <div>
          <span class="mono-sm" style="color:var(--red)">${active.issuer} · ${dateStr} · ID: ${active.id}</span>
          <h3>${active.title}</h3>
        </div>
        <div class="cert-active-bar__actions">
          <button type="button" class="btn btn--outline btn--sm" id="cert-zoom-btn">${t.zoom}</button>
          <a href="${active.verifyUrl}" target="_blank" rel="noopener" class="btn btn--red btn--sm">${t.verify}</a>
        </div>
      `;
      if ($("cert-zoom-btn")) $("cert-zoom-btn").addEventListener("click", () => openCertZoom(active));
    }
  }

  function renderCertCarousel() {
    const list = DATA.certificates || [];
    if (!certRing || !list.length) return;

    certRing.innerHTML = list
      .map((c, i) => `<div class="cert-card" data-cert="${i}"><img src="${c.image}" alt="${c.title}" loading="lazy" /></div>`)
      .join("");

    certRing.querySelectorAll(".cert-card").forEach((card) => {
      card.addEventListener("click", () => {
        const idx = Number(card.dataset.cert);
        if (idx === activeCertIdx) openCertZoom(list[idx]);
        else {
          activeCertIdx = idx;
          updateCertPositions();
        }
      });
    });

    if (certDots) {
      certDots.innerHTML = list.map((_, i) => `<button type="button" class="cert-dot" data-cert="${i}" aria-label="Certificate ${i + 1}"></button>`).join("");
      certDots.querySelectorAll(".cert-dot").forEach((dot) => {
        dot.addEventListener("click", () => {
          activeCertIdx = Number(dot.dataset.cert);
          updateCertPositions();
        });
      });
    }

    if (certAutoBtn) {
      certAutoBtn.textContent = certAutoPlay ? DATA.ui[currentLang].certs.pause : DATA.ui[currentLang].certs.play;
    }
    updateCertPositions();
  }

  function startCertAuto() {
    clearInterval(certTimer);
    if (!certAutoPlay) return;
    certTimer = setInterval(() => {
      activeCertIdx = (activeCertIdx + 1) % DATA.certificates.length;
      updateCertPositions();
    }, 3600);
  }

  if ($("cert-prev")) {
    $("cert-prev").addEventListener("click", () => {
      activeCertIdx = (activeCertIdx - 1 + DATA.certificates.length) % DATA.certificates.length;
      updateCertPositions();
    });
  }
  if ($("cert-next")) {
    $("cert-next").addEventListener("click", () => {
      activeCertIdx = (activeCertIdx + 1) % DATA.certificates.length;
      updateCertPositions();
    });
  }
  if (certAutoBtn) {
    certAutoBtn.addEventListener("click", () => {
      certAutoPlay = !certAutoPlay;
      certAutoBtn.textContent = certAutoPlay ? DATA.ui[currentLang].certs.pause : DATA.ui[currentLang].certs.play;
      startCertAuto();
    });
  }
  if ($("cert-stage")) {
    $("cert-stage").addEventListener("mouseenter", () => clearInterval(certTimer));
    $("cert-stage").addEventListener("mouseleave", startCertAuto);
  }
  startCertAuto();

  /* ------------------------------------------------------------------------
     8. MAILBOX & FORM
     ------------------------------------------------------------------------ */
  const mailboxBtn = $("mailbox-btn");
  const letterCard = $("letter-card");
  const letterForm = $("letter-form");
  const letterStatus = $("letter-status");

  function openMailbox(open) {
    if (!mailboxBtn || !letterCard) return;
    mailboxBtn.classList.toggle("is-open", open);
    mailboxBtn.setAttribute("aria-expanded", String(open));
    letterCard.hidden = !open;
  }

  if (mailboxBtn) mailboxBtn.addEventListener("click", () => openMailbox(letterCard.hidden));
  if ($("letter-close")) $("letter-close").addEventListener("click", () => openMailbox(false));
  if (letterForm) {
    letterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (letterStatus) letterStatus.textContent = DATA.ui[currentLang].contact.sentMsg;
      letterForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     9. LANGUAGE SWITCHER (VI <-> EN)
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("portfolio_lang", lang);
    document.documentElement.lang = lang;

    const t = DATA.ui[lang];
    $$(".lang-btn").forEach((b) => b.classList.toggle("is-active", b.dataset.lang === lang));
    $$("[data-i18n]").forEach((el) => {
      const val = getByPath(t, el.dataset.i18n);
      if (val !== undefined) el.textContent = val;
    });
    $$("[data-i18n-html]").forEach((el) => {
      const val = getByPath(t, el.dataset.i18nHtml);
      if (val !== undefined) el.innerHTML = val.replace(/\n/g, "<br />");
    });
    $$("[data-i18n-ph]").forEach((el) => {
      const val = getByPath(t, el.dataset.i18nPh);
      if (val !== undefined) el.placeholder = val;
    });

    const statsEl = $("hero-stats");
    if (statsEl) {
      statsEl.innerHTML = t.hero.stats.map((s) => `<div class="stat"><strong>${s.num}</strong><span>${s.label}</span></div>`).join("");
    }
    const notesMeta = $("notes-meta");
    if (notesMeta) {
      notesMeta.innerHTML = t.notes.meta.map((m) => `<span>${m}</span>`).join("");
    }

    renderDossierContent();
    renderFolderStack();
    renderCaseSheet(activeProjectIndex);
    renderProcessDesk();
    renderMilestone(activeMilestoneIdx);
    renderDeptTabs();
    renderDeptPanel(activeDeptIdx);
    renderCertCarousel();
  }

  $$(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  const cvModal = $("cv-modal");
  const openCvModal = () => { if (cvModal) cvModal.hidden = false; };
  const closeCvModal = () => { if (cvModal) cvModal.hidden = true; };
  if ($("open-cv-modal")) $("open-cv-modal").addEventListener("click", openCvModal);
  if ($("cv-modal-close")) $("cv-modal-close").addEventListener("click", closeCvModal);
  if ($("cv-modal-backdrop")) $("cv-modal-backdrop").addEventListener("click", closeCvModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
      closePolaroidModal();
      closeCvModal();
    }
  });

  applyLanguage(currentLang);
})();
