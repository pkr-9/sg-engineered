import { FieldDrawing } from "@/components/home/FieldDrawing";
import { experience } from "@/data/portfolio-data";

export default function Experience() {
  return (
    <section className="home-section split-section" aria-labelledby="career">
      <div>
        <p className="home-eyebrow">Experience</p>
        <h2 className="home-heading" id="career">Professional History</h2>
        <FieldDrawing />
      </div>
      <ol className="career-list">
        {experience.slice().reverse().map(job => (
          <li key={job.id}>
            <p className="tool-line">{job.period}</p>
            <h3>{job.role}</h3>
            <p className="font-medium">{job.company}</p>
            <ul className="home-bullets">
              {job.description.map(point => <li key={point}>{point}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
