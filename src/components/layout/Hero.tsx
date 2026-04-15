import { Link } from "react-router-dom";
import {
  ArrowRight,
  MapPin,
  Database,
  Server,
  Code2,
  Terminal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/portfolio-data";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-transparent pt-24 pb-16">
      {/* Ambient Spotlight - Highlights the top left text and fades out */}
      {/* <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_80%_80%_at_20%_20%,hsl(var(--primary)/0.08),transparent)]" /> */}
      {/* Optional secondary glow behind the profile card */}
      <div className="absolute right-0 top-1/4 w-1/2 h-1/2 z-0 bg-[radial-gradient(circle,hsl(var(--primary)/0.05),transparent_70%)]" />
      {/* Dotted Matrix - Softer, modern alternative to a solid grid */}
      {/* <div className="absolute inset-0 z-0 bg-[radial-gradient(hsl(var(--foreground)/0.15)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" /> */}
      {/* Concentric Rings - Echoes the rotational nature of the gears */}
      {/* <div className="absolute inset-0 z-0 bg-[repeating-radial-gradient(circle_at_100%_50%,transparent_0,transparent_40px,hsl(var(--foreground)/0.03)_40px,hsl(var(--foreground)/0.12)_41px)]" /> */}

      <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Professional Typography & CTA */}
        <div className="flex flex-col space-y-8 text-center lg:text-left lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <div className="inline-flex items-center rounded-md border border-border bg-secondary/50 px-3 py-1 text-sm font-medium text-foreground backdrop-blur-sm">
              <Terminal className="mr-2 h-4 w-4 text-primary" />
              Software Engineer
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-foreground">
              Engineering Scalable <br className="hidden lg:block" />
              <span className="text-primary">Web Architectures.</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="max-w-[600px] mx-auto lg:mx-0 text-muted-foreground text-lg sm:text-xl leading-relaxed"
          >
            Hi, I'm {siteConfig.name}. I specialize in Full Stack Development
            with Java, Spring Boot, and React. From optimizing SQL databases to
            deploying robust enterprise solutions, I build software that drives
            business value.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
          >
            <Button
              size="lg"
              className="h-12 px-8 text-base shadow-sm w-full sm:w-auto"
              asChild
            >
              <Link to="/projects">
                View My Work <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-12 px-8 text-base bg-background/50 backdrop-blur-sm w-full sm:w-auto"
              asChild
            >
              {/* This links to the new contact section on the homepage */}
              <Link to="/#contact">Contact Me</Link>
            </Button>
          </motion.div>
        </div>

        {/* Right Column: Professional Profile Widget */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="lg:col-span-5 w-full max-w-md mx-auto relative"
        >
          {/* Main Card */}
          <div className="rounded-xl border border-border bg-card shadow-lg overflow-hidden relative z-10">
            {/* Top Image Section */}
            <div className="h-48 md:h-64 w-full bg-muted relative overflow-hidden">
              <img
                src="/assets/images/profile.jpg"
                alt={siteConfig.name}
                className="w-full h-full object-cover object-center transition-all duration-500"
                onError={(e) => {
                  e.currentTarget.src = "https://github.com/shadcn.png";
                }}
              />
              {/* Gradient fade to blend image into the card body */}
              <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
            </div>

            {/* Bottom Info Section */}
            <div className="p-6 relative">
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
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <div
                      className="flex flex-col items-center gap-1 hover:text-primary transition-colors cursor-default"
                      title="Backend Architecture"
                    >
                      <Server className="h-5 w-5" />
                      <span className="text-[10px] font-medium">
                        Spring Boot
                      </span>
                    </div>
                    <div
                      className="flex flex-col items-center gap-1 hover:text-primary transition-colors cursor-default"
                      title="Frontend Engineering"
                    >
                      <Code2 className="h-5 w-5" />
                      <span className="text-[10px] font-medium">React.js</span>
                    </div>
                    <div
                      className="flex flex-col items-center gap-1 hover:text-primary transition-colors cursor-default"
                      title="Database Management"
                    >
                      <Database className="h-5 w-5" />
                      <span className="text-[10px] font-medium">
                        PostgreSQL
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
