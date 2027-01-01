# SG Engineered design system

The five environments use one shared header, footer and set of controls. The professional and personal project families keep separate page components and JSON readers.

For SG Engineered 4.0, use the [art direction](../webgl-transformation/04-art-direction.md) and [graphics architecture](../webgl-transformation/03-graphics-architecture.md) for the current environments. The controls and reading surfaces below also serve visitors using the static illustrations. See [maintenance](handoff/maintenance.md) for project, canvas and SG/OS changes.

## Choose a palette

Set each route’s `environment` in [pages.ts](../../src/data/pages.ts). The static exporter writes it on the HTML element. [useEnvironment](../../src/hooks/use-environment.ts) updates it on client navigation before paint, including history traversal. Dialogs rendered under the document body inherit the same palette.

| Environment | Routes | Visual treatment |
| --- | --- | --- |
| `cinematic` | Home and 404 | Graphite, emerald and contour lines. The homepage adds the six-layer SVG model. |
| `museum` | Projects and its static collection | Warm stone, bronze, fluted walls and spotlit plinths |
| `professional` | Professional Projects and TenderLink | Navy, ice blue, drafting grid. The index adds a skyline, registration marks and a three-step workflow. |
| `personal` | Personal Projects and Finance Tracker | Indigo, periwinkle, overlapping panels |
| `contact` | Contact | Plum, peach, isometric mesh |

[ThemeProvider](../../src/components/ThemeProvider.tsx) manages the independent `light`, `dark` and `system` settings. The initial script in [index.html](../../index.html) reads `vite-ui-theme` before first paint. Dark is the default. System follows changes to the operating system while the page is open. Blocked storage limits a selection to the current document. The HTML remains navigable without JavaScript.

## Style a component

Use the [Tailwind extensions](../../tailwind.config.ts) and [foundation styles](../../src/index.css). Define both modes of a new environment together in [palettes.css](../../src/styles/palettes.css). Colors use HSL channels to support Tailwind opacity utilities.

| Purpose | Tokens and utilities |
| --- | --- |
| Document and reading text | `bg-background`, `text-foreground`, `text-muted-foreground` |
| Surfaces and overlays | `bg-card`, `bg-popover`, `bg-secondary`, `border-border`, `rounded-panel`, `shadow-lg` |
| Local actions | Pair `bg-primary` with `text-primary-foreground`. Use `text-primary` for accent text. It resolves to the higher-contrast `--ink`. |
| Site identity | `bg-brand` for markers and `text-brand-ink` for text in shared navigation |
| Fields and feedback | `border-input`, `ring-ring`, `text-success`, `text-warning`, `text-destructive` |
| Rhythm | `shell-width`, `px-gutter`, `py-section`, `p-panel`, `h-header` |
| Type | `font-heading`, `font-body`, `font-mono`, `font-editorial`, `text-display`, `text-title`, `text-label` |
| Motion | `duration-fast`, `duration-normal`, `ease-standard` and the system’s reduced motion preference |

Keep small labels fully opaque. Check text against the actual surface behind it. The global focus outline, scroll padding and skip link keep keyboard targets visible below the fixed header. Use ordinary links for navigation and downloads. Gate controls that require JavaScript with `interactive-only` and supply `static-only` alternatives where needed.

[Shell styles](../../src/styles/shell.css) control the compact and desktop layouts. [Environment artwork](../../src/styles/environment.css) consists of static CSS patterns and an SVG mask. Preserve reading order and visible initial content when adding animations. Check `prefers-reduced-motion` before scheduling motion in JavaScript.

## Navigation and transitions

[Page navigation](../../src/hooks/use-page-journey.ts) works alongside React Router’s scroll restoration. For up to 50 history entries in the current document, it remembers the activating link, scroll offset and open disclosures. The Projects breadcrumb returns to the last exhibit when possible. A fresh visit to the breadcrumb URL still reaches the category index. TenderLink and SG/OS manage keyboard focus within their own views.

[Arrival effects](../../src/lib/route-motion.ts) run on visible content after a route change. The museum separates its exhibits, professional pages expand from the selected exhibit, SG/OS lifts the incoming window and Contact folds the two columns into place. Each effect lasts 365 ms, with up to 70 ms of staggering. Navigation never waits for the effect. Keyboard, pointer, wheel and touch input cancel it, as do another route change, reduced motion or hiding the tab. Direct visits and bookmarks open immediately.

The homepage stops its scroll listener outside the architecture scene or while the tab is hidden. TenderLink starts with workflow links and imports the canvas within 160 px of the viewport. The links remain if the module or required resize support is unavailable. SG/OS exports application links and the full article, then mounts only the selected window in app mode. Print and reading mode still include all topics.

## Font assets

