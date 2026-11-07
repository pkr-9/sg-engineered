import { Link } from "react-router-dom";
import {
  ArrowRight,
  Download,
  MapPin,
  Database,
  Server,
  Code2,
  Terminal,
  Cloud,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/portfolio-data";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex min-h-0 items-center overflow-hidden bg-transparent pb-12 pt-24 sm:min-h-[90vh] sm:pb-16 sm:pt-28 lg:pt-32">
      {/* Ambient Spotlight - Highlights the top left text and fades out */}
      {/* <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_80%_80%_at_20%_20%,hsl(var(--primary)/0.08),transparent)]" /> */}
      {/* Optional secondary glow behind the profile card */}
      <div className="absolute right-0 top-1/4 w-1/2 h-1/2 z-0 bg-[radial-gradient(circle,hsl(var(--primary)/0.05),transparent_70%)]" />
      {/* Dotted Matrix - Softer, modern alternative to a solid grid */}
      {/* <div className="absolute inset-0 z-0 bg-[radial-gradient(hsl(var(--foreground)/0.15)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" /> */}
      {/* Concentric Rings - Echoes the rotational nature of the gears */}
      {/* <div className="absolute inset-0 z-0 bg-[repeating-radial-gradient(circle_at_100%_50%,transparent_0,transparent_40px,hsl(var(--foreground)/0.03)_40px,hsl(var(--foreground)/0.12)_41px)]" /> */}

      <div className="container relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Professional Typography & CTA */}
        <div className="flex min-w-0 flex-col space-y-6 text-center lg:col-span-7 lg:space-y-8 lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <div className="mx-auto inline-flex max-w-full items-center rounded-md border border-border bg-secondary/50 px-3 py-1 text-sm font-medium text-foreground backdrop-blur-sm lg:mx-0">
              <Terminal className="mr-2 h-4 w-4 text-primary" />
              {siteConfig.title}
            </div>

            <h1 className="text-balance break-words text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl xl:text-7xl">
              Building Production-Ready{" "}
              <span className="text-primary">
                Java &amp; React
                <br className="hidden lg:block" />
                Web Applications.
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto max-w-[46rem] text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0"
          >
            Hi, I'm {siteConfig.name}. I have nearly two years of professional
            experience building web applications with Java, Spring Boot, React,
            TypeScript, and PostgreSQL. My work includes REST APIs, role-based
            authorization, automated testing, and Docker-based deployment and
            production support across AWS and Linux environments.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto flex w-full max-w-xs flex-col items-stretch justify-center gap-3 pt-2 sm:max-w-none sm:flex-row sm:items-center sm:gap-4 lg:mx-0 lg:justify-start"
          >
            <Button
              size="lg"
              className="h-12 w-full px-5 text-base shadow-sm sm:w-auto sm:px-8"
              asChild
            >
              <Link to="/projects#major-projects">
                View Major Projects <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-12 w-full bg-background/50 px-5 text-base backdrop-blur-sm sm:w-auto sm:px-8"
              asChild
            >
              <a href="/assets/Resume-Pappu_Kumar.pdf" download>
                Download Resume <Download className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="h-12 w-full px-5 text-base sm:w-auto sm:px-8"
              asChild
            >
              <Link to="/contact">Contact Me</Link>
            </Button>
          </motion.div>
        </div>

        {/* Right Column: Professional Profile Widget */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto w-full max-w-[22rem] lg:col-span-5 lg:max-w-md"
        >
          {/* Main Card */}
          <div className="rounded-xl border border-border bg-card shadow-lg overflow-hidden relative z-10">
            {/* Top Image Section */}
            <div className="relative h-52 w-full overflow-hidden bg-muted sm:h-64">
              <img
                src="/assets/images/profile.png"
                alt={siteConfig.name}
                className="w-full h-full object-cover object-center transition-all duration-500"
                onError={(e) => {
                  e.currentTarget.src = "https://github.com/shadcn.png";
                }}
              />
              {/* Gradient fade to blend image into the card body */}
              {/* <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" /> */}
            </div>

            {/* Bottom Info Section */}
            <div className="relative p-5 sm:p-6">
              <h3 className="text-xl font-bold text-foreground mb-1">
                {siteConfig.name}
              </h3>
              <p className="text-sm text-primary font-medium mb-4">
                {siteConfig.title}
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary/70" />
                  <span>Pune, Maharashtra, India</span>
                </div>

                {/* Tech Stack Mini-Display */}
                <div className="pt-4 mt-4 border-t border-border flex flex-col gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Core Competencies
                  </span>
                  <div className="grid grid-cols-2 gap-4 text-muted-foreground sm:flex sm:flex-wrap sm:items-center sm:gap-5">
                    <div
                      className="flex cursor-default flex-col items-center gap-1 text-center transition-colors hover:text-primary sm:min-w-[4.5rem]"
                      title="Backend Architecture"
                    >
                      <Server className="h-5 w-5" />
                      <span className="text-[10px] font-medium">
                        Java / Spring Boot
                      </span>
                    </div>
                    <div
                      className="flex cursor-default flex-col items-center gap-1 text-center transition-colors hover:text-primary sm:min-w-[4.5rem]"
                      title="Frontend Engineering"
                    >
                      <Code2 className="h-5 w-5" />
                      <span className="text-[10px] font-medium">
                        React / Next.js
                      </span>
                    </div>
                    <div
                      className="flex cursor-default flex-col items-center gap-1 text-center transition-colors hover:text-primary sm:min-w-[4.5rem]"
                      title="Database Management"
                    >
                      <Database className="h-5 w-5" />
                      <span className="text-[10px] font-medium">
                        PostgreSQL / JPA
                      </span>
                    </div>
                    <div
                      className="flex cursor-default flex-col items-center gap-1 text-center transition-colors hover:text-primary sm:min-w-[4.5rem]"
                      title="Deployment Workflows"
                    >
                      <Cloud className="h-5 w-5" />
                      <span className="text-[10px] font-medium">
                        Docker / AWS
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -inset-0.5 bg-gradient-to-br from-primary/20 to-transparent rounded-xl blur-xl -z-10 opacity-50" />
        </motion.div>
      </div>
    </section>
  );
}
