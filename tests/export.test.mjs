import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const base = "https://www.sgengineered.in";
const read = path => readFileSync(join("dist", path), "utf8");
const files = new Set(readdirSync("dist", { recursive: true })
  .filter(file => statSync(join("dist", file)).isFile())
  .map(file => file.replaceAll("\\", "/")));

// These are public URL contracts, independent of the implementation registry.
const routes = new Map([
  ["/", ["Professional History", "Core Competencies", "Academic Core", "Certifications", 'id="contact"']],
  ["/projects/", ["Engineering", "Professional Projects", "Personal Projects", 'id="static"', "AI-augmented"]],
  ["/projects/professional/", ["Professional Projects", "Ashwamedh Motors", "My contribution"]],
  ["/projects/tenderlink-platform/", ["TenderLink", "Business context", "Engineering case studies", "Design targets"]],
  ["/projects/personal/", ["Personal Projects", "Pre-release", "Who it serves"]],
  ["/projects/personal-finance-tracker-platform/", ["Personal Finance Tracker Platform", "Pre-release", "Worked examples", "Local testing and review"]],
  ["/contact/", ["Let’s build something", "unexpected.", "Java full-stack", "Write to me"]],
]);

const documents = new Map([...routes.keys()].map(path => [path, read(path.slice(1) + "index.html")]));
documents.set("/404.html", read("404.html"));

