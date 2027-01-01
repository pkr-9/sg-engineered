# SG Engineered 4.0

## What changed

Version 3 used several local graphics contexts, a sticky illustration and separate HTML chapters. The seven existing paths now share one on-demand React Three Fiber renderer and five navigable environments. The release preserves the separate professional and personal implementations, the static prototype directory, and the existing public projection of each project's JSON. Visuals illustrate the documented capabilities. The professional graph makes no claim about private deployment topology.

[Baseline assessment](baseline-report.md) · [Dependency report](../00-dependency-resolution.md) · [Adapted contract](../01-adapted-specification.md) · [Roadmap and module specifications](../02-module-roadmap.md) · [Progress manifest](../progress-manifest.json)

The repository uses React and ReactDOM 18.3.1, Fiber 8.18.0, Three and its type declarations 0.188.0, Vite 5.4.21 and TypeScript 5.9.3. Removing the unused Drei dependency eliminated a duplicate Three 0.170.0 through stats-gl. React stayed on the existing major version. There was no forced peer override. The two category indexes share their corresponding project environments. No extra public route was added for the graphics proof.

## Visual tour

[Overview sheet](overview.webp) · [Architecture](../03-graphics-architecture.md) · [Materials and model production](../04-art-direction.md)

| Modules | Result | Evidence |
| --- | --- | --- |
| M00–01 | Dependency audit, baseline and repository-specific plan | [Initial report](../00-dependency-resolution.md) |
| M02–04 | One perspective renderer, three-bay proof, reversible camera and pointer interaction | [Before page integration](foundation.webp) and [camera log](gate.json) |
| M05–07 | Entrance, portrait, six linked boards, two dated career stops, inspection bench, gateways, archive and final signature | [Facility sequence](facility.webp) |
| M08–09 | A linear gallery including selectable industrial links, rupee ledger and browser exhibits, with access to the directory | [Exhibits](museum.webp) |
| M10–11 | TenderLink map, topic selection, inspector, related topics and a separate long-form field guide | [Atlas](atlas.webp) |
| M12–13 | Seven labeled SG/OS stations, dock, synthetic split and an independent article reader | [Workstation](studio.webp) |
| M14 | Perspective-aligned stairs, swept ribbon, focus light and contact form | [Two views](chamber.webp) |
| M15–16 | Renderer persistence, reversible travel, layout, input, resource cleanup and quality controls | [Phone views](phones.webp) and [renderer counters](render.json) |
| M17 | Integrated production checks and evidence | [Responsive results](responsive.json) and [performance runs](performance.json) |

## Reading the case studies

[Compare the readers](readers.webp)

TenderLink groups business scope before the narrative. Seven numbered chapters and a location marker lead from requirements to outcomes. Native disclosures distinguish workflows from technical decisions. The reader can scan the original problem, risks, ordered implementation steps, tradeoff, outcome and skills. Design targets retain the original warning about unavailable production measurements. The linked atlas follows the same public nodes and edges. Selecting Expert review opens the inspector and leads to Evidence versions and its full article entry.

Finance Tracker leads with the dinner example and follows the seven existing application topics. The article query preserves deep links. Situations and outcomes appear together, edge cases remain expandable, and the scope of each test is explicit. Functional verification covers 41 locally verified requirements, two partial and one unmet. The coverage bar and simulated browser comparisons use source numbers with adjacent text. The adjustable split calculates in integer paise. Increasing the example from three to four people produces four ₹250 shares from ₹1,000. No financial service is involved.

Both readers preserve print styling, heading anchors and readable exported HTML. The two source files retain their pre-4.0 SHA-256 values.

| Source | SHA-256 |
| --- | --- |
| src/data/tenderlink/tenderlink.json | `4FA7DAED2F7AFB6CAA2CB8063305654681EA10B980060E53E0077AECD298F86E` |
| src/data/financetracker/financetracker.json | `20FF42B0B7678EBB944FFE3D594EA9E6793ABCDBE959A6881AF5057D7B1248CB` |

## Performance

The [local comparison](performance.json) uses the saved 3.0 export and the 4.0 graphics build. Each timed pass scrolls through 50 animation-frame callbacks. Chrome used SwiftShader on loopback. Two samples per width and version follow the initial warmup. The measurements describe browser callbacks during the exercise. Hardware GPU throughput and field Core Web Vitals remain unmeasured.

| Build and viewport | Frames per second | LCP in ms | CLS | Largest observed input event in ms |
| --- | ---: | ---: | ---: | ---: |
| 3.0 · 1440 × 900 | 62, 62 | 432, 492 | 0.0004 | 56 |
| 4.0 · 1440 × 900 | 62, 61 | 632, 412 | 0.0326, 0.0323 | 56 |
| 3.0 · 390 × 844 | 61, 62 | 388, 460 | 0 | 48 |
| 4.0 · 390 × 844 | 62, 62 | 488, 352 | 0 | 56 |

Fiber also emits a Three.Clock deprecation notice in Chrome. It did not interrupt rendering or restoration. The first desktop warmup reached LCP at 2,832 ms, above the 2,500 ms goal. The scene was still on the fallback at the sample point. Warmup included a 392 ms event and 51 callbacks per second. Both repeat runs activated high quality. A previous phone run recorded 0.723 CLS. Reserving the same slot for the illustration and live model reduced both subsequent phone samples to zero. Theme input samples are local timings and cannot establish field INP.

