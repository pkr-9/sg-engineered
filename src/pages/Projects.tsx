import { motion } from "framer-motion";
import ProjectShowcase from "@/components/sections/ProjectShowcase";
// import IndustrialShowcase from "@/components/sections/IndustrialShowcase";
// import AIProjectsShowcase from "@/components/sections/AIProjectsShowcase";
// import AIWorkflowSection from "@/components/sections/AIWorkflowSection";
// import EarlierProjectsShowcase from "@/components/sections/EarlierProjectsShowcase";
import MajorProjectsShowcase from "@/components/sections/MajorProjectsShowcase";
import StaticProjects from "@/components/specific/StaticProjects";
import { useEffect } from "react";
import { applySeo } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Download, Printer } from "lucide-react";

export default function Projects() {
  const resumePath = "/assets/Resume-Pappu_Kumar.pdf";

  const handlePrintResume = () => {
    const printWindow = window.open(resumePath, "_blank");
    if (!printWindow) return;

    printWindow.addEventListener("load", () => {
      printWindow.focus();
      printWindow.print();
    });
  };

  useEffect(() => {
    applySeo({
      title: "Projects | SG Engineered",
      description:
        "Explore Java and Spring Boot projects, TenderLink, Personal Finance Tracker, React applications, and production deployments by Pappu Kumar.",
      path: "/projects",
      keywords:
        "Java projects, Spring Boot projects, TenderLink, Personal Finance Tracker, React, PostgreSQL, full stack projects, SG Engineered",
    });
  }, []);

  return (
    <div className="flex min-h-screen w-full flex-col bg-transparent pb-10 pt-24 sm:pb-12 sm:pt-32 md:pt-36">
      <div className="relative z-10">
        <section className="container max-w-4xl space-y-5 pb-6 pt-6 text-center sm:space-y-6 sm:pb-8 sm:pt-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl"
          >
            Engineering <span className="text-primary">Portfolio</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Java and Spring Boot platforms, React applications, and production
            deployments, with a focus on secure APIs, dependable data workflows,
            and practical full-stack engineering.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto flex w-full max-w-xs flex-col items-stretch justify-center gap-3 pt-2 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center"
          >
            <Button className="w-full sm:w-auto" asChild>
              <a href={resumePath} download>
                <Download className="h-4 w-4" /> Download Resume
              </a>
            </Button>
            <Button
              variant="outline"
              className="w-full sm:w-auto"
              onClick={handlePrintResume}
            >
              <Printer className="h-4 w-4" /> Print Resume
            </Button>
          </motion.div>
        </section>

        <div className="border-b border-border/50 bg-transparent">
          <MajorProjectsShowcase />
        </div>

        <div id="static" className="border-b border-border/50 bg-transparent">
          <StaticProjects />
        </div>

        {/* <div className="border-b border-border/50 bg-transparent">
          <IndustrialShowcase />
        </div> */}

        <div className="border-b border-border/50 bg-transparent">
          <ProjectShowcase />
        </div>

        {/* <div className="border-b border-border/50 bg-transparent">
          <EarlierProjectsShowcase />
        </div> */}

        {/* <div className="border-b border-border/50 bg-transparent">
          <AIProjectsShowcase />
        </div> */}

        {/* <div className="bg-transparent">
          <AIWorkflowSection />
        </div> */}
      </div>
    </div>
  );
}
