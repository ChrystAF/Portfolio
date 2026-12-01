# Portfolio Revamp Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the 5-view paged site into one recruiter-ordered scroll with a bold hero, sticky header, back-to-top, fade-in and tool logos.

**Architecture:** Same two files. `index.html` keeps inline CSS; `app.js` loses the paging, wheel, drawer and feed code and gains header/back-to-top/fade-in. A zero-dependency Node script (`scripts/check.mjs`) is the test: it reads `index.html` and asserts structure, facts and security rules.

**Tech Stack:** HTML5, hand-written CSS, vanilla JS, Node 22 (check script only), GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-01-portfolio-revamp-design.md`

## Global Constraints

- No new runtime dependencies; no external `<script>`; CSP meta tag unchanged.
- Every fact on the current site survives (numbers, dates, links, contact info).
- Old hashes `#home #about #whoami #certs #skills #experience #path #labs #projects #attack #contact` still resolve to an element.
- Keyboard focus, `prefers-reduced-motion`, and no-JS reading all keep working.
- Copy follows unslop: no "aspiring", no invented numbers.

## Review Focus

- Phone width (400px): header must not overflow; menu must be reachable by keyboard and touch.
- No-JS: fade-in content must be visible (hidden state only applies under `.js`).
- Reduced motion: no fade, no smooth scroll.
- Light theme: logos use `currentColor` so they stay visible in both themes.
- Deep link `#certs` on load scrolls below the sticky header, not under it (`scroll-margin-top`).

## Page order (decided)

`header.hero#home` → `section#experience` (`#path`) → `section#labs` (`#projects`, `#attack`) → `section#about` (`#certs`, `#skills`, `#whoami` bio + "now") → `section#contact`.
Hero and the header already list certs, so `#about` carrying certs after labs keeps proof on screen 1.

---

### Task 1: Check script (the test)

**Files:** Create `scripts/check.mjs`

- [ ] **Step 1:** Write `scripts/check.mjs`: reads `index.html`, exits 1 listing every failed assertion:
  - ids from Global Constraints all present; top-level order `home, experience, labs, about, contact`.
  - facts present verbatim: `30+ tickets a week`, `95% satisfaction rate`, `100+ campus devices`, `May 2026`, `June 28, 2027`, `(412) 320-6422`, `afangbedjichryst05@gmail.com`, `certs.ine.com/3f45515a`, `T1595`, `T1078`, `CyberForce`, `Pitt Ohio`.
  - `aspiring` absent (case-insensitive); `id="feed"` absent; `class="side"` absent.
  - all `<script` tags have `src` and no body; CSP contains `script-src 'self'`.
  - `id="totop"` and `class="site-header"` present; at least 8 `class="logo"` SVGs.
- [ ] **Step 2:** `node scripts/check.mjs` → FAIL (order, aspiring, feed, side, totop, header, logos).
- [ ] **Step 3:** Commit `test: add page structure check`.

### Task 2: Single scroll + sticky header

**Files:** Modify `index.html`, `app.js`

- [ ] Replace `<aside class="side">`, `.navtoggle`, `.scrim` with `<header class="site-header">`: name link, nav links (experience, labs, about, contact), résumé button, theme button (keep `#themebtn`, `#themelabel`). Under 720px nav collapses behind a `<button aria-expanded>` menu.
- [ ] Reorder sections per "Page order"; remove `.view` paging CSS, `.pager`, `.side*` CSS; `section{scroll-margin-top:72px}`.
- [ ] Hero: drop the `.console` feed; role line "SOC & Cybersecurity Analyst" (no cursor); lede without "aspiring/growing toward"; keep glance list and both buttons.
- [ ] `app.js`: delete drawer, paging, wheel/rubber band, feed blocks. Add: menu toggle (Escape closes), active nav link via `IntersectionObserver` on sections setting `aria-current`.
- [ ] Run check: only `totop` and logo assertions still fail. Commit `feat: single-scroll layout with sticky header`.

### Task 3: Bold visual pass

**Files:** Modify `index.html` (CSS)

- [ ] Hero `h1` `clamp(44px,9vw,104px)`, weight 700, tight tracking; section `h2` in Plex Sans ~`clamp(28px,4.5vw,44px)`, drop the `# ` prefix; mono only for small labels/dates.
- [ ] More whitespace between sections; max content width 1100px; keep palette and light theme.
- [ ] Manually view at 400px, 960px, 1440px in both themes: no horizontal scroll. Commit `style: bold headline type`.

### Task 4: Tool logos

**Files:** Modify `index.html`

- [ ] Fetch SVG paths from Simple Icons (CC0) for: Splunk, Wireshark, Kali Linux, Ubuntu, Python, GNU Bash, Hack The Box, Metasploit, pfSense, ServiceNow, Amazon Web Services, PowerShell, MITRE (whichever exist). Inline each as `<svg class="logo" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">` inside its toolset chip, text label kept. Missing brands (likely Microsoft ones) stay text-only.
- [ ] Run check: only `totop` fails. Commit `feat: tool logos in toolset`.

### Task 5: Back-to-top + fade-in

**Files:** Modify `index.html`, `app.js`

- [ ] `<a id="totop" href="#home" aria-label="Back to top">` fixed bottom-right, shown after 600px scroll (class toggle).
- [ ] `.js .reveal{opacity:0;transform:translateY(14px)}` → `.in` visible; `IntersectionObserver` adds `.in` once. Skip entirely when `reduce`. `html{scroll-behavior:smooth}` only under `prefers-reduced-motion: no-preference`.
- [ ] Run check → PASS. Commit `feat: back-to-top and fade-in`.

### Task 6: Copy + docs + verify

**Files:** Modify `index.html`, `README.md`

- [ ] Unslop pass on hero, section intros, contact copy (no new facts).
- [ ] README Highlights: replace "One page at a time" and "SOC alert feed" bullets with single-scroll, logos; bump `app.js?v=9`.
- [ ] `node scripts/check.mjs` PASS; open page in a browser, tab through header, menu at phone width, theme toggle, lightbox, ATT&CK map, `#certs` deep link. Commit `docs: update README for revamp`.
