# Chryst Afangbedji: Personal Résumé Site

A fast, one-page portfolio and résumé site for an aspiring **SOC / Cybersecurity Analyst** working toward **security engineering**. There is no build step and no dependencies: `index.html`, `styles.css` and `app.js`, which you can drop on any static host.

**Live site:** https://chrystaf.github.io/Portfolio/

<!-- Add a screenshot: save one to docs/preview.png, then uncomment the next line.
![Site preview](docs/preview.png)
-->


## About

I'm a cybersecurity student at Slippery Rock University (NSA CAE program) with hands-on SOC experience from an enterprise internship and home labs built around Splunk and Microsoft Sentinel. This repo hosts my personal site: experience, certifications, and the labs I've built.

## Highlights

- **One continuous scroll:** home, experience, labs & certs, skills and contact. The **Experience**, **Featured labs** and **Toolset** sections pin while you scroll and show one item at a time; while one is pinned, the arrow keys jump straight to the next or previous item (labs with three headline results, tool groups with their logos). The **contact** block slides out from behind the section above as you reach it, with a dark veil lifting, and reverses when you scroll back up (a plain list on phones and with reduced motion).
- **Tool logos:** Splunk, Wireshark, pfSense, Kali and the rest show their logos (from [Simple Icons](https://simpleicons.org), CC0) so a quick scan picks them up.
- **Certificates on the page:** the eJPT and Security+ certificates open full size in a lightbox.
- **MITRE ATT&CK techniques:** one accordion row per technique I've executed or detected; opening a row shows the story and a track of where it happened (lab or job). Built on `<details name>`, so it works without JavaScript.
- **Small touches:** the hero enters once on load, cards lift and buttons press on hover, a numbers band under the hero, a back-to-top button. All motion rests under reduced motion; nothing fades in on scroll.
- **Zero dependencies:** plain semantic HTML and CSS plus one small vanilla-JS file, so it loads instantly.
- **Security-hardened:** strict Content Security Policy, no inline scripts, `noopener noreferrer` on outbound links, HTTPS-only. See [SECURITY.md](SECURITY.md).
- **Dark by default:** an editor-style dark theme, with an opt-in light theme (saved to `localStorage`).
- **Responsive:** works from a 400px phone to a wide desktop, with no horizontal scroll.
- **Accessible:** keyboard focus states, active-section nav, reduced-motion support, strong contrast in both themes.

## Tech

| | |
|---|---|
| Markup | HTML5 (`index.html`) |
| Styling | Hand-written CSS in `styles.css` (custom properties, Grid, Flexbox) |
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
