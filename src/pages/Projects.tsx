import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PrototypeExhibit } from "@/components/museum/PrototypeExhibit";
import { ResumeActions } from "@/components/museum/ResumeActions";
import { FinanceExhibit } from "@/components/projects/personal/FinanceExhibit";
import { TenderLinkExhibit } from "@/components/projects/professional/TenderLinkExhibit";
import StaticProjects from "@/components/specific/StaticProjects";
import { pages } from "@/data/pages";
import { categories } from "@/data/project-registry";
import { usePageSeo } from "@/lib/seo";
import "@/styles/museum.css";
import "@/graphics/museum.css";

export function Component() {
  usePageSeo(pages.projects);

  return (
    <div className="museum">
      <header className="museum-heading shell-width">
        <h1>Software Engineering <span>Museum</span></h1>
        <ResumeActions />
      </header>

      <div id="major-projects">
        <nav className="museum-index shell-width" aria-label="Project categories">
          {Object.values(categories).map(({ name, path }) => (
            <Link key={path} to={path}>
              {name}
              {path === categories.static.path ? <ArrowDown aria-hidden /> : <ArrowUpRight aria-hidden />}
            </Link>
          ))}
        </nav>

        <section className="gallery shell-width" aria-label="Project exhibits">
          <TenderLinkExhibit />
          <FinanceExhibit />
          <PrototypeExhibit />
        </section>
      </div>

      <StaticProjects />
    </div>
  );
}
