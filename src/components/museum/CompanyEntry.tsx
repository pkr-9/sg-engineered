import { useState } from "react";
import { Close } from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { StaticProjectCompany } from "@/data/project-static";
import { CollectionDialog } from "./CollectionDialog";

type CompanyProps = { company: StaticProjectCompany };

function CompanyLogo({ company }: CompanyProps) {
  const [ready, setReady] = useState(false);
  const initials = company.companyName.split(/\s+/).slice(0, 3).map(word => word[0]).join("");

  return (
    <span className="company-logo" aria-hidden>
      {!ready && initials.toUpperCase()}
      <img
        src={company.logoSrc}
        alt=""
        loading="lazy"
        decoding="async"
        className={ready ? "is-ready" : undefined}
        onLoad={() => setReady(true)}
        ref={image => {
          // Cached logos may finish loading before hydration. Failed images keep the initials.
          if (!ready && image?.complete && image.naturalWidth) setReady(true);
        }}
      />
    </span>
  );
}

export function WebsiteList({ company }: CompanyProps) {
  return (
    <ul className="company-websites custom-scroll">
      {company.websites.map(site => (
        <li key={site.url}>
          <a href={site.url} target="_blank" rel="noopener noreferrer">
            <span>{new URL(site.url).hostname}</span>
            {company.websites.length > 1 && site.label.startsWith("Main") && <small>Main site</small>}
            <ArrowUpRight aria-hidden />
            <span className="sr-only">Opens in a new tab</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function CompanyEntry({ company, inDirectory = false }: CompanyProps & { inDirectory?: boolean }) {
  const count = company.websites.length;
  const summary = count === 1 ? "1 website" : `${count} websites`;

  return (
    <CollectionDialog
      triggerClass="company-entry"
      trigger={
        <>
          <CompanyLogo company={company} />
          <span className="company-caption">
            <span>{company.companyName}</span>
            <small>{summary}</small>
          </span>
          <ArrowRight aria-hidden />
        </>
      }
      title={company.companyName}
      description={summary}
      logo={<CompanyLogo company={company} />}
    >
      <WebsiteList company={company} />
      {inDirectory && (
        <Close className="directory-return"><ArrowLeft aria-hidden /> All companies</Close>
      )}
    </CollectionDialog>
  );
}
