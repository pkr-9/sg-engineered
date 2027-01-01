import { layers } from "@/data/architecture";
import { AppWindow, Cable, ShieldCheck, Workflow, Database, Cloud } from "lucide-react";
const icons = [AppWindow, Cable, ShieldCheck, Workflow, Database, Cloud];

export default function TechEcosystem() {
  return (
    <section aria-labelledby="competencies">
      <h2 id="competencies" className="home-eyebrow">Core Competencies</h2>
      <ol className="layer-notes">
        {layers.map(({ id, title, tools, detail }, i) => {
          const Icon = icons[i] ?? Workflow;
          return (
            <li id={`layer-${id}`} key={id} tabIndex={-1}>
              <span className="skill-port" aria-hidden="true"><Icon /></span>
              <h3><span aria-hidden>0{i + 1}</span> {title}</h3>
              <p className="home-copy">{detail}</p>
              <p className="tool-line">{tools}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
