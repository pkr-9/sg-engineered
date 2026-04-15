import { motion } from "framer-motion";
import IndustrialShowcase from "@/components/specific/IndustrialShowcase";
import ProjectShowcase from "@/components/specific/ProjectShowcase";
import FutureProjects from "@/components/specific/FutureProjects";
// import { StickyGearBackgroundPattern1 } from "@/components/layout/StickyGearBackgroundPattern1";

export default function Projects() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-transparent pt-24 pb-12">
      {/* <StickyGearBackgroundPattern1 /> */}

      <div className="relative z-10">
        {/* Page Header */}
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
            laboratory experiments, and upcoming architectural concepts.
          </motion.p>
        </section>

        {/* 1. Industrial / Enterprise Projects */}
        {/* We put industrial first because it's the most professional & impactful */}
        <div className="border-b border-border/50 bg-transparent">
          <IndustrialShowcase />
        </div>

        {/* 2. Personal / Lab Projects */}
        <div className="border-b border-border/50 bg-transparent">
          <ProjectShowcase />
        </div>

        {/* 3. Future Roadmap */}
        <div className="bg-transparent">
          <FutureProjects />
        </div>
      </div>
    </div>
  );
}
