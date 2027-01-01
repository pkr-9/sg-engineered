import { PortfolioImage } from "@/components/PortfolioImage";
import { type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

type ExhibitProps = {
  id: string;
  title: string;
  path: string;
  sculpture: string;
  alt: string;
  context: string;
  status: string;
  description: string;
  actions: ReactNode;
  notesTitle?: string;
  children?: ReactNode;
};

export function Exhibit({
  id, title, path, sculpture, alt, context, status, description, actions, notesTitle, children,
}: ExhibitProps) {
  return (
    <article className="exhibit" id={id} aria-labelledby={`${id}-title`}>
      <Link className="gallery-stage" to={path} aria-label={`Explore ${title}`}>
        <span className="gallery-light" aria-hidden />
        <PortfolioImage className="plinth" src="/assets/museum/plinth.svg" width="440" height="340" alt="" />
        <PortfolioImage className="sculpture" src={sculpture} width="440" height="340" alt={alt} fallback={<span className="gallery-lettering">{title}</span>} />
        <span className="plaque" aria-hidden />
      </Link>
      <p className="exhibit-credit">
        <span>{context}</span>
        <span>{status}</span>
      </p>
      <h2 id={`${id}-title`}>{title}</h2>
      <p className="exhibit-description">{description}</p>
      {actions}
      {notesTitle && (
        <details className="exhibit-notes">
          <summary>{notesTitle} <Plus aria-hidden /></summary>
          {children}
        </details>
      )}
    </article>
  );
}
