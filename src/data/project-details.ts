import { majorProjects, type MajorProject } from "./project-data";

export type DetailBlock = {
  label: string;
  body?: string;
  items?: string[];
};

export type DetailStory = {
  id: string;
  title: string;
  description: string;
  blocks: DetailBlock[];
};

type ProjectDetailContent = {
  tagline: string;
  description: string;
  overview: DetailBlock[];
  techStack: { category: string; technologies: string[]; purpose: string }[];
  architecture: {
    style: string;
    summary?: string;
    modules: string[];
    flow?: string[];
    decisions: { decision: string; reason: string; tradeoff?: string }[];
  };
  features: DetailStory[];
  caseStudies: DetailStory[];
  delivery: DetailBlock[];
  outcomes: DetailBlock[];
  evidence: { title: string; summary: string; context: string; checkpoint: string }[];
};

export type ProjectDetailsData = ProjectDetailContent & { project: MajorProject };

// Adapt the two source documents to one presentation model. Editorial notes,
// interview prompts, private source paths, and empty links stay out of the UI.
async function loadTenderlink(): Promise<ProjectDetailContent> {
  const { default: data } = await import("./tenderlink/tenderlink.json");

  return {
    tagline: data.tagline,
    description: data.description,
    overview: [
      { label: "The problem", body: data.overview.problem },
      { label: "The solution", body: data.overview.solution },
      { label: "Who it serves", items: data.overview.audience },
      { label: "Engineering focus", items: data.overview.engineeringFocus },
      { label: "Application surfaces", items: data.platforms.map((platform) => platform.name) },
      { label: "Languages", items: data.languages.map((language) => language.name) },
    ],
    techStack: data.techStack,
    architecture: {
      style: data.architecture.style,
      summary: data.architecture.summary,
      modules: data.architecture.domainModules,
      decisions: data.architecture.keyDecisions,
    },
    features: data.majorFeatures.map((feature) => ({
      id: feature.id,
      title: feature.title,
      description: feature.description,
      blocks: [
        { label: "Implementation", body: feature.implementation },
        { label: "Impact", body: feature.impact },
      ],
    })),
    caseStudies: data.engineeringCaseStudies.map((study) => ({
      id: study.id,
      title: study.title,
      description: study.problem,
      blocks: [
        { label: "Risk", body: study.risk },
        { label: "Approach", items: study.stepsTaken },
        { label: "Tradeoff", body: study.tradeoff },
        { label: "Outcome", body: study.outcome },
        { label: "Skills demonstrated", items: study.skillsDemonstrated },
      ],
    })),
    delivery: [
      { label: "Verification approach", items: data.qualityAndDelivery.testingApproach },
      { label: "Delivery", body: data.qualityAndDelivery.deliveryApproach },
      { label: "Observability", body: data.qualityAndDelivery.observability },
      {
        label: "Design targets",
        body: "Engineering objectives, not measured production results.",
        items: data.qualityAndDelivery.designTargets.map((target) => `${target.name}: ${target.target}`),
      },
    ],
    outcomes: [
      { label: "Customer value", items: data.impact.customerValue },
      { label: "Operational value", items: data.impact.operationalValue },
    ],
    evidence: [],
  };
}

async function loadFinanceTracker(): Promise<ProjectDetailContent> {
  const { default: data } = await import("./financetracker/financetracker.json");

  return {
    tagline: data.project.tagline,
    description: data.project.description,
    overview: [
      { label: "The platform", body: data.project.summary },
      { label: "My responsibilities", items: data.project.responsibilities },
      ...data.users.map((user) => ({ label: user.type, body: user.need, items: user.workflows })),
      {
        label: "Product scope",
        items: [
          `${data.project.scope.pricing} to use`,
          `${data.project.scope.primaryCurrency} accounts for ${data.project.scope.primaryMarket}`,
          `${data.project.scope.language} interface`,
          ...data.project.scope.transactionSources,
        ],
      },
    ],
    techStack: data.techStack,
    architecture: {
      style: data.architecture.style,
      modules: data.architecture.moduleBoundaries,
      flow: data.architecture.requestFlow,
      decisions: data.architecture.keyDecisions,
    },
    features: [...data.majorFeatures]
      .sort((a, b) => a.portfolioPriority - b.portfolioPriority)
      .map((feature) => ({
        id: feature.id,
        title: feature.title,
        description: feature.description,
        blocks: [
          { label: "Implementation", items: feature.implementation },
          { label: "User impact", body: feature.impact.user },
          { label: "Engineering impact", body: feature.impact.engineering },
        ],
      })),
    caseStudies: data.complexProblemsSolved.map((study) => ({
      id: study.id,
      title: study.title,
      description: study.risk,
      blocks: [
        { label: "Approach", items: study.steps },
        { label: "Result", body: study.result },
        { label: "Tradeoff", body: study.tradeoff },
      ],
    })),
    delivery: [
      {
        label: "Independent hosting",
        items: [data.architecture.deployment.frontend, data.architecture.deployment.backend],
      },
      {
        label: "Data and recovery",
        items: [data.architecture.deployment.database, data.architecture.deployment.temporaryFilesAndBackups],
      },
      {
        label: "Delivery and quality",
        items: data.majorFeatures.find((feature) => feature.id === "delivery-and-operations")?.implementation ?? [],
      },
    ],
    outcomes: [
      { label: "User outcomes", items: data.impact.userOutcomes },
      { label: "Engineering outcomes", items: data.impact.engineeringOutcomes },
    ],
    evidence: data.impact.recordedEvidence.map((item) => ({
      title: item.metric,
      summary: item.portfolioWording,
      context: item.context,
      checkpoint: item.checkpoint,
    })),
  };
}

const detailLoaders: Record<string, () => Promise<ProjectDetailContent>> = {
  "tenderlink-platform": loadTenderlink,
  "personal-finance-tracker-platform": loadFinanceTracker,
};

export async function loadProjectDetails(projectId?: string): Promise<ProjectDetailsData> {
  const project = majorProjects.find((entry) => entry.id === projectId);
  const loadDetails = project && detailLoaders[project.id];

  if (!project || !loadDetails) {
    throw new Response("Project not found", { status: 404 });
  }

  return { project, ...(await loadDetails()) };
}
