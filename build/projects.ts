import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { z } from "zod";
import type { Plugin } from "vite";

const text = z.string().trim().min(1);
const id = z.string().regex(/^[a-z0-9-]+$/);
const strings = z.array(text).min(1);
const size = { width: z.number().int().positive(), height: z.number().int().positive() };
const named = z.object({ name: text, description: text });

function checkIds(values: string[]) {
  const ids = new Set(values);
  if (ids.size !== values.length) throw new Error("Duplicate project content ID");
  return ids;
}

// Explicitly select public properties, including nested ones, before Vite emits data.
const tenderLink = z.object({
  schemaVersion: z.literal("1.0.0"),
  slug: z.literal("tenderlink"),
  name: text, tagline: text, category: text, status: text,
  shortDescription: text, description: text,
  image: z.object({ alt: text, caption: text, ...size }),
  links: z.object({
    website: z.object({ label: text, url: z.string().url().startsWith("https://"), openInNewTab: z.boolean() }),
  }),
  overview: z.object({ problem: text, solution: text, audience: strings, engineeringFocus: strings }),
  platforms: z.array(z.object({ id, name: text })).min(1),
  languages: z.array(z.object({ code: text, name: text })).min(1),
  scopeHighlights: z.array(z.object({ value: z.number(), label: text, basis: z.literal("documented_scope") })),
  techStack: z.array(z.object({ category: text, technologies: strings, purpose: text })).min(1),
  architecture: z.object({
    style: text, summary: text, domainModules: strings,
    keyDecisions: z.array(z.object({ decision: text, reason: text })).min(1),
  }),
  majorFeatures: z.array(z.object({ id, title: text, description: text, implementation: text, impact: text })).min(1),
  engineeringCaseStudies: z.array(z.object({
    id, title: text, problem: text, risk: text, stepsTaken: strings,
    tradeoff: text, outcome: text, skillsDemonstrated: strings,
  })).min(1),
  qualityAndDelivery: z.object({
    testingApproach: strings, deliveryApproach: text, observability: text,
    designTargets: z.array(z.object({ name: text, target: text, classification: z.literal("design_target") })),
  }),
  impact: z.object({ customerValue: strings, operationalValue: strings, measurementNote: text }),
});

export function readTenderLink(input: unknown) {
  const data = tenderLink.parse(input);
  checkIds(data.platforms.map(item => item.id));
  checkIds([...data.majorFeatures, ...data.engineeringCaseStudies].map(item => item.id));
  // The source still describes the retired SVG. Match both public projections
  // to the landing-page PNG used by the shared TenderLinkCover component.
  return { ...data, image: {
    width: 1349, height: 747,
    alt: "TenderLink homepage with a free trial offer and panels for matching, GeM integration, alerts and bid compliance.",
    caption: "TenderLink landing page for government, private and NGO tenders in India.",
  } };
}

export function professionalSummary(data: ReturnType<typeof readTenderLink>) {
  const { name, shortDescription, status, links, image, category, tagline } = data;
  return { name, shortDescription, status, links, image, category, tagline };
}

// The professional index links into the case study without loading the full document.
export function tenderWorkflow(data: ReturnType<typeof readTenderLink>) {
  const ids = ["tender-discovery", "human-assessments", "assistance-cases"] as const;
  const stages = ids.map(id => {
    const feature = data.majorFeatures.find(item => item.id === id);
    if (!feature) throw new Error(`Missing TenderLink workflow step: ${id}`);
    return { id, description: feature.description };
  });
  return { problem: data.overview.problem, stages };
}

