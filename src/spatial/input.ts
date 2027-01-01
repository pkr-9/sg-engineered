// One invalidation queue for DOM planes and WebGL. No pointer coordinates in React.
export interface Pose {
  x: number;
  y: number;
  travel: number;
  light: boolean;
  reduced: boolean;
  rect: DOMRect;
}

type Surface = { element: HTMLElement; draw: (pose: Pose) => void; phase: number };
const visible = new Set<Surface>();
let frame = 0;
let pointer: { x: number; y: number } | undefined;
let reduced = false;
const clamp = (n: number) => Math.max(-1, Math.min(1, n));

function render() {
  frame = 0;
  if (document.hidden) return;
  const light = document.documentElement.classList.contains("light");
  // Read all bounds before committing style changes.
  const batch = Array.from(visible, surface => {
    const rect = surface.element.getBoundingClientRect();
    const travel = clamp((innerHeight - rect.height - rect.top * 2) / (innerHeight + rect.height));
    const x = pointer && rect.width ? clamp((pointer.x - rect.left) * 2 / rect.width - 1) : 0;
    const y = pointer && rect.height ? clamp((pointer.y - rect.top) * 2 / rect.height - 1) : travel;
    return { surface, pose: { rect, light, reduced, travel, x, y } };
  });
  // Resolve linked HTML annotations before projecting their meshes.
  batch.sort((a,b) => a.surface.phase - b.surface.phase);
  for (const { surface, pose } of batch) {
    if (pose.rect.width && pose.rect.height) surface.draw(pose);
  }
}

export function invalidate() {
  if (!frame && visible.size && !document.hidden) frame = requestAnimationFrame(render);
}

export function track(element: HTMLElement, draw: Surface["draw"], margin = "0px", phase = 0) {
  const surface = { element, draw, phase };
  let timer = 0;
  function activate(active: boolean) {
    clearTimeout(timer);
    if (!active) {
      timer = window.setTimeout(() => visible.delete(surface), 80);
      return;
    }
    visible.add(surface);
    invalidate();
  }
  const observer = typeof IntersectionObserver === "function"
    ? new IntersectionObserver(([entry]) => activate(entry.isIntersecting), { rootMargin: margin })
    : null;
  if (observer) observer.observe(element);
  else activate(true);
  const size = typeof ResizeObserver === "function" ? new ResizeObserver(invalidate) : null;
  size?.observe(element);
  return () => {
    clearTimeout(timer);
    visible.delete(surface);
    observer?.disconnect();
    size?.disconnect();
  };
}

export function connectInput() {
  const root = document.documentElement;
  const abort = new AbortController();
  const opts = { passive: true, signal: abort.signal, capture: true };
  const queries = ["hover:hover", "any-hover:hover", "pointer:fine", "pointer:coarse",
    "any-pointer:fine", "any-pointer:coarse", "prefers-reduced-motion:reduce"].map(q => matchMedia("(" + q + ")"));
  function sync() {
    const [hover, anyHover, fine, coarse, anyFine, anyCoarse, reduce] = queries.map(q => q.matches);
    root.dataset.capabilities = [
      hover && "hover", anyHover && "any-hover", fine && "fine", coarse && "coarse",
      anyFine && "any-fine", anyCoarse && "any-coarse",
    ].filter(Boolean).join(" ");
    reduced = reduce;
    root.dataset.motion = reduce ? "reduced" : "full";
    pointer = undefined;
    invalidate();
  }
  function input(event: PointerEvent | KeyboardEvent) {
    const kind = "pointerType" in event ? event.pointerType || "mouse" : "keyboard";
    if (root.dataset.input !== kind) root.dataset.input = kind;
    if (!pointer && (kind === "keyboard" || kind === "touch")) return;
    pointer = !reduced && "pointerType" in event && kind !== "touch"
      ? { x: event.clientX, y: event.clientY } : undefined;
    if (!reduced) invalidate();
  }
  function leave() {
    if (!pointer) return;
    pointer = undefined;
    if (!reduced) invalidate();
  }
  sync();
  for (const query of queries) query.addEventListener("change", sync, opts);
  window.addEventListener("pointerdown", input, opts);
  window.addEventListener("pointermove", input, opts);
  window.addEventListener("keydown", input, opts);
  function focus(event: FocusEvent) {
    if (!reduced && event.target instanceof Element &&
        event.target.closest(".model-label,.gallery-stage,.contact-panel form")) invalidate();
  }
  window.addEventListener("focusin", focus, opts);
  window.addEventListener("focusout", focus, opts);
  window.addEventListener("blur", leave, opts);
  document.addEventListener("pointerleave", leave, { signal: abort.signal });
  window.addEventListener("scroll", () => { if (!reduced) invalidate(); }, opts);
  window.addEventListener("resize", invalidate, opts);
  document.addEventListener("visibilitychange", invalidate, opts);
  const theme = new MutationObserver(invalidate);
  theme.observe(root, { attributeFilter: ["class", "data-environment"] });
  return () => {
    abort.abort();
    theme.disconnect();
    cancelAnimationFrame(frame);
    frame = 0;
    pointer = undefined;
    delete root.dataset.input;
    delete root.dataset.motion;
    delete root.dataset.capabilities;
  };
}
