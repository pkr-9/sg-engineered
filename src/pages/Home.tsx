import Hero from "@/components/layout/Hero";
import TechEcosystem from "@/components/specific/TechEcosystem";
import Experience from "@/components/specific/about/Experience";
import Education from "@/components/specific/about/Education";
import Achievements from "@/components/specific/about/Achievements";
import Certifications from "@/components/specific/about/Certifications";
import AIWorkflowSection from "@/components/sections/AIWorkflowSection";
// import { StickyGearBackground } from "@/components/layout/StickyGearBackground";
import ContactForm from "@/components/sections/ContactForm";
import { motion } from "framer-motion";
import { useEffect } from "react";
import { applySeo } from "@/lib/seo";

export default function Home() {
  useEffect(() => {
    applySeo({
      title: "Pappu Kumar | Full Stack Developer",
      description:
        "SG Engineered is the portfolio of Pappu Kumar featuring scalable full stack projects built with Java, Spring Boot, React, and AI workflows.",
      path: "/",
      keywords:
        "Pappu Kumar, SG Engineered, full stack developer, Java, Spring Boot, React, AI projects, software engineer portfolio",
    });
  }, []);

  return (
    <div className="flex flex-col w-full overflow-hidden bg-transparent">
      {/* <StickyGearBackground /> */}

      <div className="relative z-10">
        {/* 1. Professional Hero Section */}
        <Hero />

        {/* 2. Tech Stack & Competencies */}
        <TechEcosystem />

        {/* 2.5. AI Workflow Section */}
        <AIWorkflowSection />

        {/* 3. Professional History (Timeline) */}
        <section className="relative bg-transparent py-16 sm:py-20 lg:py-24">
          <div className="container max-w-5xl">
            <Experience />
          </div>
        </section>

        {/* 4. Academic Core & Achievements (Split Layout) */}
        <section className="relative bg-transparent py-16 sm:py-20 lg:py-24">
          <div className="container grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Education />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Achievements />
            </motion.div>
          </div>
        </section>

        {/* 5. Certifications */}
        <section className="relative bg-transparent py-16 sm:py-20 lg:py-24">
          <div className="container max-w-6xl">
            <Certifications />
          </div>
        </section>

        {/* 6. Contact Section (Anchored for the Navbar link) */}
        <section
          id="contact"
          className="relative scroll-mt-24 bg-transparent py-16 sm:py-20 lg:py-24"
        >
          <div className="container">
            {/* We reuse your existing Contact page component, but wrap it beautifully */}
            <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8 lg:p-12">
              <ContactForm />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
