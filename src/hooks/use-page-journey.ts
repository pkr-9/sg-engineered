import { useEffect, useLayoutEffect, useRef, type MouseEvent } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { pages } from "@/data/pages";
import { animateArrival } from "@/lib/route-motion";

const useBeforePaint = typeof document === "undefined" ? useEffect : useLayoutEffect;
const cleanPath = (path: string) => path.replace(/\/$/, "") || "/";
const links = (main: HTMLElement) => Array.from(main.querySelectorAll<HTMLAnchorElement>("a[href]"));
const disclosures = (main: HTMLElement) => Array.from(main.querySelectorAll("details"));

type Departure = {
  href: string;
  occurrence: number;
  y: number;
  open: number[];
  origin: string;
};

function restore(main: HTMLElement, departure: Departure) {
  disclosures(main).forEach((item, i) => { item.open = departure.open.includes(i); });
  const link = links(main).filter(item => item.href === departure.href)[departure.occurrence];
  window.scrollTo({ top: departure.y, behavior: "instant" });
  if (!link?.getClientRects().length) return false;
  link.focus({ preventScroll: true });
  const rect = link.getBoundingClientRect();
  if (rect.bottom < 0 || rect.top > innerHeight) link.scrollIntoView({ block: "center", behavior: "instant" });
  return true;
}

export function usePageJourney() {
  const main = useRef<HTMLElement>(null);
  const location = useLocation();
  const navigation = useNavigationType();
  const previous = useRef(location);
  const departures = useRef(new Map<string, Departure>());
  const gallery = useRef<Departure>();

  // Capture the actual link rather than document.activeElement. A touch
  // activation doesn't consistently focus the link before the route changes.
  function remember(event: MouseEvent<HTMLElement>) {
    if (event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const anchor = (event.target as Element).closest("a[href]");
    const root = main.current;
    if (!(anchor instanceof HTMLAnchorElement) || !root || anchor.target || anchor.hasAttribute("download") ||
        anchor.origin !== window.location.origin) return;
    const rect = (anchor.closest(".exhibit") ?? anchor).getBoundingClientRect();
    const snapshot = {
      href: anchor.href,
      occurrence: links(root).filter(item => item.href === anchor.href).indexOf(anchor),
      y: window.scrollY,
      open: disclosures(root).flatMap((item, i) => item.open ? [i] : []),
      origin: `${100 * (rect.left + rect.width / 2) / innerWidth}% 50%`,
    };
    const saved = departures.current;
    if (saved.size >= 50) saved.delete(saved.keys().next().value);
    saved.set(location.key, snapshot);
    if (cleanPath(location.pathname) === pages.projects.path && cleanPath(anchor.pathname).startsWith("/projects/")) {
      gallery.current = snapshot;
    }
  }

  useBeforePaint(() => {
    const root = main.current;
    const from = previous.current;
    previous.current = location;
    if (!root) return;
    const path = cleanPath(location.pathname);
    const changed = cleanPath(from.pathname) !== path;
    const saved = departures.current;
    const returning = navigation === "POP" ? saved.get(location.key)
      : location.state?.returnToGallery && path === pages.projects.path ? gallery.current : undefined;
    const restored = returning && restore(root, returning);
    const target = location.hash && document.getElementById(location.hash.slice(1));

    // The case studies own focus within their canvas and application windows.
    if (!restored && target && !target.closest(".tl-page, .ft-workspace")) {
      if (target.tabIndex < 0) target.tabIndex = -1;
      target.focus({ preventScroll: true });
    } else if (!restored && !target && (changed || navigation !== "POP")) {
      root.focus({ preventScroll: true });
    }
    if (changed && (!target || restored)) {
      return animateArrival(root, path, cleanPath(from.pathname), saved.get(from.key)?.origin);
    }
  }, [location, navigation]);

  return { main, remember };
}
