# Maintaining SG Engineered 4.0

Start with [the design system](../design-system.md), [the two data readers](../project-data.md) and [the renderer](../../webgl-transformation/03-graphics-architecture.md). The build owns document generation. The browser adds navigation and optional scenes to those documents.

## Preserve the reading experience

- Give every destination a heading, a stable link and meaningful HTML before hydration. Pair a canvas action with its actual HTML control. The canvas is hidden from assistive technology. Keep long text on opaque or high-contrast surfaces in both themes and use short line lengths, headings, lists and tables that fit 320 px.
- TenderLink organizes evidence by workflow and engineering topic. The map, inspector and long-form sections refer to the same public entries. Finance Tracker uses application panels, worked examples, related screenshots and a continuous article. Keep its workspace independent of the professional reader.
- Keep the reduced-motion illustration, no-script article, print styles and context-loss fallback usable. Small screens use normal document scrolling for reading. Follow the [art direction](../../webgl-transformation/04-art-direction.md) and check the dark and light screenshot sheets in the [review](README.md).
- Reuse geometry within a scene. Give independently highlighted objects their own materials. The director disposes shared assets once on scene replacement. Keep heavy imports behind the graphics gate.

## Add a project

1. For a prototype website, add its stable company ID, display name, local logo and labeled links to `STATIC_PROJECTS` in `src/data/project-static.ts`. Reuse an existing company entry when appropriate. Check the exported mark, external links and collection navigation at `/projects/#static`. These links do not need a new portfolio route.
2. For a case study, register attribution, project category and permanent path in `src/data/project-registry.ts`. Put its source and typed public content under its own `src/data/<project>/` directory. Add a validated public projection in `build/projects.ts` following the [data guide](../project-data.md). Keep private notes and raw documents out of the browser. Preserve both existing project JSON files.
3. Add the appropriate professional or personal page, category entry and museum exhibit under `src/components/projects/` and `src/pages/`. Wire the route into `src/data/pages.ts`, `src/projectRoutes.tsx`, `src/routes.tsx` and `src/entry-static.tsx` as appropriate. Supply title, description, canonical URL and browser entry. Confirm `build/export.mjs` emits a directory index and sitemap entry.
4. Map the path in `src/graphics/timeline.ts`. Reuse a scene that supports the new page's DOM or register a new factory in `src/graphics/Host.tsx`. Review exhibit stops in Museum and Facility and provide a still illustration. Check image dimensions, alt text and the full-size link against the actual media.
5. Update route lists in the test scripts, expected counts, [hosting inventory](../static-hosting.md) and release evidence. Test direct loads from the extracted archive, including a nested URL with JavaScript disabled.

## Add a TenderLink canvas node

1. Start with a stable public feature or study ID. In `src/components/projects/professional/canvas/model.ts`, use `feature(...)` for workflow or `study(...)` for engineering. Add the node to its layer with an icon, concise label, valid related topic and center coordinates on the 840 × 420 board. Set a stage only for a principal step.
2. Connect existing endpoint IDs in `edges`. Check the connectors, node bounds and focus order. Use `Inspector.tsx` for the detail treatment and retain an article target for the same subject. Keep the accessible control in `EngineeringCanvas.tsx` with the matching `data-topic`.
3. `src/graphics/worlds/Atlas.ts` derives the 3D position and action from the board. Check each layer in 3D and diagram modes, related-topic navigation, keyboard focus, Escape, direct fragments, history and print. Extend the graph and browser tests for the new relationship.

## Add a Finance Tracker application

1. Add a unique public fragment and label in `src/data/financetracker/topics.ts`. Update `TopicIcon.tsx` and review `FinanceLauncher.tsx` in `src/components/projects/personal/`.
2. Add the panel under `workspace/` and register it in the `panels` map of `Workspace.tsx`. Render a real section with that ID. Use `TopicLink.tsx` for related sections and update `resolveApp` in `workspace/model.ts` for nested fragments. Preserve old links and the `#workspace` return target.
3. Review `src/graphics/worlds/Workstation.ts`. Its seven stations use two rows of three and four with a fixed color list. Allocate a color and space for the new station, realign the rows and check that its action selects the same link as the launcher and workspace.
4. Test the fragment on a cold load, keyboard and touch launch, back and forward, full article at `?view=article#case-study`, mobile scrolling, print and no-script reading. Keep disclosures and screenshot links usable in the article.

## Release again

Run the checks and packaging sequence in [static hosting](../static-hosting.md). A successful build regenerates `dist/`. Packaging refreshes [files.csv](files.csv) and [release.sha256](release.sha256). Keep a copy of the previous ZIP outside build caches. Update the review when the media, client code or release changes.
