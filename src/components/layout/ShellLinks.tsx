import { Download, Github, Linkedin } from "lucide-react";
import { NavLink } from "react-router-dom";
import { siteConfig } from "@/data/portfolio-data";

const items = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

export function PageLinks({ onNavigate }: { onNavigate?: () => void }) {
  return items.map(({ label, to }) => (
    <NavLink key={to} to={to} end={to === "/"} onClick={onNavigate}>{label}</NavLink>
  ));
}

export function Profiles() {
  return (
    <>
      <a className="shell-icon" href={siteConfig.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
        <Github className="size-[1.15rem]" aria-hidden />
      </a>
      <a className="shell-icon" href={siteConfig.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
        <Linkedin className="size-[1.15rem]" aria-hidden />
      </a>
    </>
  );
}

export function ResumeLink() {
  return (
    <a className="resume-link" href={siteConfig.resume} download aria-label="Download résumé">
      <Download className="size-4" aria-hidden /> Résumé
    </a>
  );
}
