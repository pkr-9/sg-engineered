import { education } from "@/data/portfolio-data";

export default function Education() {
  return (
    <section aria-labelledby="academic">
      <p className="home-eyebrow">Education</p>
      <h2 className="home-heading" id="academic">Academic Core</h2>
      {education.map(item => (
        <article key={item.id}>
          <p className="tool-line">{item.period}</p>
          <h3>{item.degree}</h3>
          <p>{item.institution}</p>
          <p className="home-copy">{item.details}</p>
        </article>
      ))}
    </section>
  );
}
