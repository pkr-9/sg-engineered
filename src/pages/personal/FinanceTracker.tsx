import { BookOpen, LayoutGrid } from "lucide-react";
import { Link } from "react-router-dom";
import { content } from "@/data/financetracker/content";
import { pages } from "@/data/pages";
import { financeTracker } from "@/data/project-registry";
import { usePageSeo } from "@/lib/seo";
import ProjectBreadcrumb from "@/components/projects/ProjectBreadcrumb";
import { FinanceActions } from "@/components/projects/personal/FinanceOverview";
import { Workspace } from "@/components/projects/personal/workspace/Workspace";
import "@/styles/personal.css";

export function Component() {
  const { project } = content;
  usePageSeo(pages.financeTracker);

  return (
    <article className="ft-page shell-width">
      <ProjectBreadcrumb category={financeTracker.category} project={project.name} />
      <header className="ft-intro">
        <div>
          <div className="sgos-meta">
            <span>{project.category} · {project.currency} · {project.language}</span>
            <span>{project.status.split(".")[0]}</span>
          </div>
          <h1>{project.name}</h1>
          <p>{project.summary}</p>
          <div className="ft-actions">
            <FinanceActions detail />
            <Link to="#workspace"><LayoutGrid aria-hidden />Open apps</Link>
            <Link to="?view=article#case-study"><BookOpen aria-hidden />Read case study</Link>
          </div>
        </div>
        <dl>
          <div><dt>Release status</dt><dd>{project.status}</dd></div>
          <div><dt>Scope</dt><dd>{project.scope}</dd></div>
        </dl>
      </header>
      <Workspace />
      <div className="ft-actions ft-end">
        <Link to={financeTracker.category.path}>Back to personal projects</Link>
        <FinanceActions detail />
      </div>
    </article>
  );
}
