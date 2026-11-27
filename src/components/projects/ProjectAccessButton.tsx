import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import type { MajorProject } from "@/data/project-data";

export default function ProjectAccessButton({
  project,
  className,
}: {
  project: MajorProject;
  className?: string;
}) {
  return (
    <Button className={className} asChild>
      {project.category === "industrial" ? (
        <a href="https://etenderlink.com/" aria-label={`get access to ${project.title}`}>
          get access
        </a>
      ) : (
        <Link to="/contact" aria-label={`get access to ${project.title}`}>
          get access
        </Link>
      )}
    </Button>
  );
}
