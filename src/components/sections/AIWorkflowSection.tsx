import { Plus } from "lucide-react";
import { FieldDrawing } from "@/components/home/FieldDrawing";
import { aiWorkflowSkills } from "@/data/project-data";

export default function AIWorkflowSection() {
  return (
    <section className="home-section split-section" aria-labelledby="workflow">
      <div>
        <p className="home-eyebrow">Development process</p>
        <h2 className="home-heading" id="workflow">AI-Assisted Engineering Workflow</h2>
        <p className="home-copy">
          I use AI to plan changes, prototype ideas, document decisions and refactor
          code. I make the architecture decisions, review and test the changes,
          and manage deployment.
        </p>
        <FieldDrawing process />
      </div>
      <div className="workflow">
        {aiWorkflowSkills.map(skill => (
          <details key={skill.id}>
            <summary>{skill.title} <Plus aria-hidden /></summary>
            <p className="home-copy">{skill.summary}</p>
            <div className="workflow-lists">
              <div>
                <h3 className="tool-line">Practices</h3>
                <ul className="home-bullets">{skill.practices.map(item => <li key={item}>{item}</li>)}</ul>
              </div>
              <div>
                <h3 className="tool-line">Outcomes</h3>
                <ul className="home-bullets">{skill.outcomes.map(item => <li key={item}>{item}</li>)}</ul>
              </div>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
