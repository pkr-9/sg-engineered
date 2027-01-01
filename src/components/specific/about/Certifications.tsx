import { certifications } from "@/data/portfolio-data";

export default function Certifications() {
  return (
    <section aria-labelledby="certifications">
      <p className="home-eyebrow">Credentials</p>
      <h2 className="home-heading" id="certifications">Certifications</h2>
      {certifications.map(cert => (
        <article key={cert.id}>
          <p className="tool-line">{cert.date}</p>
          <h3>{cert.title}</h3>
          <p>{cert.issuer}</p>
        </article>
      ))}
    </section>
  );
}
