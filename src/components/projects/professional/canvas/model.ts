import {
  Archive, Bell, Building2, Database, FileCheck2, FileLock2, Fingerprint,
  HardDriveDownload, Layers3, type LucideIcon, MonitorSmartphone, Receipt,
  RefreshCcw, Search, Send, ShieldCheck, Wallet,
} from "lucide-react";
import { content } from "@/data/tenderlink/content";

export const board = { width: 840, height: 420 };
export type Layer = "workflow" | "engineering";
type Feature = typeof content.majorFeatures[number];
type Study = typeof content.engineeringCaseStudies[number];
type Topic = { kind: "feature"; feature: Feature } | { kind: "study"; study: Study } | { kind: "architecture" };

export type MapNode = Topic & {
  id: string;
  layer: Layer;
  label: string;
  icon: LucideIcon;
  x: number;
  y: number;
  width: number;
  height: number;
  related: string;
  stage?: number;
};

type Edge = { from: string; to: string; label: string; vertical?: boolean };

function lookup<T extends { id?: string }>(items: T[], id: string) {
  const value = items.find(item => item.id === id);
  if (!value) throw new Error(`Unresolved TenderLink canvas topic: ${id}`);
  return value;
}

// Positions are centres in the same coordinate system as the SVG connections.
// Only captions and conceptual relationships live here. The inspector reads the public document.
function feature(id: string, label: string, icon: LucideIcon, x: number, y: number, related: string, stage?: number): MapNode {
  return {
    kind: "feature", layer: "workflow", id, label, icon, x, y, related, stage,
    width: stage ? 192 : 184, height: stage ? 146 : 62,
    feature: lookup(content.majorFeatures, id),
  };
}

function study(id: string, label: string, icon: LucideIcon, x: number, y: number, related: string): MapNode {
  return {
    kind: "study", layer: "engineering", id, label, icon, x, y, related,
    width: 216, height: 78, study: lookup(content.engineeringCaseStudies, id),
  };
}

const workflow: MapNode[] = [
  feature("tender-discovery", "Tender discovery", Search, 124, 210, "retain-versus-purge", 1),
  feature("human-assessments", "Expert review", FileCheck2, 420, 210, "version-bound-evidence", 2),
  feature("assistance-cases", "Bid assistance", Send, 716, 210, "authorization-isolation", 3),
  feature("release-notifications", "Publication & alerts", Bell, 112, 48, "recoverable-publication"),
  feature("progressive-onboarding", "Business profiles", Building2, 317, 48, "version-bound-evidence"),
  feature("private-evidence", "Private evidence", FileLock2, 523, 48, "version-bound-evidence"),
  feature("secure-access", "Scoped access", ShieldCheck, 728, 48, "authorization-isolation"),
  feature("retained-records", "Saved tenders", Archive, 124, 372, "retain-versus-purge"),
  feature("commerce", "Subscriptions", Receipt, 420, 372, "financial-uncertainty"),
  feature("cross-platform-experience", "Web & mobile", MonitorSmartphone, 716, 372, "architecture"),
];

const engineering: MapNode[] = [
  { kind: "architecture", layer: "engineering", id: "architecture", label: "Architecture", icon: Layers3,
    x: 420, y: 210, width: 216, height: 122, related: "cross-platform-experience" },
  study("retain-versus-purge", "Record retention", Database, 134, 59, "retained-records"),
  study("version-bound-evidence", "Evidence versions", FileCheck2, 420, 59, "human-assessments"),
  study("authorization-isolation", "Access boundaries", Fingerprint, 706, 59, "secure-access"),
  study("recoverable-publication", "Reliable publication", RefreshCcw, 134, 361, "release-notifications"),
  study("safe-system-recovery", "System recovery", HardDriveDownload, 420, 361, "architecture"),
  study("financial-uncertainty", "Payments & refunds", Wallet, 706, 361, "commerce"),
];

export const layers = { workflow, engineering };
export const topics = [...workflow, ...engineering];
export const getNode = (id: string) => lookup(topics, id);

export const edges: Record<Layer, Edge[]> = {
  workflow: [
    { from: "tender-discovery", to: "human-assessments", label: "Tender" },
    { from: "human-assessments", to: "assistance-cases", label: "Findings" },
    { from: "release-notifications", to: "tender-discovery", label: "Release", vertical: true },
    { from: "progressive-onboarding", to: "human-assessments", label: "Facts", vertical: true },
    { from: "private-evidence", to: "human-assessments", label: "Proof", vertical: true },
    { from: "secure-access", to: "assistance-cases", label: "Permissions", vertical: true },
    { from: "tender-discovery", to: "retained-records", label: "Save", vertical: true },
    { from: "assistance-cases", to: "cross-platform-experience", label: "Portals", vertical: true },
    { from: "commerce", to: "cross-platform-experience", label: "Access" },
  ],
  engineering: engineering.slice(1).map(node => ({ from: "architecture", to: node.id, label: "", vertical: true })),
};
