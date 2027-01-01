import { PortfolioImage } from "@/components/PortfolioImage";
import data from "@/data/financetracker/financetracker.json?summary";

const images = import.meta.glob<string>("/src/data/financetracker/screenshots/*.png", {
  eager: true, query: "?url", import: "default",
});

type Screenshot = typeof data.preview;

export function Preview({ shot }: { shot: Screenshot }) {
  const url = images[`/src/data/financetracker/${shot.src}`];
  return (
    <figure>
      <a href={url} target="_blank" rel="noopener noreferrer" className="block rounded-xl border bg-muted"
        aria-label={`Open full-size image in a new tab. ${shot.alt}`}>
        <PortfolioImage alt={shot.alt} src={url} width={shot.width} height={shot.height}
          loading="lazy" decoding="async" className="mx-auto max-h-96 rounded-xl object-contain" />
      </a>
      <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {shot.caption}
        <span className="mt-1 block text-xs">{shot.source}</span>
      </figcaption>
    </figure>
  );
}

export function FinancePreview() {
  return <Preview shot={data.preview} />;
}
