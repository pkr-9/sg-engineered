import { useEffect, type ReactNode } from "react";
import { connectInput } from "./spatial/input";
import { Host } from "./graphics/Host";
import { Outlet, useNavigation } from "react-router-dom";
import { ThemeProvider } from "@/components/ThemeProvider";
import { useInteractive } from "@/hooks/use-interactive";
import { useEnvironment } from "@/hooks/use-environment";

export const RootLayout = () => {
  const navigation = useNavigation();
  useEnvironment();
  useEffect(connectInput, []);

  return (
    <div data-interactive={useInteractive()} className="relative min-h-screen font-sans antialiased overflow-x-clip">
      <div className="environment-art" aria-hidden="true" />
      <Host />
      {navigation.state === "loading" && (
        <div role="status" className="route-progress">
          <span className="sr-only">Loading page…</span>
        </div>
      )}

      <div className="relative z-10 bg-transparent">
        <Outlet />
      </div>

    </div>
  );
};

export default function App({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      {children}
    </ThemeProvider>
  );
}
