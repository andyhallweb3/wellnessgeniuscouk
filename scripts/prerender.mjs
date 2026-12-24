import { mkdirSync, readFileSync, writeFileSync, copyFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { JSDOM } from "jsdom";

const dom = new JSDOM("<!DOCTYPE html><html><body></body></html>", {
  url: "https://wellnessgenius.co.uk/",
  pretendToBeVisual: true,
});

const { window } = dom;

function setGlobal(name, value) {
  Object.defineProperty(globalThis, name, {
    configurable: true,
    writable: true,
    value,
  });
}

setGlobal("window", window);
setGlobal("document", window.document);
setGlobal("navigator", window.navigator);
setGlobal("localStorage", window.localStorage);
setGlobal("sessionStorage", window.sessionStorage);
setGlobal("location", window.location);
setGlobal("HTMLElement", window.HTMLElement);
setGlobal("Node", window.Node);
setGlobal("getComputedStyle", window.getComputedStyle.bind(window));
setGlobal("requestAnimationFrame", window.requestAnimationFrame.bind(window));
setGlobal("cancelAnimationFrame", window.cancelAnimationFrame.bind(window));

const ROUTES = [
  "/",
  "/ai-payback-audit",
  "/pulse",
  "/services",
  "/insights",
  "/news",
  "/briefing",
  "/resources",
  "/ai-readiness",
  "/newsletter",
  "/speaker-kit",
  "/sectors",
  "/sectors/hotels-spas",
  "/sectors/fitness",
  "/sectors/clinics",
  "/sectors/country-clubs",
  "/privacy",
  "/terms",
  "/cookies",
  "/privacy-playbook",
  "/privacy-readiness",
  "/cv-score",
];

const templatePath = "dist/index.html";
if (!existsSync(templatePath)) {
  throw new Error("dist/index.html is missing. Run vite build first.");
}

copyFileSync(templatePath, "dist/spa.html");
const template = readFileSync(templatePath, "utf8");

const serverEntry = pathToFileURL(join(process.cwd(), "dist-ssr/entry-server.js")).href;
const { render } = await import(serverEntry);

const ROUTE_META = {
  "/": {
    title: "Wellness Genius | Independent AI payback audits for gym, spa and hotel operators",
    description: "Independent AI and software payback audits for gym, spa and hotel operators. Find out what is earning its keep, what to fix first and what to cut.",
  },
  "/ai-payback-audit": {
    title: "AI Payback Audit | Wellness Genius",
    description: "An independent 10-working-day audit for multi-site gym, spa and hotel operators. See what to keep, fix or cut, then take the first step into PULSE.",
  },
  "/pulse": {
    title: "PULSE: measurable AI for hospitality and wellness | Wellness Genius",
    description: "A five-phase way for hotels, spas, clubs and clinics to get a measured commercial return from AI, from one metric to the whole estate.",
  },
  "/services": {
    title: "PULSE: measurable AI for hospitality and wellness | Wellness Genius",
    description: "A five-phase way for hotels, spas, clubs and clinics to get a measured commercial return from AI, from one metric to the whole estate.",
  },
  "/insights": {
    title: "Articles | Wellness Genius",
    description: "Wellness Genius Briefing issues, guides and explainers on wellness, hospitality and AI.",
  },
  "/news": {
    title: "News and Operator Intel | Wellness Genius",
    description: "Scored wellness, hospitality and AI news for operators.",
  },
  "/briefing": {
    title: "Wellness Genius Briefing | Wellness Genius",
    description: "The weekly Wellness Genius Briefing from Andy Hall on wellness, hospitality and AI.",
  },
  "/resources": {
    title: "Free resources | Wellness Genius",
    description: "Free playbooks, checklists and tools for wellness, hospitality and fitness leaders.",
  },
  "/ai-readiness": {
    title: "AI Readiness Score | Wellness Genius",
    description: "Free AI Readiness Score for wellness, hospitality and fitness operators.",
  },
  "/newsletter": {
    title: "Wellness Genius Briefing | Weekly intelligence for operators",
    description: "The weekly Wellness Genius Briefing for gym, spa and hotel operators.",
  },
  "/speaker-kit": {
    title: "Speaker Kit: Andy Hall | Wellness Genius",
    description: "Book Andy Hall for keynotes, workshops and panels on AI and wellness operations.",
  },
  "/sectors": {
    title: "By sector | Wellness Genius",
    description: "News, articles and tools for hotels and spas, fitness, clinics and country clubs.",
  },
  "/cv-score": {
    title: "Score your CV for hospitality, fitness and wellness roles | Wellness Genius",
    description: "For people working in hotels, spas, gyms, clinics and clubs. Upload a CV and get a score out of 10, with the fixes to make first.",
  },
  "/sectors/hotels-spas": {
    title: "Hotels and spas | Wellness Genius",
    description: "News, articles and tools for hotel and spa operators.",
  },
  "/sectors/fitness": {
    title: "Fitness | Wellness Genius",
    description: "News, articles and tools for gym and fitness operators.",
  },
  "/sectors/clinics": {
    title: "Clinics | Wellness Genius",
    description: "News, articles and tools for wellness clinic operators.",
  },
  "/sectors/country-clubs": {
    title: "Country clubs | Wellness Genius",
    description: "News, articles and tools for country club operators.",
  },
  "/privacy": {
    title: "Privacy Policy | Wellness Genius",
    description: "How Wellness Genius collects, uses and protects personal data.",
  },
  "/terms": {
    title: "Terms of Service | Wellness Genius",
    description: "Terms of service for Wellness Genius.",
  },
  "/cookies": {
    title: "Cookie Policy | Wellness Genius",
    description: "How Wellness Genius uses cookies.",
  },
  "/privacy-playbook": {
    title: "Privacy Playbook | Wellness Genius",
    description: "Guidance on data, consent and AI for wellness operators.",
  },
  "/privacy-readiness": {
    title: "Privacy Readiness Check | Wellness Genius",
    description: "Check your data and AI privacy basics.",
  },
};

function escapeAttr(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
}

function applyRouteMeta(html, route) {
  const meta = ROUTE_META[route] ?? {
    title: "Wellness Genius",
    description: "Independent AI and software payback audits for gym, spa and hotel operators.",
  };
  const canonical = `https://wellnessgenius.co.uk${route === "/" ? "/" : route}`;
  const title = escapeAttr(meta.title);
  const description = escapeAttr(meta.description);
  let next = html;
  next = next.replace(/<title>[\s\S]*?<\/title>/, `<title>${meta.title}</title>`);
  next = next.replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${description}" />`);
  next = next.replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${title}" />`);
  next = next.replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${description}" />`);
  next = next.replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonical}" />`);
  next = next.replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${title}" />`);
  next = next.replace(/<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${description}" />`);
  next = next.replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonical}" />`);
  return next;
}

function injectRoot(html, appHtml) {
  if (!html.includes('<div id="root"></div>')) {
    throw new Error("SPA shell is missing an empty root div");
  }
  return html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
}

function outputPath(route) {
  if (route === "/") return "dist/index.html";
  return join("dist", route.replace(/^\//, ""), "index.html");
}

for (const route of ROUTES) {
  const renderRoute = route === "/services" ? "/pulse" : route;
  window.history.replaceState({}, "", renderRoute);
  const { html, helmet } = render(renderRoute);
  if (!html || html.length < 200) {
    throw new Error(`Prerender for ${route} produced too little HTML`);
  }
  let page = injectRoot(template, html);
  page = applyRouteMeta(page, route);
  if (helmet?.title?.toString) {
    const helmetTitle = helmet.title.toString();
    if (helmetTitle) page = page.replace(/<title>[\s\S]*?<\/title>/, helmetTitle);
  }
  const file = outputPath(route);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page);
  console.log(`Prerendered ${route} -> ${file} (${html.length} chars)`);
}

console.log("Wrote dist/spa.html as the client-side fallback shell");
window.close();
process.exit(0);
