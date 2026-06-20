// src/components/specific/about/Intro.tsx
import { motion } from "framer-motion";
import { Download, Globe, MapPin } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/portfolio-data";

export default function Intro() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="grid grid-cols-1 items-center gap-12 lg:grid-cols-5"
    >
      <div className="space-y-6 lg:col-span-3">
        <Badge
          variant="outline"
          className="border-primary/20 bg-transparent px-4 py-1 text-primary"
        >
          Professional Summary
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
          Hello, I'm <span className="text-primary">{siteConfig.name}</span>
        </h1>
        <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
          <p>
            I am a <strong>Full-Stack Software Engineer</strong> with 1.5+ years
            of experience building and deploying production-ready web
            applications.
          </p>
          <p>
            My work includes CMS platforms, multilingual websites, secure
            authentication systems, RBAC workflows, REST APIs, PostgreSQL
            schemas, Docker-based deployments, AWS infrastructure, and Linux VPS
            management. I use AI-assisted development workflows for planning,
            prototyping, documentation, and implementation support while keeping
            architecture and quality developer-led.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 pt-4">
          <Button
            className="gap-2 rounded-full"
            onClick={() =>
              window.open("/assets/Resume-Pappu_Kumar.pdf", "_blank")
            }
          >
            <Download className="h-4 w-4" /> Download Resume
          </Button>

          <div className="flex items-center gap-4 px-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" /> Pune, India
            </span>
            <span className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-primary" /> Remote / Hybrid
            </span>
          </div>
        </div>
      </div>

      <div className="flex justify-center lg:col-span-2">
        <div className="group relative h-80 w-72 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent shadow-2xl backdrop-blur-md">
          <div className="absolute inset-0 bg-primary/10 mix-blend-overlay transition-all duration-500 group-hover:bg-primary/0" />
          <div className="absolute left-4 top-4 h-8 w-8 rounded-tl-lg border-l-2 border-t-2 border-primary/50" />
          <div className="absolute bottom-4 right-4 h-8 w-8 rounded-br-lg border-b-2 border-r-2 border-primary/50" />

          <div className="absolute inset-4 overflow-hidden rounded-xl bg-black/50">
            <img
              src="/assets/images/profile.png"
              alt={siteConfig.name}
              className="h-full w-full object-cover opacity-80 grayscale transition-opacity duration-500 group-hover:opacity-100 group-hover:grayscale-0"
              onError={(event) => {
                event.currentTarget.src = "https://github.com/shadcn.png";
              }}
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
