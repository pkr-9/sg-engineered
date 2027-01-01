# Working tree baseline

Reviewed the existing redesign in place before spatial changes. The root README is a profile. The operative guidance lives in [redesign](../../redesign/README.md), including the design system, integration, content and hosting guides. No repository AGENTS.md was found. Vite preview supplies directory redirects. Amplify builds dist. The old Vercel catch-all is platform-specific and is excluded from the export.

Headless Chrome served the current production export on loopback. Full-page captures of seven pages at 1440 × 900 and 390 × 844 with touch are in local cache `node_modules/.cache/spatial/before`, in route order below. Full-page capture can miss lazy media and does not repeat sticky art. WebGL 2 was available with software graphics. No page errors during the captures.

| Route | Observed structure and interaction | Constraint and opportunity |
| --- | --- | --- |
| / | Hero, profile, six linked layers, featured work, career, AI workflow, qualifications and contact. Sticky SVG responds on tall desktops. | Small screens get a still diagram. Row layouts lose the assembly motif below it. Keep the anchors and evolve the object. |
| /projects/ | Three SVG sculptures, plinths, native notes, links, résumé actions and a searchable prototype collection. Linear phone path. | Hover light has no continuous touch counterpart. Preserve labels while moving originals into depth. |
| /projects/professional/ | Blueprint skyline, employer, role, workflow and illustration. Stacks on phones. | Split the visual planes without tilting the contribution text. |
| /projects/tenderlink-platform/ | Existing planar pan and zoom, two layers, SVG edges, inspector and article. Compact sheet and swipe. | Perspective must retain legible labels, topic positions and keyboard reach. |
| /projects/personal/ | Folder, topic launcher, preview, intended audience and access. Compact icon rows. | Give the folder and dock separate depth without changing targets. |
| /projects/personal-finance-tracker-platform/ | Desktop dock and foreground panel. Narrow single app, synthetic bill split, print and article routes. | A flat pane switch can gain spatial continuity. Avoid duplicate focusable windows. |
| /contact/ | Plum two-column invitation, copper illusion and EmailJS form. Stacked mobile reading order. | Mouse-only tilt. Preserve direct email, errors and focus when the sculpture loads. |

These are observations about decorative parity. Existing touch navigation works. Local unthrottled home probes using 50 scroll frames and two keyboard events are in the cache as before.json. Desktop LCP 3168 ms, CLS 0.0013, 37 sampled fps. Phone emulation 484 ms, 0, 62 fps. Both transferred 681459 encoded resource bytes excluding the document. Timing is machine-dependent.
