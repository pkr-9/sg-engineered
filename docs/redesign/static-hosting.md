# Hosting the static portfolio

The production site is the **contents of `dist/`**. Each public URL has an HTML document with page content, metadata and links. The shared server only needs to serve static files from the root of the domain. Node.js is used on the build machine.

## Publish the files

The [4.0 review](handoff/README.md) links to the complete [file inventory](handoff/files.csv) and [SHA-256 receipt](handoff/release.sha256). Compare the receipt with `Get-FileHash ./sg-engineered-static.zip` in PowerShell or `sha256sum -c docs/redesign/handoff/release.sha256` on Linux. The receipt and inventory stay off the server.

1. Use the verified `sg-engineered-static.zip` for this build, or run the production build below for a new version. Keep a copy of the previous release for rollback.
2. Extract the archive into the domain's document root, often `public_html/`. The root should contain `index.html`, `404.html`, `projects/`, `contact/`, `assets/`, `favicon_io/`, the manifest, icons, robots and sitemap. Avoid adding a `dist/` or ZIP-name folder between the document root and `index.html`.
3. Use the host's normal `index.html` directory index. Requests such as `/projects/personal` can redirect to `/projects/personal/`. Both open the same page. There is no need for a catch-all rewrite. A legacy rule sending every URL to the homepage can mask valid pages and missing files. Check for a conflicting default page such as `index.php` before switching the site over.
4. Optionally select `/404.html` as the host's custom error document. Preserve the HTTP 404 status. The server's own 404 page is expected until this is configured. On Apache hosts that allow error-document overrides, the optional directive is `ErrorDocument 404 /404.html`.
5. Serve the site over HTTPS, allow normal CSS and JavaScript MIME types and check the public routes below in a fresh browser session. If deploying manually, upload new hashed assets before updating HTML and keep previous assets available while cached pages may still reference them.

Where the hosting panel supports it, enable Brotli or gzip for HTML, CSS, JS, SVG and XML. Let browsers revalidate HTML on each visit. Use long immutable caching only for filenames with a content hash. The résumé and some images keep stable names across releases.

The local ZIP contains the contents of `dist/` at its root. Only those files belong on the host. Keep `dist-ssr/`, source, build scripts, `node_modules/`, local environment files and platform configuration on the build machine.

## Build and review locally

Run the following from the repository root with Node and npm installed. The verified local environment used Node 24 and npm 11.

```sh
npm ci
npm run lint
npx tsc --noEmit -p tsconfig.app.json
npx tsc --noEmit -p tsconfig.node.json
npm test
npm run build
```

The production command first builds the browser bundle, then renders all pages with the build-only entry in [src/entry-static.tsx](../../src/entry-static.tsx). [build/export.mjs](../../build/export.mjs) writes HTML and the sitemap. The `postbuild` script runs [static checks](../../tests/export.test.mjs). Recheck an existing export with `npm run test:static`. Running Vite directly skips the export step.

Each build refreshes `dist/`. Create and verify the release from the repository root after a successful build. The [packager](../../build/package-static.py) uses only the Python standard library. The final command needs Python Playwright and Google Chrome on the test machine.

```sh
python build/package-static.py
python build/package-static.py --verify
python tests/static.browser.py --archive sg-engineered-static.zip
```

The packager compares every ZIP entry with the export, writes the inventory and receipt, and keeps a local copy of a replaced archive under `node_modules/.cache/m13/`. Keep a separate backup of the deployed release since rebuilding dependencies can clear that cache. The browser test serves an isolated extraction on loopback with normal directory indexes. Keep the local WOFF2 fonts and their OFL license notices together in `assets/`. Serve WOFF2 files as `font/woff2`.

After switching releases, verify the routes below over HTTPS and check the browser console for missing files or MIME errors. If a check fails, restore the previous HTML and its matching assets, clear the host's page cache and repeat the checks. Do not leave a ZIP in the public directory.

For local development, `npm run preview` serves the export with directory redirects and no homepage fallback. This preview setting runs only on the build machine.

### Build assets and browser checks

Each page declares a browser entry in [entry-static.tsx](../../src/entry-static.tsx). The exporter follows its compiled imports and links the required styles and scripts in that page’s HTML. Keep the page and its entry together when adding a route. The error page has its own HTML and no browser application.

Sharp runs on the build machine. It produces PNGs up to 144 px for the brand, 204 px for the portrait and 216 px for company marks. Original assets stay under `public/`. The exporter selects the two active images from `assets/images/` and company marks referenced in [project-static.ts](../../src/data/project-static.ts). Register any additional images in those folders in the exporter or the project list as appropriate. No image service is needed on the server.

For optional local browser checks, use Python Playwright and Chrome after building. Run `python tests/navigation.browser.py` to check navigation and focus, then `python tests/contact.browser.py` to exercise mocked submissions. Both serve the exported files on loopback and block external requests.

Preview the release with a plain file server. For example, if Python is installed locally, run this from the project directory.

```sh
python -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Open [the local portfolio](http://127.0.0.1:8080/) over HTTP. Files use root-relative paths. Opening HTML through a `file://` URL or putting this build under a URL prefix such as `/portfolio/` does not match the deployment layout.

| Canonical path | File relative to the document root |
| --- | --- |
| `/` | `index.html` |
| `/projects/` | `projects/index.html` |
| `/projects/professional/` | `projects/professional/index.html` |
| `/projects/tenderlink-platform/` | `projects/tenderlink-platform/index.html` |
| `/projects/personal/` | `projects/personal/index.html` |
| `/projects/personal-finance-tracker-platform/` | `projects/personal-finance-tracker-platform/index.html` |
| `/contact/` | `contact/index.html` |

## Behavior and verification

- Enter each URL directly with and without the trailing slash, refresh, then use back and forward. Test `/projects#static`, `/projects#major-projects`, `/#contact` and case-study section links.
- Disable JavaScript and check the page text, native disclosures, navigation, project links, résumé download, prototype website links and direct email. JavaScript enables the theme control, mobile menu, gallery dialogs, print shortcut and EmailJS form. The form uses the existing external EmailJS service and requires connectivity. Only browser-safe configuration belongs in the build.
- Request an unknown project and a missing asset. Both should return HTTP 404. The sitemap should list seven canonical URLs. Check the PDF and project screenshots on a nested page.
- For new routes, update the [page registry](../../src/data/pages.ts), the React Router definitions and the public URL checks. If changing the domain, review the site URL, structured profile data in `index.html`, `public/robots.txt` and any origin restrictions on the contact integration. Rebuild after content, configuration or code changes.
