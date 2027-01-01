# Project data and page structure

Use this guide for M01, M05–M10 and the export checks in the [redesign roadmap](README.md). The professional and personal directories have separate pages. TenderLink has a workflow map and printable article. Finance Tracker has an SG/OS workspace and a complete HTML article. Both JSON documents remain unchanged.

## What each component owns

| Category | Pages under `src/pages/` | Components under `src/components/projects/` | Content source |
| --- | --- | --- | --- |
| Professional Projects | `professional/ProfessionalProjects.tsx`, `professional/TenderLink.tsx` | `professional/` owns the company overview, workflow map, node inspector and printable article | [TenderLink 1.0.0](../../src/data/tenderlink/tenderlink.json) |
| Personal Projects | `personal/PersonalProjects.tsx`, `personal/FinanceTracker.tsx` | `personal/` owns the launcher, workspace, application panels and screenshots | [Finance Tracker 2.0](../../src/data/financetracker/financetracker.json) |
| Static Projects | The `#static` section of `Projects.tsx` | [StaticProjects.tsx](../../src/components/specific/StaticProjects.tsx) owns the preview, searchable directory and HTML index. [CompanyEntry.tsx](../../src/components/museum/CompanyEntry.tsx) renders each logo and website list. | [Static project catalogue](../../src/data/project-static.ts) |

[Projects.tsx](../../src/pages/Projects.tsx) links to both category pages and directly to the case studies. The [project routes](../../src/projectRoutes.tsx) load each page independently. Each category owns its layout, section order, interaction state and content reader. The former shared detail model and renderer have been retired.

### Implementation notes

The [portfolio registry](../../src/data/project-registry.ts) defines public routes and attribution. The [Vite plugin](../../build/projects.ts) checks each source against its own Zod schema, validates references and strips unlisted properties before bundling. A `?summary` import selects the small preview used by the index. A `?public` import supplies the full validated case study. The [project tests](../../tests/projects.test.mjs) exercise the Vite pipeline and render the actual React Router routes in memory. Run them with `npm test`.

### Static Projects collection

Maintain the companies and website destinations in [project-static.ts](../../src/data/project-static.ts). The first 12 active companies appear in the preview. The directory searches company names and website hostnames locally. The exhibit, gallery and HTML index all use the same active records. The current collection has 15 companies and 24 websites.

Use a stable company ID and an exact, case-sensitive path in `public/assets/clientlogo/`. Keep each active HTTPS URL in its own company group. Use a label starting with “Main” for the primary site in a group with multiple destinations. The interface shows the hostname for each link. Update the expected counts in the project and export tests when the inventory changes.

### Data rules

- Keep a small portfolio registry for category, public route, access destination and verified attribution missing from the JSON. The JSON `category` fields describe product type. The registry supplies the portfolio grouping. Keep the TenderLink company entry in the static catalogue separate from its professional case study.
- Derive short museum and homepage summaries from the same sources as the detail pages. Keep full case studies out of the homepage bundle. Use explicit routes for the two indexes and both case studies. Unknown paths should reach the 404 flow.
- Where [project-data.ts](../../src/data/project-data.ts) conflicts with the current JSON, use the JSON. Keep the existing professional attribution and verified contribution where applicable. Preserve the homepage AI workflow. Exclude inactive samples and commented-out entries from the catalogue.
- Resolve media through explicit local imports or a checked build-time asset map. Test exact filename case for shared hosting. Fail the build on broken required assets or references and omit absent optional links.

## Professional TenderLink

