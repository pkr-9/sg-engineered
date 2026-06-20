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

export default function ProfessionalSummary() {
  return (
    <section className="relative bg-transparent py-12 sm:py-16 lg:py-20">
      <div className="container max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="space-y-5 border-y border-border/60 py-10"
        >
          <div className="space-y-3">
            <Badge
              variant="outline"
              className="border-primary/30 bg-primary/5 text-primary"
            >
              Professional Summary
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              About Me as a Software Engineer
            </h2>
          </div>
          {/* format the following points in a more visually appealing way, using icons or badges for each point, and ensuring the text is concise and impactful. */}
          <p className="max-w-4xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            • 1.5+ Years of Professional Experience in Full-Stack Software
            Development <br />
            • 3 Production Applications Developed and Deployed <br />
            • Experience with AWS, Docker, Linux VPS, and PostgreSQL <br />•
            Familiar with AI-Assisted Development Workflows and Prompt
            Engineering
          </p>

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
