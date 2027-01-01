import { Route } from "react-router-dom";
import { pages } from "@/data/pages";
import ProjectError from "@/components/projects/ProjectError";

export const projectRoutes = (
  <Route path={pages.projects.path} errorElement={<ProjectError />}>
    <Route index lazy={() => import("@/pages/Projects")} />
    <Route path={pages.professional.path} lazy={() => import("@/pages/professional/ProfessionalProjects")} />
    <Route path={pages.tenderLink.path} lazy={() => import("@/pages/professional/TenderLink")} />
    <Route path={pages.personal.path} lazy={() => import("@/pages/personal/PersonalProjects")} />
    <Route path={pages.financeTracker.path} lazy={() => import("@/pages/personal/FinanceTracker")} />
    <Route
      path="*"
      element={<ProjectError />}
      loader={() => { throw new Response("Project not found", { status: 404 }); }}
    />
  </Route>
);
