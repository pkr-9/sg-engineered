import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router-dom/server.js";
import App from "./App";
import { routes } from "./routes";
import { canonicalPath, missingPage, pages, siteUrl, type Page } from "./data/pages";
import { pageTags } from "./lib/seo";
import { STATIC_PROJECTS } from "./data/project-static";

const handler = createStaticHandler(routes);
// Vite entry names for the static exporter. The browser only needs the routes.
export const publicPages = [
  { ...pages.home, entry: "Home" },
  { ...pages.projects, entry: "Projects" },
  { ...pages.professional, entry: "ProfessionalProjects" },
  { ...pages.tenderLink, entry: "TenderLink" },
  { ...pages.personal, entry: "PersonalProjects" },
  { ...pages.financeTracker, entry: "FinanceTracker" },
  { ...pages.contact, entry: "Contact" },
];
export { missingPage, siteUrl, canonicalPath };
export const companyMarks = STATIC_PROJECTS.map(company => company.logoSrc);

function renderHead(page: Page) {
  const { title, canonical, names, properties } = pageTags(page);
  return renderToStaticMarkup(
    <>
      <title>{title}</title>
      <link rel="canonical" href={canonical} />
      {Object.entries(names).map(([name, content]) => <meta key={name} name={name} content={content} />)}
      {Object.entries(properties).map(([property, content]) => <meta key={property} property={property} content={content} />)}
    </>
  );
}

export async function render(page: Page) {
  const path = canonicalPath(page.path);
  const context = await handler.query(new Request(siteUrl + path));
  if (context instanceof Response) throw new Error(`Unexpected response for ${path}: ${context.status}`);
  if (context.errors || context.statusCode !== 200) {
    throw new Error(`Cannot export ${path}. ${Object.values(context.errors ?? {})[0] ?? context.statusCode}`);
  }
  const router = createStaticRouter(handler.dataRoutes, context);
  const html = renderToString(
    <App>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </App>,
  );
  return { html, head: renderHead(page) };
}
