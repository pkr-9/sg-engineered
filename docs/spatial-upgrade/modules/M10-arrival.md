# M10 · Spatial navigation

Requires M05, M06, M07, M08, M09. Read the [shared contract](../01-adapted-specification.md) before editing.

## Current implementation and scope

Existing arrival effects know the destination and a focus origin. Work in `lib/route-motion.ts`, `hooks/use-page-journey.ts` relative to `src/`.

## Objective and deliverables

Connect departure and destination shapes with direction-aware depth, preserve instant history, anchors and input cancellation. Deliver the integrated behavior, repeatable checks and a manifest entry with evidence.

## Acceptance

Test deep URLs, Back and Forward, theme persistence, focus restoration, interrupted movement and reduced motion. Preserve readable exported markup, native keyboard activation and a usable reduced-motion version. Test interactive changes in a browser. Schedule decorative work only while visible and retain no frame loop after input settles.

## Risk and recovery

Blocked browser history. Bypass arrival effects, leaving restoration intact.
