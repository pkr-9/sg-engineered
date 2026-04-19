import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Server,
  Database,
  Cloud,
  CheckCircle2,
} from "lucide-react";

// --- CONTEXTUAL SKILL DATA ---
// Linking trending tech stack directly to your real-world experience & education
const COMPETENCIES = [
  {
    name: "Java & Spring Boot",
    icon: <Server className="w-6 h-6" />,
    description:
      "Architecting secure, scalable enterprise backends and microservices.",
    evidence: "Applied in FinTech Ledger & Ashwamedh Motors RBAC System.",
    colSpan: "md:col-span-2",
  },
  {
    name: "Applied AI & Python",
    icon: <BrainCircuit className="w-6 h-6" />,
    description: "Building ETL pipelines, RAG systems, and integrating LLMs.",
    evidence: "Specialized during MCA & deployed in Tender Ingestion Engine.",
    colSpan: "md:col-span-1",
  },
  {
    name: "Modern Frontend",
    icon: <Code2 className="w-6 h-6" />,
    description:
      "Creating responsive, state-driven interfaces using React and Next.js.",
    evidence: "Core framework for BookNest and Enterprise ERP dashboards.",
    colSpan: "md:col-span-1",
  },
  {
    name: "Database Architecture",
    icon: <Database className="w-6 h-6" />,
    description:
      "Designing relational (PostgreSQL) and NoSQL schemas for high throughput.",
    evidence: "Backed by MongoDB Developers Toolkit Certification.",
    colSpan: "md:col-span-1",
  },
  {
    name: "Cloud & Infrastructure",
    icon: <Cloud className="w-6 h-6" />,
    description: "Containerizing applications and managing cloud deployments.",
    evidence: "Backed by Oracle Cloud Infrastructure (OCI) Certification.",
    colSpan: "md:col-span-1",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function TechEcosystem() {
  return (
    <section className="relative overflow-hidden bg-transparent py-16 sm:py-20 lg:py-24">
      <div className="container relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Narrative */}
        <div className="space-y-5 lg:col-span-4 lg:space-y-6">
          <div className="flex items-center gap-2 text-primary text-sm font-bold uppercase tracking-wider mb-2">
            <span className="h-px w-6 bg-primary" />
            Core Competencies
          </div>
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
            Practical Application Over Theory.
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            I don't just list technologies. My toolset is strictly curated based
            on what I have proven in production environments, certified through
            rigorous exams, or researched deeply during my master's degree.
          </p>
          <div className="pt-4 space-y-3">
            <div className="flex items-center gap-3 text-sm text-foreground/80 font-medium">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              Focus on Scalability & Security
            </div>
            <div className="flex items-center gap-3 text-sm text-foreground/80 font-medium">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              Enterprise-Grade Tooling
            </div>
          </div>
        </div>

        {/* Right Column: Contextual Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8"
        >
          {COMPETENCIES.map((skill) => (
            <motion.div
              key={skill.name}
              variants={cardVariants}
              className={`group flex flex-col justify-between rounded-xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:border-primary/40 hover:shadow-md sm:p-6 ${skill.colSpan}`}
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                  {skill.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {skill.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              </div>

              {/* Context/Evidence Footer */}
              <div className="mt-6 pt-4 border-t border-border/50">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-primary/80 mb-1">
                  Verified Context
                </p>
                <p className="text-xs font-medium text-foreground/70">
                  {skill.evidence}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
