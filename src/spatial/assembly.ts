// The same 700-unit coordinates drive the SVG leaders and the live camera.
export const assembly = new WeakMap<HTMLElement, {
  open: number; close: number; boards: { x: number; y: number; weight: number }[];
}>();
