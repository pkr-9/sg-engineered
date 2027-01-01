import { Exhibit } from "@/components/museum/Exhibit";
import { financeTracker } from "@/data/project-registry";
import data from "@/data/financetracker/financetracker.json?summary";
import { FinanceActions } from "./FinanceOverview";
import { FinancePreview } from "./FinanceScreenshots";

export function FinanceExhibit() {
  return (
    <Exhibit
      id="personal"
      title={data.name}
      path={financeTracker.path}
      sculpture="/assets/museum/finance-glass.svg"
      alt="Layered green glass columns and a rupee coin representing financial records"
      context="Personal"
      status={data.status.split(".")[0]}
      description={data.summary}
      actions={<FinanceActions />}
      notesTitle="Product preview"
    >
      <h3>{data.tagline}</h3>
      <p>{data.status}</p>
      <FinancePreview />
    </Exhibit>
  );
}
