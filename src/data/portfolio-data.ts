import { Trophy, Star, GitPullRequest, Briefcase, GraduationCap, Award, Database, Server } from "lucide-react";

export const siteConfig = {
    name: "Santosh Gupta",
    title: "Full Stack Developer",
    tagline: "Building scalable solutions with Java, Spring Boot, and React.",
    email: "p.kmr.gt@gmail.com",
    socials: {
        github: "https://github.com/pkr-9",
        linkedin: "https://in.linkedin.com/in/p-kr9",
    }
};

export const experience = [
    {
        id: 1,
        role: "FullStack – Software Developer Intern",
        company: "Ashwamedh Motors Pvt. Ltd.",
        period: "Dec 2024 - Apr 2025",
        description: [
            "Automated tender data ingestion pipeline with Python and REST APIs.",
            "Built secure role-based access control (RBAC) system with hierarchical role enforcement.",
            "Practiced secure coding principles, optimized SQL queries, and applied unit testing using JUnit.",
            "Participated in Agile sprints and collaborated with QA, BA, and product stakeholders."
        ],
        icon: Briefcase,
    }
];

export const education = [
    {
        id: 1,
        degree: "Master of Computer Applications (MCA)",
        institution: "IMED | Bharati Vidyapeeth Deemed University",
        period: "2023 - 2025",
        details: "CGPA: 8.2/10. Specialized in Machine Learning and Full Stack Development.",
        icon: GraduationCap,
    },
    {
        id: 2,
        degree: "Bachelor of Computer Applications (BCA)",
        institution: "Maulana Mazharul Haque Arabic and Persian University",
        period: "2019 - 2022",
        details: "Percentage: 74%. Strong foundation in programming and software development.",
        icon: GraduationCap,
    }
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
    }
];

export const achievements = [
    {
        id: 1,
        title: "Smart India Hackathon Finalist",
        issuer: "Govt. of India",
        date: "2023",
        description: "Developed an AI-driven traffic management system for smart cities.",
        icon: Trophy,
    },
    {
        id: 2,
        title: "Top Rated Freelancer",
        issuer: "Upwork",
        date: "2024",
        description: "Maintained a 100% Job Success Score delivering React & Node.js solutions.",
        icon: Star,
    },
    {
        id: 3,
        title: "Open Source Contributor",
        issuer: "LangChain",
        date: "2024",
        description: "Contributed documentation and bug fixes for the vector store integrations.",
        icon: GitPullRequest,
    }
];
