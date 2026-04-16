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

export default function Home() {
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
        <section className="py-24 bg-transparent relative">
          <div className="container max-w-5xl">
            <Experience />
          </div>
        </section>

        {/* 4. Academic Core & Achievements (Split Layout) */}
        <section className="py-24 bg-transparent relative">
          <div className="container max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-16">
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
        <section className="py-24 bg-transparent relative">
          <div className="container max-w-6xl">
            <Certifications />
          </div>
        </section>

        {/* 6. Contact Section (Anchored for the Navbar link) */}
        <section
          id="contact"
          className="py-24 bg-transparent relative scroll-mt-16"
        >
          <div className="container">
            {/* We reuse your existing Contact page component, but wrap it beautifully */}
            <div className="max-w-3xl mx-auto bg-card border border-border rounded-2xl p-8 md:p-12 shadow-sm">
              <ContactForm />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