[fonts.css](../../src/styles/fonts.css) references the Latin upright variable files from four pinned Fontsource packages. The build copies the SIL Open Font License 1.1 notice for each family alongside the hashed assets. The browser requests faces used by the current page.

| Family | Role | WOFF2 size |
| --- | --- | ---: |
| Space Grotesk | Headings and wordmark | 24.92 kB |
| Inter | Interface and body copy | 49.24 kB |
| JetBrains Mono | Technical labels | 39.54 kB |
| Playfair Display | Museum and Contact display headings | 38.12 kB |

## Homepage architecture

[Home.tsx](../../src/pages/Home.tsx) places the introduction and capability descriptions beside [Architecture.tsx](../../src/components/home/Architecture.tsx) on larger screens. [Hardware.tsx](../../src/components/home/Hardware.tsx) draws the six original SVG faces. The illustration is conceptual. Each label is an ordinary fragment link to a description in [architecture.ts](../../src/data/architecture.ts). Keep layer IDs stable for bookmarks.

On viewports at least 64rem wide and 40rem high with motion allowed, a passive scroll listener schedules the drawing update. The active layer follows the closest description. The plates settle onto the grid after the last description. Scrolling back reverses the sequence. The interaction does not intercept scrolling or change the reading order. On smaller screens, with reduced motion, or without JavaScript, the expanded drawing and text remain available.

The homepage uses the two filtered project summaries and their existing preview components. Preserve the link to the static collection, the Finance Tracker release status and each image’s caption when changing the featured work. Keep the AI workflow disclosures as native HTML so keyboard users can open them before scripts load.

## Projects museum

[Projects.tsx](../../src/pages/Projects.tsx) pairs the three category links with an exhibit for each destination. The first two sculptures link directly to the case studies. The third links to the static collection on the same page. Preserve the `major-projects`, `professional`, `personal` and `static` fragment IDs for existing bookmarks.

To add a project, compose [Exhibit](../../src/components/museum/Exhibit.tsx) in its category folder and give it a unique ID. Keep project-specific summaries, actions and previews in the [professional](../../src/components/projects/professional/TenderLinkExhibit.tsx) or [personal](../../src/components/projects/personal/FinanceExhibit.tsx) component. Source the company and website counts from [project-static.ts](../../src/data/project-static.ts). Use native disclosures for optional details and keep the main links visible when the disclosures are closed.

Draw each conceptual sculpture on a 440 × 340 transparent canvas in [public/assets/museum](../../public/assets/museum), with its base near the centre of the plinth at y = 250. Keep the plinth separate so [museum.css](../../src/styles/museum.css) can lift the sculpture on hover and keyboard focus. Reduced motion keeps the sculpture still. Keep real previews and their source captions separate from the exhibit artwork.

## Static Projects collection

The [collection](../../src/components/specific/StaticProjects.tsx) at `/projects#static` uses the museum palette, a [browser and phone drawing](../../public/assets/museum/browser-study.svg) and a numbered preview. [Collection styles](../../src/styles/collection.css) reserve space for each logo. Company names remain visible while images load, and missing images retain the company initials.

[CollectionDialog](../../src/components/museum/CollectionDialog.tsx) uses the existing Radix dialog primitives. A company can open directly or over the directory. Keep the directory mounted during the latter interaction to preserve its query and position. Escape dismisses the top dialog. Focus returns to its opener without scrolling. Check both directory buttons and the keyboard path from the homepage and museum.

