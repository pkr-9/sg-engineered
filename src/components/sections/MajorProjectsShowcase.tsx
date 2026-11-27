import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  Layers,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { majorProjects, type MajorProject } from "@/data/project-data";
// import RequestAccessOverlay from "./RequestAccessOverlay";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function MajorProjectCard({ project }: { project: MajorProject }) {
  const hasCaseStudy = Boolean(
    project.caseStudyUrl && project.caseStudyUrl !== "#",
  );

  return (
    <motion.div variants={cardVariants} className="h-full">
      <Card className="group relative flex h-full flex-col overflow-hidden border border-border bg-card/90 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:shadow-md">
        {/* <RequestAccessOverlay /> */}

        <div className="relative h-48 overflow-hidden border-b border-border/50 bg-secondary/50 sm:h-64">
          <img
            src={project.imageUrl}
            alt={`${project.title} snapshot`}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
            onError={(event) => {
              event.currentTarget.src = "/placeholder.svg";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            <Badge className="bg-background/80 text-foreground backdrop-blur-md">
              {project.ownership}
            </Badge>
            <Badge
              variant="secondary"
              className="bg-primary/15 text-primary backdrop-blur-md"
            >
              {project.status}
            </Badge>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-4 sm:p-6">
          <div className="mb-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
              <BriefcaseBusiness className="h-3.5 w-3.5" />
              {project.type}
            </div>
            <h3 className="text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-2xl">
              {project.title}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>
          </div>

          <div className="mb-4 rounded-lg border border-border/70 bg-background/50 p-3 sm:p-4">
            <p className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-foreground/80">
              <Layers className="h-3.5 w-3.5 text-primary" />
              Role / Contribution
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {project.role}
            </p>
          </div>

          <div className="mb-5 space-y-2">
            {project.highlights.map((highlight) => (
              <div
                key={highlight}
                className="flex items-start gap-2 text-sm text-foreground/80"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary/80" />
                <span>{highlight}</span>
              </div>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap gap-2 border-t border-border/50 pt-4">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-primary/20 bg-primary/5 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary"
              >
                {tech}
              </span>
            ))}
          </div>

          {project.demoUrl && (
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Button size="sm" variant="outline" className="flex-1" asChild>
                {project.demoUrl.startsWith("/") ? (
                  <Link to={project.demoUrl}>
                    <ArrowRight className="mr-2 h-4 w-4" />
                    {project.demoLabel ?? "View Demo"}
                  </Link>
                ) : (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ArrowUpRight className="mr-2 h-4 w-4" />
                    {project.demoLabel ?? "View Demo"}
                  </a>
                )}
              </Button>
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
}

export default function MajorProjectsShowcase() {
  return (
    <section
      id="major-projects"
      className="container scroll-mt-28 py-12 sm:py-20 lg:py-24"
    >
      <div className="mb-10 max-w-3xl space-y-4 sm:mb-16">
        <Badge
          variant="outline"
          className="border-primary/30 bg-primary/5 px-4 py-1 text-primary"
        >
          Major Projects
        </Badge>
        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-4xl md:text-6xl">
          Production-Oriented{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent-foreground">
            Engineering Work
          </span>
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
          Java and Spring Boot platforms, React interfaces, secure APIs, and
          production CMS systems that represent my full-stack engineering work.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8"
      >
        {majorProjects.map((project) => (
          <MajorProjectCard key={project.id} project={project} />
        ))}
      </motion.div>
    </section>
  );
}
