# SG Engineered redesign roadmap

**The Multiverse of Engineering** · Five planned visual environments · Three project categories · Seven public routes

**Current checkpoint** — M00 through M13 are complete. The [SG Engineered 4.0 release review](handoff/README.md) records the local handoff, remaining performance targets and checks that need a live host. See the [design system](design-system.md), [project data guide](project-data.md), [maintenance notes](handoff/maintenance.md) and [static hosting guide](static-hosting.md).

## What visitors will see

Keep all five existing URLs. Add two category pages so visitors can browse professional and personal work independently. Give each category its own design language and component tree, shared with its respective case study. The museum also links directly to each case study so the new pages never add a required click.

| Public URL | Purpose | Visual environment |
| --- | --- | --- |
| `/` | Meet Pappu Kumar, explore capabilities and open featured work | Cinematic Engineering |
| `/projects` | Browse **Professional Projects**, **Personal Projects** and **Static Projects** | Software Engineering Museum |
| `/projects/professional` (new) | Review company work, responsibilities and business context | Blueprint-style project index |
| `/projects/tenderlink-platform` | Inspect TenderLink workflows and engineering decisions | Infinite Engineering Canvas |
| `/projects/personal` (new) | Browse independently built products and choose a starting point | SG/OS launcher |
| `/projects/personal-finance-tracker-platform` | Explore Finance Tracker capabilities, scenarios, testing and screenshots | SG/OS workspace |
| `/contact` | Contact the engineer through the existing form and links | The Impossible Interface |

**Static Projects** stays at `/projects#static` as the museum’s AI-augmented rapid prototyping collection. It has its own component and module. The term “static” also describes how the **entire portfolio** is hosted. Keep `/projects#major-projects` as a compatibility anchor at the museum index and `/#contact` at the homepage form. Remove “Major Projects” from visible navigation and headings.

## M00 · Repository baseline

Inspected the working tree based on `23f60d9`, including the updated Finance Tracker JSON, its six local screenshots and the current Projects page. These results describe the code before implementation.

| Check | Result | Consequence |
| --- | --- | --- |
| Production Vite build in a temporary output directory | Passed. One HTML entry, main JS 699.06 kB minified and 216.53 kB gzip | The app relies on browser routing and a hosting rewrite for deep links. Split page code and generate route HTML. |
| Application TypeScript check | Failed with 23 errors, all in `src/data/project-details.ts` | The shared loader reads fields removed in Finance Tracker 2.0. |
| Direct loader checks | TenderLink loaded. Finance Tracker threw while reading `map` on an undefined value. Unknown ID returned 404. | Restore the personal case study first. Retain missing-page handling. |
| Node configuration TypeScript check | Passed | Keep both TypeScript checks separate from bundling. |
| ESLint | 0 errors, 8 React Fast Refresh warnings | Record existing warnings and avoid adding more. |
| Automated tests | No test script configured | Add focused content and routing checks from M01 onward. |
| Production output inspection | TenderLink’s chunk contains `editorialMetadata`. Only three routes appear in the current sitemap. | Filter the public data before bundling and generate navigation, page metadata and the sitemap from the same route list. |

The app uses React 18, TypeScript, Vite 5, React Router 6, Tailwind 3, Radix-based UI components and Framer Motion. Keep this stack. The active pages use local content, a browser theme provider and EmailJS for contact. The existing `vercel.json` rewrite is specific to that host. Browser screenshots, accessibility scores, performance timings and live email delivery have yet to be verified.

## Implementation sequence

Work in numerical order. Dependencies indicate what each module needs before it can be reviewed. Complete the checks at the end of each module and record remaining issues before advancing.

### Foundation

#### M01 · Separate project data, routes and pages (complete)

**Needs M00.** Start with the [field mappings and checks](project-data.md).

1. Register the three categories and preserve both existing case-study URLs. Give each project its own typed reader. Filter TenderLink fields before they reach client bundles. Leave both source JSON files unchanged.
2. Replace the shared detail renderer with independent professional and personal pages. Build the two category indexes and the case studies in readable HTML first. Use the current styling until their design modules. Wire all four routes into the museum and preserve project access, breadcrumbs, errors and recovery.
3. Fix the outdated Finance Tracker status everywhere. Resolve its screenshot paths and the TenderLink illustration through the build. Add tests for missing fields, invalid references, access destinations and unknown URLs.

