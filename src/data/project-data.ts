export const industrialProjects = [
    {
        id: "ind-1",
        title: "Automated Tender Ingestion Engine",
        company: "Ashwamedh Motors Pvt. Ltd.",
        description: "A high-throughput ETL pipeline designed to scrape, parse, and normalize unstructred tender data from multiple government portals.",
        challenges: "Handling CAPTCHA, dynamic IP blocking, and parsing non-standard PDF formats at scale.",
        outcome: "Reduced manual data entry by 95% and increased tender discovery rate by 3x.",
        techStack: ["Python", "Selenium", "OCR (Tesseract)", "FastAPI", "PostgreSQL", "Redis"],
        imageUrl: "https://images.unsplash.com/photo-1644088379091-d574269d422f?q=80&w=1093&auto=format&fit=crop", // Placeholder
        caseStudyUrl: "/industrial/tender-engine",
        flag: true, // 1 - Visible
        category: "industrial",
    },
    {
        id: "ind-2",
        title: "Enterprise RBAC & Auth System",
        company: "Ashwamedh Motors Pvt. Ltd.",
        description: "A centralized identity management microservice implementing hierarchical role-based access control for multi-tenant architecture.",
        challenges: "Ensuring sub-millisecond latency for permission checks and handling nested role inheritance.",
        outcome: "Secured 4 internal tools with a unified SSO login and granular permission sets.",
        techStack: ["Node.js", "NestJS", "MongoDB", "Redis", "JWT", "Docker"],
        imageUrl: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=1000&auto=format&fit=crop",
        caseStudyUrl: "/industrial/rbac-system",
        flag: true, // 1 - Visible
        category: "industrial",
    },
    {
        id: "ind-3",
        title: "Predictive Supply Chain Model",
        company: "Stealth Startup",
        description: "AI-driven inventory forecasting model using historical sales data to optimize warehouse stock levels.",
        challenges: "Cleaning noisy time-series data and accounting for seasonal anomalies.",
        outcome: "Project in active development phase.",
        techStack: ["Python", "TensorFlow", "Pandas", "AWS SageMaker"],
        imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop",
        caseStudyUrl: "#",
        flag: false, // 0 - Blurred/Restricted
        category: "industrial",
    },
    {
        id: "ind-4",
        title: "FinTech Transaction Ledger",
        company: "FinCorp Solutions",
        description: "Immutable ledger system for recording high-volume financial transactions with audit trails.",
        challenges: "Ensuring ACID compliance across distributed database shards.",
        outcome: "Processed 10k+ transactions/sec with zero data loss.",
        techStack: ["Java", "Spring Boot", "Kafka", "Cassandra", "Kubernetes"],
        imageUrl: "https://plus.unsplash.com/premium_photo-1664478157873-50d4963c1d11?q=80&w=869&auto=format&fit=crop",
        caseStudyUrl: "/industrial/ledger",
        flag: true, // 1 - Visible
        category: "industrial",
    }
];

export const personalProjects = [
    {
        id: "pers-1",
        title: "BookNest Marketplace",
        description: "A specialized community-driven platform for buying, selling, and managing books with real-time inventory tracking.",
        techStack: ["MERN Stack", "Redux", "Razorpay", "JWT"],
        repoUrl: "https://github.com/pkr-9",
        demoUrl: "https://booknest-master.vercel.app/",
        imageUrl: "/assets/images/booknest-1.png",
        category: "personal",
    },
    {
        id: "pers-2",
        title: "Personal Finance Tracker",
        description: "Comprehensive dashboard to track income, expenses, and savings goals with visual analytics and export features.",
        techStack: ["React", "Spring Boot", "MySQL", "Chart.js"],
        repoUrl: "https://github.com/pkr-9/project-collection",
        demoUrl: "https://finance-tracker-react-omega.vercel.app/",
        imageUrl: "/assets/images/finance.png",
        category: "personal",
    },
    {
        id: "pers-3",
        title: "NeuroGen Image Synthesizer",
        description: "Generative AI tool that creates high-fidelity textures from text prompts using Stable Diffusion pipelines.",
        techStack: ["Python", "PyTorch", "React", "FastAPI"],
        repoUrl: "#",
        demoUrl: "#",
        imageUrl: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop",
        category: "personal",
    },
    {
        id: "pers-4",
        title: "DocuMind - RAG Assistant",
        description: "Intelligent document chat bot that uses Retrieval-Augmented Generation to answer questions from uploaded PDFs.",
        techStack: ["LangChain", "OpenAI API", "Pinecone", "Next.js"],
        repoUrl: "#",
        demoUrl: "#",
        imageUrl: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=1000&auto=format&fit=crop",
        category: "personal",
    },
    {
        id: "pers-5",
        title: "Sentinal - Fraud Detection",
        description: "Real-time anomaly detection system for financial transactions using isolation forests and autoencoders.",
        techStack: ["TensorFlow", "Kafka", "Docker", "Grafana"],
        repoUrl: "#",
        demoUrl: "#",
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
        category: "personal",
    },
    {
        id: "pers-6",
        title: "EcoSync IoT Dashboard",
        description: "Smart home energy monitoring platform integrating MQTT data streams for real-time consumption visualization.",
        techStack: ["Vue.js", "Node.js", "InfluxDB", "MQTT"],
        repoUrl: "#",
        demoUrl: "#",
        imageUrl: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?q=80&w=1000&auto=format&fit=crop",
        category: "personal",
    },
];

export const aiProjects = [
    {
        id: "ai-1",
        title: "DocuMind RAG Assistant",
        description: "An AI-powered document assistant that answers questions from uploaded PDFs using retrieval-augmented generation.",
        role: "Built the frontend workflow, prompt orchestration, and document ingestion UI.",
        impact: "Reduced manual document search time and improved knowledge access for internal users.",
        tools: ["Next.js", "LangChain", "OpenAI API", "Pinecone", "Tailwind CSS"],
        tags: ["RAG", "Document AI", "Search"],
        category: "product",
        links: {
            demo: "#",
            repo: "#",
        },
    },
    {
        id: "ai-2",
        title: "AI Code Review Helper",
        description: "A workflow tool that summarizes pull requests, highlights risky changes, and suggests review focus areas.",
        role: "Designed review prompts, result formatting, and GitHub integration flow.",
        impact: "Improved code review turnaround and helped teams identify issues faster.",
        tools: ["TypeScript", "GitHub API", "OpenAI API", "Node.js"],
        tags: ["Developer Tools", "Automation", "Workflow"],
        category: "workflow",
        links: {
            demo: "#",
            repo: "#",
        },
    },
    {
        id: "ai-3",
        title: "NeuroGen Image Synthesizer",
        description: "A text-to-image generation prototype for creating high-fidelity textures and concept visuals from prompts.",
        role: "Implemented prompt UI, inference handling, and result gallery experience.",
        impact: "Enabled rapid concept generation for design exploration.",
        tools: ["Python", "PyTorch", "React", "FastAPI"],
        tags: ["Generative AI", "Computer Vision", "Prototyping"],
        category: "product",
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