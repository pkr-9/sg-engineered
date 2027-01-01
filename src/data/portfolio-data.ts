import {
    Briefcase,
    GraduationCap,
    Award,
    Server,
    ShieldCheck,
    Rocket,
    CheckCircle2,
    Cloud,
} from "lucide-react";

export const siteConfig = {
    name: "Pappu Kumar",
    title: "Java Full-Stack Software Engineer",
    tagline:
        "Building production-ready web applications with Java, Spring Boot, React, TypeScript, PostgreSQL, Docker, and AWS.",
    email: "kmr.gpt.primary@gmail.com",
    resume: "/assets/Resume-Pappu_Kumar.pdf",
    socials: {
        github: "https://github.com/pkr-9",
        linkedin: "https://www.linkedin.com/in/kmr-gpt",
        instagram: "https://www.instagram.com/_p._kumar",
    },
};

export const experience = [
    {
        id: 1,
        role: "Full-Stack Developer Intern",
        company: "Ashwamedh Motors Pvt. Ltd.",
        period: "Dec 2024 - Apr 2025",
        description: [
            "Contributed frontend and backend features using React, REST APIs, and PostgreSQL.",
            "Implemented role-based authorization, document handling, and administrative workflows.",
            "Supported automated testing, rapid prototyping, and developer tooling.",
            "Progressed to Junior Software Engineer after contributing across development, testing, deployment, and maintenance.",
        ],
        icon: Briefcase,
    },
    {
        id: 2,
        role: "Junior Software Engineer",
        company: "Ashwamedh Motors Pvt. Ltd.",
        period: "Apr 2025 - Present",
        description: [
            "Built and deployed three production web applications, centralizing recurring content-management workflows.",
            "Developed full-stack features across React interfaces, REST APIs, PostgreSQL, and role-based authorization.",
            "Managed Dockerized deployments and production support across AWS and Linux VPS environments using Nginx.",
            "Accelerated product delivery through rapid prototyping, automated testing, and developer tooling.",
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
        title: "Nearly Two Years Professional Experience",
        issuer: "Full-Stack Engineering",
        date: "Current",
        description: "Professional experience building web applications with Java, Spring Boot, React, TypeScript, and PostgreSQL.",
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
        title: "Automated Testing & Developer Tooling",
        issuer: "Engineering Workflow",
        date: "Current",
        description:
            "Uses JUnit, Vitest, GitHub Actions, and CI/CD workflows to verify application behavior and support reliable delivery.",
        icon: CheckCircle2,
    },
];
