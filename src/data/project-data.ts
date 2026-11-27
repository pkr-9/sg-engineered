export type ProjectCategory = "industrial" | "personal";

export type ProjectLinks = {
    live?: string;
    demo?: string;
    repo?: string;
    caseStudy?: string;
};

export type MajorProject = {
    id: string;
    title: string;
    type: string;
    ownership: string;
    company: string;
    status: string;
    description: string;
    role: string;
    highlights: string[];
    techStack: string[];
    imageUrl: string;
    caseStudyUrl: string;
    demoUrl?: string;
    demoLabel?: string;
    flag: boolean;
    category: ProjectCategory;
};

export function getProjectCategoryLabel(project: Pick<MajorProject, "category">) {
    return project.category === "industrial"
        ? "Developed under Ashwamedh Motors Pvt. Ltd."
        : "Personal project";
}

export type RecentIndustrialProject = {
    id: string;
    title: string;
    company: string;
    description: string;
    challenges: string;
    outcome: string;
    techStack: string[];
    imageUrl: string;
    caseStudyUrl: string;
    demoUrl?: string;
    flag: boolean;
    category: "industrial";
};

export type RecentPersonalProject = {
    id: string;
    title: string;
    description: string;
    techStack: string[];
    repoUrl?: string;
    demoUrl?: string;
    imageUrl: string;
    category: "personal";
};

export type AIProject = {
    id: string;
    title: string;
    description: string;
    role: string;
    impact: string;
    tools: string[];
    tags: string[];
    category: ProjectCategory;
    links?: {
        demo?: string;
        repo?: string;
    };
};

