export const categories = {
  professional: { name: "Professional Projects", path: "/projects/professional" },
  personal: { name: "Personal Projects", path: "/projects/personal" },
  static: { name: "Static Projects", path: "/projects#static" },
} as const;

export type ProjectCategory = keyof typeof categories;

// Portfolio attribution and permanent routes are independent of product descriptions.
export const tenderLink = {
  category: categories.professional,
  path: "/projects/tenderlink-platform",
  company: "Ashwamedh Motors Pvt. Ltd.",
  contribution: "Built a modular Spring Boot backend, React and Next.js portals, REST API contracts, PostgreSQL schemas, and scoped authorization for tender and administrative workflows.",
  highlights: [
    "Built searchable tender discovery with saved searches, comparisons, bookmarks, and retained tender snapshots.",
    "Implemented organization-scoped access, staff appointments, multi-factor authentication, and independent approval workflows.",
    "Developed secure document review, human assessments, and shared cases for bid assistance and service delivery.",
    "Integrated subscription and payment workflows, audit trails, and durable background jobs across customer and staff portals.",
  ],
};

export const financeTracker = {
  category: categories.personal,
  path: "/projects/personal-finance-tracker-platform",
  access: "/contact",
};
