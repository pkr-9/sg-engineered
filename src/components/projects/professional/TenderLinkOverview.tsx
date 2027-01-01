import { PortfolioImage } from "@/components/PortfolioImage";
import { ArrowRight, ArrowUpRight, Maximize2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { tenderLink } from "@/data/project-registry";
import data from "@/data/tenderlink/tenderlink.json?summary";
import cover from "@/data/tenderlink/tenderlink-cover.png";

export function TenderLinkCover({ enlarge = false }: { enlarge?: boolean }) {
  const { alt, width, height, caption } = data.image;
  return (
    <>
      {enlarge && (
        <a href={cover} target="_blank" rel="noopener noreferrer">
          <Maximize2 aria-hidden /> Open full image <span className="sr-only">in a new tab</span>
        </a>
      )}
      <figure>
        <PortfolioImage className="w-full rounded-xl border" src={cover} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
        <figcaption className="mt-2 text-xs leading-relaxed text-muted-foreground">{caption}</figcaption>
      </figure>
    </>
  );
}

export function TenderLinkActions({ detail = false }: { detail?: boolean }) {
  const { url, label, openInNewTab } = data.links.website;
  return (
    <div className="project-actions flex flex-wrap gap-3">
      {!detail && (
        <Button asChild><Link to={tenderLink.path}>View case study <ArrowRight aria-hidden /></Link></Button>
      )}
      <Button asChild variant={detail ? "default" : "outline"}>
        <a href={url} target={openInNewTab ? "_blank" : undefined} rel="noopener noreferrer">
          {label} <ArrowUpRight aria-hidden />
        </a>
      </Button>
    </div>
  );
}
