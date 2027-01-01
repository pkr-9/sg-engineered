import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { after, test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createRoutesFromElements } from "react-router-dom";
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router-dom/server.mjs";
import { createServer } from "vite";

// Run the real plugin and lazy route imports without opening a listening HTTP server.
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
after(() => vite.close());

test("contact validates trimmed fields and rejects filled honeypots", async () => {
  const { contactSchema } = await vite.ssrLoadModule("/src/lib/contact.ts");
  const valid = { username: "Jo", email: "jo@example.com", message: "a".repeat(20), botField: "" };
  assert.deepEqual(contactSchema.parse({
    ...valid, username: " Jo ", email: " jo@example.com ", message: ` ${valid.message} `,
  }), valid);
  assert.ok(contactSchema.safeParse({
    ...valid, username: "a".repeat(80), message: "a".repeat(2000),
  }).success);
  for (const fields of [
    { username: "a " }, { username: "a".repeat(81) }, { email: "no-at" },
    { email: "a".repeat(244) + "@example.com" }, { message: "a".repeat(19) + " " },
    { message: "a".repeat(2001) }, { botField: " " }, { botField: "filled" },
  ]) {
    assert.equal(contactSchema.safeParse({ ...valid, ...fields }).success, false);
  }
});

const { readTenderLink, tenderWorkflow, readFinanceTracker, validateScreenshots, personalSummary } =
  await vite.ssrLoadModule("/build/projects.ts");
const { projectRoutes } = await vite.ssrLoadModule("/src/projectRoutes.tsx");
const tender = JSON.parse(readFileSync("src/data/tenderlink/tenderlink.json", "utf8"));
const finance = JSON.parse(readFileSync("src/data/financetracker/financetracker.json", "utf8"));
const routes = createRoutesFromElements(projectRoutes);

async function render(path, definitions = routes) {
  const { query, dataRoutes } = createStaticHandler(definitions);
  const context = await query(new Request("https://portfolio.test" + path));
  const router = createStaticRouter(dataRoutes, context);
  const html = renderToStaticMarkup(createElement(StaticRouterProvider, { router, context, hydrate: false }));
  return { html, status: context.statusCode };
}

