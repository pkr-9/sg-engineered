import { ArrowDown } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { categories } from "@/data/project-registry";
import { STATIC_PROJECTS, WEBSITE_COUNT } from "@/data/project-static";
import { Exhibit } from "./Exhibit";

export function PrototypeExhibit() {
  return (
    <Exhibit
      id="prototypes"
      title="Website prototypes"
      path={categories.static.path}
      sculpture="/assets/museum/prototypes.svg"
      alt="Three overlapping browser panels and a bronze cursor representing website prototypes"
      context={`${STATIC_PROJECTS.length} companies`}
      status={`${WEBSITE_COUNT} websites`}
      description="AI-augmented rapid prototypes for business websites. I plan the content, try out page layouts and build responsive sites for desktop and mobile."
      actions={
        <div className="project-actions">
          <Button asChild>
            <Link to={categories.static.path}>Browse collection <ArrowDown aria-hidden /></Link>
          </Button>
        </div>
      }
      notesTitle="Company index"
    >
      <ul>
        {STATIC_PROJECTS.map(company => (
          <li key={company.id}>{company.companyName}</li>
        ))}
      </ul>
    </Exhibit>
  );
}
