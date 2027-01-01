import { createRoutesFromElements, Route } from "react-router-dom";
import { RootLayout } from "./App";
import { InnerPageLayout } from "./components/layout/InnerPageLayout";
import { pages } from "./data/pages";
import { projectRoutes } from "./projectRoutes";
import NotFound, { PageUnavailable } from "./pages/NotFound";

export const routes = createRoutesFromElements(
  <Route element={<RootLayout />} errorElement={<main><NotFound /></main>}>
    <Route element={<InnerPageLayout />}>
      <Route path={pages.home.path} lazy={() => import("./pages/Home")} errorElement={<PageUnavailable />} />
      <Route path={pages.contact.path} lazy={() => import("./pages/Contact")} errorElement={<PageUnavailable />} />
      {projectRoutes}
      <Route path="*" element={<NotFound />} />
    </Route>
  </Route>,
);
