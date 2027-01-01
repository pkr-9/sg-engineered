import { PortfolioImage } from "@/components/PortfolioImage";
import { ArrowDown, ArrowRight, ArrowUpRight, Download, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { siteConfig } from "@/data/portfolio-data";
import { financeTracker, tenderLink } from "@/data/project-registry";

export default function Hero() {
  return (
    <div className="home-intro">
      <div className="engineer">
        <div className="engineer-photo">
          <PortfolioImage src="/assets/images/profile.png" alt={siteConfig.name} fallback={<span className="grid h-full place-items-center font-heading font-bold text-primary">PK</span>} width="68" height="68" />
        </div>
        <div>
          <p className="font-heading text-xl font-bold tracking-tight">{siteConfig.name}</p>
          <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="size-3.5" aria-hidden /> Pune, India
          </p>
        </div>
      </div>

      <h1>Java Full-Stack <span>Software Engineer.</span></h1>
      <p className="intro-copy">
        I build React interfaces and Spring Boot APIs, model data in PostgreSQL,
        and deploy applications to AWS and Linux servers.
      </p>

      <div className="hero-actions">
        <Link className="home-primary" to="/projects">
          View projects <ArrowRight aria-hidden />
        </Link>
        <a href={siteConfig.resume} download>
          <Download aria-hidden /> Résumé
        </a>
        <a href="#contact">Contact <ArrowUpRight aria-hidden /></a>
      </div>

      <nav aria-label="Featured case studies" className="quick-projects">
        <Link to={tenderLink.path}>TenderLink <ArrowUpRight aria-hidden /></Link>
        <Link to={financeTracker.path}>Finance Tracker <ArrowUpRight aria-hidden /></Link>
      </nav>

      <a className="explore-system" href="#architecture">
        <ArrowDown aria-hidden /> Explore the layers
      </a>
    </div>
  );
}
