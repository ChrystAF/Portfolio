// Structure, facts and security check for index.html. Run: node scripts/check.mjs
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const fails = [];
const ok = (cond, msg) => { if (!cond) fails.push(msg); };

const ids = ["home", "about", "whoami", "certs", "skills", "experience", "path", "labs", "projects", "attack", "contact"];
for (const id of ids) ok(html.includes(`id="${id}"`), `missing id #${id}`);

const order = ["home", "experience", "labs", "about", "contact"].map((id) => html.indexOf(`id="${id}"`));
ok(order.every((p, i) => p > -1 && (i === 0 || p > order[i - 1])), "top-level order must be home, experience, labs, about, contact");

const facts = ["30+ tickets a week", "95% satisfaction rate", "100+ campus devices", "May 2026", "June 28, 2027",
  "(412) 320-6422", "afangbedjichryst05@gmail.com", "certs.ine.com/3f45515a", "T1595", "T1078", "CyberForce", "Pitt Ohio"];
for (const f of facts) ok(html.includes(f), `missing fact: ${f}`);

ok(!/aspiring/i.test(html), 'contains "aspiring"');
ok(!html.includes('id="feed"'), "simulated feed still present");
ok(!html.includes('class="side"'), "side panel still present");

for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
  ok(/\bsrc=/.test(m[1]) && m[2].trim() === "", "inline or src-less <script>");
  ok(!/src=["']?https?:/.test(m[1]), "external script");
}
ok(html.includes("script-src 'self'"), "CSP lost script-src 'self'");

ok(html.includes('id="totop"'), "missing back-to-top");
ok(html.includes('id="ghlist"') && html.includes("https://github.com/ChrystAF/Portfolio"), "missing GitHub strip");
ok(/connect-src [^;]*https:\/\/api\.github\.com/.test(html), "CSP must allow the GitHub API for the repo strip");
ok(html.includes('class="site-header"'), "missing sticky header");
ok((html.match(/class="logo"/g) || []).length >= 8, "fewer than 8 tool logos");

if (fails.length) { console.error("FAIL\n- " + fails.join("\n- ")); process.exit(1); }
console.log("PASS");