test("TenderLink keeps approved fields and strips the editorial record before bundling", async () => {
  const { default: data } = await vite.ssrLoadModule("/src/data/tenderlink/tenderlink.json?public");
  assert.equal(data.name, tender.name);
  assert.equal(data.links.website.url, tender.links.website.url);
  assert.doesNotMatch(JSON.stringify(data), /editorialMetadata|sourceFiles|publicationNotes|docs\//);
  const sample = structuredClone(tender);
  sample.overview.draft = "exclude";
  assert.equal(readTenderLink(sample).overview.draft, undefined);
  sample.majorFeatures.push(sample.majorFeatures[0]);
  assert.throws(() => readTenderLink(sample), /Duplicate/);
  assert.throws(() => readTenderLink({ ...tender, name: undefined }), /name/);
  assert.throws(() => readTenderLink({ ...tender, schemaVersion: "unknown" }), /schemaVersion/);
});

test("TenderLink map covers the public workflows and decisions with reachable, in-bounds nodes", async () => {
  const { layers, topics, edges, board, getNode } =
    await vite.ssrLoadModule("/src/components/projects/professional/canvas/model.ts");
  const { default: data } = await vite.ssrLoadModule("/src/data/tenderlink/tenderlink.json?public");
  const ids = records => records.map(record => record.id).sort();
  assert.deepEqual(ids(layers.workflow), ids(data.majorFeatures));
  assert.deepEqual(ids(layers.engineering), ids([...data.engineeringCaseStudies, { id: "architecture" }]));
  assert.equal(new Set(ids(topics)).size, topics.length);
  for (const node of topics) {
    assert.ok(getNode(node.related) && node.related !== node.id, node.id);
    if (node.feature) assert.equal(getNode(node.related).layer, "engineering");
    if (node.kind !== "architecture") assert.equal(node[node.kind].id, node.id);
    assert.ok(node.x >= node.width / 2 && node.x + node.width / 2 <= board.width, node.id);
    assert.ok(node.y >= node.height / 2 && node.y + node.height / 2 <= board.height, node.id);
  }
  for (const [layer, links] of Object.entries(edges)) {
    const linked = new Set(links.flatMap(({ from, to }) => [from, to]));
    assert.deepEqual([...linked].sort(), ids(layers[layer]));
  }
});

test("Finance Tracker rejects obsolete layouts, duplicate IDs and broken scenario references", () => {
  assert.throws(() => readFinanceTracker({ ...finance, schemaVersion: "1.0" }), /schemaVersion/);
  assert.throws(() => readFinanceTracker({ ...finance, features: undefined }), /features/);
  const sample = structuredClone(finance);
  sample.scenarios[0].capabilityIds.push("missing-id");
  assert.throws(() => readFinanceTracker(sample), /Unknown capability/);
  sample.features[1].capabilities.push(sample.features[0].capabilities[0]);
  assert.throws(() => readFinanceTracker(sample), /Duplicate/);
});

test("declared Finance Tracker media have matching paths, filename case and PNG dimensions", () => {
  const directory = "src/data/financetracker";
  validateScreenshots(directory, finance.screenshots);
  const shot = finance.screenshots[0];
  assert.throws(() => validateScreenshots(directory, [{ ...shot, width: 1 }]), /dimensions/);
  assert.throws(() => validateScreenshots(directory, [{ ...shot, src: shot.src.toUpperCase() }]), /Missing/);
  const fallback = finance.screenshots.at(-1);
  assert.equal(personalSummary({ ...finance, screenshots: [fallback] }).preview, fallback);
});

test("museum links all categories and both case studies, preserving bookmarks and resume actions", async () => {
  const { html, status } = await render("/projects");
  assert.equal(status, 200);
  for (const href of ["/projects/professional", "/projects/personal", "/projects#static",
    "/projects/tenderlink-platform", "/projects/personal-finance-tracker-platform", "/assets/Resume-Pappu_Kumar.pdf"]) {
    assert.ok(html.includes(`href="${href}"`), href);
  }
  assert.match(html, /id="major-projects"/);
  assert.match(html, /id="static"/);
  assert.match(html, /Print Resume/);
  assert.doesNotMatch(html, /Major Projects|DocuMind/);
});

test("static projects keep each logo and website with its company and support directory lookup", async () => {
  const { STATIC_PROJECTS, PREVIEW_COMPANIES, WEBSITE_COUNT, findCompanies } =
    await vite.ssrLoadModule("/src/data/project-static.ts");
  const { html } = await render("/projects");
  assert.equal(STATIC_PROJECTS.length, 15);
  assert.equal(new Set(STATIC_PROJECTS.map(company => company.id)).size, 15);
  assert.equal(WEBSITE_COUNT, 24);
  assert.equal(new Set(STATIC_PROJECTS.flatMap(company => company.websites.map(site => site.url))).size, 24);
  assert.deepEqual(PREVIEW_COMPANIES, STATIC_PROJECTS.slice(0, 12));
  const index = html.split('class="static-only collection-index"')[1];
  const groups = [...index.matchAll(/<article><h3>(.*?)<\/h3>([\s\S]+?)<\/article>/g)];
  assert.equal(groups.length, STATIC_PROJECTS.length);
  const logos = new Set(readdirSync("public/assets/clientlogo").map(name => "/assets/clientlogo/" + name));
  for (const company of STATIC_PROJECTS) {
    assert.ok(company.websites.length);
    assert.ok(logos.has(company.logoSrc), company.logoSrc);
    assert.ok(readFileSync("public" + company.logoSrc).length, company.logoSrc);
    const group = groups.find(([, name]) => name === company.companyName);
    assert.ok(group, company.companyName);
    assert.deepEqual([...group[2].matchAll(/href="([^"]+)"/g)].map(([, url]) => url), company.websites.map(site => site.url));
    for (const site of company.websites) assert.equal(new URL(site.url).protocol, "https:");
  }
  assert.deepEqual(findCompanies("  "), STATIC_PROJECTS);
  assert.deepEqual(findCompanies("  ASHWAMEDH ").map(c => c.id), ["ashwamedh-group", "ashwamedh-media"]);
  assert.deepEqual(findCompanies("PuneInterior.site").map(c => c.id), ["airpratik-hvac"]);
  assert.deepEqual(findCompanies("tenderlink.tech"), []);
});

test("professional routes render the company, website and source-specific engineering content", async () => {
  for (const path of ["/projects/professional", "/projects/tenderlink-platform"]) {
    const { html, status } = await render(path);
    assert.equal(status, 200);
    assert.match(html, /Ashwamedh Motors Pvt. Ltd./);
    assert.match(html, /tenderlink-cover\.png/);
    assert.doesNotMatch(html, /tenderlink-cover\.svg/);
    assert.ok(html.includes(`href="${tender.links.website.url}"`));
    assert.doesNotMatch(html, /Finance Tracker|editorialMetadata/);
    if (path.endsWith("platform")) {
      for (const item of [...tender.majorFeatures, ...tender.engineeringCaseStudies]) {
        assert.ok(html.includes(`id="${item.id}"`), item.id);
      }
      assert.match(html, /Design targets/);
    } else assert.match(html, /href="\/projects\/tenderlink-platform"/);
  }
});

test("the professional index only requests the three linked TenderLink workflow summaries", async () => {
  const { default: workflow } = await vite.ssrLoadModule("/src/data/tenderlink/tenderlink.json?workflow");
  const ids = ["tender-discovery", "human-assessments", "assistance-cases"];
  const stages = ids.map(id => ({ id, description: tender.majorFeatures.find(item => item.id === id).description }));
  assert.deepEqual(workflow, { problem: tender.overview.problem, stages });
  const { html } = await render("/projects/professional");
  for (const { id } of stages) {
    assert.ok(html.includes(`href="/projects/tenderlink-platform#${id}"`), id);
  }
  const {image} = readTenderLink(tender);
  for (const text of [tender.name, tender.category, tender.status, tender.shortDescription, image.alt, image.caption]) {
    assert.ok(html.includes(text), text);
  }
  const sample = structuredClone(tender);
  sample.majorFeatures.reverse();
  assert.deepEqual(tenderWorkflow(readTenderLink(sample)), workflow);
  sample.majorFeatures = sample.majorFeatures.filter(feature => feature.id !== "human-assessments");
  assert.throws(() => tenderWorkflow(readTenderLink(sample)), /human-assessments/);
});

test("the personal launcher uses a narrow project extract and the four audience goals", async () => {
  const { default: info } = await vite.ssrLoadModule("/src/data/financetracker/financetracker.json?launcher");
  const { role, scope, contributions, summary, status } = finance.project;
  assert.deepEqual(info, { role, scope, contributions });
  const { html } = await render("/projects/personal");
  assert.equal(finance.audiences.length, 4);
  for (const text of [summary, status, scope, role, ...contributions, ...finance.audiences.flatMap(a => [a.name, a.goal])]) {
    assert.ok(html.includes(text), text);
  }
  assert.ok(!html.includes(finance.testing.scope));
  assert.ok(!html.includes(finance.scenarios[0].situation));
});

test("personal routes use current status, contact access, linked scenarios and all preview images", async () => {
  const index = await render("/projects/personal");
  const detail = await render("/projects/personal-finance-tracker-platform");
  for (const { html, status } of [index, detail]) {
    assert.equal(status, 200);
    assert.ok(html.includes(finance.project.status.split(".")[0]));
    assert.match(html, /href="\/contact"/);
    assert.doesNotMatch(html, /Completed|TenderLink/);
  }
  assert.match(index.html, /href="\/projects\/personal-finance-tracker-platform"/);
  assert.ok(detail.html.includes(finance.project.status));
  assert.ok(detail.html.includes(finance.testing.scope));
  for (const group of finance.features) {
    for (const item of group.capabilities) assert.ok(detail.html.includes(`id="capability-${item.id}"`));
  }
  for (const scenario of finance.scenarios) {
    for (const id of scenario.capabilityIds) assert.ok(detail.html.includes(`href="#capability-${id}"`));
  }
  for (const shot of finance.screenshots) assert.ok(detail.html.includes(shot.src), shot.id);
});

test("SG/OS resolves deep links and checks references to customer and staff screenshots", async () => {
  const { resolveApp, scenarioId } = await vite.ssrLoadModule("/src/components/projects/personal/workspace/model.ts");
  const { default: data } = await vite.ssrLoadModule("/src/data/financetracker/financetracker.json?public");
  const { html } = await render("/projects/personal-finance-tracker-platform");
  assert.equal(resolveApp("workspace"), null);
  assert.equal(resolveApp("unknown"), "overview");
  const linked = [];
  for (const group of data.features) {
    assert.equal(resolveApp("group-" + group.id), "features");
    for (const item of group.capabilities) {
      assert.equal(resolveApp("capability-" + item.id), "features");
      for (const id of item.imageIds ?? []) {
        linked.push(id);
        assert.equal(resolveApp("shot-" + id), "screenshots");
        const card = html.split(`id="capability-${item.id}"`)[1].split("</article>")[0];
        assert.ok(card.includes(`href="#shot-${id}"`));
      }
    }
  }
  assert.deepEqual(linked.sort(), finance.screenshots.map(shot => shot.id).sort());
  const sample = structuredClone(finance);
  sample.features[0].capabilities[0].imageIds = ["missing"];
  assert.throws(() => readFinanceTracker(sample), /Unknown screenshot/);
  const examples = data.scenarios.map(scenarioId);
  assert.equal(new Set(examples).size, examples.length);
  assert.ok(examples.includes("split-bill"));
  for (const id of examples) assert.equal(resolveApp(id), "scenarios");
});

test("the synthetic bill illustration accounts for every paisa in a deterministic order", async () => {
  const { splitPaise } = await vite.ssrLoadModule("/src/components/projects/personal/workspace/model.ts");
  assert.deepEqual(splitPaise(100000, 3), [33334, 33333, 33333]);
  for (let n = 2; n <= 8; n++) {
    for (const total of [0, 1, 500, 99999, 100000]) {
      const shares = splitPaise(total, n);
      assert.equal(shares.length, n);
      assert.equal(shares.reduce((sum, share) => sum + share), total);
      assert.ok(Math.max(...shares) - Math.min(...shares) <= 1);
    }
  }
  assert.throws(() => splitPaise(1.5, 3));
  assert.throws(() => splitPaise(100000, 0));
});

test("unknown projects return 404 and failed route imports offer recovery", async () => {
  const unknown = await render("/projects/unknown");
  assert.equal(unknown.status, 404);
  assert.match(unknown.html, /Project not found/);
  assert.doesNotMatch(unknown.html, /Try again/);
  const failed = await render("/projects/broken", [{
    ...routes[0], children: [{ path: "broken", lazy: async () => { throw new Error("Unavailable"); } }],
  }]);
  assert.equal(failed.status, 500);
  assert.match(failed.html, /Try again/);
  assert.match(failed.html, /Back to projects/);
});
