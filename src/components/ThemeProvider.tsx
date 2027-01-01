import { createContext, useContext, useEffect, useState } from "react";
import { syncBrowserColor } from "@/hooks/use-environment";

type Theme = "dark" | "light" | "system";

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
};

type ThemeProviderState = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

const ThemeProviderContext = createContext<ThemeProviderState | undefined>(undefined);

export function ThemeProvider({
  children,
  defaultTheme = "dark",
  storageKey = "vite-ui-theme",
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored === "light" || stored === "dark" || stored === "system") {
        setTheme(stored);
        return;
      }
    } catch {
      // Storage may be disabled. The preference still works for this visit.
    }
    setTheme(defaultTheme);
  }, [storageKey, defaultTheme]);

  useEffect(() => {
    if (!theme) return;
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => {
      const dark = theme === "system" ? preference.matches : theme === "dark";
      document.documentElement.classList.toggle("dark", dark);
      document.documentElement.classList.toggle("light", !dark);
      syncBrowserColor();
    };
    update();
    if (theme === "system") {
      preference.addEventListener("change", update);
      return () => preference.removeEventListener("change", update);
    }
  }, [theme]);

  const value = {
    theme: theme ?? defaultTheme,
    setTheme: (theme: Theme) => {
      setTheme(theme);
      try {
        localStorage.setItem(storageKey, theme);
      } catch {
        // Browsing with storage blocked.
      }
    },
  };

  return (
    <ThemeProviderContext.Provider value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext);
  if (context === undefined)
    throw new Error("useTheme must be used within a ThemeProvider");
  return context;
};
