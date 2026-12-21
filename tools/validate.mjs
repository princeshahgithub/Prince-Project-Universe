import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(join(root, path), "utf8");
const html = read("docs/index.html");
const bundle = read("docs/three.bundle.js");
const readme = read("README.md");
let checks = 0;
let failures = 0;

function check(name, condition) {
  checks += 1;
  if (!condition) {
    failures += 1;
    console.error("FAIL " + name);
  }
}

const repos = [
  "C-Projects",
  "JAVA-Projects",
  "Cpp-Projects",
  "HTML-CSS-Basic-Codes",
  "RSI-INDICATOR",
  "Ansi-C",
  "OBLIVIONX-AI",
  "Expense-Tracker-",
  "TypeLite",
  "Apex-Gym",
  "BrewAndBean"
];
for (const repo of repos) {
  check("repo link " + repo, html.includes("https://github.com/princeshahgithub/" + repo));
  check("readme repo " + repo, readme.includes(repo));
}
check("eleven repositories claim", /eleven/i.test(html) && readme.includes("eleven finished repositories"));
check("27 live demos claim", html.includes("27 live") && readme.includes("27 live demos"));
check("40 explorer entries", html.includes('data-filter="All"') && html.includes('<span class="count">40</span>'));
check("12 flagships", html.includes('id="flagship-toggle"') && html.includes('<span class="count">12</span>'));

const demos = [
  "https://princeshahgithub.github.io/C-Projects/",
  "https://princeshahgithub.github.io/JAVA-Projects/",
  "https://princeshahgithub.github.io/JAVA-Projects/tic-tac-toe.html",
  "https://princeshahgithub.github.io/Cpp-Projects/",
  "https://princeshahgithub.github.io/RSI-INDICATOR/",
  "https://princeshahgithub.github.io/OBLIVIONX-AI/",
  "https://princeshahgithub.github.io/Expense-Tracker-/",
  "https://princeshahgithub.github.io/TypeLite/",
  "https://princeshahgithub.github.io/Apex-Gym/",
  "https://princeshahgithub.github.io/BrewAndBean/"
];
for (const demo of demos) check("demo link " + demo, html.includes(demo));

for (const name of ["BrewAndBean", "Apex-Gym", "TypeLite"]) {
  check(name + " present", html.split(name).length > 3);
  check(name + " filter", html.includes('data-filter="' + (name === "Apex-Gym" ? "Apex" : name) + '"'));
}
check("search input", html.includes('id="search"') && html.includes('type="search"'));
check("clear search", html.includes('id="clear-search"'));
check("filter buttons", (html.match(/class="filter-btn/g) || []).length >= 12);
check("search state", html.includes("query") && html.includes("flagshipsOnly"));
check("empty state", html.includes('id="empty-text"'));
check("three bundle referenced versioned", html.includes('src="three.bundle.js?v=1"'));
check("three bundle global", bundle.includes("globalThis.THREE"));
check("three fallback", html.includes('typeof THREE === "undefined"'));
check("license notice file", existsSync(join(root, "docs/THREE-LICENSE.txt")));
check("qwerty excluded", !/qwerty/i.test(html + readme + bundle));
check("no html comments", !html.includes("<!--"));
check("no block comments", !html.includes("/*") && !bundle.includes("/*"));
const authoredScripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((match) => match[1]).join("\n");
check("no authored line comments", !authoredScripts.split("\n").some((line) => /^\s*\/\//.test(line)));
check("no emojis", !/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(html + readme));
check("no secret assignments", !/(api[_-]?key|secret|token|password)\s*[:=]\s*["'][^"']{8,}["']/i.test(html + readme));
check("no private keys", !html.includes("BEGIN") || !/BEGIN [A-Z ]*PRIVATE KEY/.test(html + bundle));
check("no data script bundle", !html.includes("data:application/javascript;base64"));
check("title", html.includes("<title>Prince Project Universe</title>"));
check("pages path documented", readme.includes("main") && readme.includes("docs"));
check("validator documented", readme.includes("node tools/validate.mjs"));

console.log(checks + " checks, " + failures + " failures");
if (failures > 0) process.exit(1);
