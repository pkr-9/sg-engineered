import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Lock,
  Cpu,
  ShieldCheck,
  BarChart3,
  Layers,
  ChevronDown,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { industrialProjects } from "@/data/project-data";

function IndustrialCard({
  project,
}: {
  project: (typeof industrialProjects)[0];
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isLocked = !project.flag;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="h-full"
    >
      <Card
        className={`group relative overflow-hidden border border-border bg-transparent backdrop-blur-sm transition-all duration-500 ${
          isLocked
            ? "grayscale-[0.5]"
            : "hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10"
        }`}
      >
        <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-gradient-to-br from-slate-900/75 via-slate-600/45 to-zinc-900/75 opacity-0 grayscale transition-opacity duration-300 group-hover:pointer-events-auto group-hover:opacity-100">
          <Button
            size="sm"
            className="border border-white/30 bg-white/10 text-white backdrop-blur-md transition hover:bg-white hover:text-black"
            asChild
          >
            <Link to="/contact">Request Access</Link>
          </Button>
        </div>

        <div className="relative h-64 w-full overflow-hidden">
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-background via-background/10 to-transparent" />
          <img
            src={project.imageUrl}
            alt={project.title}
            className={`h-full w-full object-cover transition-transform duration-700 ${
              isLocked ? "blur-md scale-105" : "group-hover:scale-105"
            }`}
          />
          {isLocked && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-background/40 backdrop-blur-sm">
              <div className="rounded-full bg-background/20 p-4 backdrop-blur-md border border-border">
                <Lock className="h-8 w-8 text-foreground/70" />
              </div>
              <span className="mt-2 text-sm font-medium text-foreground/80 uppercase tracking-widest">
                Confidential
              </span>
            </div>
          )}
          {!isLocked && (
            <div className="absolute inset-x-3 top-3 z-20 flex flex-wrap justify-end gap-2 sm:inset-auto sm:right-4 sm:top-4 sm:flex-col">
              {project.techStack.slice(0, 3).map((tech, i) => (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                  key={tech}
                >
                  <Badge
                    variant="secondary"
                    className="backdrop-blur-md bg-background/60 border-border hover:bg-primary/20"
                  >
                    {tech}
                  </Badge>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        <div className="relative p-5 sm:p-6 md:p-8">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-primary mb-1 text-xs font-bold uppercase tracking-wider">
                <Cpu className="h-3 w-3" />
                {project.company}
              </div>
              <h3 className="text-xl font-bold text-foreground transition-colors group-hover:text-primary sm:text-2xl">
                {project.title}
              </h3>
            </div>
            {!isLocked && (
              <Button
                size="icon"
                variant="ghost"
                className="h-10 w-10 shrink-0 rounded-full border border-border transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
                asChild
              >
                <a href={project.caseStudyUrl}>
                  <ArrowUpRight className="h-5 w-5" />
                </a>
              </Button>
            )}
          </div>

          <p className="text-muted-foreground leading-relaxed mb-6">
            {project.description}
          </p>

          <div className="border-t border-border/50 pt-4">
            <button
              onClick={() => !isLocked && setIsExpanded(!isExpanded)}
              disabled={isLocked}
              className={`flex w-full items-center justify-between gap-2 text-left text-sm font-medium transition-colors ${
                isLocked
                  ? "text-muted-foreground/50 cursor-not-allowed"
                  : "text-foreground hover:text-primary"
              }`}
            >
              <Layers className="h-4 w-4" />
              Technical Deep Dive
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
              />
            </button>

            <AnimatePresence>
              {isExpanded && !isLocked && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="space-y-2 p-3 rounded-lg bg-destructive/5 border border-destructive/10">
                      <div className="flex items-center gap-2 text-destructive font-semibold">
                        <ShieldCheck className="h-4 w-4" /> Challenges
                      </div>
                      <p className="text-muted-foreground">
                        {project.challenges}
                      </p>
                    </div>
                    <div className="space-y-2 p-3 rounded-lg bg-primary/5 border border-primary/10">
                      <div className="flex items-center gap-2 text-primary font-semibold">
                        <BarChart3 className="h-4 w-4" /> Impact
                      </div>
                      <p className="text-muted-foreground">{project.outcome}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {!isLocked && (
          <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-primary transition-all duration-700 group-hover:w-full" />
        )}
      </Card>
    </motion.div>
  );
}

export default function IndustrialShowcase() {
  return (
    <section className="container min-h-0 py-16 sm:py-20 lg:py-24">
      <div className="mb-12 max-w-3xl space-y-4 sm:mb-16">
        <Badge
          variant="outline"
          className="text-primary border-primary/30 bg-primary/5 px-4 py-1 mb-2"
        >
          Enterprise Solutions
        </Badge>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-6xl">
          Industrial{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent-foreground">
            Engineering
          </span>
        </h2>
        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
          High-performance systems built for scale. These projects represent
          complex problem-solving in real-world production environments.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
        {industrialProjects.map((project) => (
          <IndustrialCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
