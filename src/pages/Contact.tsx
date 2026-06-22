import ContactForm from "@/components/sections/ContactForm";
import { useEffect } from "react";
import { applySeo } from "@/lib/seo";

export default function Contact() {
  useEffect(() => {
    applySeo({
      title: "Contact | Pappu Kumar - Full-Stack Software Engineer",
      description:
        "Contact Pappu Kumar for full-stack software engineering roles, React/Next.js development opportunities, backend engineering work, and production web application development.",
      path: "/contact",
      keywords:
        "contact Pappu Kumar, hire full stack developer, React developer, Next.js developer, backend engineer, software engineering roles",
    });
  }, []);

  return (
    <div className="flex min-h-screen w-full flex-col bg-transparent pb-12 pt-24 sm:pb-16 sm:pt-32 md:pt-36">
      <div className="container max-w-5xl">
        <div className="rounded-xl border border-border bg-card p-4 shadow-sm sm:rounded-2xl sm:p-8 lg:p-12">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
