import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { TenderLinkCover } from "@/components/projects/professional/TenderLinkOverview";
import { FinancePreview } from "@/components/projects/personal/FinanceScreenshots";
import { categories, financeTracker, tenderLink } from "@/data/project-registry";
import tender from "@/data/tenderlink/tenderlink.json?summary";
import finance from "@/data/financetracker/financetracker.json?summary";

export default function FeaturedWork() {
  return (
    <section className="home-section featured" aria-labelledby="featured">
      <div className="section-line">
        <h2 className="home-heading" id="featured">Featured projects</h2>
        <Link className="text-action" to="/projects">All projects <ArrowRight aria-hidden /></Link>
      </div>
      <div className="project-pair">
        <article>
          <div className="portal-view"><TenderLinkCover /></div>
          <p className="home-eyebrow">Professional · {tender.status}</p>
          <h3><Link to={tenderLink.path}>{tender.name} <ArrowUpRight aria-hidden /></Link></h3>
          <p className="home-copy">{tender.shortDescription}</p>
          <Link className="text-action" to={tenderLink.path}>Read the case study <ArrowRight aria-hidden /></Link>
        </article>
        <article>
          <div className="portal-view"><FinancePreview /></div>
          <p className="home-eyebrow">Personal · {finance.status.split(".")[0]}</p>
          <h3><Link to={financeTracker.path}>{finance.name} <ArrowUpRight aria-hidden /></Link></h3>
          <p className="home-copy">{finance.summary}</p>
          <Link className="text-action" to={financeTracker.path}>Explore the project <ArrowRight aria-hidden /></Link>
        </article>
      </div>
      <Link to={categories.static.path} className="prototype-link">
        <span>Static Projects</span>
        <span>AI-augmented website prototypes</span>
        <ArrowUpRight aria-hidden />
      </Link>
    </section>
  );
}
