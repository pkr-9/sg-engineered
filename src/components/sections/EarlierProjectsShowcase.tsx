import { motion } from "framer-motion";
import { Code2, ExternalLink, Github } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { earlierProjects, type EarlierProject } from "@/data/project-data";
import RequestAccessOverlay from "./RequestAccessOverlay";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function EarlierProjectCard({ project }: { project: EarlierProject }) {
  const isIndustrial = project.category === "industrial";

  return (
    <motion.div variants={cardVariants} className="h-full">
      <Card className="group relative flex h-full flex-col overflow-hidden border border-border bg-card/90 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-primary/40">
        {isIndustrial && <RequestAccessOverlay />}

        <div className="relative h-48 overflow-hidden border-b border-border/50 bg-secondary/50">
          <img
            src={project.imageUrl}
            alt={`${project.title} snapshot`}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
            onError={(event) => {
              event.currentTarget.src = "/placeholder.svg";
            }}
          />
          <div className="absolute right-3 top-3">
            <Badge className="bg-background/80 text-foreground backdrop-blur-md">
              {project.ownership}
            </Badge>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="text-xl font-bold text-foreground transition-colors group-hover:text-primary">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-primary/20 bg-primary/5 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-auto flex flex-col gap-3 pt-5 sm:flex-row">
            {project.links?.live && (
              <Button size="sm" className="flex-1" asChild>
                <a href={project.links.live} target="_blank" rel="noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" /> Live
                </a>
              </Button>
            )}
            {project.links?.demo && (
              <Button size="sm" className="flex-1" asChild>
                <a href={project.links.demo} target="_blank" rel="noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" /> Demo
                </a>
              </Button>
            )}
            {project.links?.repo && (
              <Button size="sm" variant="outline" className="flex-1" asChild>
                <a href={project.links.repo} target="_blank" rel="noreferrer">
                  <Github className="mr-2 h-4 w-4" /> Code
                </a>
              </Button>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

export default function EarlierProjectsShowcase() {
  return (
    <section
      id="earlier-projects"
      className="container scroll-mt-28 py-16 sm:py-20 lg:py-24"
    >
      <div className="mb-12 flex flex-col items-center space-y-4 text-center sm:mb-16">
        <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary backdrop-blur-md">
          <Code2 className="mr-2 h-4 w-4" />
          Earlier Work
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
          Earlier <span className="text-primary">Projects</span>
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Older personal projects that show my learning path, full-stack
          practice, and ability to build complete application workflows before
          moving into production-focused engineering work.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
      >
        {earlierProjects.map((project) => (
          <EarlierProjectCard key={project.id} project={project} />
        ))}
      </motion.div>
    </section>
  );
}
