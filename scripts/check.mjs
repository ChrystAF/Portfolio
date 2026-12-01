// Structure, facts and security check for every page. Run: node scripts/check.mjs
import { readFileSync, existsSync } from "node:fs";

const PAGES = ["index.html", "experience.html", "labs.html", "skills.html", "contact.html"];
const read = (f) => readFileSync(new URL("../" + f, import.meta.url), "utf8");
const pages = Object.fromEntries(PAGES.map((f) => [f, read(f)]));
const all = Object.values(pages).join("\n");
const fails = [];
const ok = (cond, msg) => { if (!cond) fails.push(msg); };

ok(existsSync(new URL("../styles.css", import.meta.url)), "missing styles.css");

// Old one-page anchors still exist somewhere (app.js redirects index.html#id to the right page)
const ids = ["home", "about", "whoami", "certs", "skills", "experience", "path", "labs", "projects", "attack", "contact"];
for (const id of ids) ok(all.includes(`id="${id}"`), `missing id #${id}`);

const facts = ["30+ tickets a week", "95% satisfaction rate", "100+ campus devices", "May 2026", "June 28, 2027",
  "(412) 320-6422", "afangbedjichryst05@gmail.com", "certs.ine.com/3f45515a", "T1595", "T1078", "CyberForce", "Pitt Ohio"];
for (const f of facts) ok(all.includes(f), `missing fact: ${f}`);

ok(!/aspiring/i.test(all), 'contains "aspiring"');
ok((all.match(/class="logo[ "]/g) || []).length >= 8, "fewer than 8 tool logos");

for (const [name, html] of Object.entries(pages)) {
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    ok(/\bsrc=/.test(m[1]) && m[2].trim() === "", `${name}: inline or src-less <script>`);
    ok(!/src=["']?https?:/.test(m[1]), `${name}: external script`);
  }
  ok(html.includes("script-src 'self'"), `${name}: CSP lost script-src 'self'`);
  ok(html.includes('href="styles.css'), `${name}: not linked to styles.css`);
  ok(html.includes('id="totop"'), `${name}: missing back-to-top`);
  ok(html.includes('class="site-header"'), `${name}: missing header`);
  for (const p of PAGES.slice(1)) ok(html.includes(`href="${p}"`), `${name}: nav missing link to ${p}`);
  const current = (html.match(/aria-current="page"/g) || []).length;
  ok(current === (name === "index.html" ? 0 : 1), `${name}: expected ${name === "index.html" ? 0 : 1} current nav link, got ${current}`);
  // the lightbox opens from cert links and cert images, so those pages need the dialog
  if (/class="cert-(img|link)"/.test(html)) ok(html.includes('id="lightbox"'), `${name}: cert links but no lightbox`);
}

if (fails.length) { console.error("FAIL\n- " + fails.join("\n- ")); process.exit(1); }
console.log("PASS");
