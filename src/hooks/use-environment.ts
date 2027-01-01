import { useEffect, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { canonicalPath, missingPage, pages } from "@/data/pages";

const useBeforePaint = typeof document === "undefined" ? useEffect : useLayoutEffect;

export function syncBrowserColor() {
  const background = getComputedStyle(document.documentElement).getPropertyValue("--background");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", `hsl(${background})`);
}

// The export sets the same attribute before first paint. Keep it on the
// document so menus and dialogs portaled outside the app inherit the palette.
export function useEnvironment() {
  const { pathname } = useLocation();
  const page = Object.values(pages).find(item => canonicalPath(item.path) === canonicalPath(pathname)) ?? missingPage;
  useBeforePaint(() => {
    document.documentElement.dataset.environment = page.environment;
    syncBrowserColor();
  }, [page]);
}
