import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import ProjectAccessButton from "@/components/projects/ProjectAccessButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getProjectCategoryLabel, majorProjects, type MajorProject } from "@/data/project-data";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function MajorProjectCard({ project }: { project: MajorProject }) {
  return (
    <motion.div variants={cardVariants} className="h-full">
      <Card className="major-project-card group flex h-full flex-col overflow-hidden border-border bg-card/90 shadow-sm transition-colors hover:border-primary/40 focus-within:border-primary/40">
        <div className="relative aspect-video overflow-hidden border-b border-border bg-secondary/50">
          <img
            src={project.imageUrl}
            alt={`${project.title} project preview`}
            className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
            loading="lazy"
          />
          <div className="project-card-actions bg-background/90 backdrop-blur-sm">
            <ProjectAccessButton project={project} className="min-w-32" />
            <Button variant="outline" className="min-w-32" asChild>
              <Link to={project.caseStudyUrl} aria-label={`view details about ${project.title}`}>
                view details
              </Link>
            </Button>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
          <h3 className="text-2xl font-bold tracking-tight text-foreground">
            {project.title}
          </h3>
          <p className="text-base leading-relaxed text-muted-foreground">
            {project.description}
          </p>
          <p className="mt-auto pt-3 text-sm font-medium text-primary">
            {getProjectCategoryLabel(project)}
          </p>
        </div>
      </Card>
    </motion.div>
  );
}

export default function MajorProjectsShowcase() {
  return (
    <section id="major-projects" className="container scroll-mt-28 py-12 sm:py-20 lg:py-24">
      <div className="mb-10 max-w-3xl space-y-4 sm:mb-16">
        <Badge variant="outline" className="border-primary/30 bg-primary/5 px-4 py-1 text-primary">
          Major Projects
        </Badge>
        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-4xl md:text-6xl">
          Production-Oriented{" "}
          <span className="bg-gradient-to-r from-primary to-accent-foreground bg-clip-text text-transparent">
            Engineering Work
          </span>
        </h2>
        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
          Java and Spring Boot platforms with React interfaces, secure APIs,
          and dependable business workflows.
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