The [professional index](design-system.md#professional-projects-index) reads `?summary` for the brief and `?workflow` for the problem and three feature descriptions. [The build plugin](../../build/projects.ts) selects these by ID in discovery, assessment and assistance order. A missing step fails the build. Match the step IDs to the drawings in [public/assets/professional](../../public/assets/professional) and the disclosures in [TenderLinkWorkflows.tsx](../../src/components/projects/professional/TenderLinkWorkflows.tsx). A direct fragment highlights its summary without JavaScript. With JavaScript, the matching disclosure also opens and receives keyboard focus.

**Page entry** — Keep `/projects/tenderlink-platform` even though the document slug is `tenderlink`. Use the existing Ashwamedh Motors Pvt. Ltd. attribution. The access action opens `links.website.url` and respects `openInNewTab`.

The [canvas model](../../src/components/projects/professional/canvas/model.ts) sets spatial positions, short labels, conceptual connections and a related topic for each node. It resolves the ten workflows and six engineering studies by ID against the same `?public` content used by [the article](../../src/pages/professional/TenderLink.tsx). The architecture node points to `#architecture`. Keep IDs stable across disclosures, inspector links and the professional index. Run the project tests after changing the diagram to check coverage, links and bounds. Review the connections against the source descriptions.

| Source fields | Presentation |
| --- | --- |
| `name`, `tagline`, `category`, `status`, `shortDescription`, `image`, `links.website` | Museum exhibit, professional index and visible case-study header |
| `description`, `overview`, `platforms`, `languages`, `scopeHighlights` | Business objective, audiences and documented scope. Keep counts distinct from usage statistics. |
| `majorFeatures[]` | Ten features with stable IDs, implementation and impact. Group verified workflows around discovery, assessment and action. |
| `architecture`, `techStack[]` | Technical view of 13 domain modules, decisions, reasons, technologies and purposes. Label conceptual relationships. |
| `engineeringCaseStudies[]` | Six inspector stories with problem, risk, steps, tradeoff, outcome and demonstrated skills |
| `qualityAndDelivery`, `impact` | Testing, delivery, observability, four design targets and qualitative outcomes. The measured-results list is empty. |

The [landing page PNG](../../src/data/tenderlink/tenderlink-cover.png) supersedes the illustration described by the original JSON. The build reader supplies its dimensions, caption and alternative text to both public projections. The index opens the same image displayed by the case study. The export test checks the PNG bytes and dimensions against the rendered markup.

**Publication check** — Select approved public fields at build time before importing data into browser code. Hiding a field in JSX still leaves it accessible if bundled. Inspect exported HTML, JS, data files and any source maps for `editorialMetadata`, private source paths and unintended disclosures. Keep the existing project status within the scope of the portfolio narrative. Do not infer independently verified deployment, adoption or operational results.

## Personal Finance Tracker

The [SG/OS launcher](../../src/components/projects/personal/FinanceLauncher.tsx) uses `?summary` for the project name, summary, status, audiences and budget preview. The build selects the role, contributions and scope with `?launcher`. The case study alone reads `?public` for the full set of capabilities, scenarios, engineering notes, local tests and screenshots. Preserve the two source documents when changing either presentation.

[Finance Tracker topics](../../src/data/financetracker/topics.ts) supplies the launcher and case study with the same six fragment IDs. When adding a topic, give it an existing section in the exported article and a corresponding [icon](../../src/components/projects/personal/TopicIcon.tsx). Check direct loads, refreshes, keyboard focus and the links with scripts disabled. Keep these links usable as the workspace evolves.

**Page entry** — Keep `/projects/personal-finance-tracker-platform` and the access action to `/contact`. Treat `project.status` as authoritative. The updated document says **pre-release**, with local qualification using synthetic data and outstanding independent and live-environment review. The older “Completed” label must disappear from all Finance Tracker surfaces.

| Source fields | SG/OS presentation |
| --- | --- |
| `project.name`, `tagline`, `summary`, `story`, `scope`, `role`, `contributions`, `currency`, `language`, `status` under `project` | Summary and product story, including the scope of manual entries and CSV imports. Keep essential context visible outside the workspace. |
| `audiences[]` | Four audience goals in the personal index and overview |
| `features[].capabilities[]` | Seven feature groups containing 36 capabilities. Preserve names, descriptions and edge cases. |
| `scenarios[]` | Six worked examples. Link each situation and outcome to its capabilities using `capabilityIds`. |
| `technology[]`, `engineering[]` | Five technology areas with tools and purposes, plus eight explanations organized by challenge, approach and result |
| `testing.scope`, `environments`, `coverage`, `automatedChecks`, `browserPerformance`, `workloadComparison`, `earlierStudies`, `remainingReview` under `testing` | Testing panel. Identify local conditions, earlier builds and open reviews beside the results. Keep Finance Tracker measurements separate from portfolio quality metrics. |
| `screenshots[]` | Three desktop/mobile pairs for budget month, budget alert and staff overview. Use the supplied dimensions, alt text, captions and synthetic preview attribution. |

**Example interaction** — Open “Splitting a bill down to the last paisa” and follow `shared-costs` into the `households` group. The worked example allocates ₹1,000 as ₹333.34, ₹333.33 and ₹333.33. The [demonstration](../../src/components/projects/personal/workspace/BillSplit.tsx) uses whole paise and assigns remaining paise in participant order. The two-to-eight-person selector illustrates that arithmetic locally using synthetic data. It makes no claim about product limits. The original situation and outcome remain in the article.

**Media references** — The [build reader](../../build/projects.ts) preserves optional `imageIds` on each capability and rejects missing or duplicate references. The [gallery](../../src/components/projects/personal/workspace/Screenshots.tsx) looks up the matching capability for each preview. Keep image IDs stable for bookmarks such as `#shot-budget-alert-mobile`. When replacing media, check dimensions, filename case, alternative text, source attribution and both directions of the link.

**Migration check** — Remove assumptions about `users`, `majorFeatures`, `techStack`, `architecture`, `complexProblemsSolved`, `impact` and object-shaped `project.scope` from the Finance Tracker reader. Use the new string scope directly. Keep application topics tied to available content. Avoid empty database or API tools.

## M01 review checklist

- [x] Both working JSON files matched their pre-edit SHA-256 hashes. The Finance Tracker document already differed from Git HEAD.
- [x] Tested actual source shapes, unique IDs, supported schema versions, scenario links, local media dimensions and preview fallback.
- [x] Verified all six local Finance Tracker screenshots in the production build against the source PNGs. Include the untracked screenshot directory when committing the changes.
- [x] Verified independent route rendering, case-study links, status, access destinations, missing-route handling and retry after a simulated import failure.
- [x] Checked browser assets and generated HTML for editorial notes and private document paths. See the [static hosting guide](static-hosting.md) for the export and deployment checks.
