# M03 · WebGL foundation

Requires M02. Read the [shared contract](../01-adapted-specification.md) before editing.

## Current implementation and scope

The six boards use SVG paths only. Work in `spatial/Scene.tsx`, `spatial/render.ts`, `spatial/geometry.ts`, `components/home/Architecture.tsx` relative to `src/`.

## Objective and deliverables

Build a lazy depth-tested renderer and an original working stack. Reuse mesh buffers, shade edges and metals, fit the viewport and handle context loss. Deliver the integrated behavior, repeatable checks and a manifest entry with evidence.

## Acceptance

Render triangles, resize and force context loss and recovery. Block WebGL and verify SVG and links. Preserve readable exported markup, native keyboard activation and a usable reduced-motion version. Test interactive changes in a browser. Schedule decorative work only while visible and retain no frame loop after input settles.

## Risk and recovery

Driver or shader failure. Unmount Scene. SVG must be visible before the first successful frame.
