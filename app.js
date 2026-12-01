/* Chryst Afangbedji resume site
   Progressive enhancement: theme toggle, header menu, active section, back-to-top,
   pinned lab stack, ATT&CK map, certificate lightbox. The page reads fully with JavaScript disabled. */
(function () {
  "use strict";
  var root = document.documentElement;
  var btn = document.getElementById("themebtn");
  var KEY = "caf-theme";
  var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  root.classList.add("js");

  try {
    var saved = localStorage.getItem(KEY);
    if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);
  } catch (e) {}

  function current() {
    var attr = root.getAttribute("data-theme");
    if (attr) return attr;
    return "light";
  }

  // Brief pulse that confirms an action landed
  var confirmPulse = function (node) {
    if (reduce || !node) return;
    node.classList.remove("confirm");
    void node.offsetWidth;
    node.classList.add("confirm");
  };
  document.addEventListener("animationend", function (ev) {
    if (ev.animationName === "confirm") ev.target.classList.remove("confirm");
  });

  // Theme button shows the active theme's icon; the two icons crossfade with a blur
  var syncThemeIcon = function () {
    var dark = current() === "dark";
    var moon = btn && btn.querySelector(".i-moon");
    var sun = btn && btn.querySelector(".i-sun");
    if (moon) moon.classList.toggle("off", !dark);
    if (sun) sun.classList.toggle("off", dark);
    var lbl = document.getElementById("themelabel");
    if (lbl) lbl.textContent = dark ? "dark" : "light";
  };
  if (btn) {
    syncThemeIcon();
    btn.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
      syncThemeIcon();
      confirmPulse(btn);
    });
  }

  // Copy email: icon crossfades to a check and the chip pulses to confirm
  var copyBtn = document.getElementById("copyemail");
  if (copyBtn && navigator.clipboard) {
    var copyLabel = copyBtn.querySelector(".copy-label");
    var addr = copyBtn.getAttribute("data-copy");
    var copyTimer = null;
    copyBtn.addEventListener("click", function () {
      navigator.clipboard.writeText(addr).then(function () {
        copyBtn.classList.add("copied");
        copyBtn.querySelector(".i-copy").classList.add("off");
        copyBtn.querySelector(".i-done").classList.remove("off");
        copyLabel.textContent = "Copied to clipboard";
        confirmPulse(copyBtn);
        clearTimeout(copyTimer);
        copyTimer = setTimeout(function () {
          copyBtn.classList.remove("copied");
          copyBtn.querySelector(".i-copy").classList.remove("off");
          copyBtn.querySelector(".i-done").classList.add("off");
          copyLabel.textContent = addr;
        }, 1800);
      });
    });
  } else if (copyBtn) {
    // No clipboard API: fall back to a plain mail link
    copyBtn.addEventListener("click", function () { location.href = "mailto:" + copyBtn.getAttribute("data-copy"); });
  }

  // Header: mobile menu, border once scrolled, active section link
  var header = document.querySelector(".site-header");
  var nav = document.getElementById("sitenav");
  var menu = document.getElementById("menubtn");
  if (nav && menu) {
    var setOpen = function (open) {
      nav.classList.toggle("open", open);
      menu.setAttribute("aria-expanded", open ? "true" : "false");
    };
    menu.addEventListener("click", function () { setOpen(!nav.classList.contains("open")); });
    nav.addEventListener("click", function (ev) { if (ev.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && nav.classList.contains("open")) { setOpen(false); menu.focus(); }
    });
  }

  var totop = document.getElementById("totop");
  var onScroll = function () {
    var y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 8);
    if (totop) totop.classList.toggle("show", y > 600);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Nav: mark the section in the middle of the screen as current
  if ("IntersectionObserver" in window && nav) {
    var navLinks = nav.querySelectorAll("a[href^='#']");
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        Array.prototype.forEach.call(navLinks, function (a) {
          if (a.getAttribute("href") === "#" + e.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Array.prototype.forEach.call(document.querySelectorAll("main > section, #home"), function (s) { spy.observe(s); });
  }

  // Pinned stacks (Featured labs, Toolset): the list pins while you scroll past it and one item
  // is shown at a time, one screen of scroll each. The CSS only pins when .stack-on is set.
  var pinOK = window.matchMedia && window.matchMedia("(min-width: 900px) and (min-height: 600px)");
  if (!reduce && pinOK) {
    Array.prototype.forEach.call(document.querySelectorAll(".lab-stack"), function (stack) {
      var items = stack.querySelectorAll(".lab");
      var counter = stack.querySelector(".lab-count b");
      var active = -1;
      var pick = function () {
        if (!stack.classList.contains("stack-on")) return;
        var r = stack.getBoundingClientRect();
        var span = r.height - window.innerHeight;
        var p = span > 0 ? Math.min(Math.max(-r.top / span, 0), 0.999) : 0;
        var i = Math.floor(p * items.length);
        if (i === active) return;
        active = i;
        Array.prototype.forEach.call(items, function (l, k) { l.classList.toggle("on", k === i); });
        if (counter) counter.textContent = ("0" + (i + 1)).slice(-2);
      };
      var setMode = function () {
        var on = pinOK.matches;
        stack.classList.toggle("stack-on", on);
        stack.style.height = on ? (items.length * 100) + "vh" : "";
        if (!on) Array.prototype.forEach.call(items, function (l) { l.classList.remove("on"); });
        active = -1; pick();
      };
      window.addEventListener("scroll", pick, { passive: true });
      if (pinOK.addEventListener) pinOK.addEventListener("change", setMode);
      setMode();
    });
  }

  // Contact: as it scrolls into view it slides out from behind the section above while a dark
  // veil lifts; scrolling back up reverses it. Progress runs from "top edge enters" to "fully in
  // view" (or the end of the page, whichever comes first).
  var reveal = document.querySelector(".reveal-wrap");
  if (reveal && !reduce) {
    var rInner = reveal.querySelector(".reveal-inner");
    var rDark = reveal.querySelector(".reveal-dark");
    var queued = false;
    var paint = function () {
      queued = false;
      var vh = window.innerHeight, y = window.scrollY;
      var top = reveal.getBoundingClientRect().top + y;
      var start = top - vh;
      var end = Math.min(start + Math.min(reveal.offsetHeight, vh), document.documentElement.scrollHeight - vh);
      var p = end > start ? Math.min(Math.max((y - start) / (end - start), 0), 1) : 1;
      rInner.style.transform = p < 1 ? "translateY(" + ((1 - p) * -30).toFixed(2) + "%)" : "";
      rDark.style.opacity = ((1 - p) * 0.45).toFixed(3);
    };
    var queue = function () { if (!queued) { queued = true; requestAnimationFrame(paint); } };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    paint();
  }

  // ATT&CK map: show the story behind a technique
  var info = document.getElementById("techinfo");
  var techs = document.querySelectorAll(".tech");
  if (info && techs.length) {
    var select = function (b) {
      Array.prototype.forEach.call(techs, function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      var name = b.lastChild.textContent;
      info.textContent = "";
      var tid = document.createElement("span"); tid.className = "tid"; tid.textContent = b.getAttribute("data-id");
      var bold = document.createElement("b"); bold.textContent = name;
      var p = document.createElement("p"); p.textContent = b.getAttribute("data-note");
      info.appendChild(tid); info.appendChild(bold); info.appendChild(p);
      if (!reduce) {
        info.classList.remove("reveal-x");
        void info.offsetWidth;
        info.classList.add("reveal-x");
      }
    };
    var matrix = document.querySelector(".matrix");
    if (matrix) {
      var stage = function (on) { matrix.classList.toggle("staged", on); };
      matrix.addEventListener("mouseenter", function () { stage(true); });
      matrix.addEventListener("mouseleave", function () { stage(false); });
      matrix.addEventListener("focusin", function () { stage(true); });
      matrix.addEventListener("focusout", function (ev) { if (!matrix.contains(ev.relatedTarget)) stage(false); });
    }
    Array.prototype.forEach.call(techs, function (b) {
      b.addEventListener("click", function () { select(b); confirmPulse(b); });
      b.addEventListener("mouseenter", function () { if (b.getAttribute("aria-pressed") !== "true") select(b); });
    });
    select(techs[0]);
    info.classList.remove("reveal-x");
  }

  // Certificate images open full size in a lightbox (without JS the link opens the image)
  var lb = document.getElementById("lightbox");
  if (lb && typeof lb.showModal === "function") {
    var lbImg = document.getElementById("lb-img");
    var lbCap = document.getElementById("lb-cap");
    var EASE = "cubic-bezier(.2,.8,.2,1)";
    var origin = null;
    // Transform that maps the dialog's box onto the thumbnail's box
    var fromThumb = function () {
      var t = origin.getBoundingClientRect();
      var d = lb.getBoundingClientRect();
      var i = lbImg.getBoundingClientRect();
      var s = t.width / i.width;
      return "translate(" + (t.left - (i.left - d.left) * s - d.left) + "px," + (t.top - (i.top - d.top) * s - d.top) + "px) scale(" + s + ")";
    };
    var animateBox = function (frames, opts) {
      try { return lb.animate(frames, opts); } catch (e) { return null; }
    };
    // Cert thumbnails and the hero's cert-name links both open the lightbox
    Array.prototype.forEach.call(document.querySelectorAll("a.cert-img, a.cert-link"), function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        var own = a.querySelector("img");
        var thumb = own || document.querySelector('a.cert-img[href="' + a.getAttribute("href") + '"] img');
        origin = own || a;
        if (thumb) { lbImg.width = thumb.getAttribute("width"); lbImg.height = thumb.getAttribute("height"); }
        lbImg.src = a.getAttribute("href");
        lbImg.alt = thumb ? thumb.alt : "";
        lbCap.textContent = a.getAttribute("data-caption") || "";
        lb.showModal();
        if (reduce) return;
        animateBox([{ transform: fromThumb(), transformOrigin: "0 0" }, { transform: "none", transformOrigin: "0 0" }], { duration: 300, easing: EASE });
        animateBox({ opacity: [0, 1] }, { duration: 300, easing: EASE, pseudoElement: "::backdrop" });
      });
    });
    var closing = false;
    var closeLb = function () {
      if (!lb.open || closing) return;
      if (reduce || !origin) { lb.close(); return; }
      closing = true;
      var anim = animateBox([{ transform: "none", transformOrigin: "0 0" }, { transform: fromThumb(), transformOrigin: "0 0" }], { duration: 240, easing: EASE, fill: "forwards" });
      animateBox({ opacity: [1, 0] }, { duration: 240, easing: EASE, fill: "forwards", pseudoElement: "::backdrop" });
      var finish = function () {
        lb.close();
        lb.getAnimations().forEach(function (x) { x.cancel(); });
        closing = false;
        if (origin && origin.closest) { var link = origin.closest("a"); if (link) link.focus({ preventScroll: true }); }
      };
      if (anim) anim.onfinish = finish; else finish();
    };
    document.getElementById("lb-close").addEventListener("click", closeLb);
    lb.addEventListener("click", function (ev) { if (ev.target === lb) closeLb(); });
    lb.addEventListener("cancel", function (ev) { ev.preventDefault(); closeLb(); });
  }
})();