test("both contact surfaces export a labeled form and a working email alternative before hydration", () => {
  for (const path of ["/", "/contact/"]) {
    const main = documents.get(path).match(/<main\b[^>]*>([\s\S]+?)<\/main>/)[1];
    const area = path === "/" ? main.slice(main.indexOf('id="contact"')) : main;
    assert.match(area, /href="mailto:[^"]+@[^"]+"/);
    assert.match(area, /The message form requires JavaScript/);
    assert.match(area, /Pune, Maharashtra, India/);
    const [form] = area.match(/<form\b[\s\S]+?<\/form>/g);
    assert.match(form, /interactive-only/);
    assert.match(form, /method="post"/);
    for (const name of ["username", "email", "message"]) {
      const [control] = form.match(new RegExp(`<(?:input|textarea) [^>]*name="${name}"[^>]*>`));
      const id = control.match(/ id="([^"]+)"/)[1];
      assert.ok(form.includes(`for="${id}"`), name);
      assert.match(control, /required/);
    }
    assert.match(form, /<input [^>]*name="botField"/);
    assert.match(form, /<button [^>]*type="submit"[^>]*disabled/);
    assert.doesNotMatch(area, /Message sent/);
    if (path === "/contact/") {
      assert.match(area, /class="copper-loop"/);
      assert.match(area, /href="https:\/\/github\.com\//);
      assert.match(area, /href="https:\/\/www\.linkedin\.com\/in\//);
    }
  }
});

test("homepage exports six linked layers, direct project access and the engineer's credentials", () => {
  const main = documents.get("/").match(/<main\b[^>]*>([\s\S]+?)<\/main>/)[1];
  const intro = main.slice(0, main.indexOf('<figure class="architecture"'));
  for (const url of ["/projects", "/projects/tenderlink-platform", "/projects/personal-finance-tracker-platform",
    "/assets/Resume-Pappu_Kumar.pdf", "#contact"]) {
    assert.ok(intro.includes(`href="${url}"`), url);
  }
  for (const id of ["interface", "api", "security", "logic", "data", "cloud"]) {
    assert.ok(main.includes(`data-board="${id}"`), id);
    assert.ok(main.includes(`href="#layer-${id}"`), id);
    assert.ok(main.includes(`id="layer-${id}"`), id);
  }
  for (const content of ["Pappu Kumar", "profile.png", "Conceptual software architecture", "Professional Summary",
    "Featured projects", "Pre-release", "Static Projects", "Junior Software Engineer", "Full-Stack Developer Intern",
    "AI-Assisted Engineering Workflow", "Master of Computer Applications", "Cloud Computing", "mailto:"]) {
    assert.ok(main.includes(content), content);
  }
  assert.equal(main.match(/<details\b/g)?.length, 3);
});

test("TenderLink ships a readable case study with or without the interactive map", () => {
  const main = documents.get("/projects/tenderlink-platform/").match(/<main\b[^>]*>([\s\S]+?)<\/main>/)[1];
  const [header, study] = main.split('id="canvas"');
  for (const item of ["Ashwamedh Motors Pvt. Ltd.", "completed", "<h1>TenderLink</h1>", "expert assessments",
    'href="https://etenderlink.com/"', 'href="/projects/professional"', '#case-study"']) {
    assert.ok(header.includes(item), item);
  }
  for (const id of ["overview", "features", "architecture", "technology", "engineering", "delivery", "outcomes"]) {
    assert.ok(study.includes(`id="${id}"`) && study.includes(`#${id}"`), id);
  }
  assert.equal(study.match(/<details id="[^"]+"><summary>/g)?.length, 16);
  for (const item of ["Implementation", "Impact", "Domain modules", "Risk", "Approach", "Tradeoff", "Outcome",
    "Design targets", "Production measurements are unavailable", 'id="version-bound-evidence"']) {
    assert.ok(study.includes(item), item);
  }
  assert.doesNotMatch(main, /tl-viewport|tl-sheet|SG\/OS/);
});

test("the museum exports direct destinations, exhibit notes and the original bookmarks", () => {
  const main = documents.get("/projects/").match(/<main\b[^>]*>([\s\S]+?)<\/main>/)[1];
  assert.match(main, /Software Engineering <span>Museum<\/span>/);
  assert.match(main, /id="major-projects"/);
  assert.match(main, /id="static"/);
  const resumeLinks = [...main.matchAll(/<a\b[^>]*href="\/assets\/Resume-Pappu_Kumar\.pdf"[^>]*>.*?<\/a>/g)];
  assert.ok(resumeLinks.some(([link]) => link.includes(" download") && link.includes("Download Resume")));
  assert.ok(resumeLinks.some(([link]) => link.includes('target="_blank"') && link.includes("Print Resume")));
  const categories = main.match(/<nav\b[^>]*aria-label="Project categories"[^>]*>([\s\S]+?)<\/nav>/)?.[1];
  for (const path of ["/projects/professional", "/projects/personal", "/projects#static"]) {
    assert.ok(categories?.includes(`href="${path}"`), path);
  }
  const exhibits = [...main.matchAll(/<article class="exhibit" id="([^"]+)"[^>]*>([\s\S]+?)<\/article>/g)];
  const index = new Map(exhibits.map(([, id, html]) => [id, html]));
  for (const [id, path, expected] of [
    ["professional", "/projects/tenderlink-platform", ["TenderLink", "Completed", "Ashwamedh Motors", "Spring Boot", "https://etenderlink.com/", "tenderlink-cover"]],
    ["personal", "/projects/personal-finance-tracker-platform", ["Personal Finance Tracker Platform", "Pre-release", "synthetic data", "Request access", 'href="/contact"', "budget-month-desktop"]],
    ["prototypes", "/projects#static", ["AI-augmented", "15 companies", "24 websites", "Browse collection"]],
  ]) {
    const html = index.get(id);
    const stage = html?.match(/<a\b[^>]*class="gallery-stage"[^>]*>/)?.[0];
    assert.ok(stage?.includes(`href="${path}"`), id);
    assert.match(html, /<img\b[^>]*class="sculpture"[^>]*src="\/assets\/museum\//, id);
    assert.match(html, /<summary\b/, id);
    const actions = html.match(/<div class="project-actions[^>]*>([\s\S]+?)<\/div>/)?.[1];
    assert.ok(actions?.includes(`href="${path}"`), id);
    for (const text of expected) assert.ok(html.includes(text), `${id} needs ${text}`);
  }
});

test("the static collection exports all 15 companies and 24 website links without scripting", () => {
  const html = documents.get("/projects/").split('id="static"')[1].split("</section>")[0];
  assert.match(html, /AI-augmented rapid prototyping/);
  const [preview, index] = html.split('class="static-only collection-index"');
  assert.equal(preview.match(/class="company-entry"/g)?.length, 12);
  assert.equal(index.match(/<article>/g)?.length, 15);
  const links = [...index.matchAll(/<a\b[^>]*href="(https:\/\/[^"]+)"[^>]*>/g)];
  assert.equal(links.length, 24);
  assert.equal(new Set(links.map(([, href]) => href)).size, 24);
  for (const [link] of links) assert.match(link, /rel="noopener noreferrer"/);
  assert.doesNotMatch(html, /tenderlink\.tech|deelhub\.(?:site|in|org|xyz|buzz|shop)\b/);
});

test("the professional index opens the displayed PNG and links directly to the case study", () => {
  const main = documents.get("/projects/professional/").match(/<main\b[^>]*>([\s\S]+?)<\/main>/)[1];
  const study = documents.get("/projects/tenderlink-platform/");
  const tag = main.match(/<img [^>]*src="\/assets\/tenderlink-cover-[^"]+\.png"[^>]*>/)?.[0];
  assert.ok(tag, "Missing TenderLink landing-page image");
  const picture = tag.match(/src="([^"]+)"/)[1];
  assert.ok(main.includes(`href="${picture}"`) && study.includes(`src="${picture}"`));
  const png = readFileSync(join("dist", picture));
  assert.deepEqual(png, readFileSync("src/data/tenderlink/tenderlink-cover.png"));
  assert.ok(tag.includes(`width="${png.readUInt32BE(16)}"`) && tag.includes(`height="${png.readUInt32BE(20)}"`));
  assert.match(tag, /alt="TenderLink homepage/);
  for (const value of ["TenderLink", "My contribution", "Ashwamedh Motors Pvt. Ltd.", "completed", "Spring Boot",
    "PostgreSQL", "Tender workflow", "https://etenderlink.com/", 'href="/projects#major-projects"']) {
    assert.ok(main.includes(value), value);
  }
  for (const id of ["tender-discovery", "human-assessments", "assistance-cases"]) {
    assert.ok(main.includes(`src="/assets/professional/${id}.svg"`), id);
    assert.ok(study.includes(`<details id="${id}">`), id);
  }
  for (const fragment of ["", "#features", "#tender-discovery", "#human-assessments", "#assistance-cases",
    "#architecture", "#technology", "#engineering"]) {
    assert.ok(main.includes(`href="/projects/tenderlink-platform${fragment}"`), fragment);
  }
  assert.doesNotMatch(main, /Finance Tracker|SG\/OS|<details\b|Design targets|editorialMetadata/);
});

test("SG/OS exports the project, contact action, preview and six direct topic links", () => {
  const main = documents.get("/projects/personal/").match(/<main\b[^>]*>([\s\S]+?)<\/main>/)[1];
  const path = "/projects/personal-finance-tracker-platform";
  const detail = documents.get(path + "/");
  const dock = main.match(/<nav\b[^>]*aria-label="Explore Finance Tracker"[^>]*>([\s\S]+?)<\/nav>/)?.[1];
  assert.equal(dock?.match(/<a\b/g)?.length, 6);
  for (const topic of ["scenarios", "features", "engineering", "technology", "testing", "screenshots"]) {
    assert.ok(dock.includes(`href="${path}#${topic}"`), topic);
    assert.ok(detail.includes(`id="${topic}"`), topic);
  }
  for (const text of ["SG/OS", "Independent project", "Personal Finance Tracker Platform", "Pre-release",
    "Local preview with synthetic data", 'href="/projects#major-projects"', `href="${path}"`,
    'href="/contact"', "Request access"]) {
    assert.ok(main.includes(text), text);
  }
  const picture = main.match(/<img [^>]*src="(\/assets\/budget-month-desktop-[^"]+\.png)"/)?.[1];
  assert.ok(picture && main.includes(`href="${picture}"`));
  assert.doesNotMatch(main, /TenderLink|tl-canvas|Completed/);
});

test("the SG/OS export contains the full readable article and six linked previews", () => {
  const html = documents.get("/projects/personal-finance-tracker-platform/");
  const article = html.match(/<main\b[^>]*>([\s\S]+?)<\/main>/)[1];
  for (const text of ["SG/OS", 'data-mode="article"', "Dinner for three", "₹1,200", "₹400", "₹800",
    "₹333.34, ₹333.33 and ₹333.33", "Pre-release", "synthetic data", "Remaining review",
    "Earlier studies on separate builds", "Independent engineering and test review", 'href="/contact"',
    'href="/projects/personal"', 'href="#split-bill"', 'href="#capability-shared-costs"']) {
    assert.ok(article.includes(text), text);
  }
  assert.equal(article.match(/id="capability-/g)?.length, 36);
  assert.equal(article.match(/id="group-/g)?.length, 7);
  assert.equal(article.match(/id="shot-/g)?.length, 6);
  assert.equal(article.match(/<img [^>]*loading="lazy"/g)?.length, 6);
  assert.doesNotMatch(article, /TenderLink|Completed|tl-canvas/);
});

test("the shared shell and the route palette are available before hydration", () => {
  const environments = {
    "/": "cinematic",
    "/projects/": "museum",
    "/projects/professional/": "professional",
    "/projects/tenderlink-platform/": "professional",
    "/projects/personal/": "personal",
    "/projects/personal-finance-tracker-platform/": "personal",
    "/contact/": "contact",
    "/404.html": "cinematic",
  };
  for (const [path, html] of documents) {
    assert.ok(html.match(/<html\b[^>]*>/)?.[0].includes(`data-environment="${environments[path]}"`), path);
    assert.ok(html.includes('href="#main">Skip to content</a>'), path);
    assert.equal(html.match(/<main\b/g)?.length, 1, path);
    assert.match(html, /<main id="main" tabindex="-1"/);
    const header = html.match(/<header class="site-header">([\s\S]+?)<\/header>/)?.[1];
    const footer = html.match(/<footer class="site-footer">([\s\S]+?)<\/footer>/)?.[1];
    for (const section of [header, footer]) {
      for (const url of ["/", "/projects", "/contact", "/assets/Resume-Pappu_Kumar.pdf",
        "https://github.com/pkr-9", "https://www.linkedin.com/in/kmr-gpt"]) {
        assert.ok(section?.includes(`href="${url}"`), `${path} needs ${url}`);
      }
    }
    assert.doesNotMatch(html, /pappu-kumar-2178ab287|sticky-bg\.png|fonts\.googleapis\.com/);
  }
});

test("local variable fonts include their licenses and resolve from the exported stylesheet", () => {
  const css = [...files].filter(file => file.endsWith(".css")).map(read).join("\n");
  const fonts = [...files].filter(file => file.endsWith(".woff2"));
  assert.equal(fonts.length, 4);
  for (const family of ["inter", "jetbrains-mono", "space-grotesk", "playfair-display"]) {
    const asset = fonts.find(path => path.startsWith(`assets/${family}-latin-wght-normal-`));
    assert.ok(asset && css.includes("/" + asset), family);
    assert.match(read(`assets/${family}-OFL.txt`), /SIL Open Font License, Version 1\.1/i);
  }
});

test("each document starts with only its own page code, styles and critical fonts", () => {
  const entries = new Map([
    ["/", "Home"], ["/projects/", "Projects"], ["/contact/", "Contact"],
    ["/projects/professional/", "ProfessionalProjects"], ["/projects/tenderlink-platform/", "TenderLink"],
    ["/projects/personal/", "PersonalProjects"], ["/projects/personal-finance-tracker-platform/", "FinanceTracker"],
  ]);
  for (const [path, name] of entries) {
    const head = documents.get(path).split("</head>")[0];
    const assets = [...head.matchAll(/(?:href|src)="\/assets\/([^"]+)"/g)].map(match => match[1]);
    for (const page of entries.values()) {
      for (const kind of [".js", ".css"]) {
        // The launcher and workspace intentionally share the SG/OS stylesheet.
        if (page === "PersonalProjects" && kind === ".css") continue;
        assert.equal(assets.some(asset => asset.startsWith(page + "-") && asset.endsWith(kind)),
          name === page, `${path} loading ${page}${kind}`);
      }
    }
    assert.equal(assets.some(asset => asset.startsWith("personal-") && asset.endsWith(".css")),
      name === "PersonalProjects" || name === "FinanceTracker");
    assert.equal(head.includes("/assets/ContactForm-"), path === "/" || path === "/contact/");
    assert.equal(head.includes("/assets/playfair-display-"), path === "/projects/" || path === "/contact/");
    assert.doesNotMatch(head, /\/assets\/EngineeringCanvas-/);
    assert.match(head, /rel="preload" as="font"/);
  }
  assert.doesNotMatch(documents.get("/404.html"), /rel="modulepreload"|<script type="module"/);
});

test("exported portraits and company marks fit their display slots", () => {
  const marks = [...files].filter(file => file.startsWith("assets/clientlogo/") && file.endsWith(".png"));
  assert.ok(marks.length > 0);
  for (const file of [...marks, "assets/images/profile.png", "assets/images/logo.png"]) {
    const image = readFileSync(join("dist", file));
    assert.equal(image.toString("ascii", 1, 4), "PNG");
    assert.ok(Math.max(image.readUInt32BE(16), image.readUInt32BE(20)) <= 216, file);
  }
});

test("every route exports visible HTML, local styles, browser code and consistent metadata", () => {
  const titles = new Set();
  for (const [path, expected] of routes) {
    const html = documents.get(path);
    const body = html.match(/<main\b[^>]*>([\s\S]+?)<\/main>/)?.[1];
    assert.ok(body, path);
    assert.equal(body.match(/<h1\b/g)?.length, 1, path);
    for (const text of expected) assert.ok(body.includes(text), `${path} needs ${text}`);
    assert.doesNotMatch(html, /style="[^"]*opacity:\s*0(?:;|")/, path);
    assert.match(html, /<link[^>]*rel="stylesheet"[^>]*href="\/assets\/[^"]+\.css"/, path);
    assert.match(html, /<script type="module"[^>]*src="\/assets\/[^"]+\.js"/, path);
    const title = html.match(/<title>(.+?)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(title && description, path);
    titles.add(title);
    assert.ok(html.includes(`rel="canonical" href="${base}${path}"`), path);
    assert.ok(html.includes(`property="og:url" content="${base}${path}"`), path);
    assert.ok(html.includes(`property="og:title" content="${title}"`), path);
    assert.ok(html.includes(`name="twitter:description" content="${description}"`), path);
    assert.ok(html.includes('name="robots" content="index, follow"'), path);
  }
  assert.equal(titles.size, routes.size);
  assert.match(documents.get("/"), /"@type": "Person"/);
});

test("all local links, fragments, script URLs, media and manifest icons exist with exact casing", () => {
  for (const [path, html] of documents) {
    for (const [, attribute, value] of html.matchAll(/\b(src|href)="([^"]+)"/g)) {
      const url = new URL(value, base + path);
      if (url.origin !== base) {
        assert.equal(attribute, "href", `External dependency ${value}`);
        continue;
      }
      const asset = decodeURIComponent(url.pathname.slice(1));
      const route = url.pathname.endsWith("/") ? url.pathname : url.pathname + "/";
      if (files.has(asset)) continue;
      const target = documents.get(route);
      assert.ok(target, `Unresolved URL ${value} from ${path}`);
      if (url.hash) assert.ok(target.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), value);
    }
  }
  for (const icon of JSON.parse(read("site.webmanifest")).icons) {
    assert.ok(files.has(icon.src.slice(1)), icon.src);
  }
  assert.ok(files.has("assets/Resume-Pappu_Kumar.pdf"));
  assert.match(documents.get("/projects/"), /href="https:\/\/etenderlink\.in/);
  assert.match(documents.get("/projects/"), /href="https:\/\/bhairavnath-skyline\.vercel\.app/);
  assert.equal(documents.get("/projects/personal-finance-tracker-platform/").match(/<img [^>]+src="\/assets\/(budget-|staff-)/g)?.length, 6);
});

test("sitemap contains every canonical page once and the independent error document stays out of search", () => {
  const urls = [...read("sitemap.xml").matchAll(/<loc>(.+?)<\/loc>/g)].map(match => match[1]);
  assert.deepEqual(urls.sort(), [...routes.keys()].map(path => base + path).sort());
  assert.ok(read("robots.txt").includes("Sitemap: " + base + "/sitemap.xml"));
  const missing = documents.get("/404.html");
  assert.match(missing, /noindex, nofollow/);
  assert.match(missing, /Return to Home/);
  assert.doesNotMatch(missing, /script type="module"/);
});

test("only the browser-facing build is published", () => {
  for (const file of files) {
    assert.doesNotMatch(file, /(^|\/)(\.env|node_modules|dist-ssr|src\/)|\.(?:tsx?|mjs|map|json)$/, file);
    if (/\.(?:html|js|css|svg|xml)$/.test(file)) {
      assert.doesNotMatch(read(file), /editorialMetadata|publicationNotes|sourceFiles|docs\/portfolio\/|TenderLink_Complete|\/src\/main.tsx|@vite\/client/, file);
    }
  }
});