// a tag will decide if it is industrial or personal :- this data is original
export const majorProjects: MajorProject[] = [
    {
        id: "tenderlink-platform",
        title: "TenderLink",
        type: "Java & Spring Boot Tender Platform",
        ownership: "Company Project",
        company: "Ashwamedh Motors Pvt. Ltd.",
        status: "Completed",
        description:
            "A Java and Spring Boot tender management platform with customer and staff portals, organization onboarding, tender discovery and tracking, secure document workflows, and subscription management.",
        role:
            "Built a modular Spring Boot backend, React and Next.js portals, REST API contracts, PostgreSQL schemas, and scoped authorization for tender and administrative workflows.",
        highlights: [
            "Built searchable tender discovery with saved searches, comparisons, bookmarks, and retained tender snapshots.",
            "Implemented organization-scoped access, staff appointments, multi-factor authentication, and independent approval workflows.",
            "Developed secure document review, human assessments, and shared cases for bid assistance and service delivery.",
            "Integrated subscription and payment workflows, audit trails, and durable background jobs across customer and staff portals.",
        ],
        techStack: [
            "Java 21",
            "Spring Boot",
            "Spring Security",
            "REST APIs",
            "PostgreSQL",
            "Next.js",
            "React",
            "TypeScript",
            "TanStack Query",
            "Flyway",
            "Docker",
            "AWS",
            "Nginx",
        ],
        imageUrl: "/assets/images/projects_snapshots/tenderlink.png",
        caseStudyUrl: "/projects/tenderlink-platform",
        demoUrl: "https://etenderlink.com/",
        demoLabel: "get access",
        flag: true,
        category: "industrial",
    },
    {
        id: "personal-finance-tracker-platform",
        title: "Personal Finance Tracker",
        type: "Java & React Finance Platform",
        ownership: "Personal Project",
        company: "Independent Project",
        status: "Completed",
        description:
            "A finance management platform for individuals, households, and freelancers, combining private and shared workspaces, income and expense tracking, monthly budgets, and visual financial reports.",
        role:
            "Built a modular Spring Boot backend and independently deployable React frontend, including ledger calculations, idempotent commands, optimistic locking, workspace permissions, and automated tests.",
        highlights: [
            "Built personal, household, and freelance workspaces with membership controls and isolated financial data.",
            "Implemented an exact-decimal ledger for income, expenses, refunds, account transfers, and reconciliation.",
            "Developed monthly budgets, shared-expense settlements, invoice and TDS tracking, and scoped financial reports.",
            "Added CSV imports with preview, duplicate detection, and undo, supported by automated tests, Flyway migrations, and application health checks.",
        ],
        techStack: [
            "Java 21",
            "Spring Boot",
            "Spring Security",
            "Spring Data JPA",
            "PostgreSQL",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Redux Toolkit",
            "RTK Query",
            "Recharts",
            "Flyway",
            "JUnit",
            "Vitest",
            "Docker",
        ],
        imageUrl: "/assets/images/projects_snapshots/personal-finance.png",
        caseStudyUrl: "/projects/personal-finance-tracker-platform",
        demoUrl: "/contact",
        demoLabel: "get access",
        flag: true,
        category: "personal",
    },
    // {
    //     id: "sanjivani-shakti-foundation",
    //     title: "Sanjivani Shakti Foundation",
    //     type: "Full-Stack Multilingual NGO Platform",
    //     ownership: "Company Project",
    //     company: "Ashwamedh Motors Pvt. Ltd.",
    //     status: "Deployed",
    //     description: "A unified full-stack NGO platform with a multilingual public website, protected CMS, secure authentication, role-based authorization, internal API services, and database-driven content management.",
    //     role:
    //         "Worked on full-stack implementation, CMS workflows, authentication, authorization, database schema, validation, multilingual content support, and deployment support.",
    //     demoUrl: "https://deelhub.xyz/en",
    //     highlights: [
    //         "Implemented multilingual support for Marathi, Hindi, and English.",
    //         "Built protected CMS workflows and API integrations for content administration.",
    //         "Implemented credential-based authentication and role-based authorization for protected workflows.",
    //         "Designed PostgreSQL data models and validated content-management forms.",
    //     ],
    //     techStack: [
    //         "Next.js",
    //         "Tailwind CSS",
    //         "next-intl",
    //         "PostgreSQL",
    //         "React Hook Form",
    //         "Zod",
    //         "Linux VPS",
    //     ],
    //     imageUrl: "/assets/images/projects_snapshots/sanjivani-shakti-foundation.png", // Placeholder
    //     caseStudyUrl: "/industrial/tender-engine",
    //     flag: true, // 1 - Visible
    //     category: "industrial",
    // },
    // {
    //     id: "celebration-studio",
    //     title: "Celebration Studio",
    //     company: "Ashwamedh Motors Pvt. Ltd.",
    //     type: "Full-Stack CMS Platform",
    //     ownership: "Personal Project",
    //     status: "Deployed",
    //     description:
    //         "A backend-driven CMS platform for managing modular content collections, structured content, and media workflows with Docker-based deployment on AWS infrastructure.",
    //     role:
    //         "Worked on CMS implementation, backend-driven content workflows, media upload/delete flow, AWS S3 integration, Docker containerization, and deployment behind Nginx.",
    //     highlights: [
    //         "Built modular CMS workflows for structured content management.",
    //         "Implemented server-side AWS Signature Version 4 signing for direct S3 media uploads and deletions.",
    //         "Containerized the application using Docker and Docker Compose.",
    //         "Deployed the application on AWS EC2 with Nginx reverse proxy and AWS-backed infrastructure.",
    //     ],
    //     techStack: [
    //         "React",
    //         "PostgreSQL",
    //         "Docker",
    //         "Docker Compose",
    //         "AWS EC2",
    //         "AWS RDS",
    //         "AWS S3",
    //         "Nginx",
    //     ],
    //     imageUrl: "/assets/images/projects_snapshots/celebration-studio.png", // Placeholder
    //     caseStudyUrl: "/industrial/rbac-system",
    //     demoUrl: "https://studio.sgengineered.in/",
    //     flag: true, // 1 - Visible
    //     category: "industrial",
    // },
];

