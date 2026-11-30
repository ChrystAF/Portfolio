/* Chryst Afangbedji resume site
   Progressive enhancement: theme toggle, one-view-at-a-time pages, home-view decrypt,
   simulated SOC feed, ATT&CK map, certificate lightbox.
   The page renders and reads fully (as one long scroll) with JavaScript disabled. */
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
    return (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) ? "light" : "dark";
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
    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: light)");
      if (mq.addEventListener) mq.addEventListener("change", syncThemeIcon);
    }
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

  // Side panel becomes a slide-out drawer on small screens
  var side = document.getElementById("side");
  var toggle = document.getElementById("navtoggle");
  var scrim = document.getElementById("scrim");
  if (side && toggle) {
    var setOpen = function (open) {
      side.classList.toggle("open", open);
      if (scrim) scrim.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    };
    toggle.addEventListener("click", function () { setOpen(!side.classList.contains("open")); });
    if (scrim) scrim.addEventListener("click", function () { setOpen(false); });
    side.addEventListener("click", function (ev) {
      if (ev.target.closest && ev.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && side.classList.contains("open")) { setOpen(false); toggle.focus(); }
    });
  }

  // Every line of text on the home view "decrypts" from noise each time the view is shown.
  // The live feed is left alone so the replay keeps its own state.
  var decryptHome = function () {};
  var home = document.getElementById("home");
  if (home && !reduce && document.createTreeWalker) {
    var glyphs = "0123456789ABCDEF#$%&*<>/";
    var walker = document.createTreeWalker(home, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var skip = !/\S/.test(n.nodeValue) || n.parentNode.closest("svg, #feed");
        return skip ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    var parts = [];
    for (var tn = walker.nextNode(); tn; tn = walker.nextNode()) parts.push({ node: tn, text: tn.nodeValue });
    var run = 0;
    decryptHome = function () {
      var id = ++run, t0 = Date.now();
      var step = function () {
        if (id !== run) return;
        var ts = Date.now();
        var done = true;
        parts.forEach(function (p, k) {
          var prog = Math.min(Math.max((ts - t0 - Math.min(k * 8, 80)) / 300, 0), 1);
          if (prog < 1) done = false;
          var keep = Math.floor(prog * p.text.length);
          var out = p.text.slice(0, keep);
          for (var i = keep; i < p.text.length; i++) {
            var ch = p.text.charAt(i);
            out += /\s/.test(ch) ? ch : glyphs.charAt(Math.floor(Math.random() * glyphs.length));
          }
          p.node.nodeValue = out;
        });
        if (!done) setTimeout(step, 30);
      };
      step();
    };
  }

  // One page on screen at a time: the URL hash (#about, #certs, ...) picks which view shows
  var views = Array.prototype.slice.call(document.querySelectorAll(".view"));
  var navLinks = document.querySelectorAll(".nav a[href^='#']");
  if (views.length) {
    root.classList.add("paged");
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";

    var label = function (v) { return v.getAttribute("data-label") || v.id; };
    var pageLink = function (v, cls, hint) {
      var a = document.createElement("a");
      a.href = "#" + v.id;
      a.className = cls;
      var s = document.createElement("span");
      s.textContent = hint;
      a.appendChild(s);
      a.appendChild(document.createTextNode(label(v)));
      return a;
    };
    views.forEach(function (v, i) {
      v.setAttribute("tabindex", "-1");
      var pager = document.createElement("nav");
      pager.className = "pager";
      pager.setAttribute("aria-label", "Page");
      if (i > 0) pager.appendChild(pageLink(views[i - 1], "prev", "Previous"));
      if (i < views.length - 1) pager.appendChild(pageLink(views[i + 1], "next", "Next"));
      (v.querySelector(".wrap") || v).appendChild(pager);
    });

    var show = function (moveFocus) {
      var id = decodeURIComponent(location.hash.slice(1));
      var target = views.filter(function (v) { return v.id === id; })[0] || views[0];
      views.forEach(function (v) { v.classList.toggle("active", v === target); });
      root.setAttribute("data-view", target.id);
      Array.prototype.forEach.call(navLinks, function (a) {
        if (a.getAttribute("href") === "#" + target.id) a.setAttribute("aria-current", "page");
        else a.removeAttribute("aria-current");
      });
      window.scrollTo(0, 0);
      if (moveFocus) target.focus({ preventScroll: true });
      if (target === home) decryptHome();
    };
    window.addEventListener("hashchange", function () { show(true); });
    show(false);

    // Scroll wheel traverses between sections, one section per gesture.
    // If a section is taller than the viewport, the wheel scrolls through it
    // first and only flips to the next/previous view at the very top or bottom.
    var step = function (dir) {
      var curId = root.getAttribute("data-view");
      var idx = 0;
      views.forEach(function (v, i) { if (v.id === curId) idx = i; });
      var next = idx + dir;
      if (next < 0 || next >= views.length) return false;
      location.hash = "#" + views[next].id;
      return true;
    };
    var wheelLock = false;
    var wheelTimer = null;
    var relock = function () {
      wheelLock = true;
      clearTimeout(wheelTimer);
      // Release once the wheel has stopped for a short beat. Trackpad inertia
      // streams events ~16ms apart, so it keeps the lock held (no double jump),
      // while actual mouse-wheel ticks are spaced wider than this, so each tick
      // flows straight through and the scroll stays responsive.
      wheelTimer = setTimeout(function () { wheelLock = false; }, 110);
    };
    // Past the first or last section the page stretches a little and springs back
    var band = 0, bandEl = null, bandTimer = null;
    var rubber = function (delta) {
      if (reduce) return;
      bandEl = document.querySelector(".view.active");
      if (!bandEl) return;
      band += delta;
      var d = (band > 0 ? 1 : -1) * Math.min(90, Math.sqrt(Math.abs(band)) * 4.5);
      bandEl.style.transition = "none";
      bandEl.style.transform = "translateY(" + (-d) + "px)";
      clearTimeout(bandTimer);
      bandTimer = setTimeout(function () {
        bandEl.style.transition = "transform .5s cubic-bezier(.25,1.5,.4,1)";
        bandEl.style.transform = "";
        band = 0;
      }, 90);
    };
    window.addEventListener("wheel", function (ev) {
      if (ev.ctrlKey || Math.abs(ev.deltaY) < 4) return;
      if (document.querySelector("dialog[open]") || (side && side.classList.contains("open"))) return;
      if (wheelLock) { ev.preventDefault(); relock(); return; }
      var doc = document.documentElement;
      var atBottom = window.innerHeight + Math.ceil(window.scrollY) >= doc.scrollHeight - 2;
      var atTop = window.scrollY <= 2;
      var moved = false;
      if (ev.deltaY > 0 && atBottom) moved = step(1);
      else if (ev.deltaY < 0 && atTop) moved = step(-1);
      if (moved) { ev.preventDefault(); relock(); }
      else if ((ev.deltaY > 0 && atBottom) || (ev.deltaY < 0 && atTop)) { ev.preventDefault(); rubber(ev.deltaY); }
    }, { passive: false });
  } else {
    decryptHome();
  }

  // Simulated SOC feed replaying the home-lab detections (documentation-range IPs only)
  var feed = document.getElementById("feed");
  if (feed && !reduce) {
    var EVENTS = [
      ["m", "snort", "ET SCAN Nmap SYN scan from 203.0.113.66", "sent to splunk"],
      ["m", "pfsense", "blocked inbound 445/tcp on WAN", "dropped"],
      ["h", "splunk", "IDS + firewall hits share src 203.0.113.66", "escalated"],
      ["h", "sentinel", "4625 failed logon ×312 from 198.51.100.23", "IOC extracted"],
      ["l", "sentinel", "watchlist geo-enrich: 14 countries", "workbook updated"],
      ["m", "mimecast", "credential-harvest link in inbound mail", "held, user notified"],
      ["l", "ad", "user provisioned in OU=Employees", "ok"],
      ["m", "snort", "SMB null-session attempt on 10.0.20.15", "sent to splunk"],
      ["h", "sentinel", "brute force: 41 IPs over threshold", "escalated"],
      ["l", "entra", "access request resolved in ServiceNow", "closed"]
    ];
    // One full cycle is 40% medium, 30% low, 30% high
    var SEV = { h: "HIGH", m: "MED", l: "LOW" };
    var n = 0;

    var el = function (tag, cls, text) {
      var e = document.createElement(tag);
      if (cls) e.className = cls;
      if (text) e.textContent = text;
      return e;
    };
    var pad = function (v) { return (v < 10 ? "0" : "") + v; };

    setInterval(function () {
      if (document.hidden) return;
      var ev = EVENTS[n++ % EVENTS.length];
      var d = new Date();
      var li = el("li");
      li.appendChild(el("span", "t", pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds())));
      li.appendChild(el("span", "sev " + ev[0], SEV[ev[0]]));
      var msg = el("span");
      msg.appendChild(el("b", null, ev[1]));
      msg.appendChild(document.createTextNode(" " + ev[2] + " "));
      msg.appendChild(el("em", null, ev[3]));
      li.appendChild(msg);
      feed.appendChild(li);
      while (feed.children.length > 7) feed.removeChild(feed.firstElementChild);
    }, 2400);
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
    Array.prototype.forEach.call(document.querySelectorAll("a.cert-img"), function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        var thumb = a.querySelector("img");
        origin = thumb || a;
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
