import { ArrowLeft, ArrowRight, ArrowUpRight, Crosshair } from "lucide-react";
import { Link } from "react-router-dom";
import { content } from "@/data/tenderlink/content";
import { getNode, type MapNode } from "./model";

type InspectorProps = {
  selected: MapNode;
  previous?: MapNode;
  onSelect: (node: MapNode) => void;
  onReturn: () => void;
  onRead: () => void;
};

function Notes({ node }: { node: MapNode }) {
  if (node.kind === "feature") {
    const { description, implementation, impact } = node.feature;
    return (
      <>
        <p>{description}</p>
        <h4>Implementation</h4>
        <p>{implementation}</p>
        <h4>Business impact</h4>
        <p>{impact}</p>
      </>
    );
  }

  if (node.kind === "study") {
    const study = node.study;
    return (
      <>
        <p>{study.problem}</p>
        <h4>Risk</h4><p>{study.risk}</p>
        <h4>Approach</h4>
        <ol>{study.stepsTaken.map(step => <li key={step}>{step}</li>)}</ol>
        <h4>Tradeoff</h4><p>{study.tradeoff}</p>
        <h4>Outcome</h4><p>{study.outcome}</p>
        <h4>Skills</h4><p>{study.skillsDemonstrated.join(" · ")}</p>
      </>
    );
  }

  return (
    <>
      <p>{content.architecture.summary}</p>
      {content.architecture.keyDecisions.map(({ decision, reason }) => (
        <div key={decision}><h4>{decision}</h4><p>{reason}</p></div>
      ))}
    </>
  );
}

export function Inspector({ selected, previous, onSelect, onReturn, onRead }: InspectorProps) {
  const related = previous ?? getNode(selected.related);
  const Icon = selected.icon;

  return (
    <>
      <div className="tl-notes custom-scroll" key={selected.id} tabIndex={0} role="region" aria-label={selected.label}>
        <div className="tl-subject">
          <Icon aria-hidden />
          {selected.kind === "feature" ? "Product workflow" : selected.kind === "study" ? "Engineering decision" : "System design"}
        </div>
        <h3>{selected.kind === "feature" ? selected.feature.title
          : selected.kind === "study" ? selected.study.title : content.architecture.style}</h3>
        <Notes node={selected} />
      </div>
      <div className="tl-next">
        <button type="button" onClick={() => onSelect(related)}>
          {previous && <ArrowLeft aria-hidden />}
          <span>
            <small>{previous ? "Back to" : related.layer === "workflow" ? "Related workflow" : "Related engineering"}</small>
            {related.label}
          </span>
          {!previous && <ArrowRight aria-hidden />}
        </button>
        <div>
          <Link to={`#${selected.id}`} onClick={onRead}>Read in case study <ArrowUpRight aria-hidden /></Link>
          <button type="button" className="tl-focus-node" onClick={onReturn} aria-label="Focus selected node" title="Focus selected node">
            <Crosshair aria-hidden />
          </button>
        </div>
      </div>
    </>
  );
}
