import { motion } from "framer-motion";
import { Lightbulb, Clock, Compass, TestTube, Server } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Mock data for your planned projects. You can move this to portfolio-data.ts later.
const futurePlans = [
  {
    id: "fp-1",
    title: "Distributed Caching Engine",
    description:
      "A lightweight, highly concurrent in-memory key-value store built to deeply understand distributed systems, TCP socket programming, and low-level memory management.",
    status: "Architecture Phase",
    expectedTech: ["Golang", "TCP/IP", "Raft Consensus"],
    icon: <Server className="w-5 h-5" />,
  },
  {
    id: "fp-2",
    title: "AI-Powered Code Review Agent",
    description:
      "An automated CI/CD pipeline agent that leverages an open-source LLM to review pull requests for security vulnerabilities and code smells before merging.",
    status: "Prototyping",
    expectedTech: ["Python", "LangChain", "GitHub Actions", "Docker"],
    icon: <TestTube className="w-5 h-5" />,
  },
  {
    id: "fp-3",
    title: "Micro-Frontend E-Commerce Shell",
    description:
      "A scalable frontend architecture breaking down a monolithic React application into independent, deployable micro-frontends using Module Federation.",
    status: "Research Phase",
    expectedTech: ["React 19", "Webpack Module Federation", "TypeScript"],
    icon: <Compass className="w-5 h-5" />,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function FutureProjects() {
  return (
    <section className="container py-24 bg-transparent">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16 space-y-4">
        <div className="inline-flex items-center rounded-full border border-primary/20 px-3 py-1 text-sm font-medium text-primary backdrop-blur-md">
          <Lightbulb className="mr-2 h-4 w-4" />
          Technical Roadmap
        </div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
          Future <span className="text-primary">Architecture</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl text-lg">
          Systems and tools currently in the research, design, or prototyping
          phases.
        </p>
      </div>

      {/* Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {futurePlans.map((plan) => (
          <motion.div key={plan.id} variants={cardVariants}>
            <Card className="h-full flex flex-col p-6 bg-transparent backdrop-blur-sm border-2 border-dashed border-border hover:border-primary/50 transition-colors shadow-none">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 rounded-lg bg-secondary text-primary">
                  <Clock className="w-5 h-5" />
                </div>
                <Badge
                  variant="outline"
                  className="text-xs font-mono text-muted-foreground border-border bg-background"
                >
                  {plan.status}
                </Badge>
              </div>

              <h3 className="text-xl font-bold mb-2 text-foreground/90">
                {plan.title}
              </h3>

              <p className="text-muted-foreground text-sm flex-1 leading-relaxed mb-6">
                {plan.description}
              </p>

              <div className="pt-4 border-t border-border/50 border-dashed">
                <p className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground mb-2">
                  Target Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {plan.expectedTech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-[10px] font-semibold rounded bg-secondary text-foreground/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
