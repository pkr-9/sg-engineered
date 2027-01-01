import { ArrowRight, Utensils } from "lucide-react";
import { content } from "@/data/financetracker/content";
import { TopicLink } from "./TopicLink";

const { audiences, project } = content;

function Dinner() {
  // The story supplies the three amounts. Omit the illustration if it no longer describes this split.
  const amounts = [...new Set(project.story.match(/₹[\d,]+\d/g))];
  const [total, share, owed] = amounts.map(value => Number(value.slice(1).replace(/,/g, "")));
  if (!total || total !== 3 * share || total !== share + owed) return null;
  return (
    <figure className="ft-dinner">
      <figcaption><Utensils aria-hidden />Dinner for three</figcaption>
      <div className="ft-wheel">
        <div><span>You paid</span><strong>{amounts[0]}</strong></div>
      </div>
      <dl>
        <div><dt>Your share</dt><dd>{amounts[1]}</dd></div>
        <div><dt>Friends owe you</dt><dd>{amounts[2]}</dd></div>
      </dl>
      <small>Synthetic example</small>
    </figure>
  );
}

export function Overview() {
  return (
    <section id="overview" className="project-section">
      <div className="ft-story">
        <div>
          <p className="ft-kicker">Product story</p>
          <h2>Why I built it</h2>
          <p className="ft-tagline">{project.tagline}</p>
          <p>{project.story}</p>
          <TopicLink id="split-bill" className="ft-link">Explore a bill split <ArrowRight aria-hidden /></TopicLink>
        </div>
        <Dinner />
      </div>
      <h3>My role · {project.role}</h3>
      <ul className="project-list">{project.contributions.map(item => <li key={item}>{item}</li>)}</ul>
      <h3>Who it serves</h3>
      <dl className="ft-audiences">
        {audiences.map(({ name, goal }) => (
          <div key={name}><dt>{name}</dt><dd>{goal}</dd></div>
        ))}
      </dl>
    </section>
  );
}
