import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  createBrowserRouter,
  RouterProvider,
  createRoutesFromElements,
  Outlet,
  Route,
} from "react-router-dom";
import { ThemeProvider } from "@/components/ThemeProvider";
// import { LoadingScreen } from "@/components/LoadingScreen";
import Projects from "@/pages/Projects";
// Pages
import NotFound from "@/pages/NotFound";
import Home from "@/pages/Home";
import Contact from "@/pages/Contact";
import { InnerPageLayout } from "./components/layout/InnerPageLayout";
import { StickyGearBackground } from "@/components/layout/StickyGearBackground";

const queryClient = new QueryClient();

const RootLayout = () => {
  return (
    <div className="relative min-h-screen font-sans antialiased overflow-x-hidden">
      <StickyGearBackground />
      {/* <LoadingScreen durationMs={3000} /> */}

      <div className="relative z-10 bg-transparent">
        <Outlet />
      </div>

      <Toaster />
      <Sonner />
    </div>
  );
};

const router = createBrowserRouter(
  createRoutesFromElements(
    // Wrap everything in RootLayout
    <Route element={<RootLayout />} errorElement={<NotFound />}>
      {/* Your InnerPageLayout likely contains Navbar and Footer */}
      <Route element={<InnerPageLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/projects" element={<Projects />} />
      </Route>
    </Route>,
  ),
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <TooltipProvider>
        {/* REMOVED 'bg-background' from here to prevent blocking the 3D view */}
        <RouterProvider router={router} />
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
