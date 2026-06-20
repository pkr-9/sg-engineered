import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Terminal,
  Instagram,
} from "lucide-react";
import { Link } from "react-router-dom";

import { Logo } from "@/components/layout/Logo";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/portfolio-data";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full overflow-hidden border-t border-border/60 bg-transparent pb-8 pt-12 sm:pt-16">
      <div className="container relative z-10 px-4 md:px-6">
        <div className="mb-12 grid grid-cols-1 items-center gap-10 lg:mb-16 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              Open to full-stack <br />
              <span className="text-primary">engineering roles</span>
            </h2>
            <p className="max-w-md text-base text-muted-foreground sm:text-lg">
              Available for software engineering roles focused on React,
              Next.js, Node.js, PostgreSQL, CMS platforms, backend workflows,
              and production deployments.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
            <Button
              size="lg"
              className="h-14 w-full px-8 text-base shadow-sm transition-transform hover:scale-[1.02] sm:w-auto"
              asChild
            >
              <Link to="/contact">
                Contact Me <ArrowUpRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-14 w-full bg-background/50 px-8 text-base backdrop-blur-sm hover:bg-secondary sm:w-auto"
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

        <div className="mb-12 h-px w-full bg-border/50" />

        <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-12">
          <div className="space-y-4 md:col-span-2">
            <div className="flex flex-wrap items-center gap-3">
              <img
                src="/assets/images/logo.png"
                alt="SG Engineered Logo"
                className="h-16 w-auto object-cover sm:h-20"
                draggable={false}
              />
              <Logo />
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Full-stack software engineer building production-ready web
              applications, CMS workflows, APIs, database-backed systems, and
              deployment-ready interfaces.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold tracking-wide text-foreground">
              Explore
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link
                  to="/"
                  className="flex items-center gap-2 transition-colors hover:text-primary"
                >
                  <Terminal className="h-3 w-3" /> Home Overview
                </Link>
              </li>
              <li>
                <Link
                  to="/projects"
                  className="flex items-center gap-2 transition-colors hover:text-primary"
                >
                  <Terminal className="h-3 w-3" /> Project Portfolio
                </Link>
              </li>
              <li>
                <Link
                  to="/#contact"
                  className="flex items-center gap-2 transition-colors hover:text-primary"
                >
                  <Terminal className="h-3 w-3" /> Contact Me
                </Link>
              </li>
              <li>
                <a
                  href="https://port-clay.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-primary"
                >
                  <ArrowUpRight className="h-3 w-3" /> Casual Version
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold tracking-wide text-foreground">
              Connect
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-primary"
                >
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-primary"
                >
                  <Github className="h-4 w-4" /> GitHub
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 transition-colors hover:text-primary"
                >
                  <Mail className="h-4 w-4" /> Email
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-primary"
                >
                  <Instagram className="h-4 w-4" /> Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-2 border-t border-border/50 pt-8 text-xs text-muted-foreground md:flex-row md:items-center">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://casual.sgengineered.in"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-primary/80 px-3 py-1 text-xs font-medium text-white transition-colors hover:border-primary/60 hover:text-foreground hover:bg-orange-500/80"
            >
              Try Casual Theme <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <p className="flex items-center gap-1">
              Engineered with Precision & Clean Code.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
