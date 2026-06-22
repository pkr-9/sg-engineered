import {
    Briefcase,
    GraduationCap,
    Award,
    Database,
    Server,
    ShieldCheck,
    Rocket,
    BrainCircuit,
    Cloud,
} from "lucide-react";

export const siteConfig = {
    name: "Pappu Kumar",
    title: "Full-Stack Software Engineer",
    tagline:
        "Building production-ready web applications with React, Next.js, Node.js, PostgreSQL, Prisma, Docker, AWS, and AI-assisted development workflows.",
    email: "kmr.gpt.primary@gmail.com",
    socials: {
        github: "https://github.com/pkr-9",
        linkedin: "https://www.linkedin.com/in/kmr-gpt",
        instagram: "https://www.instagram.com/_p._kumar",
    },
};

export const experience = [
    {
        id: 1,
        role: "Software Developer Intern",
        company: "Ashwamedh Motors Pvt. Ltd.",
        period: "Dec 2024 - Apr 2025",
        description: [
            "Automated tender data ingestion pipeline with Python and REST APIs.",
            "Built secure role-based access control (RBAC) system with hierarchical role enforcement.",
            "Optimized SQL queries, improved backend reliability, and contributed to automated testing workflows.",
            "Participated in Agile sprints and collaborated with QA, BA, and product stakeholders.",
        ],
        icon: Briefcase,
    },
    {
        id: 2,
        role: "Junior Software Engineer",
        company: "Ashwamedh Motors Pvt. Ltd.",
        period: "Apr 2025 - Present",
        description: [
            "Contributing to scalable web application development across frontend and backend layers.",
            "Working on API integration, database-driven features, and production issue resolution.",
            "Improving performance, reliability, and maintainability of shipping features.",
            "Collaborating with cross-functional teams to deliver iterative releases.",
        ],
        icon: Briefcase,
    },
];

export const education = [
    {
        id: 1,
        degree: "Master of Computer Applications (MCA)",
        institution: "IMED | Bharati Vidyapeeth Deemed University",
        period: "2023 - 2025",
        details:
            "CGPA: 8.2/10. Specialized in Full Stack Development, system design, and applied AI integration.",
        icon: GraduationCap,
    },
    {
        id: 2,
        degree: "Bachelor of Computer Applications (BCA)",
        institution: "Maulana Mazharul Haque Arabic and Persian University",
        period: "2019 - 2022",
        details:
            "Percentage: 74%. Strong foundation in programming and software development.",
        icon: GraduationCap,
    },
];

export const certifications = [
    {
        id: 1,
        title: "Oracle Cloud Infrastructure (OCI) Foundations Associate",
        issuer: "Oracle",
        date: "2024",
        icon: Award,
    },
    {
        id: 2,
        title: "MongoDB Developers Toolkit",
        issuer: "GeeksforGeeks",
        date: "2024",
        icon: Database,
    },
    {
        id: 3,
        title: "Cloud Computing",
        issuer: "NPTEL",
        date: "2024",
        icon: Server,
    },
];

export const achievements = [
    {
        id: 1,
        title: "1.5+ Years Professional Experience",
        issuer: "Full-Stack Engineering",
        date: "Current",
        description: "Hands-on experience building and deploying full-stack web applications across frontend, backend, database, and deployment workflows.",
        icon: Briefcase,
    },
    {
        id: 2,
        title: "3 Production Applications Delivered",
        issuer: "Production Work",
        date: "Professional",
        description:
            "Developed and deployed responsive static and dynamic applications for corporate use cases and public-facing platforms.",
        icon: Rocket,
    },
    {
        id: 3,
        title: "CMS, Auth & RBAC Experience",
        issuer: "Backend Workflows",
        date: "Professional",
        description:
            "Worked on CMS platforms, secure authentication, role-based authorization, REST APIs, and structured backend workflows.",
        icon: ShieldCheck,
    },
    {
        id: 4,
        title: "Docker, AWS & Linux VPS Exposure",
        issuer: "Deployment",
        date: "Professional",
        description:
            "Managed deployments and maintenance using Docker, AWS services, Nginx, Linux VPS environments, and production hosting workflows.",
        icon: Cloud,
    },
    {
        id: 5,
        title: "AI-Assisted Development Workflow",
        issuer: "Engineering Workflow",
        date: "Current",
        description:
            "Uses structured prompting and AI-assisted workflows for faster prototyping, documentation, refactoring, and modular delivery while reviewing final code quality manually.",
        icon: BrainCircuit,
    },
];