**Review** — Both TypeScript checks pass. Each category and detail page loads independently. Finance Tracker shows its pre-release status and real content. The build excludes editorial notes. The JSON files are byte-for-byte unchanged.

**Verification record**

- Production Vite build and both TypeScript checks passed. All seven tests in `npm test` passed. ESLint reported zero errors and the same eight Fast Refresh warnings. The main JS chunk is 659.55 kB minified and 206.80 kB gzip. The Vite size warning remains.
- Checked the five project URLs in local Chrome at 320, 390, 768 and 1440 px. Captured desktop and mobile screenshots in both themes. Checked keyboard selection, section bookmarks across repeat visits, history, image loading, unknown projects and a simulated failed route import followed by retry.
- At the M01 checkpoint, Vite preview with external requests blocked verified client routes and access destinations. The production build still emitted one HTML entry. M02 covers the shared-hosting export.

#### M02 · Fully static export and shared-hosting proof (complete)

**Needs M01.** Generate HTML at build time using the same route definitions and components as the browser. Keep build tools local or in CI. The shared host only serves files.

- Move browser-only router creation, storage reads, DOM access and effects out of the build-time rendering path. Hydrate the rendered content in the browser for forms, themes and interactive controls. Ensure primary content is visible before animation starts.
- Produce `dist/index.html`, `dist/projects/index.html`, `dist/projects/professional/index.html`, `dist/projects/personal/index.html`, both `dist/projects/<existing-project-id>/index.html` files, `dist/contact/index.html` and `dist/404.html`. Include CSS, browser JS, images, the résumé, icons, manifest, robots and sitemap. Exclude build-only code and private inputs.
- Render titles, descriptions, canonical URLs, social metadata and semantic content in each HTML document. Keep them synchronized during client navigation. Preserve structured profile information and exclude the 404 page from indexing.
- Assume domain-root hosting with directory indexes. Test both URL forms with and without a trailing slash. Account for ordinary directory redirects in canonical links and the sitemap. Document the host’s optional custom 404 setting.

**Review** — Serve only the exported directory over HTTP with SPA fallback disabled. Open, refresh and navigate back and forward on all seven URLs. Verify page-specific content with JavaScript disabled, nested assets, fragment links, real 404 responses and hydration without errors. No Node.js process, API server or catch-all rewrite is required on the shared host. Repeat this test after every later module.

**Verification record**

- `npm run build` exported all seven public pages, a standalone `404.html` and a sitemap. All seven project tests, four export tests and both TypeScript checks passed. Both source JSON hashes stayed unchanged.
- A local file server serving only `dist/` returned the correct document for each route with and without a trailing slash and for explicit `index.html` URLs. Unknown pages, projects and assets returned HTTP 404. Vite preview also handled directory redirects and missing pages.
- Checked direct visits, reloads, back and forward navigation, section bookmarks and nested assets in Chrome with JavaScript enabled and disabled. Mobile and desktop checks passed without hydration errors. Verified mobile navigation, theme switching, blocked storage, recovery after a failed route download and a mocked contact submission.
- The M02 archive contained all 71 exported files at the expected paths. Every archived file matched its counterpart in `dist/` byte for byte. Follow the [hosting guide](static-hosting.md) for domain-root deployment. Live hosting and email delivery remain untested.
- ESLint reported zero errors and the existing eight Fast Refresh warnings. Vite flagged the 659.79 kB minified main script (205.30 kB gzip) and outdated Browserslist data. Bundle optimization is scheduled for M12.

#### M03 · Design system and shared shell (complete)

**Needs M02.** Extend Tailwind and CSS variables with semantic typography, spacing, surfaces, contrast, focus, motion and component tokens. Apply a page environment and light/dark mode independently. Preserve the logo, Home / Projects / Contact navigation, mobile menu, footer, résumé access, professional links and stored `vite-ui-theme` preference. Reconcile the two LinkedIn destinations against the portfolio configuration.

