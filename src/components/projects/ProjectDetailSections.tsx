import type { ReactNode } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { DetailBlock, DetailStory } from "@/data/project-details";

export function DetailSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-28 space-y-6 border-t border-border pt-8 sm:pt-10">
      <h2 id={`${id}-heading`} className="text-2xl font-bold tracking-tight sm:text-3xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function DetailBlocks({ blocks }: { blocks: DetailBlock[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block) => (
        <div key={block.label} className="space-y-2">
          <h3 className="text-base font-semibold text-foreground">{block.label}</h3>
          {block.body && <p className="text-base leading-relaxed text-muted-foreground">{block.body}</p>}
          {!!block.items?.length && (
            <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-muted-foreground marker:text-primary">
              {block.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

export function DetailStories({ stories }: { stories: DetailStory[] }) {
  return (
    <Accordion type="multiple" className="rounded-xl border border-border bg-card/80 px-5 sm:px-6">
      {stories.map((story) => (
        <AccordionItem key={story.id} value={story.id} className="last:border-b-0">
          <AccordionTrigger className="gap-4 py-5 text-left text-base font-semibold sm:text-lg">
            {story.title}
          </AccordionTrigger>
          <AccordionContent className="space-y-6 pb-6">
            <p className="text-base leading-relaxed text-muted-foreground">{story.description}</p>
            <DetailBlocks blocks={story.blocks} />
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
