import { PortfolioImage } from "@/components/PortfolioImage";
import { useRef, useState } from "react";
import { ArrowRight, LayoutGrid, Search, X } from "lucide-react";
import { findCompanies, PREVIEW_COMPANIES, STATIC_PROJECTS, WEBSITE_COUNT } from "@/data/project-static";
import { CollectionDialog } from "@/components/museum/CollectionDialog";
import { CompanyEntry, WebsiteList } from "@/components/museum/CompanyEntry";
import "@/styles/collection.css";

function CompanyDirectory() {
  const [query, setQuery] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLUListElement>(null);
  const companies = findCompanies(query);

  function filter(value: string) {
    setQuery(value);
    if (results.current) results.current.scrollTop = 0;
  }

  return (
    <>
      <div className="directory-tools">
        <div className="directory-search">
          <Search aria-hidden />
          <input
            ref={search}
            value={query}
            aria-label="Search by company or domain"
            placeholder="Company or domain"
            autoComplete="off"
            onChange={event => filter(event.target.value)}
          />
          {query && (
            <button type="button" aria-label="Clear search" onClick={() => {
              filter("");
              search.current?.focus();
            }}>
              <X aria-hidden />
            </button>
          )}
        </div>
        <span role="status">{companies.length} of {STATIC_PROJECTS.length} companies</span>
      </div>

      {!companies.length && <p className="directory-empty">No matches. Try a different name or domain.</p>}
      <ul className="directory-list custom-scroll" ref={results}>
        {companies.map(company => (
          <li key={company.id}><CompanyEntry company={company} inDirectory /></li>
        ))}
      </ul>
    </>
  );
}

function DirectoryButton({ belowPreview = false }: { belowPreview?: boolean }) {
  return (
    <CollectionDialog
      triggerClass={belowPreview ? "collection-more" : "collection-all"}
      trigger={belowPreview
        ? <>Browse all {STATIC_PROJECTS.length} companies <ArrowRight aria-hidden /></>
        : <><LayoutGrid aria-hidden /> View all</>}
      title="All companies"
      description="Choose a company to see its websites."
    >
      <CompanyDirectory />
    </CollectionDialog>
  );
}

export default function StaticProjects() {
  return (
    <section className="collection" id="static" aria-labelledby="collection-title" tabIndex={-1}>
      <div className="shell-width">
        <header className="collection-heading">
          <div>
            <p className="collection-label">AI-augmented rapid prototyping</p>
            <h2 id="collection-title">Static <span>Projects</span></h2>
            <p>At my current company, I use AI to explore layouts and plan content, then build responsive websites for businesses.</p>
          </div>
          <PortfolioImage src="/assets/museum/browser-study.svg" alt="" width="480" height="200" loading="lazy" />
        </header>

        <div className="collection-bar">
          <p>{STATIC_PROJECTS.length} companies <span aria-hidden>·</span> {WEBSITE_COUNT} websites</p>
          <div className="interactive-only"><DirectoryButton /></div>
        </div>

        <div className="interactive-only">
          <ul className="collection-preview" aria-label="Featured companies">
            {PREVIEW_COMPANIES.map(company => (
              <li key={company.id}><CompanyEntry company={company} /></li>
            ))}
          </ul>
          {PREVIEW_COMPANIES.length < STATIC_PROJECTS.length && <DirectoryButton belowPreview />}
        </div>

        <div className="static-only collection-index">
          {STATIC_PROJECTS.map(company => (
            <article key={company.id}>
              <h3>{company.companyName}</h3>
              <WebsiteList company={company} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
