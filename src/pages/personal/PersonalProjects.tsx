import ProjectBreadcrumb from "@/components/projects/ProjectBreadcrumb";
import { FinanceLauncher } from "@/components/projects/personal/FinanceLauncher";
import { categories } from "@/data/project-registry";
import { pages } from "@/data/pages";
import { usePageSeo } from "@/lib/seo";
import "@/styles/personal.css";

export function Component() {
  usePageSeo(pages.personal);

  return (
    <div className="personal-index shell-width">
      <ProjectBreadcrumb category={categories.personal} />
      <header className="sgos-heading">
        <h1>Personal <span>Projects</span></h1>
        <p className="sgos-signature">
          <svg viewBox="0 0 38 36" fill="currentColor" aria-hidden>
            <path d="M1 12 16 3q3-2 6 0l15 9-18 10z" />
            <path d="m1 19 4-2 14 8 14-8 4 2-18 10z" opacity=".7" />
            <path d="m1 26 4-2 14 8 14-8 4 2-18 10z" opacity=".4" />
          </svg>
          SG/OS <span>Project launcher</span>
        </p>
      </header>
      <FinanceLauncher />
    </div>
  );
}
