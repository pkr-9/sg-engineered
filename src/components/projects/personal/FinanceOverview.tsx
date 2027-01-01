import { ArrowRight, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { financeTracker } from "@/data/project-registry";
import data from "@/data/financetracker/financetracker.json?summary";

export function FinanceActions({ detail = false }: { detail?: boolean }) {
  return (
    <div className="project-actions flex flex-wrap gap-3">
      {!detail && (
        <Button asChild>
          <Link to={financeTracker.path}>Explore project <ArrowRight aria-hidden /></Link>
        </Button>
      )}
      <Button asChild variant={detail ? "default" : "outline"}>
        <Link to={financeTracker.access}><Mail aria-hidden /> Request access</Link>
      </Button>
    </div>
  );
}

export function FinanceOverview() {
  return (
    <header className="sgos-brief">
      <div className="sgos-meta">
        <span>Independent project</span>
        <span>{data.status.split(".")[0]}</span>
      </div>
      <h2 id="finance-title">{data.name}</h2>
      <p>{data.summary}</p>
      <FinanceActions />
    </header>
  );
}
