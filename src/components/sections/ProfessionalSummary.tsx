import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const focusAreas = [
  "Next.js",
  "React",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "Docker",
  "AWS",
  "Linux VPS",
  "CMS",
  "RBAC",
  "REST APIs",
];

const summaryPoints = [
  "1.5+ years of professional full-stack software development experience",
  "3 production applications developed and deployed",
  "Experience with AWS, Docker, Linux VPS, and PostgreSQL",
  "Familiar with AI-assisted development workflows and prompt engineering",
];

export default function ProfessionalSummary() {
  return (
    <section className="relative bg-transparent py-12 sm:py-16 lg:py-20">
      <div className="container max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="space-y-5 border-y border-border/60 py-8 sm:py-10"
        >
          <div className="space-y-3">
            <Badge
              variant="outline"
              className="border-primary/30 bg-primary/5 text-primary"
            >
              Professional Summary
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
              About Me as a Software Engineer
            </h2>
          </div>

          <ul className="grid max-w-4xl gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base lg:grid-cols-2">
            {summaryPoints.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2">
            {focusAreas.map((area) => (
              <span
                key={area}
                className="rounded border border-primary/20 bg-primary/5 px-2.5 py-1 text-xs font-semibold text-primary"
              >
                {area}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
