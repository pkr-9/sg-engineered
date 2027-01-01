import { usePlanes } from "@/spatial/motion";
import { PortfolioImage } from "@/components/PortfolioImage";
import {
  ArrowRight, ArrowUpRight, Blocks, Braces, Building2, CircleCheck, GitBranch, Maximize2, SquareTerminal,
} from "lucide-react";
import { Link } from "react-router-dom";
import { tenderLink } from "@/data/project-registry";
import data from "@/data/tenderlink/tenderlink.json?summary";
import workflow from "@/data/tenderlink/tenderlink.json?workflow";
import cover from "@/data/tenderlink/tenderlink-cover.svg";
import { TenderLinkActions, TenderLinkCover } from "./TenderLinkOverview";

const stageLabels = {
  "tender-discovery": "Discover",
  "human-assessments": "Assess",
  "assistance-cases": "Act",
};

const topics = [
  { id: "architecture", label: "Architecture decisions", Icon: Blocks },
  { id: "technology", label: "Technology stack", Icon: Braces },
  { id: "engineering", label: "Engineering case studies", Icon: GitBranch },
];

function TenderLinkOverview() {
  const plane = usePlanes();
  return (
    <div className="professional-overview">
      <div className="professional-brief">
        <div className="professional-credit">
          <p><Building2 aria-hidden />{tenderLink.company}</p>
          <p><CircleCheck aria-hidden />{data.status}</p>
        </div>
        <h2 id="tenderlink-title">{data.name}</h2>
        <p className="professional-category">{data.category}</p>
        <p className="professional-copy">{data.shortDescription}</p>
        <section className="professional-contribution">
          <h3><SquareTerminal aria-hidden />My contribution</h3>
          <p className="professional-copy">{tenderLink.contribution}</p>
        </section>
        <TenderLinkActions />
      </div>
      <div ref={plane} className="professional-drawing">
        <a href={cover} target="_blank" rel="noopener noreferrer">
          <Maximize2 aria-hidden /> Open illustration <span className="sr-only">in a new tab</span>
        </a>
        <TenderLinkCover />
      </div>
    </div>
  );
}

export function TenderLinkBlueprint() {
  return (
    <article className="professional-entry" aria-labelledby="tenderlink-title">
      <TenderLinkOverview />

      <section className="professional-workflow" aria-labelledby="tenderlink-workflow">
        <header>
          <h3 id="tenderlink-workflow">Tender workflow</h3>
          <Link to={`${tenderLink.path}#features`}>All product workflows <ArrowRight aria-hidden /></Link>
        </header>
        <p className="professional-copy">{workflow.problem}</p>

        <ol className="workflow-steps">
          {workflow.stages.map(({ id, description }) => (
            <li key={id}>
              <Link to={`${tenderLink.path}#${id}`}>
                <span className="workflow-sketch" aria-hidden>
                  <PortfolioImage src={`/assets/professional/${id}.svg`} width="116" height="88" alt="" />
                </span>
                <span className="workflow-label">{stageLabels[id]} <ArrowUpRight aria-hidden /></span>
                <span className="professional-copy">{description}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <nav className="professional-topics" aria-label="Explore TenderLink engineering">
        {topics.map(({ id, label, Icon }) => (
          <Link key={id} to={`${tenderLink.path}#${id}`}>
            <Icon aria-hidden /> {label} <ArrowUpRight aria-hidden />
          </Link>
        ))}
      </nav>
    </article>
  );
}
