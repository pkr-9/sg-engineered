import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { categories, ProjectCategory } from "@/data/project-registry";
import "./projects.css";

type Props = { category: (typeof categories)[ProjectCategory]; project?: string };

export default function ProjectBreadcrumb({ category, project }: Props) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <li><Link className="hover:underline" to="/projects#major-projects" state={{ returnToGallery: true }}>Projects</Link></li>
        <li className="flex items-center gap-2">
          <ChevronRight size={14} aria-hidden />
          {project ? <Link to={category.path} className="hover:underline">{category.name}</Link>
            : <span aria-current="page">{category.name}</span>}
        </li>
        {project && (
          <li aria-current="page" className="flex items-center gap-2">
            <ChevronRight size={14} aria-hidden />{project}
          </li>
        )}
      </ol>
    </nav>
  );
}
