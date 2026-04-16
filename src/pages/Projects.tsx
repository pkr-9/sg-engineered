import { motion } from "framer-motion";
import IndustrialShowcase from "@/components/sections/IndustrialShowcase";
import ProjectShowcase from "@/components/sections/ProjectShowcase";
import AIProjectsShowcase from "@/components/sections/AIProjectsShowcase";
import StaticProjects from "@/components/specific/StaticProjects";
import FutureProjects from "@/components/sections/FutureProjects";

export default function Projects() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-transparent pt-24 pb-12">
      <div className="relative z-10">
        <section className="container max-w-4xl text-center space-y-6 pt-12 pb-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-6xl font-bold tracking-tight text-foreground"
          >
            Engineering <span className="text-primary">Portfolio</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-muted-foreground leading-relaxed"
          >
            A comprehensive overview of my production deployments, personal
            laboratory experiments, AI-assisted projects, and upcoming
            architectural concepts.
          </motion.p>
        </section>

        <div className="border-b border-border/50 bg-transparent">
          <IndustrialShowcase />
        </div>

        <div className="border-b border-border/50 bg-transparent">
          <ProjectShowcase />
        </div>

        <div className="border-b border-border/50 bg-transparent">
          <AIProjectsShowcase />
        </div>

        <div className="bg-transparent">
          <StaticProjects />
        </div>

        <div className="bg-transparent">
          <FutureProjects />
        </div>
      </div>
    </div>
  );
}