| Environment | Dark background / accent | Light background / accent |
| --- | --- | --- |
| Cinematic / SG brand | `#0A1111` / `#35D69B` | `#F2F6F3` / `#087F5B` |
| Museum and static collection | `#161714` / `#E8B77B` | `#F5EFE5` / `#8B5E34` |
| Professional / Canvas | `#0B1320` / `#77C9FF` | `#EEF4FC` / `#1764A5` |
| Personal / SG/OS | `#101322` / `#A9BAFF` | `#F0F1FA` / `#5145B5` |
| Contact | `#191419` / `#FFB276` | `#FBF1EA` / `#A04D2D` |

Align the conflicting font declarations in `index.html` and Tailwind. Prefer Space Grotesk for display, Inter for body, JetBrains Mono for technical labels and selective Playfair Display for museum headings. Check licensing, local loading and font weight costs. Replace the continuously animated shared gear backdrop with environment-specific visuals.

**Review** — All routes share accessible landmarks, skip navigation and visible focus. Theme changes persist through reloads, follow system preference when selected and tolerate unavailable storage. Both palettes per environment pass contrast review. Reduced motion works across CSS and Framer Motion.

**Verification record**

- The [design system](design-system.md) covers the shared controls, environment selection, responsive type, local fonts and contrast results. Shared links use the portfolio configuration, including the LinkedIn profile at `/in/kmr-gpt`.
- Reviewed mobile and desktop screenshots for all seven routes in both modes. Checked layouts from 320 to 1536 px in local Chrome, keyboard skip navigation, focus return, mobile menu, theme persistence, live system changes, unavailable storage and reduced motion. All ten palettes passed the shared color checks.
- Served only `dist/` using a plain local HTTP file server. Direct requests, reloads, history, bookmarked sections, both slash forms and missing URLs passed. Rechecked navigation with JavaScript disabled. The 79 files in the M03 archive matched the export byte for byte.
- Both TypeScript checks, seven project tests and six export tests passed. Both project JSON files retained their original working hashes. ESLint reported zero errors and eight existing Fast Refresh warnings. The main browser bundle is about 682 kB minified. The Vite size and Browserslist warnings remain. No production upload or live email test was performed.

### Discovery

#### M04 · Cinematic Engineering homepage (complete)

**Needs M03.** Compose the engineer’s identity, role, photograph and primary actions around an exploded software architecture illustration. Use natural scrolling to separate layers, annotate them with verified skills, reassemble them and reveal featured projects. Preserve the professional summary, experience, technology, AI-assisted workflow, education, certifications, résumé, contact form and social links.

**Review** — A visitor can immediately open a project, download the résumé or contact the engineer. Mobile and reduced-motion layouts present a readable sequence without scroll trapping or a graphics dependency. The illustration is clearly conceptual.

**Verification record**

