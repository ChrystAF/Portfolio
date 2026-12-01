# Chryst Afangbedji: Personal Résumé Site

A fast, single-page portfolio and résumé site for an aspiring **SOC / Cybersecurity Analyst** working toward **security engineering**. There is no build step and no dependencies: five HTML pages, `styles.css` and `app.js`, which you can drop on any static host.

**Live site:** https://chrystaf.github.io/Portfolio/

<!-- Add a screenshot: save one to docs/preview.png, then uncomment the next line.
![Site preview](docs/preview.png)
-->


## About

I'm a cybersecurity student at Slippery Rock University (NSA CAE program) with hands-on SOC experience from an enterprise internship and home labs built around Splunk and Microsoft Sentinel. This repo hosts my personal site: experience, certifications, and the labs I've built.

## Highlights

- **Five pages with page transitions:** home, experience, labs & certs, skills and contact. Moving between them uses the browser's cross-document View Transitions (no library; browsers without support just load the page). Old one-page links like `#certs` redirect to the right page.
- **Tool logos:** Splunk, Wireshark, pfSense, Kali and the rest show their logos (from [Simple Icons](https://simpleicons.org), CC0) so a quick scan picks them up.
- **Certificates on the page:** the eJPT and Security+ certificates open full size in a lightbox.
- **MITRE ATT&CK coverage map:** the techniques I've executed or detected, each tied to the lab or job where it happened.
- **Small touches:** the hero enters once on load, cards lift and buttons press on hover, a numbers band under the hero, a back-to-top button. All motion rests under reduced motion; nothing fades in on scroll.
- **Zero dependencies:** plain semantic HTML and CSS plus one small vanilla-JS file, so it loads instantly.
- **Security-hardened:** strict Content Security Policy, no inline scripts, `noopener noreferrer` on outbound links, HTTPS-only. See [SECURITY.md](SECURITY.md).
- **Dark by default:** an editor-style dark theme, with an opt-in light theme (saved to `localStorage`).
- **Responsive:** works from a 400px phone to a wide desktop, with no horizontal scroll.
- **Accessible:** keyboard focus states, active-section nav, reduced-motion support, strong contrast in both themes.

## Tech

| | |
|---|---|
| Markup | HTML5 (`index.html`, `experience.html`, `labs.html`, `skills.html`, `contact.html`) |
| Styling | Hand-written CSS in `styles.css` (custom properties, Grid, Flexbox, View Transitions) |
| Behavior | Vanilla JS (`app.js`): theme toggle, sticky header menu, active nav, back-to-top, certificate lightbox |
| Fonts | IBM Plex Sans + IBM Plex Mono (Google Fonts) |
| Security | Content Security Policy, `noopener noreferrer`, HTTPS |
| Check | `node scripts/check.mjs` verifies sections, facts, links and the security rules |
| Hosting | GitHub Pages |

## License

Code is released under the [MIT License](LICENSE). Résumé content and personal information are © Chryst Afangbedji.

## Contact

- Email: afangbedjichryst05@gmail.com
- LinkedIn: [in/chryst-afangbedji](https://www.linkedin.com/in/chryst-afangbedji)
- GitHub: [@ChrystAF](https://github.com/ChrystAF)
