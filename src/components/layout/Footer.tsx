import { ArrowUp, ArrowUpRight, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { siteConfig } from "@/data/portfolio-data";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";
import { PageLinks, ResumeLink } from "./ShellLinks";

const profiles = [
  { label: "LinkedIn", url: siteConfig.socials.linkedin, icon: Linkedin },
  { label: "GitHub", url: siteConfig.socials.github, icon: Github },
  { label: "Instagram", url: siteConfig.socials.instagram, icon: Instagram },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell-width">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 py-12 md:gap-10 md:py-16 lg:grid-cols-[2fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <Logo />
            <h2 className="mb-6 mt-5 max-w-md text-title font-semibold">
              Open to Java full-stack <span className="text-primary">engineering roles.</span>
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="px-5">
                <Link to="/contact">Contact me <ArrowUpRight aria-hidden /></Link>
              </Button>
              <ResumeLink />
            </div>
          </div>
          <nav className="footer-links" aria-label="Footer">
            <h2>Explore</h2>
            <PageLinks />
            <a href="https://port-clay.vercel.app/" target="_blank" rel="noreferrer">
              Casual version <ArrowUpRight aria-hidden />
            </a>
          </nav>
          <div className="footer-links">
            <h2>Connect</h2>
            {profiles.map(({ url, label, icon: Icon }) => (
              <a key={url} href={url} target="_blank" rel="noreferrer">
                <Icon aria-hidden /> {label}
              </a>
            ))}
            <a href={`mailto:${siteConfig.email}`}><Mail aria-hidden /> Email</a>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t py-5 text-sm text-muted-foreground">
          <p>© {__BUILD_YEAR__} {siteConfig.name}</p>
          <a className="inline-flex min-h-11 items-center gap-2 hover:text-primary" href="#top">
            Back to top <ArrowUp className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
