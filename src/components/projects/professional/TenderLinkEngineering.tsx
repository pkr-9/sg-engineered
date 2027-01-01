import { content } from "@/data/tenderlink/content";

export function Architecture() {
  const { architecture, techStack } = content;
  return (
    <>
      <section className="project-section" id="architecture">
        <h2>Architecture</h2>
        <div className="space-y-2">
          <h3>{architecture.style}</h3>
          <p>{architecture.summary}</p>
        </div>
        <h3>Domain modules</h3>
        <ul className="flex flex-wrap gap-2">
          {architecture.domainModules.map(name => (
            <li key={name} className="rounded-md border bg-card px-3 py-1 font-mono text-sm">{name}</li>
          ))}
        </ul>
        <dl className="tl-decisions">
          {architecture.keyDecisions.map(({ decision, reason }) => (
            <div key={decision} className="space-y-1 border-l-2 border-primary/60 pl-4">
              <dt className="font-semibold">{decision}</dt>
              <dd>{reason}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="project-section" id="technology">
        <h2>Technology</h2>
        {techStack.map(group => (
          <div key={group.category} className="tl-stack">
            <h3>{group.category}</h3>
            <p className="project-label">{group.technologies.join(" · ")}</p>
            <p>{group.purpose}</p>
          </div>
        ))}
      </section>
    </>
  );
}

export function EngineeringStudies() {
  return (
    <section className="project-section" id="engineering">
      <h2>Engineering case studies</h2>
      <div className="project-panel">
        {content.engineeringCaseStudies.map((study,i) => (
          <details key={study.id} id={study.id}>
            <summary><span aria-hidden>D0{i+1}</span>{study.title}</summary>
            <div className="tl-analysis">
              <p>{study.problem}</p>
              <div className="tl-risk"><h3>Risk</h3><p>{study.risk}</p></div>
              <h3>Approach</h3>
              <ol className="tl-steps">
                {study.stepsTaken.map(step => <li key={step}>{step}</li>)}
              </ol>
              <dl>
                <div><dt className="font-semibold">Tradeoff</dt><dd>{study.tradeoff}</dd></div>
                <div className="tl-result"><dt className="font-semibold">Outcome</dt><dd>{study.outcome}</dd></div>
                <div><dt className="font-semibold">Skills</dt><dd>{study.skillsDemonstrated.join(" · ")}</dd></div>
              </dl>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Delivery() {
  const { qualityAndDelivery: quality, impact } = content;
  return (
    <>
      <section className="project-section" id="delivery">
        <h2>Delivery and reliability</h2>
        <ul className="project-list">{quality.testingApproach.map(item => <li key={item}>{item}</li>)}</ul>
        <div className="tl-analysis">
          <div><h3>Delivery</h3><p>{quality.deliveryApproach}</p></div>
          <div><h3>Observability</h3><p>{quality.observability}</p></div>
        </div>
        <div className="project-panel space-y-4">
          <h3>Design targets</h3>
          <p>These objectives describe the intended service levels. Production measurements are unavailable.</p>
          <dl className="grid gap-5 sm:grid-cols-2">
            {quality.designTargets.map(({ name, target }) => (
              <div key={name}><dt className="font-semibold">{name}</dt><dd>{target}</dd></div>
            ))}
          </dl>
        </div>
      </section>
      <section className="project-section" id="outcomes">
        <h2>Project outcomes</h2>
        <h3>For customers</h3>
        <ul className="project-list">{impact.customerValue.map(item => <li key={item}>{item}</li>)}</ul>
        <h3>For operations</h3>
        <ul className="project-list">{impact.operationalValue.map(item => <li key={item}>{item}</li>)}</ul>
        <p className="text-sm">{impact.measurementNote}</p>
      </section>
    </>
  );
}
