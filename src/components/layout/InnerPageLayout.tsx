import { Outlet, ScrollRestoration, type Location } from "react-router-dom";
import { usePageJourney } from "@/hooks/use-page-journey";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

// Direct visits share React Router's "default" key. A new document opened at
// a bookmark must land on its target even if an earlier visit scrolled away.
function scrollKey({ key, pathname, search, hash }: Location) {
  if (key !== "default") return key;
  return hash ? `${pathname}${search}${hash}@${performance.timeOrigin}` : pathname + search;
}

export const InnerPageLayout = () => {
  const { main, remember } = usePageJourney();

  return (
    <div id="top" className="min-h-screen flex flex-col font-body text-foreground relative">
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />

      <main id="main" ref={main} tabIndex={-1} onClickCapture={remember} className="relative flex-grow">
        <Outlet />
      </main>

      <Footer />

      <ScrollRestoration getKey={scrollKey} />
    </div>
  );
};
