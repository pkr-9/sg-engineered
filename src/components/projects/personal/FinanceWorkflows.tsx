import { ArrowRight, Image } from "lucide-react";
import { capabilities, content, screenshots } from "@/data/financetracker/content";
import { BillSplit } from "./workspace/BillSplit";
import { scenarioId } from "./workspace/model";
import { TopicLink } from "./workspace/TopicLink";

export function Scenarios({ selected }: { selected: string }) {
  return (
    <section id="scenarios" className="project-section">
      <h2>Worked examples</h2>
      <nav aria-label="Choose an example" className="ft-list">
        {content.scenarios.map((example, index) => (
          <TopicLink id={scenarioId(example, index)} key={example.title}>
            <span>{String(index + 1).padStart(2, "0")}</span>{example.title}
          </TopicLink>
        ))}
      </nav>
      {content.scenarios.map((example, index) => {
        const id = scenarioId(example, index);
        return (
          <article id={id} key={id} className="ft-example" data-selected={selected === id}>
            <p className="ft-kicker">Example {index + 1} of {content.scenarios.length}</p>
            <h3>{example.title}</h3>
            <dl className="ft-comparison">
              <div><dt>Situation</dt><dd>{example.situation}</dd></div>
              <div className="ft-outcome"><dt>Result</dt><dd>{example.outcome}</dd></div>
            </dl>
            {id === "split-bill" && <BillSplit situation={example.situation} />}
            <div className="ft-related">
              {example.capabilityIds.map(key => (
                <TopicLink key={key} id={`capability-${key}`} className="ft-link">
                  {capabilities.get(key).name}<ArrowRight aria-hidden />
                </TopicLink>
              ))}
            </div>
          </article>
        );
      })}
    </section>
  );
}

export function Capabilities({ selected }: { selected: string }) {
  return (
    <section className="project-section" id="features">
      <h2>Product capabilities</h2>
      <nav aria-label="Capability groups" className="ft-list">
        {content.features.map((group, index) => (
          <TopicLink key={group.id} id={`group-${group.id}`}>
            <span>{String(index + 1).padStart(2, "0")}</span>{group.name}
          </TopicLink>
        ))}
      </nav>
      {content.features.map(group => (
        <section key={group.id} id={`group-${group.id}`} className="ft-group">
          <h3>{group.name}</h3>
          <div>
            {group.capabilities.map(item => (
              <article id={`capability-${item.id}`} key={item.id} tabIndex={-1} data-selected={selected === `capability-${item.id}`}>
                <h4>{item.name}</h4>
                <p>{item.description}</p>
                <details>
                  <summary>Edge case</summary>
                  <p>{item.edgeCase}</p>
                </details>
                {item.imageIds?.map(id => (
                  <TopicLink key={id} id={`shot-${id}`} className="ft-link">
                    <Image aria-hidden />{screenshots.get(id).view} screenshot
                  </TopicLink>
                ))}
                {content.scenarios.map((example, index) => example.capabilityIds.includes(item.id) && (
                  <TopicLink key={example.title} id={scenarioId(example, index)} className="ft-link">
                    {example.title}<ArrowRight aria-hidden />
                  </TopicLink>
                ))}
              </article>
            ))}
          </div>
        </section>
      ))}
    </section>
  );
}

export function Engineering() {
  return (
    <section className="project-section" id="engineering">
      <h2>Engineering challenges</h2>
      <div className="project-panel">
        {content.engineering.map(item => (
          <details key={item.title}>
            <summary>{item.title}</summary>
            <dl className="space-y-4 pb-5">
              <div><dt>Challenge</dt><dd>{item.challenge}</dd></div>
              <div><dt>Approach</dt><dd>{item.approach}</dd></div>
              <div><dt>Result</dt><dd>{item.result}</dd></div>
            </dl>
          </details>
        ))}
      </div>
      <TopicLink id="technology" className="ft-link">Technology behind the project <ArrowRight aria-hidden /></TopicLink>
    </section>
  );
}

export function Technology() {
  return (
    <section className="project-section" id="technology">
      <h2>Technology</h2>
      {content.technology.map(({ area, tools, purpose }) => (
        <div key={area} className="ft-stack">
          <h3>{area}</h3>
          <ul>{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
          <p>{purpose}</p>
        </div>
      ))}
      <TopicLink id="testing" className="ft-link">Inspect the local tests <ArrowRight aria-hidden /></TopicLink>
    </section>
  );
}
