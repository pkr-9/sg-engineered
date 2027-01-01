# M12 · Integration and validation

Requires M11. Read the [shared contract](../01-adapted-specification.md) before editing.

## Current implementation and scope

Production and browser tests exist. Current coverage lacks graphics and hybrid input. Work in `tests`, `build/export.mjs`, `docs/spatial-upgrade/reports` relative to the repository root.

## Objective and deliverables

Exercise all seven routes, document measurements and omissions, refine captures and preserve static deployment. Deliver the integrated behavior, repeatable checks and a manifest entry with evidence.

## Acceptance

Run both type checks, lint, content, export, navigation, form, spatial and responsive checks. Compare both input files by hash. Preserve readable exported markup, native keyboard activation and a usable reduced-motion version. Test interactive changes in a browser. Schedule decorative work only while visible and retain no frame loop after input settles.

## Risk and recovery

Emulation misses physical device and driver behavior. Restore the last verified export and record any failing matrix cases.