The home resource total increased from 709,045 to 1,668,217 encoded bytes on the plain HTTP fixture. The dynamically loaded renderer is 516.08 kB minified and 139.04 kB gzip. The common kit and Three code add 398.46 kB minified and 108.36 kB gzip. Vite warns about the renderer crossing 500 kB. Reduced motion bypasses these graphics imports. The render log counts geometries and textures known to Three. It cannot measure actual driver memory, hardware energy or CPU utilization.

The next performance check should use a cold cache on a physical phone and the intended host with response compression enabled. Measure time to the first usable interactive scene separately from text paint. Keep the existing accessible presentation available while shaders compile.

The 29 captured production frames ranged from 8 to 51 draw calls and 6,806 to 42,902 triangles with 8–47 geometries and 3–16 textures reported by Three. The facility camera moved from Z 7.45 to −97.02 and back to 7.44. Focusing on Expert review moved the atlas from Z 10.91 to 4.50. The worked example moved the SG/OS camera from Z 12.31 to 3.01. Frame counters can change with shadow quality and viewport. The lab performance comparison preceded the final route-only adjustments to the inspector and the SG/OS overlay.

## Verification and boundaries

Tests ran against the production directory served on loopback. The export includes these directory indexes and a separate 404.html.

| Public URL | Starting content |
| --- | --- |
| / | Professional introduction |
| /projects/ | Museum and static directory |
| /projects/professional/ | Professional project index |
| /projects/tenderlink-platform/ | TenderLink and its public case study |
| /projects/personal/ | Personal project launcher |
| /projects/personal-finance-tracker-platform/ | Finance Tracker workspace and reading mode |
| /contact/ | Contact and direct email |

The custom export still creates full HTML for each route. Use the contents of dist at the domain root with ordinary directory-index serving. The standalone 404 document is available for the host's error-page configuration. The website needs no Node process on the server. The subsequent [M13 shared-hosting handoff](../../redesign/handoff/README.md) supersedes this implementation snapshot for packaging and release checks. There was no upload, deployment, push or live email.

### Results

- Both TypeScript configurations passed. All 19 project and geometry tests and all 16 static export tests passed. The export contains 118 files totaling 3,492,045 bytes. Lint reported zero errors and eight pre-existing Fast Refresh warnings. The release includes local fonts, the résumé, case study documents, assets and sitemap. Build-only output and test fixtures stay outside dist.
- The browser exercised all seven pages as directory URLs, explicit indexes and slash redirects. Refresh, Back, Forward, hashes, page titles, canonical links and the independent error page were checked with scripts at 1366 px and without scripts at 320 px. The server returns 404 for an unknown path and has no SPA rewrite.
- Four navigation journeys covered desktop and phone, light and dark, reduced motion and normal motion. The gallery returned to the original exhibit, open disclosures and scroll position. A desktop breadcrumb interception seen once under test load cleared on isolated retest and in the full run. The test now waits for the destination scene before checking its controls.
- The final Chrome capture followed the same renderer across all five environments. During the recorded trip the camera reached the closing bay and returned to the entrance. Chrome selected Expert review by a real ray hit, followed the related node and opened the correct disclosure. Phone touch opened the same inspector. Portrait and short landscape views were inspected. On a short screen some peripheral stations can sit behind the navigation or below the fold. The HTML topic list provides direct access.
- The graphics regression test covered hybrid input, idle rendering, preference changes, context loss and restoration, constrained memory, unavailable GL and blocked scene imports. The two forms passed mocked submission and error checks. The rehearsal used local assets and did not contact project or mail services.
- Chrome 160.0.8195.45 checked 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 px in both themes on all seven routes. All 126 layout rows were clean. The 28 axe-core 4.14.1 scans at 390 and 1440 px reported zero confirmed violations. The tool left some color contrast and ARIA attribute cases for manual review. The captures and keyboard runs complement these tests. No accessibility certification is implied.
- An early mobile test exposed a gap between the visible atlas and its topic controls. The controls now load on route hydration. Initial fragment positioning is corrected when the enhanced workspace changes the height of the document. The personal and professional sections still use separate implementations.

The résumé download returned a PDF, and its print action pointed to the same file. Both interactive case study readers rendered print layouts with closed disclosure content accessible in print media. Chrome produced a PDF for each without sending a job to a physical printer.

### Reproduction

Run the project checks from the repository root. Browser tests require local Python Playwright and Chrome. The axe check uses the local axe-core distribution.

```text
node node_modules/typescript/bin/tsc --noEmit -p tsconfig.app.json
node node_modules/typescript/bin/tsc --noEmit -p tsconfig.node.json
npm run lint
npm test
npm run build
npm run test:static
python tests/static.browser.py
python tests/navigation.browser.py
python tests/contact.browser.py
python tests/spatial.browser.py
python tests/universe.browser.py
python tests/quality.browser.py --engine chrome --motion --axe node_modules/.cache/m13/tools/node_modules/axe-core/axe.min.js --out node_modules/.cache/universe
python tests/spatial.metrics.py --baseline node_modules/.cache/universe/baseline --out node_modules/.cache/universe/final-metrics.json
```

The performance comparison requires the saved local baseline. Omit the baseline option to measure only the current export. The browser tests block external traffic. Contact tests explicitly intercept the external submission request, including error, retry and success. They establish local behavior only. External mail delivery, actual shared-host settings, physical devices, operating system print dialogs, assistive technologies and other browser engines require independent validation. The automated audit records manual-review categories as well as confirmed violations.
