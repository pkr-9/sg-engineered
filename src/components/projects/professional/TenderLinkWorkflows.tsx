import { content } from "@/data/tenderlink/content";
import { tenderLink } from "@/data/project-registry";

export function BusinessOverview() {
  const { overview, scopeHighlights, platforms, languages } = content;
  return (
    <section id="overview" className="project-section">
      <h2>Business context</h2>
      <dl className="tl-scope">
        {scopeHighlights.map(({ label, value }) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      <div className="tl-analysis">
        <div><h3>Problem</h3><p>{overview.problem}</p></div>
        <div><h3>Solution</h3><p>{overview.solution}</p></div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="mb-3">Who it serves</h3>
          <ul className="project-list">{overview.audience.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
        <div>
          <h3 className="mb-3">Engineering priorities</h3>
          <ul className="project-list">{overview.engineeringFocus.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      </div>
      <div className="project-panel space-y-5">
        <h3>Documented product scope</h3>
        <p>{platforms.map(item => item.name).join(" · ")}</p>
        <p>{languages.map(item => item.name).join(" · ")}</p>
      </div>
      <h3>My contribution</h3>
      <p>{tenderLink.contribution}</p>
      <ul className="project-list">{tenderLink.highlights.map(item => <li key={item}>{item}</li>)}</ul>
    </section>
  );
}

export function ProductWorkflows() {
  return (
    <section id="features" className="project-section">
      <h2>Product workflows</h2>
      <div className="project-panel">
        {content.majorFeatures.map((feature,index) => (
          <details key={feature.id} id={feature.id}>
            <summary><span aria-hidden>W{String(index+1).padStart(2,"0")}</span>{feature.title}</summary>
            <div className="tl-analysis">
              <p>{feature.description}</p>
              <div><h3>Implementation</h3><p>{feature.implementation}</p></div>
              <div className="tl-result"><h3>Impact</h3><p>{feature.impact}</p></div>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
