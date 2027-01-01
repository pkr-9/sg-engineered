import { ArrowLeft, Maximize2 } from "lucide-react";
import { capabilities, content } from "@/data/financetracker/content";
import { Preview } from "../FinanceScreenshots";
import { TopicLink } from "./TopicLink";

const gallery = content.screenshots.map(shot => ({
  shot, capability: [...capabilities.values()].find(item => item.imageIds?.includes(shot.id)),
}));

export function Screenshots({ reading, selected }: { reading: boolean; selected: string }) {
  const active = gallery.find(({ shot }) => selected === "shot-" + shot.id) ?? gallery[0];
  return (
    <section id="screenshots" className="project-section">
      <h2>Customer and staff previews</h2>
      <p>Each image opens at full size in a new tab. All previews use synthetic data.</p>
      <nav className="ft-gallery-nav" aria-label="Choose a screenshot">
        {gallery.map(item => (
          <TopicLink key={item.shot.id} id={`shot-${item.shot.id}`} current={!reading && item === active}>
            {item.capability?.name ?? item.shot.area}
            <span>{item.shot.view}</span>
          </TopicLink>
        ))}
      </nav>
      <div className="ft-gallery">
        {(reading ? gallery : [active]).map(({ shot, capability }) => (
          <article key={shot.id} id={`shot-${shot.id}`}>
            <h3><Maximize2 aria-hidden />{shot.area} · {shot.view}</h3>
            <Preview shot={shot} />
            {capability && (
              <TopicLink id={`capability-${capability.id}`} className="ft-link">
                <ArrowLeft aria-hidden />{capability.name}
              </TopicLink>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
