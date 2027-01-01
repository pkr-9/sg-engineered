import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowLeft, BookOpen, LayoutGrid, Maximize2, Minimize2, Printer, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useInteractive } from "@/hooks/use-interactive";
import { usePlanes } from "@/spatial/motion";
import { TopicIcon } from "../TopicIcon";
import { Capabilities, Engineering, Scenarios, Technology } from "../FinanceWorkflows";
import { FinanceTesting } from "../FinanceTesting";
import { Overview } from "./Overview";
import { Screenshots } from "./Screenshots";
import { TopicLink } from "./TopicLink";
import { apps, resolveApp, type AppId } from "./model";
import "./workspace.css";
import "./reader.css";
import { useReadingChapter } from "@/hooks/use-reading-chapter";

const panels = {
  overview: Overview, scenarios: Scenarios, features: Capabilities,
  engineering: Engineering, technology: Technology, testing: FinanceTesting, screenshots: Screenshots,
};

export function Workspace() {
  const interactive = useInteractive();
  const { hash, search, key } = useLocation();
  const navigate = useNavigate();
  const id = hash.slice(1);
  const reading = !interactive || new URLSearchParams(search).get("view") === "article";
  // Static HTML always starts with Overview. Resolve the browser fragment
  // after hydration so bookmarks don't change the first render's dock label.
  const current = resolveApp(interactive ? id : "");
  const launcher = !reading && !current;
  const chapter=useReadingChapter('.ft-window .project-section',reading && interactive);
  const activeLabel = apps.find(app => app.id === current)?.label;
  const [expanded, setExpanded] = useState(false);
  const [printing, setPrinting] = useState(false);
  const frame = usePlanes();
  const pane = useRef<HTMLDivElement>(null);
  const lastApp = useRef<AppId>("overview");
  useEffect(()=>{window.dispatchEvent(new Event("sg-selection"));},[current,reading,expanded]);

  useEffect(() => {
    // A browser print command can arrive while only one screenshot or app is mounted.
    const start = () => flushSync(() => setPrinting(true));
    const finish = () => setPrinting(false);
    window.addEventListener("beforeprint", start);
    window.addEventListener("afterprint", finish);
    return () => {
      window.removeEventListener("beforeprint", start);
      window.removeEventListener("afterprint", finish);
    };
  }, []);

  useEffect(() => {
    if (!interactive) return;
    if (current) lastApp.current = current;
    if (reading || launcher) setExpanded(false);
    const root = frame.current;
    const target = document.getElementById(id);
    if (!root || !target || !root.contains(target)) return;

    if (launcher) {
      root.querySelector<HTMLAnchorElement>(`nav a[href="#${lastApp.current}"]`)?.focus({ preventScroll: true });
      root.scrollIntoView({ behavior: "instant" });
      return;
    }
    const topLevel = id === current || id === "case-study";
    const focus = topLevel ? target.querySelector("h2") : target;
    if (focus instanceof HTMLElement) {
      focus.tabIndex = -1;
      focus.focus({ preventScroll: true });
    }
    // The export initially shows the whole article. Reposition deep links after the
    // active window takes its final size, including on refresh and history traversal.
    if (reading) {
      (id === "case-study" ? root : target).scrollIntoView({ behavior: "instant" });
    } else if (pane.current) {
      root.scrollIntoView({ behavior: "instant" });
      pane.current.scrollTop = 0;
      if (!topLevel) {
        // Opening animations can add a few pixels to the scroll height.
        // Only the desktop layout has a separately scrolling pane.
        if (getComputedStyle(pane.current).overflowY === "auto") {
          if (!id.startsWith("shot-")) {
            pane.current.scrollTop = target.getBoundingClientRect().top - pane.current.getBoundingClientRect().top - 22;
          }
        } else {
          target.scrollIntoView({ behavior: "instant" });
        }
      }
    }
  }, [current, id, interactive, key, launcher, reading, frame]);

  function resize() {
    setExpanded(!expanded);
    frame.current?.scrollIntoView({ behavior: "instant" });
  }

  const article = (
    <div className="ft-window project-page custom-scroll" ref={pane}
      role="region" aria-label="Finance Tracker case study" tabIndex={reading ? undefined : 0}
      hidden={launcher && !reading}>
      {apps.map(app => {
        if (!interactive && app.id === "overview") return null;
        const Panel = panels[app.id];
        return (
          <div key={app.id} hidden={!reading && current !== app.id}
            data-launch={!reading && id === app.id ? "true" : undefined}>
            {(reading || printing || current === app.id) && (
              <Panel reading={reading || printing} selected={interactive ? id : ""} />
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <>
      <div ref={frame} id="workspace" className="ft-workspace"
        data-mode={launcher ? "launcher" : interactive && reading ? "article" : "app"}
        data-expanded={!reading && !launcher && expanded}
        onKeyDown={event => {
          if (reading || launcher || event.key !== "Escape" || event.defaultPrevented) return;
          if (expanded) resize();
          else navigate("#workspace");
        }}>
        <div className="ft-system">
          <div className="ft-brand">
            <LayoutGrid aria-hidden />
            SG/OS <span>{launcher ? "Applications" : interactive && reading ? "Case study" : activeLabel}</span>
          </div>
          {reading ? (
            <div className="ft-tools interactive-only">
              <Link to="#overview"><ArrowLeft aria-hidden />Workspace</Link>
              <button type="button" onClick={() => window.print()} aria-label="Print case study" title="Print case study">
                <Printer aria-hidden />
              </button>
            </div>
          ) : !launcher && (
            <div className="ft-tools">
              <Link to="#workspace" className="ft-app-menu"><ArrowLeft aria-hidden />All apps</Link>
              <button type="button" className="ft-resize" onClick={resize} aria-pressed={expanded}
                aria-label={expanded ? "Restore window" : "Expand window"} title={expanded ? "Restore window" : "Expand window"}>
                {expanded ? <Minimize2 aria-hidden /> : <Maximize2 aria-hidden />}
              </button>
              <Link to="#workspace" className="ft-close" aria-label="Close application" title="Close application">
                <X aria-hidden />
              </Link>
            </div>
          )}
        </div>
        <div id="case-study" className="ft-desktop" data-application={current || undefined}>
          {!reading && !launcher && !expanded && (
            <div className="ft-glass" aria-hidden="true"><span /><span /></div>
          )}
          {launcher && <h2>Open an application</h2>}
          <nav aria-label="Finance Tracker applications" className="ft-apps">
            {apps.map((app,i) => (
              <TopicLink id={app.id} key={app.id} current={!launcher && (reading && chapter ? chapter : current) === app.id}>
                {reading && <span className="reader-number" aria-hidden>0{i+1}</span>}
                <TopicIcon topic={app.id} />
                {app.label}
              </TopicLink>
            ))}
            {launcher && (
              <Link to="?view=article#case-study">
                <span className="sgos-icon sgos-icon-reader"><BookOpen aria-hidden /></span>
                Case study
              </Link>
            )}
          </nav>
          {interactive ? article : (
            <div className="ft-window project-page">
              <Overview />
            </div>
          )}
        </div>
      </div>
      {/* The static overview uses the same dock as the app, with the remaining topics below. */}
      {!interactive && <div data-mode="article">{article}</div>}
    </>
  );
}
