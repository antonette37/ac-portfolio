(() => {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Theme toggle */
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");

  const getTheme = () =>
    root.getAttribute("data-theme") === "light" ? "light" : "dark";

  const syncThemeToggle = (theme) => {
    if (!themeToggle) return;
    const isLight = theme === "light";
    themeToggle.setAttribute("aria-checked", String(isLight));
    themeToggle.setAttribute(
      "aria-label",
      isLight ? "Use dark mode" : "Use light mode"
    );
    themeToggle.setAttribute(
      "title",
      isLight ? "Switch to dark mode" : "Switch to light mode"
    );
  };

  const setTheme = (theme) => {
    const next = theme === "light" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (_) {
      /* ignore */
    }
    syncThemeToggle(next);
  };

  syncThemeToggle(getTheme());
  themeToggle?.addEventListener("click", () => {
    setTheme(getTheme() === "dark" ? "light" : "dark");
  });

  /* Loader */
  const loader = document.getElementById("loader");
  const pctEl = document.getElementById("loader-pct");
  const fillEl = document.getElementById("loader-fill");

  const finishLoader = () => {
    loader?.classList.add("is-done");
    document.body.classList.add("is-ready");
  };

  if (reduceMotion) {
    if (pctEl) pctEl.textContent = "100%";
    if (fillEl) fillEl.style.width = "100%";
    finishLoader();
  } else {
    let progress = 0;
    const tick = () => {
      progress += Math.random() * 12 + 6;
      if (progress >= 100) progress = 100;
      const rounded = Math.floor(progress);
      if (pctEl) pctEl.textContent = `${rounded}%`;
      if (fillEl) fillEl.style.width = `${rounded}%`;
      if (progress < 100) {
        requestAnimationFrame(() => setTimeout(tick, 40));
      } else {
        setTimeout(finishLoader, 220);
      }
    };
    tick();
  }

  /* Custom cursor */
  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  if (finePointer && dot && ring && !reduceMotion) {
    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;

    window.addEventListener(
      "mousemove",
      (e) => {
        x = e.clientX;
        y = e.clientY;
        dot.style.transform = `translate(${x - 4}px, ${y - 4}px)`;
      },
      { passive: true }
    );

    const animateRing = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      requestAnimationFrame(animateRing);
    };
    animateRing();

    const hoverables = document.querySelectorAll(
      "a, button, .chip, .project-card, .tech-card, .case-close"
    );
    hoverables.forEach((el) => {
      el.addEventListener("mouseenter", () => ring.classList.add("is-hover"));
      el.addEventListener("mouseleave", () => ring.classList.remove("is-hover"));
    });
  }

  /* Header scroll state */
  const header = document.getElementById("site-header");
  const hero = document.getElementById("home");
  const updateHeader = () => {
    if (!header || !hero) return;
    const threshold = Math.max(hero.offsetHeight * 0.65, 280);
    header.classList.toggle("is-scrolled", window.scrollY > threshold);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* Mobile menu */
  const menuBtn = document.querySelector(".menu-btn");
  const drawer = document.getElementById("mobile-drawer");

  const closeDrawer = () => {
    if (!menuBtn || !drawer) return;
    menuBtn.setAttribute("aria-expanded", "false");
    drawer.hidden = true;
    document.body.style.overflow = "";
  };

  menuBtn?.addEventListener("click", () => {
    const open = menuBtn.getAttribute("aria-expanded") === "true";
    if (open) closeDrawer();
    else {
      menuBtn.setAttribute("aria-expanded", "true");
      drawer.hidden = false;
      document.body.style.overflow = "hidden";
    }
  });

  drawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  /* Project filter */
  document.querySelectorAll("[data-project-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-project-filter]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const filter = btn.getAttribute("data-project-filter");
      document.querySelectorAll(".project-card").forEach((card) => {
        const type = card.getAttribute("data-type");
        card.classList.toggle("is-hidden", filter !== "all" && type !== filter);
      });
    });
  });

  /* Project case study panel (Vinod-style) */
  const projects = {
    voucher: {
      slug: "cash-voucher-liquidation",
      title: "Internal Cash Voucher & Liquidation System",
      shortTitle: "Cash Voucher",
      icon: "CV",
      artClass: "art-voucher",
      category: "Client Project · 2026",
      description: [
        "Designed and built an end-to-end internal web app that digitizes cash request → approval → release → liquidation workflows for a multi-entity organization, replacing spreadsheet/paper-heavy processes.",
        "Implemented role-based access control (employee, manager, accounting, admin) with scoped visibility so users only see vouchers and modules allowed for their role.",
        "Built receipt capture/upload flows, automated overdue status handling with in-app notifications, and company/workspace switching for multi-entity operations.",
        "Delivered a responsive admin and employee UI (filters, dashboards, themed workspaces) using PHP + MySQL backend APIs and vanilla JavaScript.",
      ],
      stack: ["PHP 8", "MySQL", "JavaScript", "HTML/CSS", "Tailwind CSS", "REST APIs"],
    },
    alumni: {
      slug: "olfu-alumni-portal",
      title: "Alumni Tracking & Monitoring System",
      shortTitle: "Alumni Portal",
      icon: "AT",
      artClass: "art-alumni",
      videoSrc: "assets/alumni-tracking.mp4",
      category: "OLFU · Capstone · 2025–2026",
      description: [
        "Developed a full-stack alumni engagement and career networking platform with alumni registration, verification workflows, and secure profile management, serving OLFU alumni, students, and Career Center staff.",
        "Designed and built an automated ID scanning and data extraction module that eliminated manual data entry for 100% of registrations, transforming a repetitive operational bottleneck into a seamless, deterministic workflow.",
        "Built a digital alumni ID generation system providing verified users with downloadable electronic credentials, and a Career Center enabling job postings, applications, and professional connections within the university community.",
        "Created an Alumni Directory with search and filtering to support networking and alumni engagement across the OLFU community; deployed and maintained on Hostinger.",
      ],
      stack: [
        "PHP",
        "MySQL",
        "HTML/CSS",
        "Tailwind CSS",
        "JavaScript",
        "REST APIs",
        "Hostinger",
        "XAMPP",
        "GitHub",
      ],
      githubUrl: "https://github.com/antonette37/olfu-alumni-portal",
    },
    delivery: {
      slug: "sales-delivery-gps",
      title: "Online Sales and Delivery Management System using GPS with SMS Notification",
      shortTitle: "Sales & Delivery",
      icon: "SD",
      artClass: "art-delivery",
      category: "OLFU · SIAA · 2024–2025",
      description: [
        "Built a full-stack ordering and delivery system for a coffee shop: menu, cart, checkout (COD/GCash), customer accounts, order history, and an admin dashboard for products and order status.",
        "Added GPS delivery tracking with Leaflet.js and OpenStreetMap so customers can follow shop-to-destination progress as order status updates.",
        "Built SMS order alerts (confirmed → preparing → out for delivery → delivered) with Semaphore and Twilio support for live messaging.",
        "Secured the stack with bcrypt auth, CSRF protection, and prepared statements; set up for local XAMPP deployment.",
      ],
      stack: [
        "PHP",
        "MySQL",
        "HTML/CSS",
        "JavaScript",
        "REST APIs",
        "Leaflet.js",
        "OpenStreetMap",
        "Semaphore",
        "Twilio",
        "Hostinger",
        "XAMPP",
      ],
    },
  };

  const overlay = document.getElementById("case-overlay");
  const panel = document.getElementById("case-panel");
  const caseClose = document.getElementById("case-close");
  let activeCard = null;
  let closeTimer = null;

  const openProject = (id, card) => {
    const data = projects[id];
    if (!data || !panel || !overlay) return;

    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }

    activeCard = card || null;
    activeCard?.classList.add("is-launching");

    document.getElementById("case-icon").textContent = data.icon || "AC";
    document.getElementById("case-slug").textContent = data.slug;
    document.getElementById("case-title").textContent = data.title;
    document.getElementById("case-category").textContent = data.category;
    document.getElementById("case-desc").innerHTML = data.description
      .map((p) => `<p>${p}</p>`)
      .join("");
    document.getElementById("case-stack").innerHTML = data.stack
      .map((item) => `<span>✦ ${item}</span>`)
      .join("");

    const preview = document.getElementById("case-preview");
    const previewLabel = document.getElementById("case-preview-label");
    preview.className = `case-preview-art ${data.artClass}`;
    previewLabel.textContent = data.shortTitle || data.title;

    let previewVideo = preview.querySelector(".case-preview-video");
    if (data.videoSrc) {
      if (!previewVideo) {
        previewVideo = document.createElement("video");
        previewVideo.className = "case-preview-video";
        previewVideo.muted = true;
        previewVideo.loop = true;
        previewVideo.playsInline = true;
        previewVideo.setAttribute("aria-hidden", "true");
        preview.prepend(previewVideo);
      }
      if (previewVideo.getAttribute("src") !== data.videoSrc) {
        previewVideo.src = data.videoSrc;
      }
      previewLabel.hidden = true;
      previewVideo.play().catch(() => {});
    } else {
      if (previewVideo) {
        previewVideo.pause();
        previewVideo.remove();
      }
      previewLabel.hidden = false;
    }

    const actions = document.getElementById("case-actions");
    const links = [];
    if (data.liveUrl) {
      links.push(
        `<a class="case-btn case-btn-primary" href="${data.liveUrl}" target="_blank" rel="noopener noreferrer"><span>View Live Deployment</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>`
      );
    }
    if (data.githubUrl) {
      links.push(
        `<a class="case-btn case-btn-ghost" href="${data.githubUrl}" target="_blank" rel="noopener noreferrer">View on GitHub</a>`
      );
    }
    if (!links.length) {
      links.push(`<span class="case-btn case-btn-ghost">Client project</span>`);
    }
    actions.innerHTML = links.join("");

    overlay.hidden = false;
    panel.hidden = false;
    panel.scrollTop = 0;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        overlay.classList.add("is-open");
        panel.classList.add("is-open");
        document.body.classList.add("is-case-open");
        caseClose?.focus();
      });
    });
  };

  const closeProject = () => {
    if (!panel || !overlay || panel.hidden) return;

    overlay.classList.remove("is-open");
    panel.classList.remove("is-open");
    document.body.classList.remove("is-case-open");
    activeCard?.classList.remove("is-launching");
    activeCard = null;

    const previewVideo = document.querySelector(".case-preview-video");
    previewVideo?.pause();

    const hide = () => {
      panel.hidden = true;
      overlay.hidden = true;
      closeTimer = null;
    };

    if (reduceMotion) hide();
    else closeTimer = window.setTimeout(hide, 550);
  };

  const fitScreenVideo = (video) => {
    // Keep card laptop screens on a shared aspect ratio so all bases align.
    // Video fills via object-fit: cover — do not mutate screen dimensions.
    if (!video) return;
  };

  document.querySelectorAll(".screen-video").forEach(fitScreenVideo);

  document.querySelectorAll(".project-card[data-project]").forEach((card) => {
    const open = () => openProject(card.getAttribute("data-project"), card);
    const video = card.querySelector(".screen-video");
    fitScreenVideo(video);

    const playVideo = () => {
      if (!video) return;
      video.play().catch(() => {});
    };
    const pauseVideo = () => {
      if (!video) return;
      video.pause();
    };

    card.addEventListener("mouseenter", playVideo);
    card.addEventListener("focusin", playVideo);
    card.addEventListener("mouseleave", pauseVideo);
    card.addEventListener("focusout", (e) => {
      if (!card.contains(e.relatedTarget)) pauseVideo();
    });

    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-stop]")) return;
      open();
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  caseClose?.addEventListener("click", closeProject);
  overlay?.addEventListener("click", closeProject);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && panel && !panel.hidden) closeProject();
  });
})();
