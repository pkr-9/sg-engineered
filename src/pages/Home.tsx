import Hero from "@/components/layout/Hero";
import TechEcosystem from "@/components/specific/TechEcosystem";
import Experience from "@/components/specific/about/Experience";
import Education from "@/components/specific/about/Education";
import Certifications from "@/components/specific/about/Certifications";
import AIWorkflowSection from "@/components/sections/AIWorkflowSection";
import ProfessionalSummary from "@/components/sections/ProfessionalSummary";
// import { StickyGearBackground } from "@/components/layout/StickyGearBackground";
import ContactForm from "@/components/sections/ContactForm";
import { useEffect } from "react";
import { applySeo } from "@/lib/seo";

export default function Home() {
  useEffect(() => {
    applySeo({
      title: "Pappu Kumar | Full-Stack Software Engineer",
      description:
        "Portfolio of Pappu Kumar, a Full-Stack Software Engineer building production-ready web applications with Next.js, React, Node.js, PostgreSQL, Prisma, Docker, AWS, and AI-assisted development workflows.",
      path: "/",
      keywords:
        "Pappu Kumar, Full-Stack Software Engineer, React Developer, Next.js Developer, Node.js Developer, PostgreSQL, Prisma, Docker, AWS, Linux VPS, RBAC, CMS, Portfolio",
    });
  }, []);

  return (
    <div className="flex w-full flex-col overflow-hidden bg-transparent">
      {/* <StickyGearBackground /> */}

      <div className="relative z-10">
        {/* 1. Professional Hero Section */}
        <Hero />

        <ProfessionalSummary />

        {/* 3. Professional History (Timeline) */}
        <section className="relative bg-transparent py-12 sm:py-20 lg:py-24">
          <div className="container max-w-7xl">
            <Experience />
          </div>
        </section>

        {/* 2. Tech Stack & Competencies */}
        <TechEcosystem />

        {/* 2.5. AI-assisted engineering workflow */}
        <AIWorkflowSection />

        {/* 4. Academic Core & Achievements (Split Layout) */}
        <section className="relative bg-transparent py-12 sm:py-20 lg:py-24">
          <div className="container max-w-6xl">
            <Education />
          </div>
        </section>

        {/* 5. Certifications */}
        <section className="relative bg-transparent py-12 sm:py-20 lg:py-24">
          <div className="container max-w-6xl">
            <Certifications />
          </div>
        </section>

        {/* 6. Contact Section (Anchored for the Navbar link) */}
        <section
          id="contact"
          className="relative scroll-mt-24 bg-transparent py-12 sm:py-20 lg:py-24"
        >
          <div className="container">
            {/* We reuse your existing Contact page component, but wrap it beautifully */}
            <div className="mx-auto max-w-3xl rounded-xl border border-border bg-card p-4 shadow-sm sm:rounded-2xl sm:p-8 lg:p-12">
              <ContactForm />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