// use dummy data temporarily
export const recentindustrialProjects: RecentIndustrialProject[] = [
    {
        id: "ind-1",
        title: "Automated Tender Data Ingestion Pipeline",
        company: "Ashwamedh Motors Pvt. Ltd.",
        description: "An automated workflow built to collect, process, and normalize tender-related data from external sources.",
        challenges: "Keeping external data collection reliable while normalizing inconsistent source data.",
        outcome: "Reduced repetitive manual collection effort through structured data processing.",
        techStack: ["Python", "REST APIs", "PostgreSQL", "Data Processing"],
        imageUrl: "/assets/clientlogo/tenderlink.png",
        caseStudyUrl: "/projects#major-projects",
        flag: true, // 1 - Visible
        category: "industrial",
    },
    {
        id: "ind-2",
        title: "Role-Based Access Control System",
        company: "Ashwamedh Motors Pvt. Ltd.",
        description: "A secure role-based access control workflow with hierarchical permissions for protected application modules.",
        challenges: "Modeling maintainable permission logic across protected application workflows.",
        outcome: "Improved maintainability of permission-driven backend modules and authorization checks.",
        techStack: ["REST APIs", "PostgreSQL", "Authentication", "RBAC"],
        imageUrl: "/assets/images/loading2.png",
        caseStudyUrl: "/projects#major-projects",
        flag: true, // 1 - Visible
        category: "industrial",
    },
    // {
    //     id: "ind-3",
    //     title: "Predictive Supply Chain Model",
    //     company: "Stealth Startup",
    //     description: "AI-driven inventory forecasting model using historical sales data to optimize warehouse stock levels.",
    //     challenges: "Cleaning noisy time-series data and accounting for seasonal anomalies.",
    //     outcome: "Project in active development phase.",
    //     techStack: ["Python", "TensorFlow", "Pandas", "AWS SageMaker"],
    //     imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop",
    //     caseStudyUrl: "#",
    //     flag: false, // 0 - Blurred/Restricted
    //     category: "industrial",
    // },
    // {
    //     id: "ind-4",
    //     title: "FinTech Transaction Ledger",
    //     company: "FinCorp Solutions",
    //     description: "Immutable ledger system for recording high-volume financial transactions with audit trails.",
    //     challenges: "Ensuring ACID compliance across distributed database shards.",
    //     outcome: "Processed 10k+ transactions/sec with zero data loss.",
    //     techStack: ["Java", "Spring Boot", "Kafka", "Cassandra", "Kubernetes"],
    //     imageUrl: "https://plus.unsplash.com/premium_photo-1664478157873-50d4963c1d11?q=80&w=869&auto=format&fit=crop",
    //     caseStudyUrl: "/industrial/ledger",
    //     flag: true, // 1 - Visible
    //     category: "industrial",
    // }
];

// use dummy data temporarily
export const recentpersonalProjects: RecentPersonalProject[] = [
    {
        id: "pers-1",
        title: "BookNest Marketplace",
        description: "A specialized community-driven platform for buying, selling, and managing books with real-time inventory tracking.",
        techStack: ["React", "Redux", "Razorpay", "JWT"],
        repoUrl: "https://github.com/pkr-9",
        demoUrl: "https://booknest-master.vercel.app/",
        imageUrl: "/assets/images/booknest-1.png",
        category: "personal",
    },
    // {
    //     id: "pers-2",
    //     title: "Personal Finance Tracker",
    //     description: "Comprehensive dashboard to track income, expenses, and savings goals with visual analytics and export features.",
    //     techStack: ["React", "Spring Boot", "MySQL", "Chart.js"],
    //     repoUrl: "https://github.com/pkr-9/project-collection",
    //     demoUrl: "https://finance-tracker-react-omega.vercel.app/",
    //     imageUrl: "/assets/images/finance.png",
    //     category: "personal",
    // },
];

