const PROJECTS = {
  "nima-collection": {
    title: "NIMA COLLECTION",
    category: "Commerce · Web experience",
    summary: "A modern Nigerian e-commerce storefront with connected tools for the work behind every order.",
    focus: "NIMA COLLECTION brings the storefront, inventory, checkout, WhatsApp ordering and staff management into one connected experience.",
    description: "The project pairs a customer-facing shop with practical operations tools, so browsing, ordering and day-to-day work sit closer together.",
    tags: ["E-commerce", "Inventory", "Checkout", "WhatsApp ordering"],
    art: "nima",
    visual: '<div class="art-browser"><span></span><span></span><span></span><div class="art-image"></div><div class="art-lines"></div></div><div class="art-stamp">N / C</div>'
  },
  "the-verge": {
    title: "THE VERGE",
    category: "Business tools · Product",
    summary: "A business operating system designed to bring the moving parts of a small business into focus.",
    focus: "THE VERGE brings inventory, customers, orders, finance, analytics and AI assistance into a single workspace for SMEs.",
    description: "The product concept centers on a clear view of operations and the everyday decisions that keep a business moving.",
    tags: ["Operations", "Inventory", "Finance", "Analytics", "AI assistance"],
    art: "verge",
    visual: '<div class="verge-orb"></div><div class="verge-window"><span>THE VERGE / OVERVIEW</span><b>Operations<br>in focus.</b><i></i><i></i><i></i></div>'
  },
  "swisskit": {
    title: "SwissKit",
    category: "Digital platform · Product",
    summary: "A digital platform centered on useful tools, accounts, rewards and administration.",
    focus: "SwissKit brings practical tools, account experiences, rewards and admin management together in one platform.",
    description: "The project is shaped around a simple premise: make useful digital services easier to find and use.",
    tags: ["Digital tools", "Accounts", "Rewards", "Administration"],
    art: "swisskit",
    visual: '<div class="swiss-tile swiss-tile-one">S</div><div class="swiss-tile swiss-tile-two">+</div><div class="swiss-label">TOOLS FOR<br>EVERYDAY</div><div class="swiss-ring"></div>'
  },
  "timzee-md": {
    title: "Timzee MD",
    category: "Automation · Messaging",
    summary: "A WhatsApp automation concept for everyday business workflows and smarter replies.",
    focus: "Timzee MD explores business workflows, smart replies and messaging tools through WhatsApp automation.",
    description: "The concept focuses on helping routine conversations move forward with less manual effort.",
    tags: ["WhatsApp", "Automation", "Smart replies", "Workflows"],
    art: "timzeemd",
    visual: '<div class="chat-bubble chat-bubble-one">Hello, how can I help?</div><div class="chat-bubble chat-bubble-two">Let’s get that sorted.</div><div class="chat-badge">T</div>'
  }
};

