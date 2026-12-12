/* Rawan Almahoozi — portfolio scripts
   Everything here is optional: the site still works with JavaScript off. */
(function () {
  "use strict";

  var root = document.documentElement;

  /* ---------- Colour theme ---------- */
  var themeBtn = document.querySelector(".theme-btn");
  var darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function currentTheme() {
    return root.getAttribute("data-theme") || (darkQuery.matches ? "dark" : "light");
  }
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeBtn) {
      themeBtn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#1A1A17" : "#F4EEE3");
  }
  applyTheme(currentTheme());
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  function closeMenu() {
    if (!nav) return;
    nav.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        closeMenu();
        menuBtn.focus();
      }
    });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Highlight the current section in the nav (homepage) ---------- */
  var sectionLinks = document.querySelectorAll('.nav a[href^="#"]');
  if (sectionLinks.length && "IntersectionObserver" in window) {
    var byId = {};
    sectionLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        sectionLinks.forEach(function (a) { a.removeAttribute("aria-current"); });
        var link = byId[entry.target.id];
        if (link) link.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    Object.keys(byId).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  /* ---------- Fade sections in as they scroll into view ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          revealer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { revealer.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- Screenshot lightbox ----------
     Every <a class="shot" href="image"> on a page becomes part of one gallery.
     Without JavaScript the link simply opens the image. */
  var shots = Array.prototype.slice.call(document.querySelectorAll("a.shot"));
  if (!shots.length || typeof HTMLDialogElement !== "function") return;

  var box = document.createElement("dialog");
  box.className = "lightbox";
  box.setAttribute("aria-label", "Screenshot viewer");
  box.innerHTML =
    '<div class="lb-bar"><span class="lb-count"></span>' +
    '<button type="button" class="lb-btn lb-close">Close <span aria-hidden="true">✕</span></button></div>' +
    '<div class="lb-stage"><img alt=""></div>' +
    '<p class="lb-caption"></p>' +
    '<button type="button" class="lb-btn lb-prev" aria-label="Previous screenshot">←</button>' +
    '<button type="button" class="lb-btn lb-next" aria-label="Next screenshot">→</button>';
  document.body.appendChild(box);

  var img = box.querySelector("img");
  var caption = box.querySelector(".lb-caption");
  var count = box.querySelector(".lb-count");
  var index = 0;
  var opener = null;

  function show(i) {
    index = (i + shots.length) % shots.length;
    var link = shots[index];
    var thumb = link.querySelector("img");
    var fig = link.closest("figure");
    var cap = fig && fig.querySelector("figcaption");
    img.src = link.getAttribute("href");
    img.alt = thumb ? thumb.alt : "";
    caption.textContent = cap ? cap.textContent : (thumb ? thumb.alt : "");
    count.textContent = (index + 1) + " / " + shots.length;
  }

  shots.forEach(function (link, i) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      opener = link;
      show(i);
      box.showModal();
      document.body.style.overflow = "hidden";
    });
  });

  box.querySelector(".lb-close").addEventListener("click", function () { box.close(); });
  box.querySelector(".lb-prev").addEventListener("click", function () { show(index - 1); });
  box.querySelector(".lb-next").addEventListener("click", function () { show(index + 1); });
  box.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });
  // Clicking the dark area around the image closes the viewer
  box.addEventListener("click", function (e) {
    if (e.target === box || e.target.classList.contains("lb-stage")) box.close();
  });
  box.addEventListener("close", function () {
    document.body.style.overflow = "";
    if (opener) opener.focus();
  });

  // Swipe left/right on touch screens
  var startX = null;
  box.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(dx < 0 ? index + 1 : index - 1);
    startX = null;
  });
})();
