/**
 * Int-Ar — Main application script
 * Uses namespace pattern with selective event delegation
 */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  /* ---- Cache commonly queried elements ---- */
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-menu");

  /* ---- Sticky header ---- */
  if (header) {
    const observer = new IntersectionObserver(
      ([e]) => header.classList.toggle("scrolled", e.intersectionRatio < 1),
      { threshold: [1] }
    );
    observer.observe(document.body);
  }

  /* ---- Mobile menu ---- */
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      toggle.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    menu.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        menu.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---- Scroll reveal with stagger ---- */
  const reveals = [...document.querySelectorAll(".reveal")];
  if ("IntersectionObserver" in window && reveals.length) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const parent = entry.target.parentElement;
        const siblings = parent ? [...parent.querySelectorAll(":scope > .reveal")] : [];
        const index = siblings.indexOf(entry.target);
        entry.target.style.setProperty("--reveal-delay", `${index * 80}ms`);
        entry.target.classList.add("in");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach((el) => revealObserver.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  /* ---- Hero entrance ---- */
  const heroes = document.querySelectorAll(".hero");
  if (heroes.length) {
    requestAnimationFrame(() => {
      heroes.forEach((h) => h.classList.add("hero-animate"));
    });
  }

  /* ---- Category filter (Ressources page) ---- */
  const tabs = document.querySelectorAll(".cat-tabs .pill");
  const posts = document.querySelectorAll("[data-cat]");

  function filterPosts(tab) {
    tabs.forEach((t) => t.classList.remove("is-active"));
    tab.classList.add("is-active");
    const filter = tab.getAttribute("data-filter");
    posts.forEach((p) => {
      p.style.display = filter === "all" || p.getAttribute("data-cat") === filter ? "" : "none";
    });
  }

  if (tabs.length && posts.length) {
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => filterPosts(tab));
      tab.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); filterPosts(tab); }
      });
    });
  }

  /* ---- Contact form ---- */
  const form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const btn = form.querySelector(".btn");
      const success = form.querySelector(".form-success");

      btn.disabled = true;
      btn.textContent = "Envoi en cours...";

      try {
        const data = Object.fromEntries(new FormData(form));
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });

        if (!res.ok) throw new Error();

        if (success) {
          success.textContent = "Merci, votre demande a bien été envoyée. Notre équipe vous recontacte sous peu.";
          success.classList.add("show");
          success.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        form.reset();
      } catch {
        if (success) {
          success.textContent = "Une erreur est survenue. Veuillez réessayer ou nous écrire directement à infos@int-ar.com.";
          success.classList.add("show");
        }
      }

      btn.disabled = false;
      btn.textContent = "Envoyer ma demande →";
    });
  }

  /* ---- Stat counter ---- */
  const statNumbers = [...document.querySelectorAll(".stat .n")];
  if ("IntersectionObserver" in window && statNumbers.length) {
    let counted = false;
    const statObserver = new IntersectionObserver((entries) => {
      if (counted) return;
      entries.forEach((entry) => {
        if (!entry.isIntersecting || counted) return;
        counted = true;
        statNumbers.forEach((el) => {
          const raw = el.textContent;
          const target = parseInt(el.getAttribute("data-target"), 10) || parseInt(raw.replace(/\D/g, ""), 10) || 0;
          const suffix = (raw.match(/[^0-9]+/) || [""])[0];
          const duration = 1200;
          const startTime = performance.now();

          function step(now) {
            const progress = Math.min((now - startTime) / duration, 1);
            el.textContent = Math.floor(progress * target) + suffix;
            if (progress < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
          statObserver.unobserve(el);
        });
      });
    }, { threshold: 0.5 });
    statNumbers.forEach((el) => statObserver.observe(el));
  }

  /* ---- Smooth scroll for anchor links ---- */
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute("href");
    if (id === "#" || id === "") return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const offset = header ? header.offsetHeight : 0;
    const top = target.getBoundingClientRect().top + window.pageYOffset - offset - 12;
    window.scrollTo({ top, behavior: "smooth" });
  });

  /* ---- Dynamic year in footer ---- */
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
})();
