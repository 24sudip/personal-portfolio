/* Personal portfolio — small, physical interactions. No dependencies. */
(() => {
  "use strict";

  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Finish toggle (light <-> black) --------------------------- */
  const toggles = Array.from(document.querySelectorAll("[data-finish-toggle]"));

  const applyFinish = (finish) => {
    const isBlack = finish === "black";
    if (isBlack) {
      root.setAttribute("data-finish", "black");
    } else {
      root.removeAttribute("data-finish");
    }
    toggles.forEach((t) => t.setAttribute("aria-pressed", String(isBlack)));
  };

  toggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const next = root.getAttribute("data-finish") === "black" ? "light" : "black";
      applyFinish(next);
      try { localStorage.setItem("finish", next); } catch (e) {}
    });
  });

  // Sync the control with whatever the inline head script already applied.
  applyFinish(root.getAttribute("data-finish") === "black" ? "black" : "light");

  /* ---------- Scroll-aware masthead ------------------------------------- */
  const header = document.querySelector("[data-header]");
  if (header) {
    const onScroll = () => header.classList.toggle("nav-scroll", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Active section highlighting ------------------------------- */
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href");
      return id && id.length > 1 ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = "#" + entry.target.id;
          navLinks.forEach((link) =>
            link.classList.toggle("is-active", link.getAttribute("href") === id)
          );
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
  }

  /* ---------- Newsletter (client-side only) ----------------------------- */
  const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

  document.querySelectorAll("[data-newsletter]").forEach((box) => {
    const form = box.querySelector("form");
    const input = box.querySelector('input[type="email"]');
    const note = box.querySelector("[data-note]");
    const done = box.querySelector(".newsletter-inline-done");
    if (!form || !input) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const value = input.value.trim();

      if (!EMAIL.test(value)) {
        box.classList.add("is-error");
        input.setAttribute("aria-invalid", "true");
        if (note) note.textContent = "Please enter a valid email address.";
        input.focus();
        return;
      }

      box.classList.remove("is-error");
      input.removeAttribute("aria-invalid");
      if (note) note.textContent = "";

      // Pin the container height so the success cross-fade doesn't jump.
      box.style.minHeight = form.offsetHeight + "px";
      box.classList.add("is-pending");

      const delay = reduceMotion ? 0 : 900;
      window.setTimeout(() => {
        box.classList.remove("is-pending");
        box.classList.add("is-success");
        if (done) done.removeAttribute("aria-hidden");
      }, delay);
    });

    input.addEventListener("input", () => {
      if (box.classList.contains("is-error")) {
        box.classList.remove("is-error");
        input.removeAttribute("aria-invalid");
        if (note) note.textContent = "";
      }
    });
  });

  /* ---------- Portrait poke -------------------------------------------- */
  document.querySelectorAll("[data-plush]").forEach((plush) => {
    const poke = () => {
      plush.classList.remove("is-poked");
      void plush.offsetWidth; // restart the animation
      plush.classList.add("is-poked");
    };
    plush.addEventListener("click", poke);
    plush.addEventListener("mouseenter", poke);
  });

  /* ---------- Footer year ---------------------------------------------- */
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