(() => {
  const root = document.documentElement;
  const header = document.querySelector(".site-header");
  const themeButton = document.querySelector("[data-theme-toggle]");
  const menuButton = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-primary-nav]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  function setTheme(theme) {
    root.dataset.theme = theme;
    try { localStorage.setItem("zee-theme", theme); } catch (error) {}
    if (themeButton) {
      const next = theme === "dark" ? "light" : "dark";
      themeButton.setAttribute("aria-label", "Switch to " + next + " theme");
      themeButton.title = "Switch to " + next + " theme";
    }
  }

  if (themeButton) {
    const stored = root.dataset.theme;
    const initial = stored === "light" ? "light" : "dark";
    setTheme(initial);
    themeButton.addEventListener("click", () => {
      setTheme(root.dataset.theme === "dark" ? "light" : "dark");
    });
  }

  function closeMenu() {
    if (!menuButton || !nav) return;
    menuButton.setAttribute("aria-expanded", "false");
    const label = menuButton.querySelector(".sr-only");
    if (label) label.textContent = "Open navigation";
    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  }

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(open));
      const label = menuButton.querySelector(".sr-only");
      if (label) label.textContent = open ? "Close navigation" : "Open navigation";
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
    });
    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 720) closeMenu();
    });
  }

  if (header) {
    const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((element) => element.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });
    revealItems.forEach((element) => revealObserver.observe(element));
  }

  const heroScene = document.querySelector("[data-hero-scene]");
  if (heroScene && !reducedMotion && window.matchMedia("(pointer: fine)").matches) {
    heroScene.addEventListener("pointermove", (event) => {
      const rect = heroScene.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      heroScene.style.setProperty("--tilt-x", (y * -3).toFixed(2) + "deg");
      heroScene.style.setProperty("--tilt-y", (x * 4).toFixed(2) + "deg");
    });
    heroScene.addEventListener("pointerleave", () => {
      heroScene.style.setProperty("--tilt-x", "0deg");
      heroScene.style.setProperty("--tilt-y", "0deg");
    });
  }

  const carousel = document.querySelector("[data-carousel-stage]");
  if (carousel) {
    const ring = carousel.querySelector("[data-carousel-ring]");
    const slides = Array.from(carousel.querySelectorAll(".carousel-slide"));
    const status = document.querySelector("[data-carousel-status]");
    const prev = document.querySelector("[data-carousel-prev]");
    const next = document.querySelector("[data-carousel-next]");
    let activeIndex = 0;
    let angle = 0;
    let dragStart = null;
    const step = 360 / Math.max(slides.length, 1);

    function positionSlides() {
      const depth = Math.max(125, Math.min(290, carousel.clientWidth * 0.34));
      slides.forEach((slide, index) => {
        slide.style.transform = "translateX(-50%) rotateY(" + (index * step) + "deg) translateZ(" + depth + "px)";
      });
      ring.style.transform = "translateZ(-" + depth + "px) rotateY(" + angle + "deg)";
    }

    function showSlide(index, announce) {
      activeIndex = (index + slides.length) % slides.length;
      angle = -activeIndex * step;
      slides.forEach((slide, slideIndex) => {
        const active = slideIndex === activeIndex;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", active ? "false" : "true");
        slide.inert = !active;
      });
      ring.style.transform = ring.style.transform.replace(/rotateY\([^)]*\)/, "rotateY(" + angle + "deg)");
      if (status && announce !== false) {
        const title = slides[activeIndex].querySelector("h3");
        status.textContent = (activeIndex + 1) + " / " + slides.length + " · " + (title ? title.textContent : "Project");
      }
      positionSlides();
    }

    positionSlides();
    showSlide(0, false);
    if (prev) prev.addEventListener("click", () => showSlide(activeIndex - 1));
    if (next) next.addEventListener("click", () => showSlide(activeIndex + 1));
    carousel.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") { event.preventDefault(); showSlide(activeIndex - 1); }
      if (event.key === "ArrowRight") { event.preventDefault(); showSlide(activeIndex + 1); }
    });
    carousel.addEventListener("pointerdown", (event) => {
      if (event.target.closest("a, button")) return;
      dragStart = { x: event.clientX, angle: angle, pointerId: event.pointerId };
      carousel.classList.add("is-dragging");
      carousel.setPointerCapture(event.pointerId);
    });
    carousel.addEventListener("pointermove", (event) => {
      if (!dragStart) return;
      const delta = event.clientX - dragStart.x;
      angle = dragStart.angle + delta * 0.34;
      ring.style.transform = ring.style.transform.replace(/rotateY\([^)]*\)/, "rotateY(" + angle + "deg)");
    });
    function finishDrag(event) {
      if (!dragStart || (event && event.pointerId !== dragStart.pointerId)) return;
      const delta = (event ? event.clientX : dragStart.x) - dragStart.x;
      const endingAngle = event && event.type === "pointerup" ? dragStart.angle + delta * 0.34 : angle;
      const target = Math.round(-endingAngle / step);
      dragStart = null;
      carousel.classList.remove("is-dragging");
      showSlide(target);
    }
    carousel.addEventListener("pointerup", finishDrag);
    carousel.addEventListener("pointercancel", finishDrag);
    carousel.addEventListener("lostpointercapture", finishDrag);
    if ("ResizeObserver" in window) new ResizeObserver(positionSlides).observe(carousel);
    else window.addEventListener("resize", positionSlides);
  }

  const filterButtons = Array.from(document.querySelectorAll("[data-filter-button]"));
  const workCards = Array.from(document.querySelectorAll("[data-work-card]"));
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filterButton;
      filterButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      workCards.forEach((card) => {
        const visible = selected === "all" || card.dataset.workCategory === selected;
        card.hidden = !visible;
      });
    });
  });

  const projectView = document.querySelector("[data-project-view]");
  if (projectView) {
    const requested = new URLSearchParams(window.location.search).get("project") || "nima-collection";
    const project = PROJECTS[requested];
    if (!project) {
      projectView.innerHTML = '<a class="back-link" href="work.html">← All work</a><section class="page-intro"><p class="eyebrow">Project not found</p><h1>Back to<br><em>the work.</em></h1><p>This project is not in the current portfolio collection.</p><a class="button button-primary" href="work.html">View selected work ↗</a></section>';
    } else {
      const setText = (selector, value) => {
        const element = projectView.querySelector(selector);
        if (element) element.textContent = value;
      };
      setText("[data-project-title]", project.title);
      setText("[data-project-category]", project.category);
      setText("[data-project-summary]", project.summary);
      setText("[data-project-focus]", project.focus);
      setText("[data-project-description]", project.description);
      const art = projectView.querySelector("[data-project-art]");
      if (art) {
        art.classList.remove("art-nima", "art-verge", "art-swisskit", "art-timzeemd");
        art.classList.add("art-" + project.art);
        art.setAttribute("aria-label", project.title + " visual study");
        art.dataset.art = project.art;
        art.innerHTML = project.visual;
      }
      const tags = projectView.querySelector("[data-project-tags]");
      if (tags) {
        tags.replaceChildren();
        project.tags.forEach((tag) => {
          const item = document.createElement("li");
          item.textContent = tag;
          tags.appendChild(item);
        });
      }
      const contact = projectView.querySelector("[data-project-contact]");
      if (contact) contact.href = "contact.html";
      document.title = project.title + " — Selected Work — Zee_dev";
    }
  }

  const form = document.querySelector("[data-contact-form]");
  if (form) {
    const status = form.querySelector("[data-form-status]");
    const submit = form.querySelector('button[type="submit"]');
    const submitLabel = form.querySelector("[data-submit-label]");
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      if (status) {
        status.textContent = "Sending your request…";
        status.classList.remove("is-error");
      }
      if (submit) submit.disabled = true;
      if (submitLabel) submitLabel.textContent = "Sending…";
      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });
        if (!response.ok) throw new Error("Request could not be sent");
        if (status) status.textContent = "Thanks — your request has been sent. I’ll reply by email.";
        form.reset();
      } catch (error) {
        if (status) {
          status.textContent = "Your request could not be sent right now. Email timzeegraphics@gmail.com and I’ll get back to you.";
          status.classList.add("is-error");
        }
      } finally {
        if (submit) submit.disabled = false;
        if (submitLabel) submitLabel.textContent = "Send enquiry";
      }
    });
  }
})();
