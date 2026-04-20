// src/components/specific/about/Education.tsx
import { education } from "@/data/portfolio-data";
import { GraduationCap } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Education() {
  return (
    <section className="space-y-8">
      <div className="mb-2 flex items-center gap-3">
        <div className="p-3 rounded-lg bg-transparent text-primary">
          <GraduationCap className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-bold sm:text-3xl">Academic Core</h2>
      </div>

      <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
        A concise journey from strong fundamentals to advanced system design and
        full stack engineering.
      </p>

      <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-background/20 p-4 sm:p-6">
        <div className="pointer-events-none absolute left-0 right-0 top-16 hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent md:block" />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {education.map((edu) => (
            <Card
              key={edu.id}
              className="group relative h-full border-white/10 bg-background/55 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
            >
              <span className="absolute -top-2 left-6 hidden h-3 w-3 rounded-full border border-primary/40 bg-background shadow-[0_0_0_4px_rgba(0,0,0,0.08)] md:block" />

              <CardHeader>
                <div className="mb-3 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-md bg-transparent p-2 text-primary">
                      <edu.icon className="h-5 w-5" />
                    </div>
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                      Education
                    </p>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {edu.period}
                  </Badge>
                </div>

                <CardTitle className="text-lg leading-tight transition-colors group-hover:text-primary">
                  {edu.degree}
                </CardTitle>
                <p className="text-sm font-medium text-muted-foreground">
                  {edu.institution}
                </p>
              </CardHeader>

              <CardContent>
                <p className="mt-2 border-t border-border/50 pt-4 text-sm leading-relaxed text-foreground/80">
                  {edu.details}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
