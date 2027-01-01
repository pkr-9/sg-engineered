import { useEffect, useRef, useState } from "react";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "./Logo";
import { PageLinks, Profiles, ResumeLink } from "./ShellLinks";
import { ThemeMenu } from "./ThemeMenu";
import { useInteractive } from "@/hooks/use-interactive";

function MobileMenu() {
  const [open, setOpen] = useState(false);
  const navigating = useRef(false);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, [open]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button className="shell-icon interactive-only md:hidden" type="button" aria-label="Open navigation menu">
          <Menu className="size-6" aria-hidden />
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="flex w-[min(90vw,22rem)] flex-col overflow-y-auto pb-8"
        onCloseAutoFocus={event => {
          if (navigating.current) {
            event.preventDefault();
            // The closing Radix scope can still own focus when a cached route renders.
            const main = document.getElementById("main");
            if (main && !main.contains(document.activeElement)) main.focus({ preventScroll: true });
          }
          navigating.current = false;
        }}>
        <SheetTitle className="pr-10 font-mono text-label font-medium text-muted-foreground">Navigation</SheetTitle>
        <SheetDescription className="sr-only">SG Engineered pages and professional links</SheetDescription>
        <nav className="mobile-links my-6" aria-label="Mobile">
          <PageLinks onNavigate={() => {
            navigating.current = true;
            setOpen(false);
          }} />
        </nav>
        <div className="mt-auto flex items-center justify-between border-t pt-5">
          <ResumeLink />
          <div className="flex"><Profiles /></div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function Navbar() {
  const interactive = useInteractive();
  return (
    <header className="site-header">
      <div className="shell-width flex h-header items-center justify-between">
        <Logo />
        <nav className="primary-links hidden md:flex" aria-label="Main">
          <PageLinks />
        </nav>
        {!interactive && (
          <nav className="static-only flex items-center gap-3 text-sm md:hidden" aria-label="Main">
            <PageLinks />
          </nav>
        )}
        <div className="flex items-center sm:gap-1">
          <div className="hidden items-center lg:flex">
            <Profiles />
            <span className="mx-2 h-5 w-px bg-border" aria-hidden />
          </div>
          <ThemeMenu />
          <div className="ml-3 hidden md:block"><ResumeLink /></div>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
