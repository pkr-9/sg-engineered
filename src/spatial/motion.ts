import { useEffect, useRef } from "react";
import { track } from "./input";

export const motion = { arrival: 420, stagger: 42, ease: "cubic-bezier(.2,.7,.25,1)", tilt: 3, lift: 10 };

export function usePlanes<T extends HTMLElement = HTMLDivElement>(selector?: string) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const root = ref.current!;
    const planes = selector ? Array.from(root.querySelectorAll<HTMLElement>(selector)) : [root];
    const cleanup = planes.map(plane => {
      plane.dataset.plane = "";
      const detach = track(plane, ({ x, y, reduced, travel }) => {
        const active = !reduced && Math.abs(travel) < .62;
        plane.toggleAttribute("data-lit", active);
        const dx = reduced ? 0 : x + travel * .36;
        const dy = reduced ? 0 : (y + travel) * .65;
        plane.style.setProperty("--pitch", (-dy * motion.tilt).toFixed(2) + "deg");
        plane.style.setProperty("--yaw", (dx * motion.tilt).toFixed(2) + "deg");
        plane.style.setProperty("--drift", (-dy * motion.lift).toFixed(1) + "px");
        plane.style.setProperty("--beam", (50 + dx * 36).toFixed(1) + "%");
      });
      return () => {
        detach();
        delete plane.dataset.plane;
        plane.removeAttribute("data-lit");
        for (const key of ["pitch", "yaw", "drift", "beam"]) plane.style.removeProperty("--" + key);
      };
    });
    return () => cleanup.forEach(stop => stop());
  }, [selector]);
  return ref;
}
