// Mobile menu, sticky header state, scroll reveal and the footer year.
(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var nav = document.getElementById("navMenu");
  var toggle = document.getElementById("navToggle");
  var year = document.getElementById("year");

  if (year) year.textContent = new Date().getFullYear();

  // Header shadow after a small scroll.
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu.
  function closeMenu() {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  if (nav && toggle) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 720) closeMenu();
    });
  }

  // Reveal sections as they enter the viewport.
  var targets = document.querySelectorAll(
    ".section-head, .two-col > *, .skill-card, .project-card, .timeline-item, .contact-inner > *"
  );
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    targets.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    targets.forEach(function (el, i) {
      el.classList.add("reveal");
      el.style.transitionDelay = Math.min(i % 4, 3) * 70 + "ms";
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    targets.forEach(function (el) { observer.observe(el); });
  }

  // Design viewer: a button on each project card shows the screens of that project.
  var designs = {
    hostel: {
      title: "Hostel Management System",
      screens: [
        { src: "designs/hm1.png", alt: "Hostel Management System login screen" },
        { src: "designs/hm2.png", alt: "Hostel Management System sign up screen" },
        { src: "designs/hm3.png", alt: "Hostel Management System login screen" },
        { src: "designs/hm4.png", alt: "Hostel Management System sign up screen" },
        { src: "designs/hm5.png", alt: "Hostel Management System login screen" },
        { src: "designs/hm6.png", alt: "Hostel Management System sign up screen" },
        { src: "designs/hm7.png", alt: "Hostel Management System sign up screen" }
      ]
    },
    builder: {
      title: "UI Visual Builder",
      screens: [
        { src: "designs/ui1.png", alt: "UI Visual Builder welcome screen" },
        { src: "designs/ui2.png", alt: "UI Visual Builder welcome screen" },
        { src: "designs/ui3.png", alt: "UI Visual Builder welcome screen" },
        { src: "designs/ui4.png", alt: "UI Visual Builder welcome screen" },
        { src: "designs/ui5.png", alt: "UI Visual Builder welcome screen" }
      ]
    },
    clash: {
      title: "Clash of Mercy",
      screens: [
        { src: "designs/com1.jpg", alt: "Clash of Mercy landing screen" },
        { src: "designs/com2.jpg", alt: "Clash of Mercy feature screen" },
        { src: "designs/com3.jpg", alt: "Clash of Mercy landing screen" },
        { src: "designs/com4.jpg", alt: "Clash of Mercy feature screen" },
        { src: "designs/com5.jpg", alt: "Clash of Mercy landing screen" },
        { src: "designs/com6.jpg", alt: "Clash of Mercy feature screen" },
        { src: "designs/com7.jpg", alt: "Clash of Mercy landing screen" },
        { src: "designs/com8.jpg", alt: "Clash of Mercy feature screen" }
      ]
    },
    meet: {
      title: "NextToMeet",
      screens: [
        { src: "designs/meet1.jpg", alt: "NextToMeet log in screen" },
        { src: "designs/meet2.jpg", alt: "NextToMeet sign up screen" },
        { src: "designs/meet3.jpg", alt: "NextToMeet log in screen" },
        { src: "designs/meet4.jpg", alt: "NextToMeet sign up screen" },
        { src: "designs/meet5.jpg", alt: "NextToMeet log in screen" },
        { src: "designs/meet6.jpg", alt: "NextToMeet sign up screen" },
        { src: "designs/meet7.jpg", alt: "NextToMeet log in screen" }
      ]
    }
  };

  var modal = document.getElementById("designModal");
  var strip = document.getElementById("designStrip");
  var modalTitle = document.getElementById("designTitle");
  var closeBtn = modal ? modal.querySelector(".design-close") : null;
  var lastFocus = null;

  function openDesign(key, trigger) {
    var design = designs[key];
    if (!design || !modal) return;

    lastFocus = trigger || null;
    modalTitle.textContent = design.title;
    strip.textContent = "";

    design.screens.forEach(function (screen) {
      var img = document.createElement("img");
      img.src = screen.src;
      img.alt = screen.alt;
      img.loading = "lazy";
      // Wide screens need a wide box, so the whole design shows.
      var markOrientation = function () {
        if (img.naturalWidth && img.naturalHeight) {
          img.classList.toggle("is-landscape", img.naturalWidth > img.naturalHeight);
        }
      };
      img.addEventListener("load", markOrientation);
      if (img.complete) markOrientation();

      // Tap a screen to open the full size file, so small phones can zoom in.
      img.title = "Open full size";
      img.addEventListener("click", function () {
        window.open(screen.src, "_blank", "noopener");
      });
      strip.appendChild(img);
    });

    strip.scrollLeft = 0;
    modal.hidden = false;
    document.body.classList.add("is-locked");
    if (closeBtn) closeBtn.focus();
  }

  function closeDesign() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("is-locked");
    if (lastFocus) lastFocus.focus();
  }

  document.querySelectorAll("[data-design]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openDesign(btn.getAttribute("data-design"), btn);
    });
  });

  if (modal) {
    modal.querySelectorAll("[data-design-close]").forEach(function (el) {
      el.addEventListener("click", closeDesign);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeDesign();
    });
  }
})();
