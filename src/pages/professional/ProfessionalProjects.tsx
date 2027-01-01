import ProjectBreadcrumb from "@/components/projects/ProjectBreadcrumb";
import { TenderLinkBlueprint } from "@/components/projects/professional/TenderLinkBlueprint";
import { pages } from "@/data/pages";
import { categories } from "@/data/project-registry";
import { usePageSeo } from "@/lib/seo";
import "@/styles/professional.css";

export function Component() {
  usePageSeo(pages.professional);

  return (
    <div className="professional-index shell-width">
      <header className="professional-heading">
        <ProjectBreadcrumb category={categories.professional} />
        <h1>Professional <span>Projects</span></h1>
      </header>

      <TenderLinkBlueprint />
    </div>
  );
}
