# Chryst Afangbedji: Personal Résumé Site

A fast, single-page portfolio and résumé site for an aspiring **SOC / Cybersecurity Analyst** working toward **security engineering**. There is no build step and no dependencies: just `index.html` and `app.js`, which you can drop on any static host.

**Live site:** https://chrystaf.github.io/Portfolio/

<!-- Add a screenshot: save one to docs/preview.png, then uncomment the next line.
![Site preview](docs/preview.png)
-->


## About

I'm a cybersecurity student at Slippery Rock University (NSA CAE program) with hands-on SOC experience from an enterprise internship and home labs built around Splunk and Microsoft Sentinel. This repo hosts my personal site: experience, certifications, and the labs I've built.

## Highlights

- **One page at a time:** five views (`#home`, `#about`, `#experience`, `#labs`, `#contact`) with a side panel; older links like `#certs` still jump to the right spot and previous / next links, so nothing is buried in a long scroll.
- **Certificates on the page:** the eJPT and Security+ certificates display in the about view and open full size in a lightbox.
- **MITRE ATT&CK coverage map:** the techniques I've executed or detected, each tied to the lab or job where it happened.
- **SOC alert feed:** the hero replays simulated detections from my home labs (Snort, Sentinel, Mimecast, Splunk).
- **Zero dependencies:** plain semantic HTML and CSS plus one small vanilla-JS file, so it loads instantly.
- **Security-hardened:** strict Content Security Policy, no inline scripts, `noopener noreferrer` on outbound links, HTTPS-only. See [SECURITY.md](SECURITY.md).
- **Dark by default:** an editor-style dark theme, with an opt-in light theme (saved to `localStorage`).
- **Responsive:** works from a 400px phone to a wide desktop, with no horizontal scroll.
- **Accessible:** keyboard focus states, active-section nav, reduced-motion support, strong contrast in both themes.

## Tech

| | |
|---|---|
| Markup | HTML5 (`index.html`) |
| Styling | Hand-written CSS (custom properties, Grid, Flexbox) |
| Behavior | Vanilla JS (`app.js`): theme toggle, page-by-page views, active nav, certificate lightbox |
| Fonts | IBM Plex Sans + IBM Plex Mono (Google Fonts) |
| Security | Content Security Policy, `noopener noreferrer`, HTTPS |
| Hosting | GitHub Pages |

## License

Code is released under the [MIT License](LICENSE). Résumé content and personal information are © Chryst Afangbedji.

## Contact

- Email: afangbedjichryst05@gmail.com
- LinkedIn: [in/chryst-afangbedji](https://www.linkedin.com/in/chryst-afangbedji)
- GitHub: [@ChrystAF](https://github.com/ChrystAF)
