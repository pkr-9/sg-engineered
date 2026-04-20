// src/components/specific/about/Experience.tsx
import { motion } from "framer-motion";
import { experience } from "@/data/portfolio-data";
import { Briefcase } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Experience() {
  return (
    <section className="space-y-8">
      <div className="mb-8 flex items-center gap-3">
        <div className="p-3 rounded-lg bg-transparent text-primary">
          <Briefcase className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-bold sm:text-3xl">Professional History</h2>
      </div>

      <div className="relative ml-3 space-y-8 border-l-2 border-primary/20 pb-4 sm:ml-4 sm:space-y-12">
        {experience
          .slice()
          .reverse()
          .map((job, index) => (
            <motion.div
              key={job.id}
              className="relative ml-6 sm:ml-8"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              {/* Timeline Node */}
              <div className="absolute -left-[31px] top-1 h-5 w-5 rounded-full border-4 border-background bg-primary shadow-[0_0_15px_var(--primary)] sm:-left-[43px] sm:top-0 sm:h-6 sm:w-6" />

              <Card className="bg-background/40 backdrop-blur-md border-white/10 hover:border-primary/30 transition-colors">
                <CardHeader className="pb-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <CardTitle className="text-lg text-primary sm:text-xl">
                        {job.role}
                      </CardTitle>
                      <p className="text-base font-medium text-foreground/80">
                        {job.company}
                      </p>
                    </div>
                    <Badge
                      variant="secondary"
                      className="w-fit font-mono text-xs"
                    >
                      {job.period}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mt-2">
                    {job.description.map((item, i) => (
                      <li
                        key={i}
                        className="text-muted-foreground text-sm flex items-start gap-2"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary/50 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
      </div>
    </section>
  );
}
