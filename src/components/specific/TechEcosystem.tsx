import { motion } from "framer-motion";
import {
  TestTube2,
  Code2,
  Server,
  Database,
  Cloud,
  CheckCircle2,
} from "lucide-react";

const COMPETENCIES = [
  {
    name: "Java & Spring Backend",
    icon: <Server className="w-6 h-6" />,
    description:
      "Building REST APIs and modular backend services with Java, Spring Boot, Spring MVC, and Spring Security.",
    evidence: "Authentication, role-based authorization, and transactional business workflows.",
    colSpan: "md:col-span-2",
  },
  {
    name: "React & TypeScript",
    icon: <Code2 className="w-6 h-6" />,
    description:
      "Building responsive interfaces with React, Next.js, TypeScript, Redux Toolkit, and Tailwind CSS.",
    evidence:
      "Customer portals, administrative workflows, and financial dashboards.",
    colSpan: "md:col-span-1",
  },
  {
    name: "Database & ORM",
    icon: <Database className="w-6 h-6" />,
    description:
      "Modeling relational data with PostgreSQL, Spring Data JPA, and Hibernate, with versioned Flyway migrations.",
    evidence: "Built for reliable transactions, reporting, and analytics.",
    colSpan: "md:col-span-1",
  },
  {
    name: "DevOps & Deployment",
    icon: <Cloud className="w-6 h-6" />,
    description:
      "Containerizing applications with Docker and delivering them through GitHub Actions and CI/CD to AWS and Linux environments.",
    evidence: "Nginx reverse proxies, production support, and reproducible deployments.",
    colSpan: "md:col-span-1",
  },
  {
    name: "Testing & Reliability",
    icon: <TestTube2 className="w-6 h-6" />,
    description:
      "Verifying backend and frontend behavior with JUnit and Vitest, supported by health checks and application metrics.",
    evidence:
      "Automated checks for reliable APIs, financial calculations, and user workflows.",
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
    <section className="relative overflow-hidden bg-transparent py-12 sm:py-20 lg:py-24">
      <div className="container relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Narrative */}
        <div className="space-y-5 lg:col-span-4 lg:space-y-6">
          <div className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary">
            <span className="h-px w-6 bg-primary" />
            Core Competencies
          </div>
          <h2 className="text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl md:text-5xl">
            Practical Application Over Theory.
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-lg">
            I build Java and Spring Boot services with React interfaces and
            PostgreSQL data models. My work connects secure APIs, reliable
            transactions, automated tests, and cloud deployment.
          </p>
          <div className="pt-4 space-y-3">
            <div className="flex items-center gap-3 text-sm font-medium text-foreground/80">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              Focus on Scalability & Security
            </div>
            <div className="flex items-center gap-3 text-sm font-medium text-foreground/80">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              Java, Spring Boot & React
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
              className={`group flex flex-col justify-between rounded-xl border border-border bg-card p-4 shadow-sm transition-all duration-300 hover:border-primary/40 hover:shadow-md sm:p-6 ${skill.colSpan}`}
            >
              <div className="space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                  {skill.icon}
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-bold text-foreground">
                    {skill.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {skill.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-border/50 pt-4">
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-primary/80">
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
