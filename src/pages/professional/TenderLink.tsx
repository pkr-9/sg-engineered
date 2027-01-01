import { useEffect, useRef, useState, type ComponentType } from "react";
import { Link, useLocation, useNavigationType } from "react-router-dom";
import { ArrowDown, Building2, CircleCheck, Printer, Workflow } from "lucide-react";
import { useInteractive } from "@/hooks/use-interactive";
import { tenderLink } from "@/data/project-registry";
import { content } from "@/data/tenderlink/content";
import { usePageSeo } from "@/lib/seo";
import { pages } from "@/data/pages";
import ProjectBreadcrumb from "@/components/projects/ProjectBreadcrumb";
import { TenderLinkActions, TenderLinkCover } from "@/components/projects/professional/TenderLinkOverview";
import { BusinessOverview, ProductWorkflows } from "@/components/projects/professional/TenderLinkWorkflows";
import { Architecture, Delivery, EngineeringStudies } from "@/components/projects/professional/TenderLinkEngineering";
import "@/styles/tenderlink.css";
import "@/styles/tenderlink-reader.css";
import { useReadingChapter } from "@/hooks/use-reading-chapter";

const sections = [
  ["overview", "Business context"], ["features", "Product workflows"],
  ["architecture", "Architecture"], ["technology", "Technology"],
  ["engineering", "Engineering decisions"], ["delivery", "Delivery"], ["outcomes", "Outcomes"],
];

function CanvasSlot() {
  const [Canvas, setCanvas] = useState<ComponentType>();

  useEffect(() => {
    if (typeof ResizeObserver === "undefined") return;
    let active = true;
    // The 3D modules are pickable above the fold even when their list is
    // below the viewport. Mount their HTML counterparts on route hydration.
    void import("@/components/projects/professional/canvas/EngineeringCanvas")
      .then(module => { if (active) setCanvas(() => module.EngineeringCanvas); })
      .catch(() => { /* The static workflow links remain usable offline. */ });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div id="canvas">
      {Canvas ? <Canvas /> : (
        <nav className="tl-preview" aria-label="TenderLink workflow shortcuts">
          <h2><Workflow aria-hidden /> Product workflows</h2>
          {content.majorFeatures.map(({ id, title }) => (
            <Link key={id} to={`#${id}`}>{title}<ArrowDown aria-hidden /></Link>
          ))}
        </nav>
      )}
    </div>
  );
}

function useCaseStudyLinks(interactive: boolean) {
  const { hash, key } = useLocation();
  const navigation = useNavigationType();
  const hydrating = useRef(!interactive);
  useEffect(() => {
    if (!interactive) return;
    const initialLoad = hydrating.current;
    hydrating.current = false;
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    if (!target?.closest(".tl-page")) return;
    if (target instanceof HTMLDetailsElement) {
      target.open = true;
      target.querySelector("summary")?.focus({ preventScroll: true });
    } else if (hash !== "#canvas") {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
    // Refresh can retain the previous router key. Realign the fragment when
    // the canvas mounts, preserving saved positions on later back/forward trips.
    if (initialLoad || navigation !== "POP") {
      target.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [hash, key, navigation, interactive]);
}

export function Component() {
  usePageSeo(pages.tenderLink);
  const interactive = useInteractive();
  useCaseStudyLinks(interactive);
  const current=useReadingChapter(".tl-article .project-section");
  return (
    <article className="tl-page shell-width">
      <ProjectBreadcrumb category={tenderLink.category} project={content.name} />
      <header className="tl-intro">
        <div>
          <div className="tl-credit">
            <span><Building2 aria-hidden />{tenderLink.company}</span>
            <span><CircleCheck aria-hidden />{content.status}</span>
          </div>
          <h1>{content.name}</h1>
          <p>{content.tagline}</p>
        </div>
        <div>
          <p>{content.shortDescription}</p>
          <div className="tl-actions">
            <Link className="interactive-only" to="#canvas"><Workflow aria-hidden />Explore atlas</Link>
            <TenderLinkActions detail />
            <Link to="#case-study">Read case study <ArrowDown aria-hidden /></Link>
          </div>
        </div>
      </header>
      <CanvasSlot />
      <div id="case-study" className="project-page tl-article">
        <nav aria-label="TenderLink sections">
          {sections.map(([id, label],i) => (
            <Link key={id} to={`#${id}`} aria-current={id===current?"location":undefined}>
              <span aria-hidden>0{i+1}</span>{label}
            </Link>
          ))}
          <div className="interactive-only">
            <Link to="#canvas"><Workflow aria-hidden />Back to canvas</Link>
            <button type="button" onClick={() => window.print()}><Printer aria-hidden />Print case study</button>
          </div>
        </nav>
        <div>
          <div className="tl-article-intro">
            <div>
              <p className="project-label">{content.category}</p>
              <h2>{content.name} case study</h2>
              <p>{content.description}</p>
            </div>
            <TenderLinkCover />
          </div>
          <BusinessOverview />
          <ProductWorkflows />
          <Architecture />
          <EngineeringStudies />
          <Delivery />
          <div className="project-actions flex flex-wrap items-center gap-5">
            <TenderLinkActions detail />
            <Link to={tenderLink.category.path} className="project-link">Back to professional projects</Link>
          </div>
        </div>
      </div>
    </article>
  );
}
