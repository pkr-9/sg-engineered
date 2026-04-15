import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { Logo } from "@/components/layout/Logo";
import { motion } from "framer-motion";

export function Navbar() {
  const location = useLocation();
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isDark = theme === "dark";

  return (
    // The wrapper is full width, fixed to the top, but pointer-events-none
    // so you can click "through" the empty space on the sides.
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center w-full pt-6 px-4 pointer-events-none">
      {/* The Floating Island */}
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className={cn(
          "pointer-events-auto flex items-center justify-between gap-4 md:gap-8 px-4 py-2 rounded-full border transition-all duration-500",
          scrolled
            ? "bg-background/80 backdrop-blur-xl shadow-lg border-primary/20"
            : "bg-background/40 backdrop-blur-md shadow-sm border-white/5",
        )}
      >
        {/* 1. Logo (Returns home) */}
        <div className="scale-90 origin-left">
          <Logo />
        </div>

        {/* 2. Central Projects Link */}
        <Link
          to="/projects"
          className={cn(
            "text-sm font-semibold tracking-wide transition-all px-4 py-1.5 rounded-full hover:bg-primary/10",
            location.pathname === "/projects"
              ? "text-primary bg-primary/5"
              : "text-foreground/80 hover:text-primary",
          )}
        >
          Projects
        </Link>

        {/* Vertical Divider */}
        <div className="w-[1px] h-6 bg-border/50 hidden sm:block" />

        <div className="flex items-center gap-3 md:gap-4">
          {/* 3. The Better Theme Toggler (Animated Slider) */}
          <button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className={cn(
              "relative flex items-center w-12 h-6 rounded-full overflow-hidden cursor-pointer transition-colors duration-300",
              isDark
                ? "bg-primary/20 border border-primary/30"
                : "bg-secondary border border-border/50",
            )}
            aria-label="Toggle Theme"
          >
            {/* The sliding circle */}
            <motion.div
              className="absolute w-5 h-5 bg-background shadow-sm rounded-full flex items-center justify-center border border-border/50"
              layout
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              initial={false}
              animate={{
                x: isDark ? 26 : 2, // 12w = 48px. 48 - 20(circle width) - 2(padding) = 26
              }}
            >
              {isDark ? (
                <Moon className="w-3 h-3 text-primary" />
              ) : (
                <Sun className="w-3 h-3 text-amber-500" />
              )}
            </motion.div>
          </button>

          {/* 4. Contact Action Button (Anchor link to section) */}
          <Link
            to="/#contact"
            className="group relative inline-flex items-center justify-center px-5 py-2 text-sm font-bold text-primary-foreground bg-primary rounded-full overflow-hidden transition-transform active:scale-95"
          >
            {/* Hover shine effect */}
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <span className="relative z-10">Contact</span>
          </Link>
        </div>
      </motion.div>
    </header>
  );
}
