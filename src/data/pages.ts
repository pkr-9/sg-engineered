import { categories, financeTracker, tenderLink } from "./project-registry";
import professional from "./tenderlink/tenderlink.json?summary";
import personal from "./financetracker/financetracker.json?summary";

export const siteUrl = "https://www.sgengineered.in";

export type Environment = "cinematic" | "museum" | "professional" | "personal" | "contact";

export type Page = {
  environment: Environment;
  path: string;
  title: string;
  description: string;
  keywords?: string;
  type?: "website" | "article";
  robots?: string;
};

// Routes remain slashless in React Router. Directory URLs are canonical on disk.
export const pages = {
  home: {
    environment: "cinematic",
    path: "/",
    title: "Pappu Kumar | Java Full-Stack Software Engineer",
    description: "Portfolio of Pappu Kumar, a Java Full-Stack Software Engineer building web applications with Java, Spring Boot, Spring Security, React, TypeScript, PostgreSQL, Docker, and AWS.",
    keywords: "Pappu Kumar, Java Full-Stack Software Engineer, Java, Spring Boot, Spring Security, Spring Data JPA, Hibernate, React, TypeScript, PostgreSQL, JUnit, Docker, AWS, Portfolio",
  },
  projects: {
    environment: "museum",
    path: "/projects",
    title: "Software Engineering Museum | Projects by Pappu Kumar",
    description: "Explore TenderLink, the Personal Finance Tracker Platform and a collection of AI-augmented website prototypes by Java full-stack engineer Pappu Kumar.",
    keywords: "Java projects, Spring Boot projects, TenderLink, Personal Finance Tracker, React, PostgreSQL, full stack projects, SG Engineered",
  },
  professional: {
    environment: "professional",
    path: categories.professional.path,
    title: `${categories.professional.name} | SG Engineered`,
    description: `Explore Pappu Kumar's work at ${tenderLink.company} and the engineering behind ${professional.name}.`,
  },
  tenderLink: {
    environment: "professional",
    path: tenderLink.path,
    title: `${professional.name} | SG Engineered`,
    description: professional.shortDescription,
    type: "article",
  },
  personal: {
    environment: "personal",
    path: categories.personal.path,
    title: `${categories.personal.name} | SG Engineered`,
    description: `Explore independent projects by Pappu Kumar, including ${personal.name}, through worked examples, engineering decisions and local tests.`,
  },
  financeTracker: {
    environment: "personal",
    path: financeTracker.path,
    title: `${personal.name} | SG Engineered`,
    description: personal.summary,
    type: "article",
  },
  contact: {
    environment: "contact",
    path: "/contact",
    title: "Contact | Pappu Kumar - Java Full-Stack Software Engineer",
    description: "Contact Pappu Kumar for Java full-stack and backend engineering roles, Spring Boot API development, React applications, and cloud deployment.",
    keywords: "contact Pappu Kumar, Java developer, Spring Boot developer, Spring Security, React developer, backend engineer, software engineering roles",
  },
} satisfies Record<string, Page>;

export const missingPage: Page = {
  environment: "cinematic",
  path: "/404.html",
  title: "Page Not Found | SG Engineered",
  description: "The page you requested could not be found on SG Engineered.",
  robots: "noindex, nofollow",
};

export function canonicalPath(path: string) {
  return path.endsWith("/") || path.endsWith(".html") ? path : path + "/";
}
