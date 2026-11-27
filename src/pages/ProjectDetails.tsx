import { useEffect } from "react";
import { isRouteErrorResponse, Link, useLoaderData, useRouteError } from "react-router-dom";

import ProjectAccessButton from "@/components/projects/ProjectAccessButton";
import {
  DetailBlocks,
  DetailSection,
  DetailStories,
} from "@/components/projects/ProjectDetailSections";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ProjectDetailsData } from "@/data/project-details";
import { getProjectCategoryLabel } from "@/data/project-data";
import { applySeo } from "@/lib/seo";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "technology", label: "Technology" },
  { id: "architecture", label: "Architecture" },
  { id: "features", label: "Features" },
  { id: "engineering", label: "Engineering decisions" },
  { id: "delivery", label: "Delivery & reliability" },
  { id: "outcomes", label: "Outcomes" },
];

export default function ProjectDetails() {
  const details = useLoaderData() as ProjectDetailsData;
  const { project, architecture } = details;

  useEffect(() => {
    applySeo({
      title: `${project.title} | Project Details | SG Engineered`,
      description: project.description,
      path: project.caseStudyUrl,
      keywords: [project.title, ...project.techStack, "software engineering", "portfolio"].join(", "),
    });
  }, [project]);

  return (
    <article className="container max-w-7xl pb-16 pt-28 sm:pb-24 sm:pt-36">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link to="/projects#major-projects" className="rounded hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">Projects</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">{project.title}</li>
        </ol>
      </nav>

      <header className="space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-sm font-medium text-primary">{getProjectCategoryLabel(project)}</p>
          <Badge variant="secondary" className="text-sm">{project.status}</Badge>
        </div>
        <div className="max-w-4xl space-y-4">
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl">{project.title}</h1>
          <p className="text-xl leading-relaxed text-foreground/85 sm:text-2xl">{details.tagline}</p>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{details.description}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ProjectAccessButton project={project} />
          <Button variant="outline" asChild>
            <Link to="/projects#major-projects">All projects</Link>
          </Button>
        </div>
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <img
            src={project.imageUrl}
            alt={`${project.title} project preview`}
            className="h-auto w-full object-contain"
            decoding="async"
          />
        </div>
      </header>

      <div className="mt-10 grid items-start gap-10 lg:mt-16 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12">
        <aside className="lg:sticky lg:top-28">
          <nav aria-label="Project detail sections" className="rounded-xl border border-border bg-card/90 p-4">
            <p className="mb-3 text-sm font-semibold text-foreground">On this page</p>
            <ul className="flex flex-wrap gap-2 lg:flex-col">
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="block rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="min-w-0 space-y-10 sm:space-y-14">
          <DetailSection id="overview" title="Project overview">
            <DetailBlocks blocks={details.overview} />
          </DetailSection>

          <DetailSection id="technology" title="Technology stack">
            <div className="grid gap-4 xl:grid-cols-2">
              {details.techStack.map((group) => (
                <div key={group.category} className="space-y-4 rounded-xl border border-border bg-card/80 p-5">
                  <h3 className="text-lg font-semibold">{group.category}</h3>
                  <ul className="flex flex-wrap gap-2" aria-label={`${group.category} technologies`}>
                    {group.technologies.map((technology) => (
                      <li key={technology} className="rounded-md border border-primary/20 bg-primary/5 px-2.5 py-1 text-sm font-medium text-primary">{technology}</li>
                    ))}
                  </ul>
                  <p className="text-base leading-relaxed text-muted-foreground">{group.purpose}</p>
                </div>
              ))}
            </div>
          </DetailSection>

          <DetailSection id="architecture" title="System architecture">
            <h3 className="text-lg font-semibold">{architecture.style}</h3>
            {architecture.summary && <p className="text-base leading-relaxed text-muted-foreground">{architecture.summary}</p>}
            <div className="space-y-3">
              <h3 className="text-base font-semibold">Domain modules</h3>
              <ul className="flex flex-wrap gap-2">
                {architecture.modules.map((module) => (
                  <li key={module} className="rounded-md border border-border bg-card px-3 py-1.5 text-sm">{module}</li>
                ))}
              </ul>
            </div>
            {!!architecture.flow?.length && (
              <div className="space-y-3">
                <h3 className="text-base font-semibold">Request flow</h3>
                <ol className="list-decimal space-y-3 pl-5 text-base leading-relaxed text-muted-foreground marker:font-semibold marker:text-primary">
                  {architecture.flow.map((step) => <li key={step}>{step}</li>)}
                </ol>
              </div>
            )}
            <div className="space-y-6">
              {architecture.decisions.map((decision) => (
                <div key={decision.decision} className="space-y-2 border-l-2 border-primary/30 pl-4">
                  <h3 className="text-base font-semibold">{decision.decision}</h3>
                  <p className="text-base leading-relaxed text-muted-foreground">{decision.reason}</p>
                  {decision.tradeoff && <p className="text-base leading-relaxed text-muted-foreground"><span className="font-medium text-foreground">Tradeoff: </span>{decision.tradeoff}</p>}
                </div>
              ))}
            </div>
          </DetailSection>

          <DetailSection id="features" title="Product features">
            <DetailStories key={project.id} stories={details.features} />
          </DetailSection>

          <DetailSection id="engineering" title="Engineering decisions in practice">
            <DetailStories key={project.id} stories={details.caseStudies} />
          </DetailSection>

          <DetailSection id="delivery" title="Delivery and reliability">
            <DetailBlocks blocks={details.delivery} />
          </DetailSection>

          <DetailSection id="outcomes" title="Project outcomes">
            <DetailBlocks blocks={details.outcomes} />
            {!!details.evidence.length && (
              <div className="space-y-5 rounded-xl border border-border bg-card/80 p-5 sm:p-6">
                <h3 className="text-lg font-semibold">Recorded verification evidence</h3>
                {details.evidence.map((item) => (
                  <div key={item.title} className="space-y-2">
                    <h4 className="text-base font-semibold">{item.title}</h4>
                    <p className="text-base leading-relaxed">{item.summary}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.context}</p>
                    <p className="text-sm font-medium text-primary">{item.checkpoint}</p>
                  </div>
                ))}
              </div>
            )}
          </DetailSection>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
            <p className="text-lg font-semibold">Explore {project.title}</p>
            <ProjectAccessButton project={project} />
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectDetailsError() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;

  useEffect(() => {
    applySeo({
      title: `${notFound ? "Project Not Found" : "Project Unavailable"} | SG Engineered`,
      description: "Return to the portfolio to explore available projects.",
      path: window.location.pathname,
      robots: "noindex, nofollow",
    });
  }, [notFound]);

  return (
    <section className="container flex min-h-[70vh] max-w-2xl flex-col items-center justify-center gap-5 pb-16 pt-32 text-center">
      <h1 className="text-3xl font-bold">{notFound ? "Project not found" : "Project details are unavailable"}</h1>
      <p className="text-base text-muted-foreground">
        {notFound ? "This project is not part of the current showcase." : "The project information could not be loaded. Please try again."}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {!notFound && <Button onClick={() => window.location.reload()}>Try again</Button>}
        <Button variant="outline" asChild><Link to="/projects#major-projects">Back to projects</Link></Button>
      </div>
    </section>
  );
}
