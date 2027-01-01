# M01 · Adaptive interaction

Requires the baseline and adapted specification. Read the [shared contract](../01-adapted-specification.md) before editing.

## Current implementation and scope

Hero and copper loop have unrelated mouse and size checks. Work in `App.tsx`, `spatial/input.ts` relative to `src/`.

## Objective and deliverables

Track media queries, real pointer type, keyboard and motion on the root. Share passive event scheduling and visibility with exit grace. Deliver the integrated behavior, repeatable checks and a manifest entry with evidence.

## Acceptance

Change modality and motion live. Verify detach, offscreen suspension and keyboard focus without firing an action. Preserve readable exported markup, native keyboard activation and a usable reduced-motion version. Test interactive changes in a browser. Schedule decorative work only while visible and retain no frame loop after input settles.

## Risk and recovery

Stale tablet modality. Remove the root subscription and leave the static DOM.
