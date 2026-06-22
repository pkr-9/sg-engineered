import { Award, ExternalLink } from "lucide-react";

import { Card } from "@/components/ui/card";
import { certifications } from "@/data/portfolio-data";

export default function Certifications() {
  return (
    <section className="space-y-6 sm:space-y-8">
      <div className="mb-6 flex items-center gap-3 sm:mb-8">
        <div className="rounded-lg bg-primary/10 p-2 text-primary sm:p-3">
          <Award className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-bold sm:text-3xl">Certifications</h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert) => (
          <Card
            key={cert.id}
            className="flex cursor-default items-center gap-3 border-white/5 bg-background/30 p-3 transition-all hover:border-primary/20 hover:bg-background/50 sm:gap-4 sm:p-4"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-primary">
              <cert.icon className="h-5 w-5" />
            </div>

            <div className="min-w-0 flex-1">
              <h4
                className="line-clamp-2 pr-2 text-sm font-bold sm:truncate"
                title={cert.title}
              >
                {cert.title}
              </h4>
              <p className="text-xs text-muted-foreground">
                {cert.issuer} • {cert.date}
              </p>
            </div>

            <ExternalLink className="hidden h-3 w-3 text-muted-foreground/50 sm:block" />
          </Card>
        ))}
      </div>
    </section>
  );
}
