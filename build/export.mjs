import { copyFile, cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, dirname, join, relative } from "node:path";
import { parseArgs } from "node:util";
import { createRequire } from "node:module";
import { build } from "vite";
import sharp from "sharp";

const { values } = parseArgs({ options: { mode: { type: "string", default: "production" } } });
const mode = values.mode;
const output = "dist";

// The browser bundle and the build-only renderer use the same Vite config,
// including JSON filtering and the same hashed URLs for imported assets.
const browser = await build({ mode, build: { outDir: output, copyPublicDir: false } });
// Only the profile and brand mark are used from the old images directory.
// Keep the original files for development and produce high-density PNGs at
// the same public URLs. The shared server needs no image transformer.
await cp("public", output, {
  recursive: true,
  filter: path => !["images", "clientlogo"].some(dir => relative("public", path) === join("assets", dir)),
});
async function thumbnail(folder, file, size) {
  const path = join("assets", folder, file);
  const target = join(output, path);
  await mkdir(dirname(target), { recursive: true });
  await sharp(join("public", path)).resize(size, size, { fit: "inside", withoutEnlargement: true })
    .png({ compressionLevel: 9, palette: true, colours: 256, effort: 7 }).toFile(target);
}
await thumbnail("images", "logo.png", 144);
await thumbnail("images", "profile.png", 204);
const require = createRequire(import.meta.url);
for (const family of ["inter", "space-grotesk", "jetbrains-mono", "playfair-display"]) {
  await copyFile(require.resolve(`@fontsource-variable/${family}/LICENSE`), join(output, "assets", `${family}-OFL.txt`));
}
await build({
  mode,
  build: {
    ssr: "src/entry-static.tsx",
    outDir: "dist-ssr",
    copyPublicDir: false,
    rollupOptions: { output: { entryFileNames: "render.mjs" } },
  },
});

const { publicPages, companyMarks, missingPage, render, siteUrl, canonicalPath } = await import("../dist-ssr/render.mjs");
await mkdir(join(output, "assets/clientlogo"), { recursive: true });
for (const url of new Set(companyMarks)) {
  const file = basename(url);
  if (url !== "/assets/clientlogo/" + file) throw new Error(`Unexpected company logo path ${url}`);
  if (file.endsWith(".png")) await thumbnail("clientlogo", file, 216);
  else await copyFile(join("public", url), join(output, url));
}
const template = await readFile(join(output, "index.html"), "utf8");
const headSlot = "<!--page-head-->";
const rootSlot = '<div id="root"></div>';
if (!template.includes(headSlot) || !template.includes(rootSlot)) {
  throw new Error("The built Vite template is missing the head or root placeholder.");
}

const urls = new Set();
const chunks = new Map(browser.output.filter(item => item.type === "chunk").map(chunk => [chunk.fileName, chunk]));

// Follow static imports only. This includes shared styles for the matched
// route without loading the other environments or optional dynamic imports.
function pageAssets(page) {
  const modules = [];
  const styles = new Set();
  const visited = new Set();
  function collect(chunk) {
    if (visited.has(chunk) || chunk.isEntry) return;
    visited.add(chunk);
    for (const name of chunk.imports) collect(chunks.get(name));
    for (const css of chunk.viteMetadata.importedCss) styles.add(css);
    modules.push(`<link rel="modulepreload" crossorigin fetchpriority="low" href="/${chunk.fileName}">`);
  }
  if (page.entry) {
    const route = [...chunks.values()].find(chunk => chunk.isDynamicEntry &&
      chunk.moduleIds.some(id => basename(id) === page.entry + ".tsx"));
    if (!route) throw new Error(`Missing browser entry for ${page.path}`);
    collect(route);
  }
  // Discover all render-blocking styles and above-the-fold fonts before
  // queuing the optional interaction code on a constrained connection.
  const links = [...styles].map(css => `<link rel="stylesheet" href="/${css}">`);
  const fonts = ["inter", "space-grotesk"];
  if (["museum", "contact"].includes(page.environment)) fonts.push("playfair-display");
  for (const family of fonts) {
    const font = browser.output.find(item => item.fileName.startsWith(`assets/${family}-latin-wght-normal-`));
    if (!font) throw new Error(`Missing local font ${family}`);
    links.push(`<link rel="preload" as="font" type="font/woff2" crossorigin href="/${font.fileName}">`);
  }
  return [...links, ...modules].join("\n    ");
}

for (const page of [...publicPages, missingPage]) {
  const path = canonicalPath(page.path);
  const isError = page === missingPage;
  if (!isError) {
    if (!/^\/(?:[a-z0-9-]+\/)*$/.test(path) || urls.has(path)) throw new Error(`Invalid static route ${path}`);
    urls.add(path);
  }
  const { html, head } = await render(page);
  if (!html.includes("<h1") || !html.includes("<main") || (!isError && html.includes(">404</h1>"))) {
    throw new Error(`Missing page content for ${path}`);
  }
  // An error document may be served at any URL, including an unknown project.
  // Keep it standalone so a browser router cannot override the server's 404.
  const shell = isError ? template.replace(/<script type="module"[^>]*><\/script>/g, "") : template;
  const document = shell
    .replace('data-environment="cinematic"', `data-environment="${page.environment}"`)
    .replace(headSlot, () => head)
    .replace("</head>", () => pageAssets(page) + "\n  </head>")
    .replace(rootSlot, () => `<div id="root">${html}</div>`);
  const file = join(output, isError ? "404.html" : path.slice(1) + "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, document);
  console.log(`Exported ${file}`);
}

const entries = [...urls].map(path => `  <url><loc>${siteUrl}${path}</loc></url>`).join("\n");
await writeFile(join(output, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`);
