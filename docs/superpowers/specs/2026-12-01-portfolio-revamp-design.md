# Portfolio revamp: design

## Why
The site has to read well to a recruiter who spends about 10 seconds on it. Today the proof (Pitt Ohio internship, Security+, CyberForce) sits one click deep in separate views, the hero says "aspiring" three times, and the terminal styling (`# whoami`, blinking cursor, simulated alert feed) reads as clutter to a non-technical reader.

## Goals
- One long scroll, ordered for a recruiter: hero, experience, labs, certs, toolset, contact.
- Bold, confident hero headline (idea taken from 2k-Aakaash's site): name, then the role stated as fact, not "aspiring".
- Sticky header with section links; back-to-top button; subtle fade-in on scroll (idea from itsvijaysingh's site).
- Tool logos in the toolset (Splunk, Sentinel, Azure, and the rest) so a scanning reader spots familiar names.
- Lab cards can take a screenshot when one exists; for now they run without images.

## Non-goals
- Testimonials, blog, contact form, parallax, carousel.
- New dependencies (no jQuery, Bootstrap, AOS, Lenis). The same effects come from plain CSS and JS.

## Anti-goals
- Breaking the strict CSP, accessibility (keyboard, reduced motion, contrast) or no-JS fallback.
- Losing any fact currently on the site (dates, numbers, cert links, contact info).
- Old deep links (`#certs`, `#about`, `#labs`...) going dead.

## Approaches considered
1. Reskin the 5 views: fast, but the proof stays buried.
2. **Single-scroll rebuild in plain HTML/JS (picked):** recruiter order, cleaner look, no new deps.
3. Flashy motion-heavy redesign in the style of Aakaash's site: slower to scan and reads as "designer", not "SOC analyst".

## Decided
- Stack stays: `index.html` with inline CSS, plus `app.js`, on GitHub Pages.
- Terminal flavor drops to accents (mono font for small labels only). The simulated alert feed leaves the hero.
- Dark default with the light toggle kept.
- ATT&CK coverage map stays, inside the labs section.

## Builder's calls
- Logos: inline monochrome SVG paths (self-hosted, CSP-safe), using Simple Icons (CC0) where the brand exists there; tools without one keep a plain text chip.
- Exact type scale, spacing and colors.
- Fade-in via `IntersectionObserver`, turned off under `prefers-reduced-motion`.
- Copy edits follow the unslop rules; no invented numbers.
