import { useEffect, useRef } from "react";
import { invalidate, track } from "./input";
import type { Factory, renderer } from "./render";
import { initialQuality, resolution } from "./quality";

export function Scene({ load, name }: { load: Factory; name: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const quality = initialQuality(navigator);
    if (quality === "still") return;
    const sample = resolution(quality);
    let active = true;
    let requested = false;
    let idle: number | undefined;
    let engine: ReturnType<typeof renderer> | undefined;
    let context: WebGL2RenderingContext | null;
    function reset() {
      delete canvas.dataset.ready;
      engine?.dispose();
      engine = undefined;
    }
    function lost(event: Event) {
      event.preventDefault();
      reset();
    }
    function restored() {
      requested = false;
      invalidate();
    }
    async function prepare() {
      if (!active) return;
      const bounds = canvas.getBoundingClientRect();
      if (document.hidden || bounds.bottom < 0 || bounds.top > innerHeight ||
          matchMedia("(prefers-reduced-motion: reduce)").matches) {
        requested = false;
        return;
      }
      try {
        if (!window.WebGL2RenderingContext) return;
        const [{ renderer }, model] = await Promise.all([import("./render"), load()]);
        if (!active) return;
        context = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
        if (!context || context.isContextLost()) return;
        engine = renderer(context, model.create());
        invalidate();
      } catch {
        reset();
      }
    }
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);
    const stop = track(canvas, pose => {
      if (pose.reduced) {
        delete canvas.dataset.ready;
        return;
      }
      if (!requested) {
        requested = true;
        // Let the static page and interactive targets paint before GPU work.
        if (window.requestIdleCallback) idle = window.requestIdleCallback(() => void prepare(), { timeout: 650 });
        else void prepare();
        return;
      }
      if (!engine || context?.isContextLost()) return;
      const { level, ratio } = sample(pose.rect.width,pose.rect.height,window.devicePixelRatio,performance.now());
      if (canvas.dataset.quality !== level) canvas.dataset.quality = level;
      const w = Math.max(1, Math.round(pose.rect.width*ratio));
      const h = Math.max(1, Math.round(pose.rect.height*ratio));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      try {
        engine.render(pose,canvas);
        if (!canvas.hasAttribute("data-ready")) canvas.dataset.ready = "";
      } catch {
        reset();
      }
    }, "0px", 1);
    return () => {
      active = false;
      if (idle !== undefined) window.cancelIdleCallback(idle);
      stop();
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
      reset();
      context?.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [load]);
  return <canvas ref={ref} className="spatial-scene" data-scene={name} aria-hidden="true" />;
}
