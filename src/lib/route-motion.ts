import { pages } from "@/data/pages";
import { motion as timing } from "@/spatial/motion";

// Only animate the arriving content. No outgoing screen, scroll lock or
// timeout stands between activating a link and using the destination.
export function animateArrival(main: HTMLElement, path: string, source: string, origin = "50% 50%") {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (motion.matches || document.hidden || !main.animate || !motion.addEventListener) return;
  const running: Animation[] = [];

  function reveal(selector: string, from: string, pivot = "center", delay = 0) {
    for (const element of main.querySelectorAll<HTMLElement>(selector)) {
      const rect = element.getBoundingClientRect();
      if (!rect.height || rect.bottom < 0 || rect.top >= innerHeight) continue;
      running.push(element.animate([
        { transform: from, opacity: .52, transformOrigin: pivot },
        { transform: "none", opacity: 1, transformOrigin: pivot },
      ], { duration: timing.arrival, delay, easing: timing.ease, fill: "backwards", id: "sg-arrival" }));
    }
  }

  switch (path) {
    case pages.projects.path: {
      const returning = source.startsWith("/projects/");
      const selected = source === pages.tenderLink.path || source === pages.professional.path
        ? "#professional" : "#personal";
      reveal(".museum-heading, .museum-index", "translateY(-9px)");
      ["#professional", "#personal", "#prototypes"].forEach((id,i) => {
        const depth = returning && selected === id ? 125 : -80;
        const side = i-1;
        reveal(id + " .gallery-stage",
          `perspective(62rem) translate3d(${side*20}px, 10px, ${depth}px) rotateY(${side*-12}deg)`,
          "50% 85%", returning ? 0 : timing.stagger*i);
      });
      break;
    }
    case pages.professional.path:
    case pages.tenderLink.path:
      reveal(".professional-index, .tl-intro", "translateY(-8px) scale(.98)", origin);
      reveal("#canvas, .professional-drawing", "perspective(66rem) translateZ(-120px) rotateX(9deg)", origin);
      break;
    case pages.personal.path:
    case pages.financeTracker.path:
      reveal(".personal-index, .ft-intro", "translateY(14px) scale(.98)", origin);
      reveal(".ft-workspace, .sgos-launcher", "perspective(66rem) translate3d(0,18px,-110px) rotateY(-7deg)", origin);
      reveal(".ft-apps, .sgos-dock", "translateY(20px)", "bottom", timing.stagger);
      break;
    case pages.contact.path:
      reveal(".contact-intro", "perspective(80rem) rotateY(8deg)", "right center");
      reveal(".contact-panel", "perspective(80rem) rotateY(-15deg)", "left center");
      reveal(".copper-loop", "perspective(60rem) translateZ(-165px) rotateZ(-16deg)", "center", timing.stagger);
      break;
    case pages.home.path:
      reveal(".model", "perspective(70rem) rotateY(11deg) translateZ(-100px)");
  }
  if (!running.length) return;

  const controller = new AbortController();
  const stop = () => {
    controller.abort();
    running.forEach(animation => animation.cancel());
  };
  const options = { signal: controller.signal, passive: true, capture: true };
  for (const event of ["pointerdown", "keydown", "wheel", "touchstart"]) {
    window.addEventListener(event, stop, options);
  }
  motion.addEventListener("change", stop, options);
  document.addEventListener("visibilitychange", stop, options);
  void Promise.allSettled(running.map(animation => animation.finished)).then(() => controller.abort());
  return stop;
}
