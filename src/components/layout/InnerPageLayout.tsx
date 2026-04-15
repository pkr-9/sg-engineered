import { Outlet, ScrollRestoration } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyGearBackground } from "@/components/layout/StickyGearBackground";

export const InnerPageLayout = () => {
  return (
    <div className="min-h-screen flex flex-col font-body text-foreground relative">
      <StickyGearBackground />

      <Navbar />

      <main className="relative z-10 flex-grow">
        <Outlet />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>

      <ScrollRestoration />
    </div>
  );
};
