import { capabilities, content, screenshots } from "@/data/financetracker/content";
import { financeTopics, type FinanceTopic } from "@/data/financetracker/topics";

export const apps = [{ id: "overview", label: "Overview" }, ...financeTopics] as const;
export type AppId = "overview" | FinanceTopic;

export function scenarioId(item: typeof content.scenarios[number], index: number) {
  return item.capabilityIds.length === 1 && item.capabilityIds[0] === "shared-costs"
    ? "split-bill" : `example-${index + 1}`;
}

// Old capability bookmarks and the new screenshot links open their owning application.
export function resolveApp(id: string): AppId | null {
  if (id === "workspace") return null;
  if (id.startsWith("capability-") && capabilities.has(id.slice(11))) return "features";
  if (content.features.some(group => id === "group-" + group.id)) return "features";
  if (content.scenarios.some((item, index) => scenarioId(item, index) === id)) return "scenarios";
  if (id.startsWith("shot-") && screenshots.has(id.slice(5))) return "screenshots";
  return apps.find(app => app.id === id)?.id ?? "overview";
}

export function splitPaise(total: number, people: number) {
  if (!Number.isSafeInteger(total) || total < 0 || !Number.isInteger(people) || people < 2 || people > 8) {
    throw new RangeError("Invalid split");
  }
  const share = Math.floor(total / people);
  return Array.from({ length: people }, (_, index) => share + (index < total % people ? 1 : 0));
}
