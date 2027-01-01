# SG Engineered 3.0 implementation report

The five visual environments span seven public directory routes. The spatial upgrade retains server-independent HTML for every entry and adds on-demand geometry to the homepage, museum, TenderLink and contact. All project information, links, email, résumé actions and financial examples remain HTML. The previous M13 hosting handoff stays on hold. Its ZIP predates this version.

## Starting point and adaptation

The [baseline assessment](baseline-assessment.md) records a strong hero, detailed still artwork, separate category indexes, a capable SVG technical map and a hash-driven workspace. The main gaps were desktop-only decorative movement, a sharp drop in composition after the hero and flat scene representations. The [adapted specification](../01-adapted-specification.md) includes the two indexes omitted from the five-route brief. It keeps the project export, static configuration and existing theme system. Lusion informed the idea of continuous visual storytelling. The artwork and geometry are original.

## Delivery by module

Read the [roadmap](../02-module-roadmap.md) for dependencies and the [manifest](../progress-manifest.json) for status, decisions, evidence and open issues.

| Module | Integrated behavior |
| --- | --- |
| M01 | Root modality, dynamic media queries, viewport activation, resize and visibility scheduling |
| M02 | Shared transforms and independent image, trim and lighting planes on both category indexes |
| M03 | Lazy depth-tested WebGL 2 meshes, camera, material shader, light, cleanup, context restoration and SVG fallback |
| M04 | A persistent six-part core follows the existing linked architecture on desktop. Phones see a scroll-responsive inline model. |
| M05 | An editorial portrait, connected skill rail, alternating project openings, illustrated milestones, AI process assembly, credentials and a signed contact ending |
| M06 | Bronze links, a ledger and rupee, and stacked browser sculptures in the three existing museum bays |
| M07 | A 3D atlas synchronized with both sanitized TenderLink layers, their inspector, camera controls, compact sheet and conventional article |
| M08 | Focus-sensitive SG/OS windows and a segmented view of the synthetic bill's actual integer-paise shares |
| M09 | A folded copper ribbon, orbit and suspended sphere respond to pointer, scroll and form focus. Only EmailJS completion can show delivery success. |
| M10 | Source-aware gallery return, depth, unfolding and docking transitions with immediate interruption |
| M11 | Dynamic resolution, idle startup, visible-only rendering, reduced-motion and data-saving fallbacks |
| M12 | Automated and visual review, local measurements and maintenance notes. See [validation](validation-report.md). |

## Design and engineering decisions

- The emerald homepage keeps the original typography, hero proportions and labeled SVG as a fallback. The project openings pair actual screenshots and the captioned TenderLink illustration with the blueprint and SG/OS palettes. The stack stays on screen while its six descriptions pass. The succeeding chapters carry its geometry in independently moving DOM and vector layers. This limits how long a GPU scene is active.
- The museum retains bronze lighting, direct navigation, disclosure notes, prototype browsing, access links and the résumé PDF. Per-bay canvas surfaces follow the existing responsive layout and share a single scheduler. They incur up to three WebGL contexts when all three bays are visited. Each visible part uses a reusable buffer and a single draw per update.
- The professional index separates the drawing from its registration marks. The conceptual atlas preserves the existing annotated map coordinates. Selection moves and lights the corresponding model. The buttons, article and inspector remain the authoritative explanations of the public workflow. The atlas carries no inferred infrastructure detail.
- The personal launcher separates its folder art and orbital lighting. SG/OS uses one active application with depth layers. Printing uses the existing complete article. The demonstration is synthetic. The displayed release status and actual screenshots are unchanged.
- The contact page keeps its shared form and accessible statuses. The loop is a continuous twisted surface with controlled perspective. The original illusion remains in still mode. Art responds to focus only and never receives submitted values.
- No runtime or development dependency was added or removed for 3.0. Code uses the installed React, Tailwind and Vite toolchain, native Web Animations, procedural geometry and GLSL. Optional local QA uses Python Playwright and axe-core outside the deployment. Neither a scene server nor a model CDN is required.

## Scope and open items

The full route implementation uses both semantic HTML and browser graphics. Still and reduced-motion modes deliberately omit the moving meshes. New optional drag-only windows, gesture-only controls, fullscreen post-processing, cloud graphics, imported models and a manual graphics tier selector were omitted. There is no live financial integration, fictional dashboard or simulated message delivery in the application. No additional professional data was inferred.

Physical touch devices, production email delivery, physical printing and field performance require separate verification. The first desktop warmup exceeded the target. Prioritize a real-device cold-start trace before increasing geometry or resolution. See the [development guide](../03-architecture.md) for extension points and the [validation report](validation-report.md) for the tested configurations. No deployment, repository push or production configuration change was performed.
