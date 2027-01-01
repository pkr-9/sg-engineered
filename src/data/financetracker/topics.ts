// These fragments are public links shared by the launcher and the case study.
export const financeTopics = [
  { id: "scenarios", label: "Worked examples" },
  { id: "features", label: "Capabilities" },
  { id: "engineering", label: "Engineering" },
  { id: "technology", label: "Technology" },
  { id: "testing", label: "Local testing" },
  { id: "screenshots", label: "Screenshots" },
] as const;

export type FinanceTopic = typeof financeTopics[number]["id"];
