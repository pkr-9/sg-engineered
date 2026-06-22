import {
  motion,
  useMotionTemplate,
  useMotionValue,
  easeOut,
} from "framer-motion";
import { Github, ExternalLink, Code2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { recentpersonalProjects } from "@/data/project-data";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
};

function ProjectCard({
  project,
}: {
  project: (typeof recentpersonalProjects)[0];
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({
    currentTarget,
    clientX,
    clientY,
  }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      variants={cardVariants}
      className="group relative overflow-hidden rounded-xl border border-border bg-transparent backdrop-blur-sm sm:rounded-2xl"
      onMouseMove={handleMouseMove}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`radial-gradient(650px circle at ${mouseX}px ${mouseY}px, hsl(var(--primary) / 0.15), transparent 80%)`,
        }}
      />

      <div className="flex flex-col h-full relative z-10">
        <div className="relative h-44 overflow-hidden border-b border-border/50 sm:h-48">
          <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500 z-10 mix-blend-overlay" />
          <img
            src={project.imageUrl}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute top-3 right-3 z-20">
            <Badge
              variant="secondary"
              className="backdrop-blur-md bg-background/50 border-border text-xs"
            >
              Personal
            </Badge>
          </div>
        </div>

        <div className="flex flex-1 flex-col space-y-4 p-4 sm:p-6">
          <div>
            <h3 className="text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground line-clamp-3">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mt-auto pt-2">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 text-[10px] uppercase tracking-wider font-semibold rounded bg-primary/5 text-primary border border-primary/20"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="px-2 py-1 text-[10px] text-muted-foreground">
                +more
              </span>
            )}
          </div>

          <div className="mt-auto flex flex-col gap-3 pt-4 sm:flex-row">
            {project.demoUrl && project.demoUrl !== "#" && (
              <Button
                size="sm"
                className="flex-1 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                asChild
              >
                <a href={project.demoUrl} target="_blank" rel="noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" /> Demo
                </a>
              </Button>
            )}
            {project.repoUrl && project.repoUrl !== "#" && (
              <Button
                size="sm"
                variant="outline"
                className="flex-1 border-border hover:border-primary/50"
                asChild
              >
                <a href={project.repoUrl} target="_blank" rel="noreferrer">
                  <Github className="w-4 h-4 mr-2" /> Code
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectShowcase() {
  return (
    <div className="container py-12 sm:py-20 lg:py-24">
      <div className="mb-10 flex flex-col items-center space-y-4 text-center sm:mb-16">
        <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary backdrop-blur-md">
          <Code2 className="mr-2 h-4 w-4" />
          Recent Personal Projects
        </div>
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-5xl">
          Personal{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent-foreground">
            Projects
          </span>
        </h2>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-lg">
          Recent personal builds with accessible demos, repositories, and
          complete application workflows.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
      >
        {recentpersonalProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </motion.div>
    </div>
  );
}
