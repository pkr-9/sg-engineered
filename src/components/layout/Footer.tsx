import { Link } from "react-router-dom";
import { Github, Linkedin, Mail, ArrowUpRight, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/portfolio-data";
import { Logo } from "@/components/layout/Logo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full border-t border-border/60 bg-transparent overflow-hidden pt-16 pb-8">
      {/* Background Decor - Professional Blueprint Grid */}
      {/* <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent pointer-events-none" /> */}

      <div className="container relative z-10 px-4 md:px-6">
        {/* TOP SECTION: CALL TO ACTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-center">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              Ready to architect <br />
              <span className="text-primary">your next system?</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-md">
              Open for full-stack engineering roles, enterprise system
              development, and technical problem-solving.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 lg:justify-end">
            <Button
              size="lg"
              className="h-14 px-8 text-base shadow-sm hover:scale-105 transition-transform"
              asChild
            >
              <Link to="/#contact">
                Start a Conversation <ArrowUpRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-14 px-8 text-base bg-background/50 backdrop-blur-sm hover:bg-secondary"
              asChild
            >
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github className="mr-2 h-5 w-5" /> GitHub Profile
              </a>
            </Button>
          </div>
        </div>

        <div className="h-px w-full bg-border/50 mb-12" />

        {/* MIDDLE SECTION: LINKS & INFO */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Brand */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/images/logo.png"
                alt="SG Engineered Logo"
                className="h-20 w-auto object-cover"
                draggable={false}
              />
              <Logo />
            </div>
            <p className="text-muted-foreground max-w-xs text-sm leading-relaxed mt-4">
              Engineering robust, scalable solutions. From optimizing SQL
              databases to deploying modern React interfaces.
            </p>
          </div>

          {/* Column 2: Navigation (Streamlined) */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground tracking-wide">
              Explore
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link
                  to="/"
                  className="hover:text-primary transition-colors flex items-center gap-2"
                >
                  <Terminal className="w-3 h-3" /> Home Overview
                </Link>
              </li>
              <li>
                <Link
                  to="/projects"
                  className="hover:text-primary transition-colors flex items-center gap-2"
                >
                  <Terminal className="w-3 h-3" /> Project Portfolio
                </Link>
              </li>
              <li>
                <Link
                  to="/#contact"
                  className="hover:text-primary transition-colors flex items-center gap-2"
                >
                  <Terminal className="w-3 h-3" /> Contact Me
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Socials */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground tracking-wide">
              Connect
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-primary transition-colors flex items-center gap-2"
                >
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-primary transition-colors flex items-center gap-2"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-primary transition-colors flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" /> Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM SECTION: COPYRIGHT */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border/50 text-xs text-muted-foreground">
          <p>
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1 mt-2 md:mt-0">
            Engineered with Precision & Clean Code.
          </p>
        </div>
      </div>
    </footer>
  );
}
