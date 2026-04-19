import { Medal } from "lucide-react";

import { Card } from "@/components/ui/card";
import { achievements } from "@/data/portfolio-data";

export default function Achievements() {
  return (
    <section className="space-y-8">
      <div className="mb-8 flex items-center gap-3">
        <div className="rounded-lg bg-transparent p-3 text-primary">
          <Medal className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-bold sm:text-3xl">Achievements</h2>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {achievements.map((item) => (
          <Card
            key={item.id}
            className="group relative overflow-hidden border-white/10 bg-gradient-to-r from-background/40 to-background/20 p-5 transition-all hover:border-primary/30 sm:p-6"
          >
            <div className="absolute right-0 top-0 p-3 opacity-10 transition-opacity group-hover:opacity-20">
              <item.icon className="h-24 w-24 -rotate-12" />
            </div>

            <div className="relative z-10 flex items-start gap-3 sm:gap-4">
              <div className="mt-1 rounded-lg bg-yellow-500/10 p-2 text-yellow-500 ring-1 ring-yellow-500/30">
                <item.icon className="h-6 w-6" />
              </div>

              <div>
                <h3 className="text-lg font-bold transition-colors group-hover:text-primary">
                  {item.title}
                </h3>
                <div className="mb-2 flex items-center gap-2 text-xs font-mono text-muted-foreground">
                  <span>{item.issuer}</span>
                  <span>•</span>
                  <span>{item.date}</span>
                </div>
                <p className="max-w-2xl text-sm text-foreground/80">
                  {item.description}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
