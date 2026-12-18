const MEDIA = "https://gqriyxxwycyvnfseleuj.supabase.co/storage/v1/object/public/portfolio-media/projects/";
const PROJECTS = [
  {
    id: "nima-store", title: "NIMA COLLECTION", category: "E-commerce · Lifestyle & retail", filter: "commerce",
    summary: "A modern Nigerian online mini-store for discovering and ordering useful, playful, and giftable everyday products.",
    focus: "A full-stack storefront with product discovery, checkout, WhatsApp ordering, order history and a protected staff control room.",
    description: "The portfolio record describes a product catalogue with categories, search, product galleries, variants and stock tracking, alongside staff tools for orders, inventory, customer support and downloadable receipts.",
    tags: ["Next.js", "React", "TypeScript", "Neon PostgreSQL", "Vercel Blob", "Checkout", "Inventory", "WhatsApp ordering"],
    features: ["Product catalogue, categories and search", "Product galleries, variants and stock tracking", "Cart, checkout, order history and WhatsApp ordering", "Protected staff tools for products, orders, inventory and support", "Downloadable PDF and image receipts"],
    challenges: "Managing inventory, product variants, order processing and checkout while keeping the store responsive.",
    solutions: "A database-driven store with stock validation, transactional order processing, WhatsApp ordering and a protected admin dashboard.",
    lessons: "Connecting interface work with backend APIs and databases while handling stock consistency, validation and order management.",
    live: "https://nimastore.vercel.app", github: "https://github.com/Timzee00/Nima-Store", video: "https://nimastore.vercel.app/nima-hero-6.mp4",
    poster: "https://nimastore.vercel.app/hero-poster.svg",
    images: ["febe9294-ded0-4408-ac27-1aac8463a084.jpg", "10730475-1f20-4139-876a-cbbb811c9b1f.jpg", "c3381ee1-0b6f-42e1-8839-4c77435845fc.jpg", "8593ad02-ecd4-4190-adc3-5b5da3cd46e0.jpg", "294ba21e-bf18-4b70-9f98-0f1ca16f632b.jpg"]
  },
  {
    id: "the-pulpit", title: "The Pulpit", category: "AI · Scripture study", filter: "ai",
    summary: "A form-driven prompt builder that sends structured instructions to an LLM API, parses its JSON response and renders a sermon experience using HTML, CSS and JavaScript.",
    focus: "A sermon and Bible-study helper for people preparing a topic, finding relevant verses and shaping a message.",
    description: "The portfolio record describes a frontend-only flow: users enter a topic, an LLM API returns structured JSON, and the page renders a sermon interface without a custom backend or database.",
    tags: ["HTML", "CSS", "JavaScript", "LLM API", "Sermon preparation", "Bible study"],
    features: ["Suggests sermon topics and relevant Bible verses", "Lets users add a topic of their own", "Renders a sermon interface from structured AI output"],
    challenges: "The project record notes that the system prompt used many AI tokens, which could exhaust the available response budget before completion.",
    solutions: "The recorded aim is to help people prepare sermons and research topics for Bible study.",
    lessons: "",
    live: "https://the-pulpit.netlify.app/", github: "https://github.com/Timzee00/the-pulpit",
    images: ["1abbe901-01e6-4b1a-929f-8371c47954d7.jpg", "f2dbd443-fea0-4709-9aab-b4e0f8f965bc.jpg", "f51b1ab7-1248-49aa-8522-e4970de47edd.jpg"]
  },
  {
    id: "delixious-frontend", title: "Delixious", category: "Food ordering · Marketplace", filter: "commerce",
    summary: "A multi-restaurant ordering platform where restaurants submit menus for approval, customers place orders, and dispatch riders deliver with an OTP check.",
    focus: "The published project connects restaurant listings and menu approval with customer ordering and dispatch-rider delivery.",
    description: "The portfolio record describes restaurant-submitted menus and prices, owner approval, customer orders from approved restaurants and a dispatch area with a built-in delivery OTP.",
    tags: ["React", "Vite", "Tailwind CSS", "Restaurant ordering", "Dispatch", "Delivery OTP"],
    features: ["Restaurant menus and prices", "Restaurant approval flow", "Customer ordering from approved restaurants", "Dispatch rider delivery with OTP"],
    challenges: "",
    solutions: "",
    lessons: "",
    live: "https://delixious.netlify.app", github: "https://github.com/Timzee00/delixious-frontend",
    images: ["0301592d-e8b9-4caa-9479-aaf2d94b9282.jpg", "105aba95-2007-4483-a0ee-929fc60b1387.jpg", "e44a017f-acb4-4944-bedf-07bb6c915a63.jpg", "f182b7e0-11ea-4157-880b-c2d39e71d791.jpg"]
  },
  {
    id: "timzee-tech-blog", title: "Blipmood", category: "Community · Social platform", filter: "community", recordTitle: "Portfolio record: Timzee Tech Blog",
    summary: "A community platform bringing together a personalized feed, messaging, communities, short-form video, stories, creator tools and a marketplace.",
    focus: "A social product built around community conversations, creator content and a mix of feed, chat, video and marketplace experiences.",
    description: "The GitHub project README identifies the product as Blipmood; the published portfolio record still uses its historical project slug, timzee-tech-blog, and describes a blog combined with social video, discussions, novels and real-time chats.",
    tags: ["JavaScript", "HTML", "CSS", "Supabase", "Communities", "Messaging", "Short-form video", "Marketplace"],
    features: ["Personalized feed and profiles", "Messaging and communities", "Short-form video and stories", "Creator tools and marketplace", "Moderation and an authenticated AI assistant"],
    challenges: "The portfolio record notes UI/UX work and Supabase issues.",
    solutions: "The original project goal was to bring social video, discussion, novels and chat into one place.",
    lessons: "The portfolio record's lesson: with determination, a difficult project can be built.",
    live: "https://timzee-tech-blog.netlify.app/", github: "https://github.com/Timzee00/timzee-tech-blog",
    images: ["0e6f33a5-bca6-4ed6-ba6f-92cb3c3e33b9.jpg", "629cb033-24fe-445f-aca7-b8f0e5d0b10b.jpg", "8ddb33cc-ed15-4403-8529-083f0f51238f.jpg", "931ea055-f7aa-4989-85e9-f4feb4bf5874.jpg", "9992b70a-019e-4432-a3ae-cf99cef096e4.jpg", "b220bb6f-255d-46c2-ad8d-42b5477aa590.jpg", "bb8310f6-4f57-4a9a-a7f9-12402360e03f.jpg", "ca495073-afda-436b-aff4-f46e7f018ddf.jpg", "fb9645d3-06fd-4f69-8c8b-b4f682ac5900.jpg"]
  },
  {
    id: "clipora", title: "Clipora", category: "SaaS · Media tools", filter: "media",
    summary: "A media downloader with a Link-in-Bio website, bringing compatible media links and a shareable digital profile into one platform.",
    focus: "A two-part product: media downloads from supported links and personalized public pages for profiles, social accounts, websites and products.",
    description: "The portfolio record describes profile customization, social links, branding, page analytics, public sharing and account management alongside media downloading.",
    tags: ["JavaScript", "Node.js", "Express.js", "PostgreSQL", "Docker", "Python", "FFmpeg", "yt-dlp", "Render"],
    features: ["Media downloads from compatible links", "Customizable profile and cover images", "Social, website and product links", "Public profile sharing and visit analytics", "Account dashboard"],
    challenges: "Supporting multiple media platforms, combining the downloader with Link-in-Bio, processing different formats, securing URL requests and deploying the required tools in Docker.",
    solutions: "The portfolio record describes provider routing and fallback extraction tools, URL validation, Docker packaging, public profile routes and page-view analytics.",
    lessons: "Scalable applications need clear system boundaries; third-party integrations need ongoing testing and maintenance; URL security should be considered from the start; and Docker helps keep development and production environments consistent.",
    live: "https://media-downloader-docker.onrender.com", github: "https://github.com/Timzee00/Media-downloader",
    images: ["b7df7d0d-8423-40c8-91b4-2e6c72c6ba1e.jpg", "9132fe57-58a1-4dda-baa5-97cae97530b6.jpg", "3de983bf-b9bb-4346-89ec-5c8f5f25f5e8.jpg"]
  }
];
const PROJECT_BY_ID = Object.fromEntries(PROJECTS.map((project) => [project.id, project]));
const projectUrl = (project) => "project.html?project=" + encodeURIComponent(project.id);
const projectImageUrl = (image) => MEDIA + image;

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

  function createProjectPreview(project, className) {
    const frame = document.createElement("div");
    frame.className = "project-art project-photo " + (className || "");
    const image = document.createElement("img");
    image.src = projectImageUrl(project.images[0]);
    image.alt = project.title + " project preview";
    image.loading = "lazy";
    image.decoding = "async";
    frame.appendChild(image);
    return frame;
  }

  const featuredGrid = document.querySelector("[data-featured-grid]");
  if (featuredGrid) {
    [PROJECT_BY_ID["nima-store"], PROJECT_BY_ID["timzee-tech-blog"]].forEach((project, index) => {
      if (!project) return;
      const card = document.createElement("a");
      card.className = "feature-card" + (index === 0 ? " feature-card-large" : "");
      card.href = projectUrl(project);
      card.dataset.reveal = "";
      card.appendChild(createProjectPreview(project));
      const meta = document.createElement("div");
      meta.className = "feature-meta";
      const titleGroup = document.createElement("div");
      const category = document.createElement("p");
      category.className = "eyebrow";
      category.textContent = project.category;
      const title = document.createElement("h3");
      title.textContent = project.title;
      titleGroup.append(category, title);
      const arrow = document.createElement("span");
      arrow.className = "circle-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "↗";
      meta.append(titleGroup, arrow);
      const description = document.createElement("p");
      description.className = "feature-description";
      description.textContent = project.summary;
      card.append(meta, description);
      featuredGrid.appendChild(card);
    });
    if (reducedMotion || !("IntersectionObserver" in window)) {
      featuredGrid.querySelectorAll("[data-reveal]").forEach((element) => element.classList.add("is-visible"));
    } else {
      const featureObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });
      featuredGrid.querySelectorAll("[data-reveal]").forEach((element) => featureObserver.observe(element));
    }
  }

  const workGrid = document.querySelector("[data-work-grid]");
  if (workGrid) {
    PROJECTS.forEach((project) => {
      const card = document.createElement("a");
      card.className = "work-card";
      card.href = projectUrl(project);
      card.dataset.workCard = "";
      card.dataset.workCategory = project.filter;
      card.dataset.reveal = "";
      card.append(createProjectPreview(project));
      const meta = document.createElement("div");
      meta.className = "work-card-meta";
      const category = document.createElement("p");
      category.className = "eyebrow";
      category.textContent = project.category;
      const title = document.createElement("h3");
      title.textContent = project.title;
      const action = document.createElement("span");
      action.className = "text-link";
      action.textContent = "View project ↗";
      meta.append(category, title, action);
      card.appendChild(meta);
      workGrid.appendChild(card);
    });
    if (reducedMotion || !("IntersectionObserver" in window)) {
      workGrid.querySelectorAll("[data-reveal]").forEach((element) => element.classList.add("is-visible"));
    } else {
      const cardObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });
      workGrid.querySelectorAll("[data-reveal]").forEach((element) => cardObserver.observe(element));
    }
  }

  const carouselRing = document.querySelector("[data-carousel-ring]");
  if (carouselRing) {
    PROJECTS.forEach((project) => {
      const slide = document.createElement("article");
      slide.className = "carousel-slide";
      slide.appendChild(createProjectPreview(project));
      const copy = document.createElement("div");
      copy.className = "carousel-copy";
      const category = document.createElement("p");
      category.className = "eyebrow";
      category.textContent = project.category;
      const title = document.createElement("h3");
      title.textContent = project.title;
      const summary = document.createElement("p");
      summary.textContent = project.summary;
      const link = document.createElement("a");
      link.className = "text-link";
      link.href = projectUrl(project);
      link.textContent = "View project ↗";
      copy.append(category, title, summary, link);
      slide.appendChild(copy);
      carouselRing.appendChild(slide);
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
    const requested = new URLSearchParams(window.location.search).get("project") || "nima-store";
    const project = PROJECT_BY_ID[requested];
    if (!project) {
      const heading = projectView.querySelector("[data-project-title]");
      if (heading) heading.textContent = "Project not found";
      const summary = projectView.querySelector("[data-project-summary]");
      if (summary) summary.textContent = "This project is not in the current portfolio collection.";
      const links = projectView.querySelector("[data-project-links]");
      if (links) {
        const back = document.createElement("a");
        back.className = "button button-primary";
        back.href = "work.html";
        back.textContent = "View selected work ↗";
        links.appendChild(back);
      }
      projectView.querySelectorAll(".project-detail-grid, .project-story, .project-next").forEach((section) => { section.hidden = true; });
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
      const notes = projectView.querySelector("[data-project-notes]");
      if (notes) {
        [["Challenge", project.challenges], ["Approach", project.solutions], ["Lesson", project.lessons]].forEach(([label, value]) => {
          if (!value) return;
          const article = document.createElement("article");
          const title = document.createElement("h3");
          title.textContent = label;
          const copy = document.createElement("p");
          copy.textContent = value;
          article.append(title, copy);
          notes.appendChild(article);
        });
        if (!notes.children.length) projectView.querySelector("[data-project-notes-section]").hidden = true;
      }

      const links = projectView.querySelector("[data-project-links]");
      if (links) {
        [["Open live project ↗", project.live], ["View source on GitHub ↗", project.github]].forEach(([label, href]) => {
          if (!href) return;
          const link = document.createElement("a");
          link.className = "button button-secondary";
          link.href = href;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = label;
          links.appendChild(link);
        });
      }

      const media = projectView.querySelector("[data-project-media]");
      if (media) {
        if (project.video) {
          const film = document.createElement("figure");
          film.className = "project-film";
          const video = document.createElement("video");
          video.controls = true;
          video.playsInline = true;
          video.preload = "metadata";
          video.poster = project.poster;
          video.setAttribute("aria-label", project.title + " product film");
          const source = document.createElement("source");
          source.src = project.video;
          source.type = "video/mp4";
          video.appendChild(source);
          const caption = document.createElement("figcaption");
          caption.textContent = "Product film";
          film.append(video, caption);
          media.appendChild(film);
        }
        if (project.images && project.images.length) {
          const gallery = document.createElement("div");
          gallery.className = "project-gallery";
          gallery.setAttribute("role", "list");
          gallery.setAttribute("aria-label", project.title + " project images");
          project.images.forEach((imageName, index) => {
            const figure = document.createElement("figure");
            figure.setAttribute("role", "listitem");
            const image = document.createElement("img");
            image.src = projectImageUrl(imageName);
            image.alt = project.title + " portfolio image " + (index + 1);
            image.loading = index === 0 ? "eager" : "lazy";
            image.decoding = "async";
            const caption = document.createElement("figcaption");
            caption.textContent = "Project image " + (index + 1);
            figure.append(image, caption);
            gallery.appendChild(figure);
          });
          media.appendChild(gallery);
        }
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
      const features = projectView.querySelector("[data-project-features]");
      if (features) {
        (project.features || []).forEach((feature) => {
          const item = document.createElement("li");
          item.textContent = feature;
          features.appendChild(item);
        });
        if (!features.children.length) projectView.querySelector("[data-project-features-section]").hidden = true;
      }
      const contact = projectView.querySelector("[data-project-contact]");
      if (contact) contact.href = "contact.html?project=" + encodeURIComponent(project.id);
      document.title = project.title + " — Selected Work — Zee_dev";
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) metaDescription.content = project.summary;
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
