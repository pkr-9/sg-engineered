import { useEffect } from "react";
import { isRouteErrorResponse, Link, useLocation, useRouteError } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { applySeo } from "@/lib/seo";

export default function ProjectError() {
  const { pathname } = useLocation();
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;

  useEffect(() => {
    applySeo({
      title: `${notFound ? "Project Not Found" : "Project Unavailable"} | SG Engineered`,
      description: "Return to the portfolio to explore available projects.",
      path: pathname,
      robots: "noindex, nofollow",
    });
  }, [notFound, pathname]);

  return (
    <section className="container flex min-h-[70vh] max-w-2xl flex-col items-center justify-center gap-5 pb-16 pt-32 text-center">
      <h1 className="text-3xl font-bold">{notFound ? "Project not found" : "Project details are unavailable"}</h1>
      <p className="text-base text-muted-foreground">
        {notFound ? "This project is not part of the current showcase." : "The project information could not be loaded. Please try again."}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {!notFound && <Button onClick={() => window.location.reload()}>Try again</Button>}
        <Button variant="outline" asChild><Link to="/projects">Back to projects</Link></Button>
      </div>
    </section>
  );
}