// a tag will decide if it is industrial or personal :- use dummy data temporarily
export const aiProjects: AIProject[] = [
    {
        id: "ai-1",
        title: "DocuMind RAG Assistant",
        description: "An AI-powered document assistant that answers questions from uploaded PDFs using retrieval-augmented generation.",
        role: "Built the frontend workflow, prompt orchestration, and document ingestion UI.",
        impact: "Reduced manual document search time and improved knowledge access for internal users.",
        tools: ["Next.js", "LangChain", "OpenAI API", "Pinecone", "Tailwind CSS"],
        tags: ["RAG", "Document AI", "Search"],
        category: "personal",
        links: {
            demo: "#",
            repo: "#",
        },
    },
    // API Analytics Dashboard - react & python project using fastapi
    {
        id: "ai-2",
        title: "API Analytics Dashboard",
        description: "A dashboard that uses AI to analyze API usage patterns, detect anomalies, and provide optimization recommendations.",
        role: "Designed the data pipeline for collecting API logs and implemented the AI analysis layer.",
        impact: "Enabled proactive performance tuning and early detection of potential issues in API usage.",
        tools: ["React", "FastAPI", "Python", "OpenAI API", "PostgreSQL"],
        tags: ["API Analytics", "Anomaly Detection", "Performance Optimization"],
        category: "industrial",
        links: {
            demo: "#",
            repo: "#",
        },
    },
];

export const aiWorkflowSkills = [
    {
        id: "wf-1",
        title: "Prompt Engineering",
        summary: "Crafting structured prompts for code generation, summarization, and system design assistance while keeping output reviewable.",
        practices: [
            "Use role-based prompts with clear output constraints.",
            "Break large tasks into smaller AI-assisted steps.",
            "Validate generated code before merging.",
        ],
        outcomes: [
            "Faster implementation of repetitive tasks",
            "More consistent output formatting",
            "Reduced context switching during development",
        ],
    },
    {
        id: "wf-2",
        title: "AI-Assisted Debugging",
        summary: "Using AI to inspect errors, trace failure paths, and propose fixes without replacing manual verification.",
        practices: [
            "Share stack traces and minimal repro steps.",
            "Compare multiple suggested fixes before applying one.",
            "Confirm behavior with tests or local runs.",
        ],
        outcomes: [
            "Quicker root-cause identification",
            "Better understanding of edge cases",
            "Safer production changes",
        ],
    },
    {
        id: "wf-3",
        title: "Design Acceleration",
        summary: "Leveraging AI for brainstorming architecture options, API shapes, and documentation drafts while retaining final design control.",
        practices: [
            "Generate multiple architecture alternatives.",
            "Review trade-offs for scalability and maintainability.",
            "Refine generated docs into project-specific language.",
        ],
        outcomes: [
            "Improved system design clarity",
            "Faster documentation creation",
            "Cleaner handoff across teams",
        ],
    },
];

export type EarlierProject = {
    id: string;
    title: string;
    ownership: ProjectCategory;
    company?: string;
    description: string;
    techStack: string[];
    imageUrl: string;
    category: ProjectCategory;
    links?: Pick<ProjectLinks, "live" | "demo" | "repo">;
};

// a tag will decide if it is industrial or personal :- this data is original
export const earlierProjects: EarlierProject[] = [
    {
        id: "booknest-marketplace",
        title: "BookNest Marketplace",
        ownership: "personal",
        category: "personal",
        description:
            "A community-driven book marketplace for buying, selling, and managing books with user authentication, inventory-oriented workflows, and transaction-focused features.",
        techStack: ["React", "Redux", "Razorpay", "JWT"],
        imageUrl: "/assets/images/booknest-1.png",
        links: {
            live: "https://booknest-master.vercel.app/",
            repo: "https://github.com/pkr-9",
        },
    },
    // {
    //     id: "personal-finance-tracker",
    //     title: "Personal Finance Tracker",
    //     ownership: "personal",
    //     category: "personal",
    //     description:
    //         "A finance dashboard for tracking income, expenses, savings goals, and visual analytics using a frontend dashboard and backend-driven data management.",
    //     techStack: ["React", "Spring Boot", "MySQL", "Chart.js"],
    //     imageUrl: "/assets/images/finance.png",
    //     links: {
    //         live: "https://finance-tracker-react-omega.vercel.app/",
    //         repo: "https://github.com/pkr-9/project-collection",
    //     },
    // },
];
