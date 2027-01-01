import { Exhibit } from "@/components/museum/Exhibit";
import { tenderLink } from "@/data/project-registry";
import data from "@/data/tenderlink/tenderlink.json?summary";
import { TenderLinkActions, TenderLinkCover } from "./TenderLinkOverview";

export function TenderLinkExhibit() {
  return (
    <Exhibit
      id="professional"
      title={data.name}
      path={tenderLink.path}
      sculpture="/assets/museum/tender-structure.svg"
      alt="Two interlocking bronze frames representing connected tender workflows"
      context="Professional"
      status={data.status.charAt(0).toUpperCase() + data.status.slice(1)}
      description={data.shortDescription}
      actions={<TenderLinkActions />}
      notesTitle="Engineering notes"
    >
      <h3>{data.category}</h3>
      <p>{tenderLink.company}</p>
      <p>{tenderLink.contribution}</p>
      <TenderLinkCover />
    </Exhibit>
  );
}