const count = z.number().int().nonnegative();
const financeTracker = z.object({
  schemaVersion: z.literal("2.0"),
  project: z.object({
    name: text, slug: z.literal("personal-finance-tracker-platform"), category: text,
    tagline: text, summary: text, story: text, role: text, contributions: strings,
    language: text, currency: text, scope: text, status: text,
  }),
  audiences: z.array(z.object({ name: text, goal: text })).min(1),
  technology: z.array(z.object({ area: text, tools: strings, purpose: text })).min(1),
  features: z.array(z.object({
    id, name: text, capabilities: z.array(named.extend({
      id, edgeCase: text, imageIds: z.array(id).optional(),
    })).min(1),
  })).min(1),
  scenarios: z.array(z.object({ title: text, capabilityIds: strings, situation: text, outcome: text })).min(1),
  engineering: z.array(z.object({ title: text, challenge: text, approach: text, result: text })).min(1),
  testing: z.object({
    scope: text, environments: z.array(named).min(1), remainingReview: strings,
    coverage: z.object({
      description: text,
      functionalRequirements: z.object({
        total: count, verifiedLocally: count, partiallyVerified: count, unmet: count,
        partialScope: strings, unmetScope: text,
      }),
      nonFunctionalRequirements: z.object({ tracked: count, scope: text }),
      financialExamples: z.object({ total: count, covered: count, breakdown: z.record(count) }),
      customerOperations: z.object({ reviewed: count, successfulCases: count, description: text }),
    }),
    automatedChecks: z.object({
      backend: z.object({
        cleanRuns: count, perRun: z.object({
          unitAndArchitecturePassed: count, integrationPassed: count, coverageChecksPassed: count, skipped: count,
        }),
      }),
      frontend: z.object({ customerTestsPassed: count, staffTestsPassed: count, toolingTestsPassed: count }),
      browser: z.object({ customerCasesPassed: count, staffPreviewCasesPassed: count, signedInStaffCasesPassed: count, description: text }),
      supportingTools: z.object({ nodeTestsPassed: count, pythonTestsPassed: count }),
      release: z.object({ buildsCompared: count, result: text }),
      privacyAndAccess: text,
    }),
    browserPerformance: z.object({
      network: z.object({ latencyMs: count, downloadMbps: count, uploadMbps: count }),
      measurement: text, maximumTransferBytes: count, result: text,
      profiles: z.array(z.object({ name: text, observations: count, slowestReadyMs: count })).min(1),
    }),
    workloadComparison: z.object({
      metric: text, result: text, latency: text, importAndExport: text, totalReconciledActions: count,
      setup: z.object({ simulatedCustomerActorsPerRun: count, phases: z.array(z.object({ name: text, minutes: count })) }),
      runs: z.array(z.object({
        mode: text, reconciledActions: count, actionsByPhase: z.record(count),
        burstP95Ms: z.record(z.number()), correctedExportEntries: count,
        import: z.object({ previewSeconds: z.number(), backgroundCommitSeconds: z.number(), eventsCreated: count }),
      })).min(1),
    }),
    earlierStudies: z.array(z.object({
      name: text, environment: text, searches: count.optional(), timeouts: count.optional(), p95Ms: count.optional(),
      beforeBytes: count.optional(), afterBytes: count.optional(), reductionPercentRounded: count.optional(),
      checksMatchedBeforeDeletionReview: count.optional(), preservedFinancialEvents: count.optional(), result: text.optional(),
    })),
  }),
  screenshots: z.array(z.object({
    id, src: z.string().regex(/^screenshots\/[a-z0-9-]+\.png$/),
    area: text, view: text, ...size, alt: text, caption: text, source: text,
  })).min(1),
});

export function readFinanceTracker(input: unknown) {
  const data = financeTracker.parse(input);
  checkIds(data.features.map(item => item.id));
  const screenshots = checkIds(data.screenshots.map(item => item.id));
  const entries = data.features.flatMap(group => group.capabilities);
  const capabilities = checkIds(entries.map(item => item.id));
  for (const entry of entries) {
    for (const key of checkIds(entry.imageIds ?? [])) {
      if (!screenshots.has(key)) throw new Error(`Unknown screenshot ${key} in ${entry.id}`);
    }
  }
  for (const scenario of data.scenarios) {
    for (const key of scenario.capabilityIds) {
      if (!capabilities.has(key)) throw new Error(`Unknown capability ${key} in ${scenario.title}`);
    }
  }
  return data;
}

export function personalSummary({ project, audiences, screenshots }: ReturnType<typeof readFinanceTracker>) {
  const { name, summary, status, tagline, category } = project;
  const preview = screenshots.find(shot => shot.id === "budget-month-desktop") ?? screenshots[0];
  return { name, summary, status, tagline, category, audiences, preview };
}

export function launcherDetails({ project }: ReturnType<typeof readFinanceTracker>) {
  const { role, contributions, scope } = project;
  return { role, contributions, scope };
}

export function validateScreenshots(directory: string, shots: ReturnType<typeof readFinanceTracker>["screenshots"]) {
  const files = readdirSync(join(directory, "screenshots"));
  for (const { src, width, height } of shots) {
    // Windows may resolve a case mismatch that would fail on the shared host.
    if (!files.includes(src.split("/")[1])) throw new Error(`Missing screenshot: ${src}`);
    const png = readFileSync(join(directory, src));
    if (png.toString("hex", 0, 8) !== "89504e470d0a1a0a" ||
        png.readUInt32BE(16) !== width || png.readUInt32BE(20) !== height) {
      throw new Error(`Invalid screenshot or dimensions: ${src}`);
    }
  }
}

export function projectContent(): Plugin {
  return {
    name: "portfolio-projects",
    enforce: "pre",
    load(id) {
      const [file, query] = id.split("?");
      if (file.endsWith("/src/data/tenderlink/tenderlink.json")) {
        const data = readTenderLink(JSON.parse(readFileSync(file, "utf8")));
        if (query === "workflow") return JSON.stringify(tenderWorkflow(data));
        return JSON.stringify(query === "summary" ? professionalSummary(data) : data);
      }
      if (file.endsWith("/src/data/financetracker/financetracker.json")) {
        const data = readFinanceTracker(JSON.parse(readFileSync(file, "utf8")));
        validateScreenshots(dirname(file), data.screenshots);
        if (query === "launcher") return JSON.stringify(launcherDetails(data));
        return JSON.stringify(query === "summary" ? personalSummary(data) : data);
      }
    },
  };
}