- The [homepage architecture](design-system.md#homepage-architecture) links six original SVG boards to ordinary HTML descriptions. In local Chrome, checked all six keyboard jumps, scroll highlighting, reverse assembly, live reduced-motion changes, native disclosures, direct links to both projects and the static collection, the downloaded PDF and contact validation. The compact and script-free versions retained the links and content.
- Checked responsive layouts from 320 to 1920 px and reviewed the homepage in both modes. The local file server returned all seven routes with either slash form and explicit index filenames. Direct loads, refreshes, bookmarked sections and missing URL checks passed. Both JSON documents matched the M03 hashes.
- Both TypeScript checks, seven project tests and seven export tests passed. ESLint reported zero errors and eight existing Fast Refresh warnings. The main script is 680.19 kB minified and 213.51 kB gzip. The Vite bundle-size and Browserslist warnings remain. No dependencies were added in M04.
- The 78 files in `sg-engineered-static.zip` matched `dist/` byte for byte. Hosting requires standard domain-root directory indexes. Live hosting and email delivery remain untested.

#### M05 · Projects museum (complete)

**Needs M03 and M01.** Replace `MajorProjectsShowcase` with a curated three-part index. Give TenderLink a structural exhibit and Finance Tracker a layered product exhibit. Present the static collection as the third destination. Use warm light, bronze accents, editorial type and depth through CSS or SVG. Keep project summaries, statuses, access actions and résumé download and print visible.

**Review** — Visitors can reach both category pages, both case studies directly and the static collection. Every action works by keyboard and touch. A vertical mobile gallery and semantic links work without hover. Old bookmarks still land correctly.

**Verification record**

- The [museum](design-system.md#projects-museum) uses three original SVG sculptures on a shared display surface. TenderLink and Finance Tracker keep separate exhibit components and read the existing filtered project summaries. Both JSON files match their M04 hashes. The static collection still uses the existing company and website records.
- Reviewed both themes in Chrome and checked responsive layouts from 320 to 1920 px. Used keyboard navigation and emulated touch to test the category index, both case studies, contact access, expandable details and static collection links with and without JavaScript. Checked reduced motion, the collection dialog and all four museum bookmarks. The résumé download matched the PDF. Simulated the print call and failure fallback without printing.
- Both TypeScript checks, seven project tests and eight export tests passed. ESLint reported zero errors and eight existing Fast Refresh warnings. The main script is about 680 kB minified. Vite and Browserslist still warn about bundle size and browser data age. M05 adds no dependencies.
- A plain local HTTP server served all seven routes, both slash forms, direct index files and reloads. Browser history and missing URL checks passed. All 82 files in `sg-engineered-static.zip` matched `dist/` byte for byte. No live deployment was performed.

#### M06 · Static Projects collection (complete)

**Needs M05.** Adapt `StaticProjects.tsx` and `project-static.ts` into a dedicated AI-augmented rapid prototyping gallery. Keep the logo preview, full collection, company selection, website lists and image fallback. Provide accessible dialog focus, Escape, focus return and scroll restoration. Offer ordinary links in the exported HTML.

**Review** — All 15 company groups and 24 configured website links are accounted for. A visitor can open a company from the preview or full list, inspect its sites and return to the original position. No sample AI project data is introduced.

**Verification record**

- The [collection](design-system.md#static-projects-collection) stays at `/projects#static`. The 12-company preview and searchable directory read the [active catalogue](project-data.md#static-projects-collection). The exported HTML contains all 24 links grouped under 15 companies. Both project JSON files match the M05 hashes.
- Checked each preview and directory entry in Chrome. Verified filtering by name and domain, clearing the search, no matches, keyboard focus containment, Escape, backdrop dismissal, emulated touch, reduced motion and return to the same company and scroll position. Simulated a failed logo in the preview and both dialogs. Reviewed light and dark themes and checked widths from 320 to 1920 px.
- Both TypeScript checks, eight project tests and nine export tests passed. ESLint reported zero errors and eight existing Fast Refresh warnings. The main script is 680.38 kB minified and 213.61 kB gzip. The bundle-size and Browserslist warnings remain. M06 adds no dependencies.
- Served only `dist/` from a plain local HTTP server. Checked all seven routes, directory redirects, literal index files and HTTP 404s. Direct visits, refreshes, history and bookmarks worked with JavaScript on and off. All 83 files in `sg-engineered-static.zip` matched the export byte for byte. The external URLs were checked against the catalogue. Live site availability and production deployment were outside this check.

### Professional work

#### M07 · Professional Projects page (complete)

**Needs M03 and M05.** Design `/projects/professional` as a blueprint-style index. Lead with employer attribution, project purpose, verified contribution and status. Show the TenderLink illustration with a concise workflow and direct links into the case study. Keep it useful with one project and allow another verified entry later.

**Review** — The page answers who the work was for, what problem it addresses and how to inspect it. The overview avoids repeating the full case study. Opening this route does not load the SG/OS workspace.

**Verification record**

- The [professional index](design-system.md#professional-projects-index) presents TenderLink for Ashwamedh Motors Pvt. Ltd. It uses the original cover and [three filtered workflow descriptions](project-data.md#professional-tenderlink). Both JSON files match their starting SHA-256 hashes. Opening the index in Chrome fetched neither the TenderLink detail module nor the personal routes.
- Reviewed both themes and checked widths from 320 to 1920 px. Tested keyboard and emulated touch navigation, reduced motion, the illustration, museum return, the three workflow disclosures, direct case-study links and history. The configured external website URL and new-tab behavior were checked locally.
- Both TypeScript checks, nine project tests and ten export tests passed. ESLint reported zero errors and eight existing Fast Refresh warnings. The main script is 679.96 kB minified and 213.51 kB gzip. The professional route script is 6.48 kB minified and 2.09 kB gzip. Bundle-size and Browserslist warnings remain. No dependencies were added.
- A plain local file server served all seven routes with directory indexes, slash redirects and explicit index filenames. Direct loads, refreshes, bookmarks, history and HTTP 404 checks passed. Navigation worked with JavaScript enabled and disabled. All 87 files in `sg-engineered-static.zip` matched the export byte for byte. No production upload or live external website test was performed.

#### M08 · TenderLink Infinite Engineering Canvas (complete)

**Needs M07.** Keep project identity, company, status, objective, website and back navigation above the canvas. Build a labeled workflow map, pan, zoom, fit, reset, selection, a desktop inspector and mobile detail sheet. Use the same public content for a semantic, printable case study. Separate business flow, technical decisions and design targets.

**Review** — One workflow can be followed from a node to an engineering decision and back with a keyboard. Touch scrolling remains usable. Direct section links and the readable case study work without the interactive canvas. No editorial metadata or private source paths appear in the export.

**Verification record**

- The [engineering canvas](design-system.md#tenderlink-engineering-canvas) presents ten business workflows, six engineering studies and an architecture overview. The inspector and the article share [validated public content](project-data.md#professional-tenderlink). Design targets remain separate from project outcomes. Both JSON files match their starting SHA-256 hashes.
- Reviewed both themes and checked widths from 320 to 1920 px in Chrome. Verified the keyboard path from Expert review to Evidence versions and back, all 17 topic choices, zoom, pan, fit, reset, reduced motion and focus return. Emulated touch checks covered vertical page scrolling, horizontal swipes, free pan, the detail sheet and reading links.
- Tested fresh links and refreshes for the case study, all seven section anchors and all 16 disclosures with JavaScript enabled and disabled. Chrome print output included the full article in both modes. With scripts disabled, changing just the fragment after expanding an earlier disclosure and then reloading can restore the previous scroll offset while the disclosure closes. Fresh direct links still reach their target.
- Both TypeScript checks, ten project tests and eleven export tests passed. ESLint reported zero errors and eight existing Fast Refresh warnings. The TenderLink script is 51.28 kB minified and 16.26 kB gzip. The main script is 680.08 kB minified and 213.58 kB gzip. Bundle-size and Browserslist warnings remain. No dependencies were added.
- A plain local file server served all seven directory routes, slash redirects and explicit index filenames. Direct loads, refreshes, bookmarks, history and 404 checks passed. All 89 files in `sg-engineered-static.zip` matched the export byte for byte. No production upload or live external website test was performed.

### Personal work

#### M09 · Personal Projects page (complete)

**Needs M03 and M05.** Design `/projects/personal` as an SG/OS launcher. Introduce independent ownership, product scope, audiences and release status. Offer direct starting points into Finance Tracker, such as scenarios, engineering and screenshots. Keep the project overview and contact action outside the workspace.

**Review** — A visitor can choose a product or a specific topic without learning window controls. A phone presents touch-friendly navigation. No professional canvas code or fabricated applications appear here.

**Verification record**

- The [SG/OS launcher](design-system.md#personal-projects-launcher) presents the independent Finance Tracker project, role, scope, pre-release status, four audiences and a captioned local preview. Its [six topic links](project-data.md#personal-finance-tracker) go directly to the existing case study. Loading the index in Chrome fetched neither the full case study nor the professional project modules. Both JSON documents match their starting SHA-256 hashes.
- Reviewed dark and light themes and checked widths from 320 to 1920 px. Tested keyboard focus, emulated touch, reduced motion, the full-size preview, museum return and navigation to the contact page. No form was submitted.
- Both TypeScript checks, eleven project tests and twelve export tests passed. ESLint reported zero errors and eight existing Fast Refresh warnings. The launcher script is 6.65 kB minified and 2.35 kB gzip. The main script is 680.11 kB minified and 213.60 kB gzip. Bundle-size and Browserslist warnings remain. No dependencies were added.
- Tested all seven routes on a plain local file server with scripts enabled and disabled. Direct visits, slash redirects, explicit index files, bookmarks, refreshes, browser history and HTTP 404 checks passed. All 91 files in `sg-engineered-static.zip` matched the export byte for byte. No production upload was performed.

#### M10 · Finance Tracker SG/OS workspace (complete)

**Needs M09.** Build in three small passes using the [Finance Tracker content map](project-data.md#personal-finance-tracker).

1. Present the summary, status, scope, access link and readable case study. Add the launcher, dock, active application, focus and close/back behavior. Use one full-width application at a time on mobile.
2. Connect capabilities, worked scenarios, engineering explanations and technology. Use the supplied shared-bill example for an optional interactive explanation with labeled synthetic data.
3. Present testing conditions, local results, outstanding reviews and the six captioned customer and staff screenshots. Load full-size media on demand.

**Review** — Follow a scenario to its relevant capability, inspect local test context and open a matching screenshot where supplied. All topics remain readable without dragging, overlapping windows or live financial connections. The project remains identified as pre-release.

**Verification record**

- The [SG/OS workspace](design-system.md#finance-tracker-workspace) presents seven applications and a continuous article. Project status, scope, access and navigation remain outside the applications. The [content reader](project-data.md#personal-finance-tracker) checks scenario and screenshot references. Both JSON files match their starting SHA-256 hashes.
- Reviewed both themes and widths from 320 to 1920 px in Chrome. Checked keyboard and emulated touch navigation, reduced motion, expand, close, focus return and the mobile app launcher. Followed the shared bill to its household capability and back. Tested deterministic rounding for groups of two to eight. The synthetic demonstration stays local.
- Checked the local workload results, open reviews and all six screenshot links. The overview fetched no preview images. Opening a capability’s screenshot requested only that image. Verified the readable article, native disclosures, customer and staff captions and print output with scripts enabled and disabled.
- Both TypeScript checks, 13 project tests and 13 export tests passed. ESLint reported zero errors and eight existing Fast Refresh warnings. The Finance Tracker script is 52.12 kB minified and 17.51 kB gzip. The main script is 679.86 kB minified and 213.56 kB gzip. Bundle-size and Browserslist warnings remain. No dependencies were added.
- A plain local file server served all seven directory routes with slash redirects, explicit index files, bookmarks, refreshes, history and HTTP 404 checks. All 95 files in `sg-engineered-static.zip` matched the export byte for byte. No production upload or live financial connection was made.

### Contact and release

#### M11 · The Impossible Interface (complete)

**Needs M03.** Build a plum and copper impossible-geometry composition alongside a conventional contact form. Keep the same form logic on `/` and `/contact`, the EmailJS browser integration, professional links, validation, honeypot, pending state, error recovery and success after confirmed submission. Stack the artwork and form on phones.

**Review** — Test invalid input, double submission, pending, success, service failure and retry with mocked responses. Keep direct email available if the external service is unavailable. No live test messages are sent during automated checks.

**Verification record**

- The [contact page](design-system.md#contact-page) combines a local copper sculpture, a professional invitation, location, GitHub, LinkedIn and direct email. Both project JSON files matched their starting SHA-256 hashes.
- Checked both themes from 320 to 1920 px in Chrome, including the stacked phone layout, keyboard order, validation focus, touch, mouse tilt, reduced motion and direct email with scripts disabled.
- Tested the shared form on the homepage and contact page with external traffic blocked. Checked invalid input, the hidden trap, trimmed EmailJS fields, simultaneous submissions, the pending state, HTTP 503, a dropped connection and successful retry. Only a confirmed response cleared the entries. Blocking the SDK on the contact page also preserved the draft and email link. The [repeatable browser test](../../tests/contact.browser.py) covers the main submission and recovery flow. No live messages were sent.
- Both TypeScript checks, 14 project tests and 14 export tests passed. ESLint reported zero errors and eight existing Fast Refresh warnings. The main script is 528.68 kB minified and 165.98 kB gzip. Bundle-size and Browserslist warnings remain. No runtime or build dependencies were added.
- A plain local file server served all seven directory routes. Checked slash redirects, explicit index files, refreshes, bookmarks, browser history and missing paths with no homepage fallback. All 96 files in `sg-engineered-static.zip` matched the static export byte for byte. No production upload was made.

#### M12 · Integration, transitions and performance (complete)

**Needs M04–M11.** Connect home to gallery, exhibits to their environments and all pages to contact with short, interruptible transitions. Restore gallery position, anchor targets, keyboard focus and browser history. Split heavy route features, optimize fonts and images, defer optional visuals and pause offscreen work. Keep new dependencies justified by a measured need.

**Review** — Navigate the full journey both ways, deep-link and refresh from the static export. Repeat in both themes with reduced motion, unavailable graphics, slow loading and failed media. Inspect network requests for unrelated page bundles. Recheck metadata, internal links, asset filename case, sitemap and 404s.

**Verification record**

- Added [interruptible route transitions and focus restoration](design-system.md#navigation-and-transitions). Checked both themes, keyboard and mobile navigation, Back and Forward, gallery position, open notes, direct topic links, refreshes and the Projects breadcrumb. The homepage stops measuring the architecture scene offscreen. Motion preferences take effect before animations begin.
- A delayed museum request could be interrupted by Contact. Checked the readable alternatives with blocked media, fonts, graphics APIs, observers, the canvas module and page scripts. Verified the SG/OS overview, application controls, screenshots and article. Repeated the contact test with mocked responses only.
- Route-specific scripts and styles load with the exported HTML. No other page entry was requested during direct visits. The main script fell from 528.68 to 361.54 kB minified and from 165.98 to 118.29 kB gzip. Sharp is a build-only dependency. See the [measurements and checks](integration.md).
- Both TypeScript checks, 14 project tests and 16 export tests passed. ESLint reported zero errors and eight existing Fast Refresh warnings. Browserslist and experimental type stripping notices remain. Both project JSON files matched their starting SHA-256 hashes.
- A plain file server served all seven directory routes with slash redirects, explicit indexes, direct bookmarks, refreshes and history with and without JavaScript. Missing paths returned HTTP 404. Verified the sitemap, metadata, link targets, case-sensitive local assets and standalone error document. All 102 ZIP entries matched the export byte for byte. No production deployment was performed.

#### M13 · Quality review and shared-hosting handoff

**Complete for the local 4.0 release.** See the [review and evidence](handoff/README.md), [file inventory](handoff/files.csv) and [archive checksum](handoff/release.sha256).

**Needs M12.** Run production build, lint, both TypeScript checks, content tests, browser tests and static output checks. Verify WCAG 2.2 AA criteria with automated checks plus manual keyboard, focus, screen-reader, touch and contrast review. Inspect Chromium, Firefox and WebKit where available.

- Check widths of 320, 375, 390, 768, 1024, 1280, 1440 and 1920 px. Review desktop and mobile screenshots of every route in both themes. Fix clipping, overflow, hidden content, unusable controls and unintended visual similarity.
- Compare results against the pre-redesign baseline under matching conditions. Target LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 and Lighthouse scores ≥ 90 where practical. Identify lab and field measurements separately. Record unmeasured results explicitly.
- Deliver the verified `dist/` contents, shared-hosting instructions, route and asset inventory, design system and maintenance notes, test evidence, dependency changes, decisions, known limitations and final report. Document how to add a project, canvas node or SG/OS application.

**Review** — A clean build reproduces the upload-ready files. Only the contents of `dist/` belong in the hosting document root. No production upload, infrastructure change or Git push is part of this plan.

## Working agreement for each module

- Before changing the first UI, capture the current desktop and mobile views and performance baseline where possible. Record the existing Finance Tracker failure separately.
- Preserve user edits and verify source JSON against the working files at the start of the module. Keep implementation and tests scoped to the module.
- Run `npm run lint`, `npx tsc --noEmit -p tsconfig.app.json`, `npx tsc --noEmit -p tsconfig.node.json`, the relevant tests and `npm run build`. From M02 onward, inspect the generated files on a plain static HTTP server.
- For UI changes, review mobile and desktop, light and dark themes, keyboard operation and reduced motion before moving on. Record what passed, what remains open and the next module.
