import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, Github, Linkedin } from "lucide-react";

import { Logo } from "@/components/layout/Logo";
import { useTheme } from "@/components/ThemeProvider";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const location = useLocation();
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isDark = theme === "dark";
  const shellClasses = cn(
    "border transition-all duration-500",
    scrolled
      ? "bg-background/85 border-primary/20 shadow-lg backdrop-blur-xl"
      : "bg-background/55 border-white/5 shadow-sm backdrop-blur-md",
  );

  const themeToggle = (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "relative flex h-11 w-14 items-center overflow-hidden rounded-full border transition-colors duration-300",
        isDark
          ? "border-primary/30 bg-primary/20"
          : "border-border/50 bg-secondary",
      )}
      aria-label="Toggle theme"
      type="button"
    >
      <motion.div
        className="absolute flex h-6 w-6 items-center justify-center rounded-full border border-border/50 bg-background shadow-sm"
        layout
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        initial={false}
        animate={{ x: isDark ? 30 : 4 }}
      >
        {isDark ? (
          <Moon className="h-3.5 w-3.5 text-primary" />
        ) : (
          <Sun className="h-3.5 w-3.5 text-amber-500" />
        )}
      </motion.div>
    </button>
  );

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4 md:px-6">
      <div className="mx-auto flex w-full max-w-6xl justify-center">
        {/* Mobile Navigation */}
        <div
          className={cn(
            "pointer-events-auto flex w-full items-center justify-between gap-3 rounded-[1.75rem] px-3 py-2 sm:px-4 md:hidden",
            shellClasses,
          )}
        >
          <Logo className="shrink-0" />

          <div className="flex items-center gap-2">
            {themeToggle}

            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/60 bg-background/70 text-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                  aria-label="Open navigation menu"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="flex w-[min(22rem,calc(100vw-1rem))] flex-col border-border/60 bg-background/95 px-5"
              >
                <SheetHeader className="pr-8 text-left">
                  <SheetTitle>
                    <Logo />
                  </SheetTitle>
                  <SheetDescription>
                    Navigate the portfolio and access the contact flow on
                    smaller screens.
                  </SheetDescription>
                </SheetHeader>

                <nav className="mt-8 flex flex-col gap-3">
                  {navItems.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setIsMenuOpen(false)}
                      className={cn(
                        "flex min-h-12 items-center justify-between rounded-2xl border px-4 py-3 text-base font-medium transition-colors",
                        location.pathname === item.to ||
                        (item.to !== "/" && location.pathname.startsWith(`${item.to}/`))
                          ? "border-primary/30 bg-primary/10 text-primary"
                          : "border-border/60 bg-background/70 text-foreground/85 hover:border-primary/20 hover:bg-primary/5 hover:text-primary",
                      )}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  ))}
                </nav>

                <div className="mt-auto flex items-center gap-6 pb-6 pt-4">
                  <a
                    href="https://github.com/pkr-9"
                    target="_blank"
                    rel="noreferrer"
                    className="text-foreground/70 transition-colors hover:text-primary"
                    aria-label="GitHub Profile"
                  >
                    <Github className="h-6 w-6" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/pappu-kumar-2178ab287"
                    target="_blank"
                    rel="noreferrer"
                    className="text-foreground/70 transition-colors hover:text-primary"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="h-6 w-6" />
                  </a>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Desktop Navigation */}
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="pointer-events-auto hidden w-full items-center justify-between md:flex"
        >
          {/* Extreme Left: Logo */}
          <div className="flex w-[120px] origin-left scale-90 items-center justify-start">
            <Logo />
          </div>

          {/* Center: Main Nav Pill */}
          <div
            className={cn(
              "flex items-center justify-center gap-4 rounded-full px-4 py-2 md:gap-8",
              shellClasses,
            )}
          >
            <Link
              to="/projects"
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold tracking-wide transition-all hover:bg-primary/10",
                location.pathname === "/projects" || location.pathname.startsWith("/projects/")
                  ? "bg-primary/5 text-primary"
                  : "text-foreground/80 hover:text-primary",
              )}
            >
              Projects
            </Link>

            <div className="hidden h-6 w-px bg-border/50 lg:block" />

            <div className="flex items-center gap-3 md:gap-4">
              {themeToggle}

              <Link
                to="/contact"
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-primary px-5 py-2 text-sm font-bold text-primary-foreground transition-transform active:scale-95"
              >
                <div className="absolute inset-0 translate-y-full bg-white/20 transition-transform duration-300 ease-out group-hover:translate-y-0" />
                <span className="relative z-10">Contact</span>
              </Link>
            </div>
          </div>

          {/* Extreme Right: Social Icons */}
          <div className="flex w-[120px] items-center justify-end gap-5 pr-2">
            <a
              href="https://github.com/pkr-9"
              target="_blank"
              rel="noreferrer"
              className="text-foreground/70 transition-colors hover:text-primary"
              aria-label="GitHub Profile"
            >
              <Github className="h-[1.15rem] w-[1.15rem]" />
            </a>
            <a
              href="https://www.linkedin.com/in/kmr-gpt/"
              target="_blank"
              rel="noreferrer"
              className="text-foreground/70 transition-colors hover:text-primary"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="h-[1.15rem] w-[1.15rem]" />
            </a>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
