/**
 * Modern Portfolio Interactive Controller
 * Zero external dependencies — works over file://, IIS, or any static host.
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const $ = (sel, parent = document) => parent.querySelector(sel);
  const $$ = (sel, parent = document) => Array.from(parent.querySelectorAll(sel));

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = text;
    return el;
  }

  /* --------------------------------------------------------------------------
     Toast Notification
     -------------------------------------------------------------------------- */
  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    const toastMsg = $("#toast-message");
    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  }

  /* --------------------------------------------------------------------------
     Theme Toggle (Dark Default + Light Mode)
     -------------------------------------------------------------------------- */
  function initTheme() {
    const saved = localStorage.getItem("portfolio-theme") || "dark";
    applyTheme(saved);

    const btn = $("#theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("portfolio-theme", next);
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const sunIcon = $("#icon-sun");
    const moonIcon = $("#icon-moon");
    if (sunIcon && moonIcon) {
      sunIcon.style.display = theme === "dark" ? "block" : "none";
      moonIcon.style.display = theme === "light" ? "block" : "none";
    }
  }

  /* --------------------------------------------------------------------------
     Hydrate Profile & Hero Content
     -------------------------------------------------------------------------- */
  function hydrateProfile() {
    const { profile, heroSnippet, about } = data;

    document.title = `${profile.name} — ${profile.role}`;

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText("brand-short", profile.brandShort);
    setText("brand-name", profile.brandName);
    setText("hero-status", profile.statusText);
    setText("hero-name", profile.name);
    setText("hero-headline", profile.heroHeadline);
    setText("hero-subtitle", profile.heroSubtitle);
    setText("about-bio-title", about.bioTitle);
    setText("about-location", profile.location);
    setText("about-email-text", profile.email);
    setText("contact-email-display", profile.email);
    setText("contact-location-display", profile.location);
    setText("footer-name", profile.name);
    setText("footer-year", String(new Date().getFullYear()));
    setText("snippet-filename", heroSnippet.filename);

    const resumeBtn = $("#hero-resume-btn");
    if (resumeBtn && profile.resumeUrl) {
      resumeBtn.href = profile.resumeUrl;
    }

    // Social Links
    const socialMap = {
      github: profile.socials.github,
      linkedin: profile.socials.linkedin,
      twitter: profile.socials.twitter
    };
    Object.entries(socialMap).forEach(([key, url]) => {
      $$(`[data-social="${key}"]`).forEach((link) => {
        link.href = url;
      });
    });

    // Bio Paragraphs
    const bioContainer = $("#about-bio-paragraphs");
    if (bioContainer) {
      bioContainer.innerHTML = "";
      about.bioParagraphs.forEach((p) => {
        bioContainer.appendChild(createEl("p", "about-bio-text", p));
      });
    }

    // Hero Code Snippet
    const codeContainer = $("#hero-code-lines");
    if (codeContainer) {
      codeContainer.innerHTML = "";
      const openLine = createEl("div");
      openLine.appendChild(createEl("span", "code-punc", "const developer = {"));
      codeContainer.appendChild(openLine);

      heroSnippet.lines.forEach((item, idx) => {
        const line = createEl("div");
        line.appendChild(createEl("span", "code-punc", "  "));
        line.appendChild(createEl("span", "code-key", item.key));
        line.appendChild(createEl("span", "code-punc", ": "));
        line.appendChild(
          createEl("span", item.type === "bool" ? "code-bool" : "code-str", item.value)
        );
        if (idx < heroSnippet.lines.length - 1) {
          line.appendChild(createEl("span", "code-punc", ","));
        }
        codeContainer.appendChild(line);
      });

      const closeLine = createEl("div");
      closeLine.appendChild(createEl("span", "code-punc", "};"));
      codeContainer.appendChild(closeLine);
    }

    // Hero Mini Stats
    const miniStatsContainer = $("#hero-mini-stats");
    if (miniStatsContainer) {
      miniStatsContainer.innerHTML = "";
      heroSnippet.miniStats.forEach((st) => {
        const box = createEl("div", "mini-stat");
        box.appendChild(createEl("strong", "", st.value));
        box.appendChild(createEl("span", "", st.label));
        miniStatsContainer.appendChild(box);
      });
    }

    // About Stats Grid
    const statsGrid = $("#about-stats-grid");
    if (statsGrid) {
      statsGrid.innerHTML = "";
      about.stats.forEach((st) => {
        const tile = createEl("div", "stat-tile");
        const num = createEl("div", "stat-number", `0${st.suffix}`);
        num.dataset.target = String(st.target);
        num.dataset.suffix = st.suffix;
        tile.appendChild(num);
        tile.appendChild(createEl("div", "stat-label", st.label));
        statsGrid.appendChild(tile);
      });
    }

    // Current Focus List
    const focusList = $("#about-focus-list");
    if (focusList) {
      focusList.innerHTML = "";
      about.currentFocus.forEach((item, idx) => {
        const row = createEl("div", "focus-item");
        const icon = createEl("div", "focus-icon", `0${idx + 1}`);
        const content = createEl("div");
        content.appendChild(createEl("h4", "", item.title));
        content.appendChild(createEl("p", "", item.desc));
        row.appendChild(icon);
        row.appendChild(content);
        focusList.appendChild(row);
      });
    }
  }

  /* --------------------------------------------------------------------------
     Skills Section with Category Filter
     -------------------------------------------------------------------------- */
  function initSkills() {
    const tabsWrap = $("#skills-tabs");
    const grid = $("#skills-grid");
    if (!tabsWrap || !grid) return;

    const categories = ["All", ...new Set(data.skills.map((s) => s.category))];
    let activeCat = "All";

    function renderTabs() {
      tabsWrap.innerHTML = "";
      categories.forEach((cat) => {
        const btn = createEl(
          "button",
          `filter-pill${cat === activeCat ? " active" : ""}`,
          cat
        );
        btn.type = "button";
        btn.addEventListener("click", () => {
          activeCat = cat;
          renderTabs();
          renderSkills();
        });
        tabsWrap.appendChild(btn);
      });
    }

    function renderSkills() {
      grid.innerHTML = "";
      const list =
        activeCat === "All"
          ? data.skills
          : data.skills.filter((s) => s.category === activeCat);

      list.forEach((skill) => {
        const card = createEl("article", "bento-card skill-card");

        const top = createEl("div", "skill-top");
        const idWrap = createEl("div", "skill-identity");
        idWrap.appendChild(createEl("div", "skill-badge", skill.badge));

        const textWrap = createEl("div");
        textWrap.appendChild(createEl("div", "skill-name", skill.name));
        textWrap.appendChild(createEl("div", "skill-cat", skill.category));
        idWrap.appendChild(textWrap);

        top.appendChild(idWrap);
        top.appendChild(createEl("span", "skill-pct", `${skill.level}%`));

        const bar = createEl("div", "skill-bar");
        const fill = createEl("div", "skill-bar-fill");
        fill.style.setProperty("--level", `${skill.level}%`);
        bar.appendChild(fill);

        card.appendChild(top);
        card.appendChild(bar);
        grid.appendChild(card);
      });

      bindSpotlight(grid);
    }

    renderTabs();
    renderSkills();
  }

  /* --------------------------------------------------------------------------
     Projects Section + Detail Modal
     -------------------------------------------------------------------------- */
  function initProjects() {
    const tabsWrap = $("#projects-tabs");
    const grid = $("#projects-grid");
    if (!tabsWrap || !grid) return;

    const categories = ["All", ...new Set(data.projects.map((p) => p.category))];
    let activeCat = "All";

    function renderTabs() {
      tabsWrap.innerHTML = "";
      categories.forEach((cat) => {
        const btn = createEl(
          "button",
          `filter-pill${cat === activeCat ? " active" : ""}`,
          cat
        );
        btn.type = "button";
        btn.addEventListener("click", () => {
          activeCat = cat;
          renderTabs();
          renderProjects();
        });
        tabsWrap.appendChild(btn);
      });
    }

    function renderProjects() {
      grid.innerHTML = "";
      const list =
        activeCat === "All"
          ? data.projects
          : data.projects.filter((p) => p.category === activeCat);

      list.forEach((proj) => {
        const card = createEl("article", "bento-card project-card");
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `View details for ${proj.title}`);

        // Preview header
        const preview = createEl("div", "project-preview");
        const bg = createEl("div", "project-preview-bg");
        bg.style.background = proj.gradient;
        preview.appendChild(bg);

        const previewContent = createEl("div", "project-preview-content");
        previewContent.appendChild(createEl("span", "project-type-badge", proj.category));

        const mockup = createEl("div", "project-mockup-bars");
        mockup.appendChild(createEl("div", "mockup-line short"));
        mockup.appendChild(createEl("div", "mockup-line medium"));
        mockup.appendChild(createEl("div", "mockup-line"));
        previewContent.appendChild(mockup);

        preview.appendChild(previewContent);
        card.appendChild(preview);

        // Card body
        const body = createEl("div", "project-body");
        body.appendChild(createEl("h3", "project-title", proj.title));
        body.appendChild(createEl("p", "project-desc", proj.shortDesc));

        const tags = createEl("div", "tag-list");
        proj.tags.forEach((t) => {
          tags.appendChild(createEl("span", "tech-tag", t));
        });
        body.appendChild(tags);

        const footer = createEl("div", "project-footer");
        const links = createEl("div", "project-links");

        const liveLink = createEl("a", "text-link", "Live Demo →");
        liveLink.href = proj.liveUrl;
        liveLink.target = "_blank";
        liveLink.rel = "noopener noreferrer";
        liveLink.addEventListener("click", (e) => e.stopPropagation());

        const repoLink = createEl("a", "text-link", "Code");
        repoLink.href = proj.repoUrl;
        repoLink.target = "_blank";
        repoLink.rel = "noopener noreferrer";
        repoLink.addEventListener("click", (e) => e.stopPropagation());

        links.appendChild(liveLink);
        links.appendChild(repoLink);

        const detailsBtn = createEl("span", "text-link", "Details");
        footer.appendChild(links);
        footer.appendChild(detailsBtn);
        body.appendChild(footer);

        card.appendChild(body);

        card.addEventListener("click", () => openProjectModal(proj));
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openProjectModal(proj);
          }
        });

        grid.appendChild(card);
      });

      bindSpotlight(grid);
    }

    renderTabs();
    renderProjects();
  }

  /* --------------------------------------------------------------------------
     Project Modal
     -------------------------------------------------------------------------- */
  function openProjectModal(proj) {
    const backdrop = $("#project-modal");
    if (!backdrop) return;

    $("#modal-category").textContent = proj.category;
    $("#modal-title").textContent = proj.title;
    $("#modal-desc").textContent = proj.fullDesc;

    const tagsWrap = $("#modal-tags");
    tagsWrap.innerHTML = "";
    proj.tags.forEach((t) => tagsWrap.appendChild(createEl("span", "tech-tag", t)));

    const list = $("#modal-highlights");
    list.innerHTML = "";
    proj.highlights.forEach((h) => list.appendChild(createEl("li", "", h)));

    $("#modal-live-link").href = proj.liveUrl;
    $("#modal-repo-link").href = proj.repoUrl;

    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    const backdrop = $("#project-modal");
    if (!backdrop) return;
    backdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  function initModal() {
    const backdrop = $("#project-modal");
    const closeBtn = $("#modal-close");
    if (!backdrop) return;

    if (closeBtn) closeBtn.addEventListener("click", closeProjectModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeProjectModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && backdrop.classList.contains("open")) {
        closeProjectModal();
      }
    });
  }

  /* --------------------------------------------------------------------------
     Experience Timeline
     -------------------------------------------------------------------------- */
  function initExperience() {
    const grid = $("#experience-grid");
    if (!grid) return;
    grid.innerHTML = "";

    data.experience.forEach((exp) => {
      const card = createEl("article", "bento-card exp-card");

      const header = createEl("div", "exp-header");
      const titleGroup = createEl("div");
      titleGroup.appendChild(createEl("h3", "exp-role", exp.role));
      titleGroup.appendChild(createEl("div", "exp-company", exp.company));
      header.appendChild(titleGroup);
      const isPresent = /present/i.test(exp.period);
      header.appendChild(
        createEl("span", `exp-period${isPresent ? " is-present" : ""}`, exp.period)
      );

      const ul = createEl("ul", "exp-bullets");
      exp.bullets.forEach((b) => ul.appendChild(createEl("li", "", b)));

      card.appendChild(header);
      card.appendChild(ul);
      grid.appendChild(card);
    });
  }

  /* --------------------------------------------------------------------------
     Bento Card Spotlight Glow
     -------------------------------------------------------------------------- */
  function bindSpotlight(root = document) {
    $$(".bento-card", root).forEach((card) => {
      if (card.dataset.spotlightBound === "1") return;
      card.dataset.spotlightBound = "1";
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
      });
    });
  }

  /* --------------------------------------------------------------------------
     Navigation, Mobile Drawer & Scroll Spy
     -------------------------------------------------------------------------- */
  function initNavigation() {
    const navbar = $("#navbar");
    const menuBtn = $("#mobile-menu-btn");
    const drawer = $("#mobile-drawer");
    const navLinks = $$(".nav-link, .mobile-drawer a");
    const sections = $$("main section[id]");

    function onScroll() {
      const progressBar = $("#scroll-progress");
      if (progressBar) {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min((window.scrollY / docHeight) * 100, 100) : 0;
        progressBar.style.width = `${pct}%`;
      }

      if (navbar) {
        navbar.classList.toggle("scrolled", window.scrollY > 20);
      }

      const scrollPos = window.scrollY + 140;
      let currentId = "";
      sections.forEach((sec) => {
        if (scrollPos >= sec.offsetTop) {
          currentId = sec.id;
        }
      });

      navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        link.classList.toggle("active", href === `#${currentId}`);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        const isOpen = drawer.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });

      $$("a", drawer).forEach((link) => {
        link.addEventListener("click", () => {
          drawer.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  /* --------------------------------------------------------------------------
     Scroll Reveal & Stat Counter Animation
     -------------------------------------------------------------------------- */
  function initScrollReveal() {
    const revealEls = $$(".reveal");
    const statEls = $$(".stat-number");

    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("visible"));
      statEls.forEach((el) => {
        el.textContent = `${el.dataset.target || 0}${el.dataset.suffix || ""}`;
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));

    const statObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );
    statEls.forEach((el) => statObserver.observe(el));
  }

  function animateCounter(el) {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || "";
    const duration = 900;
    const start = performance.now();

    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = `${current}${suffix}`;
      if (progress < 1) requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  /* --------------------------------------------------------------------------
     Copy Email & Contact Form
     -------------------------------------------------------------------------- */
  function initCopyEmail() {
    const copyBtns = $$("[data-copy-email]");
    copyBtns.forEach((btn) => {
      btn.addEventListener("click", async () => {
        const email = data.profile.email;
        try {
          await navigator.clipboard.writeText(email);
          showToast(`Email copied: ${email}`);
        } catch {
          showToast(`Email: ${email}`);
        }
      });
    });
  }

  function initContactForm() {
    const form = $("#contact-form");
    const mailtoBtn = $("#mailto-fallback");
    if (!form) return;

    function buildMailtoHref() {
      const name = ($("#contact-name")?.value || "").trim();
      const subject = ($("#contact-subject")?.value || "Portfolio Inquiry").trim();
      const message = ($("#contact-message")?.value || "").trim();
      const body = `${message}${name ? `\n\n— ${name}` : ""}`;
      return `mailto:${encodeURIComponent(data.profile.email)}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
    }

    if (mailtoBtn) {
      mailtoBtn.addEventListener("click", () => {
        mailtoBtn.href = buildMailtoHref();
      });
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = $("#contact-name").value.trim();
      const email = $("#contact-email").value.trim();
      const subject = $("#contact-subject").value.trim();
      const message = $("#contact-message").value.trim();

      if (!name || !email || !message) {
        showToast("Please fill in your name, email, and message.");
        return;
      }

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailValid) {
        showToast("Please enter a valid email address.");
        return;
      }

      const submitBtn = $("#contact-submit");
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        form.reset();
        showToast(
          subject
            ? `Message ready! ("${subject}") — Connect Formspree or use Email App.`
            : "Message received! You can also use 'Open Email App'."
        );
      }, 650);
    });
  }

  /* --------------------------------------------------------------------------
     Tech Stack Marquee, 3D Hero Tilt & Command Palette (Ctrl+K)
     -------------------------------------------------------------------------- */
  function initMarquee() {
    const track = $("#tech-marquee");
    if (!track) return;

    const items = [
      "C#",
      ".NET Core",
      "ASP.NET MVC",
      "Web API",
      "API Integration",
      "Entity Framework",
      "Microsoft SQL Server",
      "JavaScript",
      "React",
      "Python",
      "Java",
      "PHP & Laravel"
    ];

    const fullList = [...items, ...items];
    track.innerHTML = "";
    fullList.forEach((tech) => {
      const pill = createEl("span", "marquee-item");
      pill.appendChild(createEl("span", "marquee-dot"));
      pill.appendChild(document.createTextNode(tech));
      track.appendChild(pill);
    });
  }

  function initHeroTilt() {
    const card = $(".hero-widget");
    if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(1000px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(
        px * 7
      ).toFixed(2)}deg) translateY(-2px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  }

  function initCommandPalette() {
    const backdrop = $("#cmd-modal");
    const trigger = $("#cmd-trigger");
    const input = $("#cmd-input");
    const listEl = $("#cmd-list");
    if (!backdrop || !input || !listEl) return;

    const actions = [
      { label: "Go to About Me", hint: "#about", run: () => (location.hash = "#about") },
      { label: "Go to Tech Stack & Skills", hint: "#skills", run: () => (location.hash = "#skills") },
      { label: "Go to Featured Projects", hint: "#projects", run: () => (location.hash = "#projects") },
      { label: "Go to Experience & Education", hint: "#experience", run: () => (location.hash = "#experience") },
      { label: "Go to Contact Form", hint: "#contact", run: () => (location.hash = "#contact") },
      {
        label: "Toggle Dark / Light Theme",
        hint: "Theme",
        run: () => $("#theme-toggle")?.click()
      },
      {
        label: `Copy Email (${data.profile.email})`,
        hint: "Clipboard",
        run: () => $("[data-copy-email]")?.click()
      },
      {
        label: "Open GitHub Profile",
        hint: "External",
        run: () => window.open(data.profile.socials.github, "_blank", "noopener,noreferrer")
      },
      {
        label: "Open LinkedIn Profile",
        hint: "External",
        run: () => window.open(data.profile.socials.linkedin, "_blank", "noopener,noreferrer")
      }
    ];

    let selectedIdx = 0;

    function getFiltered() {
      const q = input.value.trim().toLowerCase();
      return q ? actions.filter((a) => a.label.toLowerCase().includes(q)) : actions;
    }

    function renderList() {
      const items = getFiltered();
      if (selectedIdx >= items.length) selectedIdx = 0;
      listEl.innerHTML = "";

      if (items.length === 0) {
        listEl.appendChild(createEl("div", "cmd-item", "No matching commands found."));
        return;
      }

      items.forEach((item, idx) => {
        const btn = createEl("button", `cmd-item${idx === selectedIdx ? " selected" : ""}`);
        btn.type = "button";
        btn.appendChild(createEl("span", "", item.label));
        btn.appendChild(createEl("span", "cmd-item-hint", item.hint));
        btn.addEventListener("click", () => {
          closeCmd();
          item.run();
        });
        listEl.appendChild(btn);
      });
    }

    function openCmd() {
      backdrop.classList.add("open");
      input.value = "";
      selectedIdx = 0;
      renderList();
      setTimeout(() => input.focus(), 20);
    }

    function closeCmd() {
      backdrop.classList.remove("open");
    }

    if (trigger) trigger.addEventListener("click", openCmd);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeCmd();
    });
    input.addEventListener("input", () => {
      selectedIdx = 0;
      renderList();
    });

    input.addEventListener("keydown", (e) => {
      const items = getFiltered();
      if (e.key === "ArrowDown" && items.length) {
        e.preventDefault();
        selectedIdx = (selectedIdx + 1) % items.length;
        renderList();
      } else if (e.key === "ArrowUp" && items.length) {
        e.preventDefault();
        selectedIdx = (selectedIdx - 1 + items.length) % items.length;
        renderList();
      } else if (e.key === "Enter" && items[selectedIdx]) {
        e.preventDefault();
        closeCmd();
        items[selectedIdx].run();
      }
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (backdrop.classList.contains("open")) closeCmd();
        else openCmd();
      } else if (e.key === "Escape" && backdrop.classList.contains("open")) {
        closeCmd();
      }
    });
  }

  /* --------------------------------------------------------------------------
     Initialize App
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    hydrateProfile();
    initMarquee();
    initHeroTilt();
    initCommandPalette();
    initSkills();
    initProjects();
    initExperience();
    initModal();
    initNavigation();
    bindSpotlight();
    initScrollReveal();
    initCopyEmail();
    initContactForm();
  });
})();
