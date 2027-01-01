import Hero from "@/components/layout/Hero";
import { usePlanes } from "@/spatial/motion";
import { siteConfig } from "@/data/portfolio-data";
import { Download } from "lucide-react";
import Architecture from "@/components/home/Architecture";
import FeaturedWork from "@/components/home/FeaturedWork";
import TechEcosystem from "@/components/specific/TechEcosystem";
import Experience from "@/components/specific/about/Experience";
import Education from "@/components/specific/about/Education";
import Certifications from "@/components/specific/about/Certifications";
import AIWorkflowSection from "@/components/sections/AIWorkflowSection";
import ProfessionalSummary from "@/components/sections/ProfessionalSummary";
import ContactForm from "@/components/sections/ContactForm";
import { usePageSeo } from "@/lib/seo";
import { pages } from "@/data/pages";
import "@/styles/home.css";
import "@/styles/chapters.css";
import "@/graphics/facility.css";

export function Component() {
  usePageSeo(pages.home);
  const chapters = usePlanes(".capability-intro, .layer-notes li, .project-pair article, .split-section > div:first-child, .career-list > li, .credentials section, .home-contact");

  return (
    <div ref={chapters} className="cinematic-home shell-width">
      <section className="system-story" aria-label="Profile and software architecture">
        <Hero />
        <Architecture />
        <div className="capabilities">
          <ProfessionalSummary />
          <TechEcosystem />
        </div>
      </section>
      <Experience />
      <AIWorkflowSection />
      <FeaturedWork />
      <div className="credentials home-section">
        <Education />
        <Certifications />
      </div>
      <section id="contact" className="home-section">
        <div className="home-contact">
          <div className="signature-line">
            <span className="signature-seal" aria-hidden="true">
              <img src="/assets/images/logo.png" alt="" width="90" height="90" />
            </span>
            <span>SG Engineered</span>
            <a className="text-action" href={siteConfig.resume} download><Download aria-hidden /> Résumé</a>
          </div>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
