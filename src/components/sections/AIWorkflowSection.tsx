import { motion } from "framer-motion";
import { BrainCircuit, Zap, Target, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { aiWorkflowSkills } from "@/data/project-data";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function AIWorkflowSection() {
  return (
    <section className="py-24 relative overflow-hidden bg-transparent">
      <div className="container relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-6">
          <div className="flex items-center gap-2 text-primary text-sm font-bold uppercase tracking-wider">
            <BrainCircuit className="w-5 h-5" />
            AI-Augmented Capability
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground leading-tight">
            AI-Augmented Development{" "}
            <span className="text-primary">Workflow</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            I leverage AI-assisted development practices to improve
            productivity, code quality, and system design. The workflow stays
            human-led: I define the system, validate the output, and keep design
            control.
          </p>
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {aiWorkflowSkills.map((skill) => (
            <motion.div key={skill.id} variants={cardVariants}>
              <Card className="h-full flex flex-col p-6 bg-card border border-border hover:border-primary/40 transition-all duration-300 group">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <Zap className="w-5 h-5" />
                  </div>
                  <Badge
                    variant="outline"
                    className="text-[10px] border-primary/20 text-primary bg-primary/5"
                  >
                    AI Practice
                  </Badge>
                </div>

                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {skill.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                  {skill.summary}
                </p>

                {/* Practices */}
                <div className="space-y-2 mb-4">
                  {skill.practices.map((practice, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 text-xs text-foreground/70"
                    >
                      <Target className="w-3 h-3 mt-0.5 text-primary/60 shrink-0" />
                      {practice}
                    </div>
                  ))}
                </div>

                {/* Outcomes */}
                <div className="pt-4 border-t border-border/50">
                  <p className="text-[10px] uppercase tracking-wider font-semibold text-primary/80 mb-2">
                    Outcomes
                  </p>
                  <div className="space-y-1">
                    {skill.outcomes.map((outcome, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-xs text-muted-foreground"
                      >
                        <CheckCircle2 className="w-3 h-3 text-primary/60" />
                        {outcome}
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
