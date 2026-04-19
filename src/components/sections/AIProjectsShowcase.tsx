import { motion } from "framer-motion";
import { Bot, ExternalLink, Github } from "lucide-react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { aiProjects } from "@/data/project-data";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function AIProjectsShowcase() {
  return (
    <section className="container bg-transparent py-16 sm:py-20 lg:py-24">
      <div className="mb-12 flex flex-col items-center space-y-4 text-center sm:mb-16">
        <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary backdrop-blur-md">
          <Bot className="mr-2 h-4 w-4" />
          AI-Assisted Work
        </div>
        <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
          AI-Assisted{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent-foreground">
            Projects
          </span>
        </h2>
        <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
          Projects where AI was integral to the development workflow or the
          product concept itself.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
      >
        {aiProjects.map((project) => (
          <motion.div key={project.id} variants={cardVariants}>
            <Card className="group relative flex h-full flex-col overflow-hidden border border-border bg-card p-5 transition-all duration-300 hover:border-primary/40 sm:p-6">
              <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-gradient-to-br from-slate-900/75 via-slate-600/45 to-zinc-900/75 opacity-0 grayscale transition-opacity duration-300 group-hover:pointer-events-auto group-hover:opacity-100">
                <Button
                  size="sm"
                  className="border border-white/30 bg-white/10 text-white backdrop-blur-md transition hover:bg-white hover:text-black"
                  asChild
                >
                  <Link to="/contact">Request Access</Link>
                </Button>
              </div>

              <div className="flex items-start justify-between mb-4">
                <Badge
                  variant={
                    project.category === "product" ? "default" : "secondary"
                  }
                  className="text-xs"
                >
                  {project.category === "product"
                    ? "AI Product"
                    : "AI Workflow"}
                </Badge>
              </div>

              <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {project.description}
              </p>

              {/* Role & Impact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 text-xs">
                <div className="p-3 rounded-lg bg-secondary/50 border border-border">
                  <p className="font-semibold text-foreground/80 mb-1">Role</p>
                  <p className="text-muted-foreground">{project.role}</p>
                </div>
                <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
                  <p className="font-semibold text-primary/80 mb-1">Impact</p>
                  <p className="text-muted-foreground">{project.impact}</p>
                </div>
              </div>

              {/* Tools */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2 py-1 text-[10px] uppercase tracking-wider font-semibold rounded bg-primary/5 text-primary border border-primary/20"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4 mt-auto">
                {project.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="text-[10px] border-border text-muted-foreground"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>

              {/* Links */}
              {project.links && (
                <div className="flex flex-col gap-3 border-t border-border/50 pt-4 sm:flex-row">
                  {project.links.demo && (
                    <Button
                      size="sm"
                      className="bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                      asChild
                    >
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" /> Demo
                      </a>
                    </Button>
                  )}
                  {project.links.repo && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-border hover:border-primary/50"
                      asChild
                    >
                      <a
                        href={project.links.repo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Github className="w-4 h-4 mr-2" /> Code
                      </a>
                    </Button>
                  )}
                </div>
              )}
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