The exported HTML provides a grouped list of ordinary links. The preview and directory replace it after hydration. Exercise the fallback with JavaScript disabled and verify every link against the [catalogue](project-data.md#static-projects-collection).

## Professional Projects index

[ProfessionalProjects.tsx](../../src/pages/professional/ProfessionalProjects.tsx) owns the breadcrumb, title and decorative [skyline](../../src/styles/professional-skyline.svg). The [index styles](../../src/styles/professional.css) use the professional palette and adapt the illustration to the heading width. At phone sizes, each step of the workflow gets its own row.

[TenderLinkBlueprint](../../src/components/projects/professional/TenderLinkBlueprint.tsx) is a complete entry. Its brief, company attribution, project status and actions precede the workflow. The illustration keeps its original caption and can be opened at full size. The three small drawings are conceptual. Their linked descriptions remain readable without images.

For another verified project, add a sibling article with unique heading IDs. Keep the project’s actions and workflow in its own component. Link to actual sections of its exported case study. Check each fragment from both the index and a fresh browser tab.

## TenderLink engineering canvas

The [TenderLink detail page](../../src/pages/professional/TenderLink.tsx) puts the employer, status, brief, website and navigation before the map. The business view groups supporting workflows around discovery, review and assistance. Its arrows describe a conceptual customer journey. The engineering view connects design concerns to the architecture discussion. Its lines do not represent infrastructure or service calls.

The [canvas](../../src/components/projects/professional/canvas/EngineeringCanvas.tsx) uses native topic buttons on a shared plane with SVG connections. Drag to pan, use the zoom buttons or select **Fit to view**. **Reset view** restores the starting workflow and turns off free pan. **Jump to topic** lists both views. While the map has focus, arrows pan, plus and minus zoom, and zero fits the diagram. Tab to a topic and press Enter to inspect it. The related topic button provides a return path. Escape returns focus to the selection.

Below 64 rem the inspector opens as a bottom sheet. Swiping horizontally pans the map. Vertical swipes scroll the page until the hand control enables free pan. Browser pinch zoom stays available in the default mode. Reduced motion removes transitions. The semantic article is present in the exported HTML. Its native disclosures work with scripts disabled, and print styles reveal their contents and hide the interactive controls.

## Personal Projects launcher

[PersonalProjects.tsx](../../src/pages/personal/PersonalProjects.tsx) introduces SG/OS using the personal palette. The [launcher](../../src/components/projects/personal/FinanceLauncher.tsx) groups the project brief and six topic links. The [folder illustration](../../src/styles/finance-folder.svg) is decorative. The separate product preview uses the supplied budget screenshot, accessible description, caption and synthetic data attribution.

The project and contact actions are visible above the topic links. The personal [styles](../../src/styles/personal.css) arrange those links in six columns, three on tablets and phones, and two on the narrowest screens. Keyboard focus and hover lift the icon when motion is allowed. Every destination is an ordinary link. The case study focuses the relevant heading when the router handles a topic link.

## Finance Tracker workspace

[The detail page](../../src/pages/personal/FinanceTracker.tsx) keeps access, scope and the pre-release review outside the workspace. [SG/OS](../../src/components/projects/personal/workspace/Workspace.tsx) opens one topic at a time. The dock marks the active app. On desktop, expand or restore the current window. Close or press Escape to return to the launcher. Escape restores an expanded window first. Phones use the page scroll and a sticky **All apps** link.

The [workspace model](../../src/components/projects/personal/workspace/model.ts) resolves topic, scenario, group, capability and screenshot fragments to applications. Keep the headings focusable on navigation. **Read case study** uses `?view=article#case-study` on the same static document. With scripts disabled, visitors get the article and native links regardless of the query. Print styles expose the complete text, including closed disclosures. The gallery loads a single selected preview in app mode. A full-size link opens the original PNG.

To add a verified topic, update the shared topic list, icon, panel registry and matching section ID. Check the [data guide](project-data.md#personal-finance-tracker), article, keyboard navigation, mobile layout and export tests after any changes.

## Contact page

[The Impossible Interface](../../src/pages/Contact.tsx) pairs a professional invitation with the shared message form. The [contact styles](../../src/styles/contact.css) place the composition above the form below 900 px. Short desktop screens use tighter spacing around the same controls. Professional links and the direct email address come from `siteConfig`.

The [copper loop](../../src/styles/impossible.svg) uses three continuous faces. Each outer edge becomes the inside of the next fold. The decorative image is local and needs no script. A mouse can tilt it slightly on a fine pointer with motion enabled. Moving away restores the original angle. The artwork has no focus stops or interactive controls.

The homepage and contact page both render [MessageForm](../../src/components/sections/ContactForm.tsx). Edit [validation](../../src/lib/contact.ts) and the field hints together. Keep the hidden trap empty and out of the outgoing payload. The form locks before asynchronous validation, keeps entries read-only while sending and clears the draft only when [EmailJS](../../src/lib/emailjs.ts) confirms the request. The status stays in the page until the next edit or attempt. Direct email works independently of the form.

The [browser check](../../tests/contact.browser.py) runs against a local static export. With Python Playwright and Chrome available, run `python tests/contact.browser.py` after `npm run build`. It blocks outbound traffic, holds submissions for inspection and simulates failure and success on both pages. This optional check has no effect on the build or hosting requirements.

## Contrast review

The M03 review used computed colors in Chrome for all ten combinations of mode and environment. The minimum ratios below cover the background, card and secondary surfaces. Button text was measured against its own primary fill.

| Pair | Lowest contrast |
| --- | ---: |
| Body text | 11.65:1 |
| Muted text | 5.71:1 |
| Accent text and focus ring | 5.09:1 |
| Brand text | 5.56:1 |
| Input border | 3.07:1 |
| Primary button text | 5.00:1 |

These checks cover the shared colors. Gradients, photographs and translucent overlays need separate visual review.

Run the [static hosting checks](static-hosting.md) after changes. Test keyboard navigation and focus return, both color modes, live system changes, unavailable storage, reduced motion and direct visits without JavaScript. Review phone and desktop layouts for every environment.
