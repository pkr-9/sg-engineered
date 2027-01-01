# SG Engineered 4.0 · M13 release review

**Ready for upload to a domain root with directory indexes.** The release contains seven complete pages and a standalone error document. A second clean production build reproduced all 118 files byte for byte. Repackaging produced the same ZIP checksum. Verification ran locally. No files were uploaded, no infrastructure changed and no email was sent.

| Deliverable | Location or result |
| --- | --- |
| Upload package | `sg-engineered-static.zip` in the project root, 3,094,620 bytes |
| Extracted export | Contents of `dist/`, 4,689,868 bytes |
| ZIP SHA-256 | `67c2a88578a58e2e85d00d91c7f96629d8e99a85604df322ea9a593f2a21f95f` |
| Deployment | [Route inventory, installation and rollback](../static-hosting.md) |
| Integrity | [ZIP checksum](release.sha256) and [path, size and digest of every file](files.csv) |
| Maintenance | [Projects, TenderLink nodes and SG/OS apps](maintenance.md) and [design system](../design-system.md) |

Extract the ZIP directly into the document root, commonly `public_html/`. The top level must contain `index.html`, `projects/`, `contact/` and `assets/`. No Node.js process, database, API server or catch-all rewrite is needed. The site assumes the domain root and uses `https://www.sgengineered.in` for canonical URLs. A custom error page is optional. Configure it to retain status 404.

## What passed

| Check | Evidence |
| --- | --- |
| Code and content | TypeScript application and build configurations passed. 19 content, routing and spatial tests passed. ESLint reported zero errors and eight warnings. |
| Export | All 16 [export checks](../../../tests/export.test.mjs) passed, including route HTML, page assets, metadata, local fonts, case-study media, sitemap and the standalone 404. |
| ZIP on plain HTTP | [The archive test](../../../tests/static.browser.py) served an isolated extraction with Python's directory server. All 118 responses matched the export. JS and CSS MIME types passed. Unknown page and asset requests returned 404. |
| Direct navigation | Every route worked with and without its trailing slash and with explicit `index.html`. Chrome checked refresh, history, bookmarks and canonical URLs at 1366 px with JS and 320 px without JS. The résumé downloaded as a PDF. Both studies produced printable PDFs. |
| Navigation and contact | Four [desktop and mobile journeys](../../../tests/navigation.browser.py) covered theme, motion, focus, back, forward and deep links. Both [contact entry points](../../../tests/contact.browser.py) passed successful and failed delivery simulations. |
| Graphics | [29 checkpoints](render.csv) covered all five environments, atlas selection by pointer and touch, SG/OS bill splitting, article reading, landscape, contact and a return to the entrance. [Fallback tests](../../../tests/spatial.browser.py) passed for disabled WebGL, low memory, failed imports, motion changes, idle rendering, context loss and recovery. |

Both project JSON files matched the starting SHA-256 values and had no Git changes.

| Source | SHA-256 |
| --- | --- |
| `src/data/tenderlink/tenderlink.json` | `4FA7DAED2F7AFB6CAA2CB8063305654681EA10B980060E53E0077AECD298F86E` |
| `src/data/financetracker/financetracker.json` | `20FF42B0B7678EBB944FFE3D594EA9E6793ABCDBE959A6881AF5057D7B1248CB` |

## Browser and accessibility review

[Browser results](browser-review.csv) cover seven pages, two themes and widths of 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 px. The layout test inspected headings, controls and links, including content inside expanded disclosures. The 378 checks found no layout flags, failed responses or page exceptions. Each browser also ran axe-core 4.14.1 at 390 and 1440 px with WCAG A, AA and best-practice tags.

| Browser | Rendering | Layout checks | axe scans | Reported violations |
| --- | --- | ---: | ---: | ---: |
| Chrome 160.0.8195.45 | Full motion and WebGL | 126 | 28 | 0 |
| Firefox 146.0.1 | Reduced motion | 126 | 28 | 0 |
| WebKit 26.0 | Reduced motion | 126 | 28 | 0 |

Reviewed all 28 Chrome viewport captures. The desktop sheets read across each row, the mobile sheets from left to right. Order is Home, Museum, Professional, TenderLink, Personal, Finance Tracker and Contact. Related pages share the atlas or workstation. The two studies retain distinct navigation and reading layouts, including TenderLink's engineering decisions and Finance Tracker's worked examples.

[Desktop dark](desktop-dark.webp) · [Desktop light](desktop-light.webp) · [Mobile dark](mobile-dark.webp) · [Mobile light](mobile-light.webp)

