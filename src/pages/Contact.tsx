import { ArrowUpRight, Github, Linkedin, MailOpen, MapPin } from "lucide-react";

import { MessageForm } from "@/components/sections/ContactForm";
import { pages } from "@/data/pages";
import { siteConfig } from "@/data/portfolio-data";
import { usePageSeo } from "@/lib/seo";
import "@/styles/contact.css";


export function Component() {
  usePageSeo(pages.contact);

  return (
    <div className="contact-page shell-width">
      <div className="contact-intro">
        <p className="contact-kicker">Get in touch</p>
        <h1>Let’s build something <em>unexpected.</em></h1>
        <p className="contact-invitation">
          I’m open to Java full-stack and backend roles. Tell me about your team or a project we could build together.
        </p>
        <div className="copper-loop" aria-hidden="true" />
        <a className="approach" href="#write">Write to me ↓</a>
        <div className="contact-links">
          <span><MapPin aria-hidden="true" /> Pune, Maharashtra, India</span>
          <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer">
            <Github aria-hidden="true" /> GitHub <ArrowUpRight aria-hidden="true" />
          </a>
          <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer">
            <Linkedin aria-hidden="true" /> LinkedIn <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>

      <section id="write" className="contact-panel" aria-labelledby="contact-title">
        <h2 id="contact-title"><MailOpen aria-hidden="true" /> Write to me</h2>
        <MessageForm />
        <div className="contact-direct">
          <span className="interactive-only">Or email me directly</span>
          <a href={`mailto:${siteConfig.email}`}>
            {siteConfig.email} <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
