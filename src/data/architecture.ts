// Public skills mapped to the conceptual model, independent of either case study.
export const layers = [
  {
    id: "interface", label: "Interface", title: "Build the interface",
    tools: "React · TypeScript · Next.js · Redux Toolkit · Tailwind CSS",
    detail: "I build responsive customer portals and dashboards, from a tender search with saved filters to a monthly budget view. Vitest helps me check the behavior users see.",
  },
  {
    id: "api", label: "API", title: "Define the API",
    tools: "REST APIs · Spring MVC · Spring Boot",
    detail: "I define what a request accepts and what the client can expect back. For tender discovery, that means handling filters, comparisons and saved searches consistently.",
  },
  {
    id: "security", label: "Security", title: "Check access",
    tools: "Spring Security · RBAC · Multi-factor authentication",
    detail: "I check both the user’s role and the organization they belong to. Staff and customer portals can share a service while keeping their permissions separate.",
  },
  {
    id: "logic", label: "Logic", title: "Apply business rules",
    tools: "Java · Spring Boot · JUnit",
    detail: "I turn rules for approvals, subscriptions and shared costs into testable services. For example, a split bill needs separate amounts for what you paid and what you owe.",
  },
  {
    id: "data", label: "Data", title: "Store the result",
    tools: "PostgreSQL · Spring Data JPA · Hibernate · Flyway",
    detail: "I model relationships and transaction boundaries, then version schema changes. A saved tender snapshot keeps the details a customer saw even when the listing changes.",
  },
  {
    id: "cloud", label: "Cloud", title: "Run it in production",
    tools: "Docker · AWS · Linux VPS · Nginx · GitHub Actions",
    detail: "I automate builds and tests, deploy containers behind Nginx, and use health checks and application metrics to support releases.",
  },
] as const;

export type LayerId = typeof layers[number]["id"];