- [Keyboard and reading samples](accessibility.csv) cover the skip link, main focus and the first visible in-content focus target on every route at 390 and 1440 px. Emulated touch opened the menu. Its collapsed trigger references a dialog mounted on open. The open dialog ID matched the reference, and Escape returned focus.
- Reviewed Chrome accessibility trees and Guidepup virtual screen-reader output for the main landmark, level-one heading, navigation and controls. Samples covered up to 126 phrases per page. The contact fields exposed their labels and required state.
- axe left contrast and ARIA references for review. A separate light and dark computed-color check sampled 1,538 rendered text elements over resolvable solid backgrounds at 1440 px. The minimum ratio was 5.00 to 1 for normal text and 5.25 to 1 for large text. The check excluded 240 layered or transparent cases. Visual inspection of the screenshots supplements those samples.
- These local checks do not certify full WCAG 2.2 AA conformance. Hardware touch devices, production GPUs, native screen readers such as NVDA or VoiceOver and every possible animated background were outside this review.

## Homepage performance

[Lighthouse lab samples](lighthouse.csv) use Lighthouse 13.9.1, headless Chrome 160 and a local HTTP server. The pre-redesign samples and release used the same simulated mobile and desktop profiles. These are individual runs. Processor availability and graphics initialization varied. The local server served uncompressed files.

| Build and profile | Performance | Accessibility | Best practices | SEO | LCP | Blocking time | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Pre-redesign mobile | 64 | 98 | 96 | 100 | 23.08 s | 362 ms | 0 |
| 4.0 mobile | 49 | 100 | 96 | 100 | 3.79 s | 1,611 ms | 0 |
| Pre-redesign desktop | 78 | 98 | 96 | 100 | 4.20 s | 41 ms | 0 |
| 4.0 desktop | 75 | 100 | 96 | 100 | 0.38 s | 503 ms | 0.029 |

**Open performance targets.** Both profiles met the CLS target of 0.1. Mobile LCP exceeded 2.5 seconds. Neither performance score reached 90. Initializing the 3D renderer still produces long main-thread tasks. The mobile LCP element was the introduction paragraph. For a future performance pass, measure the compressed production site and profile how much work can move out of the first rendered scene.

A local Event Timing sample covered opening and closing the mobile menu, entering Projects and expanding a project disclosure. The slowest recorded events were 144 ms at 390 px and 56 ms at 1440 px. These samples cannot establish the 200 ms field INP target. Production INP, LCP, CLS and host response times remain unmeasured.

## Release decisions and tooling

- The professional index already displayed the new 1349 × 747 PNG. Its enlargement link and public description still referred to an older SVG. One shared component now serves the same PNG throughout. The build reader supplies the matching image description and dimensions. Tests compare the displayed source, link, image bytes and PNG dimensions.
- Gallery sections, homepage circuit boards and stands now reuse geometry. Each interactive board retains its own highlight state. At the entrance, the previous [render log](../../webgl-transformation/reports/render.json) recorded 39,486 triangles and 20 draws. The release recorded 31,122 triangles and 24 draws. Separate sections allow off-camera surfaces to be skipped. The first 4.0 Lighthouse run before reuse scored 40 mobile and 65 desktop. Benchmark variation prevents attributing the entire change to geometry.
- No runtime dependency or lockfile changes in M13. The build used Node 24.1.0, Vite 5.4.21, React 18.3.1, React Three Fiber 8.18.0 and Three 0.188.0. The [packager](../../../build/package-static.py) uses the Python standard library. Python 3.13.2, Playwright, axe, Guidepup and Lighthouse ran locally. None of the test tooling ships.
- Vite reports a 516.08 kB minified renderer chunk, 139.04 kB gzip. The shared graphics chunk is 398.68 kB minified, 108.43 kB gzip. Reduced-motion visits skip these imports. The build also reported stale Browserslist data and Node's experimental type-stripping warning.
- After upload, repeat the [host checks](../static-hosting.md#behavior-and-verification) over HTTPS. Verify the contact provider's allowed origin and live delivery separately. The form requires browser JavaScript and the external EmailJS service. Direct email remains available in HTML.

For a new release, follow the [build and package sequence](../static-hosting.md#build-and-review-locally). Run [quality.browser.py](../../../tests/quality.browser.py) with `--engine chrome --motion --axe <local-axe.min.js>`. Repeat for `firefox` and `webkit` without `--motion`. Run [universe.browser.py](../../../tests/universe.browser.py) to regenerate the scene checkpoints. Keep the reports, build directories and scripts outside the public root.
